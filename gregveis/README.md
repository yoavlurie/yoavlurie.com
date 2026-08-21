# GregVeis.com — "Greg Veis, man of the people"

An affectionate, unofficial single-page tribute site. Pure HTML + CSS, no build step,
newspaper-front-page design. Lives in this repo under `/gregveis` so it can deploy as
its own Cloudflare Pages project without a separate repository.

## Deploying to Cloudflare Pages

1. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**
   and select this repo (`yoavlurie/yoavlurie.com`).
2. Configure the project:
   - **Project name:** `gregveis`
   - **Production branch:** `main`
   - **Build command:** *(leave blank)*
   - **Build output directory:** `gregveis`
3. Deploy, then under **Custom domains** add `gregveis.com` (and `www.gregveis.com`).
   If the domain isn't in the Cloudflare account yet, add the zone first (or point the
   registrar's nameservers at Cloudflare).

The existing `yoavlurie.com` Pages project is unaffected — it serves from the repo
root; this project serves only the `gregveis/` directory.

## Editing

Everything is inline in `index.html`, organized by comment blocks:
masthead, lead story, timeline, pull quote, vox populi, facts, socials, footer.
