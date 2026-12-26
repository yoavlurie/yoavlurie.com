# yoavlurie.com

Yoav Lurie's personal hub. Single-page static site. Sibling to [impactedge.com](https://impactedge.com) — same design system, different content.

- Pure HTML + CSS + vanilla JS. No build step.
- Hosted on **Cloudflare Pages** (project `yoavlurie-com`), published by GitHub Actions on every push to `main`.
- Contact form is a **Cloudflare Pages Function** (`/functions/api/contact.ts`) protected by Cloudflare Turnstile and delivered via Resend.

## File structure

```
/index.html                 — the entire site
/404.html                   — not-found page
/assets/Yoav-photo.webp     — hero photo as shown on the page
/assets/Yoav-photo.png      — hero photo original (referenced by the JSON-LD)
/assets/og-image.jpg        — 1200×630 link-preview card
/assets/fonts/*.woff2       — self-hosted EB Garamond + Inter
/assets/favicon*.png        — favicons
/assets/favicon.ico
/functions/api/contact.ts   — contact form handler (Pages Function)
/gregveis/index.html        — takedown notice (noindex)
/_headers                   — Cloudflare Pages response headers
/robots.txt, /sitemap.xml
/CNAME                      — yoavlurie.com (documentation only)
/.github/workflows/deploy.yml — publishes the site on push to main
```

## Editing content

All content lives inline in `index.html`, with section comments marking each block.

| Section          | Where to edit                                     |
| ---------------- | -------------------------------------------------- |
| Hero / bio       | `<!-- 1. HERO -->`                                 |
| Elsewhere links  | `<!-- 2. ELSEWHERE -->`                            |
| Leadership       | `<!-- 3. LEADERSHIP -->`                           |
| Governance, prior boards | `<!-- 4. GOVERNANCE / BOARD & COMMUNITY -->` |
| **Labs cards**   | `<!-- 5. LABS -->` — duplicate a `<li class="lab-card">` block to add another |
| Contact form     | `<!-- 6. CONTACT -->` (form recipient is set via env vars, not in HTML) |
| Footer / recognition / socials | `<!-- 7. FOOTER -->`                 |

The one-sentence summary in `<head>` appears three times: meta description, `og:description` and `twitter:description`. Change all three together. The visible bio is longer and separate, but must not contradict it.

### Labs cards

Each card is a `<li class="lab-card">` with three editable parts:

```html
<li class="lab-card">
  <!-- For a clickable project, swap <span> for:
       <a class="lab-name ext" href="https://example.com" target="_blank" rel="noopener"> -->
  <span class="lab-name">Project name</span>
  <p class="lab-desc">One-line description.</p>
  <!-- Optional pill. Remove the line if no status applies. -->
  <span class="lab-tag">In Development</span>
</li>
```

Valid status pill values are anything you want — common ones: `In Development`, `Shipped`, `Experiment`, `Private Beta`.

### Updating the hero photo

The page shows `assets/Yoav-photo.webp`; `assets/Yoav-photo.png` is the original and is what the JSON-LD `image` points to. To replace the photo:

1. Save the new original as `assets/Yoav-photo.png`, portrait 3:4, ideally 1200×1600.
2. Export a WebP copy to `assets/Yoav-photo.webp` at about 840×1120 (2× the 420px display width).
3. Update the `width` / `height` attributes on the `<img>` in `index.html` to the WebP's pixel size.
4. Regenerate `assets/og-image.jpg` (1200×630: photo on the left, name and tagline on the right, same fonts and colors as the site).

The current photo is only 384×512, so it is slightly soft on high-density screens.

## Contact form

The form posts JSON to `/api/contact`, which is handled by `functions/api/contact.ts`. The flow:

1. Validate fields.
2. Verify the Cloudflare Turnstile token server-side.
3. Send the message via Resend to `CONTACT_TO_EMAIL`.

### Required environment variables

These are set on the `yoavlurie-com` Pages project (**Settings → Environment variables**, Production). Deploys don't touch them:

| Variable                | Type   | Value                                          |
| ----------------------- | ------ | ---------------------------------------------- |
| `TURNSTILE_SECRET_KEY`  | Secret | From Cloudflare → Turnstile → widget settings  |
| `RESEND_API_KEY`        | Secret | From resend.com → API Keys                     |
| `CONTACT_TO_EMAIL`      | Plain  | `yoavlurie@gmail.com`                          |
| `CONTACT_FROM_EMAIL`    | Plain  | A verified Resend sender, e.g. `hello@yoavlurie.com` |

### Turnstile site key

The **site key** is public and lives in `index.html` on the `.cf-turnstile` div:

```html
<div class="turnstile-slot cf-turnstile" data-sitekey="…" …></div>
```

The Turnstile script is not in the HTML. The inline script at the bottom of `index.html` loads it when the form nears the viewport or gets focus.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which uploads the site to the Cloudflare Pages project **`yoavlurie-com`** and then checks that yoavlurie.com serves the new `index.html`. To redeploy without a change, run the workflow by hand from the repo's **Actions** tab.

`yoavlurie-com` is a direct-upload project. Cloudflare can't connect it to Git, so nothing publishes the site except this workflow or a manual upload. `README.md`, `CLAUDE.md`, `CNAME` and the dotfiles are not published.

The workflow needs two repository secrets (**GitHub → Settings → Secrets and variables → Actions**):

| Secret                  | Value                                                        |
| ----------------------- | ------------------------------------------------------------ |
| `CLOUDFLARE_API_TOKEN`  | Cloudflare API token with only *Account → Cloudflare Pages → Edit* |
| `CLOUDFLARE_ACCOUNT_ID` | The Cloudflare account ID                                    |

There are no preview URLs for branches or pull requests. Preview locally instead.

### The `gregveis` project

A second Pages project, `gregveis`, serves gregveis.com. It is connected to this repo and publishes only the `gregveis/` folder. Its automatic builds are switched off, so changes to that folder don't reach gregveis.com by themselves. A "Cloudflare Pages" check from `gregveis` says nothing about yoavlurie.com.

## Local preview

No build step. To preview locally:

```bash
# Any static server works:
python3 -m http.server 8000
# or:
npx serve .
```

The contact form needs the Cloudflare Pages runtime to handle `/api/contact`. To test the Function locally, use Wrangler:

```bash
npx wrangler pages dev .
```
