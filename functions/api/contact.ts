/**
 * Contact form handler — Cloudflare Pages Function.
 *
 * Flow:
 *   1. Accept JSON POST { name, email, topic, message, website (honeypot), token }
 *   2. Verify the Cloudflare Turnstile token server-side
 *   3. Send the message to CONTACT_TO_EMAIL via Resend
 *   4. Return { ok: true } or { ok: false, error: "…" }
 *
 * Required env vars (configure on the Cloudflare Pages project):
 *   TURNSTILE_SECRET_KEY  — secret, from Cloudflare → Turnstile widget settings
 *   RESEND_API_KEY        — secret, from resend.com → API Keys
 *   CONTACT_TO_EMAIL      — your private inbox (e.g. yoavlurie@gmail.com)
 *   CONTACT_FROM_EMAIL    — verified Resend sender (e.g. hello@yoavlurie.com)
 */

interface Env {
  TURNSTILE_SECRET_KEY: string;
  RESEND_API_KEY: string;
  CONTACT_TO_EMAIL: string;
  CONTACT_FROM_EMAIL: string;
}

interface ContactBody {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
  website?: string;   // honeypot — must be empty
  token?: string;     // Turnstile token
}

const ALLOWED_TOPICS = ["Investment", "Podcast", "Press", "Personal", "Other"];

const JSON_HEADERS = { "Content-Type": "application/json; charset=utf-8" };

function json(body: unknown, init: ResponseInit = {}) {
  return new Response(JSON.stringify(body), {
    ...init,
    headers: { ...JSON_HEADERS, ...(init.headers || {}) },
  });
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function verifyTurnstile(
  token: string,
  secret: string,
  remoteIp: string | null,
): Promise<boolean> {
  const form = new FormData();
  form.append("secret", secret);
  form.append("response", token);
  if (remoteIp) form.append("remoteip", remoteIp);

  try {
    const r = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      { method: "POST", body: form },
    );
    const data = (await r.json()) as { success?: boolean };
    return !!data.success;
  } catch {
    return false;
  }
}

async function sendViaResend(
  apiKey: string,
  from: string,
  to: string,
  replyTo: string,
  subject: string,
  text: string,
  html: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: replyTo,
        subject,
        text,
        html,
      }),
    });
    if (r.ok) return { ok: true };
    const errBody = await r.text();
    return { ok: false, error: `resend ${r.status}: ${errBody.slice(0, 300)}` };
  } catch (e) {
    return { ok: false, error: `resend network error: ${(e as Error).message}` };
  }
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const missing: string[] = [];
  if (!env.TURNSTILE_SECRET_KEY) missing.push("TURNSTILE_SECRET_KEY");
  if (!env.RESEND_API_KEY)       missing.push("RESEND_API_KEY");
  if (!env.CONTACT_TO_EMAIL)     missing.push("CONTACT_TO_EMAIL");
  if (!env.CONTACT_FROM_EMAIL)   missing.push("CONTACT_FROM_EMAIL");
  if (missing.length) {
    console.error("contact: missing env vars:", missing.join(", "));
    return json(
      { ok: false, error: "Contact form is not yet configured. Please email directly." },
      { status: 503 },
    );
  }

  let body: ContactBody;
  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Name goes into the email subject, so drop control characters (incl. CR/LF).
  const name    = (body.name    || "").toString().replace(/[\u0000-\u001F\u007F]+/g, " ").trim().slice(0, 120);
  const email   = (body.email   || "").toString().trim().slice(0, 200);
  const topicIn = (body.topic   || "").toString().trim().slice(0, 40);
  const topic   = ALLOWED_TOPICS.includes(topicIn) ? topicIn : "Other";
  const message = (body.message || "").toString().trim().slice(0, 5000);
  const trap    = (body.website || "").toString();
  const token   = (body.token   || "").toString();

  // Honeypot — bots fill every field; real humans never see this
  if (trap) {
    return json({ ok: true });
  }

  if (!name || !email || !message) {
    return json({ ok: false, error: "Please fill in all fields." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: "That email address doesn't look valid." }, { status: 400 });
  }
  if (!token) {
    return json({ ok: false, error: "Please complete the human verification check." }, { status: 400 });
  }

  const ip = request.headers.get("CF-Connecting-IP");
  const ok = await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY, ip);
  if (!ok) {
    return json({ ok: false, error: "Human verification failed. Please try again." }, { status: 403 });
  }

  const subject = `[yoavlurie.com · ${topic}] ${name}`;
  const textBody =
`New message from yoavlurie.com contact form

Topic: ${topic}
From:  ${name} <${email}>
IP:    ${ip || "unknown"}

${message}
`;
  const htmlBody = `
<div style="font-family:-apple-system,Inter,Segoe UI,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:#1A1A1A">
  <p style="margin:0 0 16px;color:#5A5A5A;font-size:12px;letter-spacing:.15em;text-transform:uppercase">yoavlurie.com · contact form · ${escapeHtml(topic)}</p>
  <p style="margin:0 0 8px"><strong>${escapeHtml(name)}</strong> &lt;<a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>&gt;</p>
  <p style="margin:0 0 24px;color:#5A5A5A;font-size:13px">IP ${escapeHtml(ip || "unknown")}</p>
  <hr style="border:0;border-top:1px solid #D4D4D8;margin:0 0 24px" />
  <div style="white-space:pre-wrap">${escapeHtml(message)}</div>
</div>`;

  const result = await sendViaResend(
    env.RESEND_API_KEY,
    env.CONTACT_FROM_EMAIL,
    env.CONTACT_TO_EMAIL,
    email,
    subject,
    textBody,
    htmlBody,
  );

  if (!result.ok) {
    console.error("contact: send failed:", result.error);
    return json(
      { ok: false, error: "Could not send your message right now. Please try again shortly." },
      { status: 502 },
    );
  }

  return json({ ok: true });
};

export const onRequest: PagesFunction = async () => {
  return json({ ok: false, error: "Method not allowed." }, { status: 405 });
};
