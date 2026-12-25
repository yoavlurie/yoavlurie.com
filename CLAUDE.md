# yoavlurie.com

Yoav Lurie's personal site. One static page, no build step, deployed by Cloudflare Pages on every push to `main`. See `README.md` for file layout, env vars and deployment.

## Rules for changes

- **Design is fixed.** Colors, type and spacing mirror impactedge.com. Make content changes inside the existing patterns (`.links-list`, `.lab-card`, `.label-caps` headings). Don't restyle or re-space unless Yoav asks for it.
- **Don't invent facts.** No projects, roles, dates or numbers beyond what Yoav has supplied. Use his wording verbatim when he gives quoted copy.
- **Bio facts already settled** (commit c58b1aa): Simple Energy was co-founded in 2010 with Justin Segall; the $1.5B figure belongs to the 2021 Uplight exit; Uplight's 2026 acquisition came after his involvement; Duke AB in Public Policy Studies, 2005. The page leads with present roles (Momentum Optics, Impact Edge), history second.
- **Short bio lives in four places**: the paragraph under the name, `<meta name="description">`, `og:description`, `twitter:description`. Keep them identical.
- **JSON-LD**: never change the Person `@id` (`https://yoavlurie.com/#person`). When a new profile link is added to the page, add it to `sameAs`.
- **`/gregveis/`** is a takedown notice at Greg's request. Leave it as is and keep it noindex.
- **No third-party requests on first load.** Fonts are self-hosted; Turnstile loads lazily near the contact form.

## Checking work

`python3 -m http.server 8000` and look at the page at desktop and 390px widths. The contact form needs the Pages runtime (`npx wrangler pages dev .`) plus the env vars in the README; Turnstile blocks automated submissions, so end-to-end delivery has to be confirmed by a real submission.
