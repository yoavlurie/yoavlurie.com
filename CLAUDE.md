# yoavlurie.com

Yoav Lurie's personal site. One static page, no build step. `.github/workflows/deploy.yml` publishes it to the Cloudflare Pages project `yoavlurie-com` on every push to `main`. See `README.md` for file layout, env vars and deployment.

## Rules for changes

- **Design is fixed.** Colors, type and spacing mirror impactedge.com. Make content changes inside the existing patterns (`.links-list`, `.lab-card`, `.label-caps` headings). Don't restyle or re-space unless Yoav asks for it.
- **Don't invent facts.** No projects, roles, dates or numbers beyond what Yoav has supplied. Use his wording verbatim when he gives quoted copy.
- **Bio facts already settled** (commit c58b1aa): Simple Energy was co-founded in 2010 with Justin Segall; the $1.5B figure belongs to the 2021 Uplight exit; Uplight's 2026 acquisition came after his involvement; Duke AB in Public Policy Studies, 2005. The page leads with present roles (Momentum Optics, Impact Edge), history second.
- **Summary lives in three places**: `<meta name="description">`, `og:description`, `twitter:description`. Keep them identical. The visible two-paragraph bio is separate copy supplied by Yoav; keep it verbatim.
- **Kesem**: Yoav co-created its second chapter (at Duke). Never say he founded Kesem.
- **JSON-LD**: never change the Person `@id` (`https://yoavlurie.com/#person`). When a new profile link is added to the page, add it to `sameAs`.
- **`/gregveis/`** is a takedown notice at Greg's request. Leave it as is and keep it noindex.
- **No third-party requests on first load.** Fonts are self-hosted; Turnstile loads lazily near the contact form.

## Deploying

- **Change the site by pull request to `main`.** Don't push to `main` directly or upload to Cloudflare by hand. Check for open pull requests first, so two sessions don't do the same work.
- **`yoavlurie-com` is the only project that serves yoavlurie.com.** The `gregveis` project is also connected to this repo but serves only gregveis.com. Its builds and checks say nothing about this site.
- **Merged isn't live.** Before saying a change is live, check the deploy workflow run and yoavlurie.com itself.

## Checking work

`python3 -m http.server 8000` and look at the page at desktop and 390px widths. The contact form needs the Pages runtime (`npx wrangler pages dev .`) plus the env vars in the README; Turnstile blocks automated submissions, so end-to-end delivery has to be confirmed by a real submission.
