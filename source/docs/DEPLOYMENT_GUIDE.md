# Deployment guide (GitHub Pages, as requested)

Repository: https://github.com/sohailmemon271/hshygiene · Domain: hshygiene.com (already connected; `CNAME` file preserved).
DNS is **not** touched by this project.

## Repo layout used for GitHub Pages
```
/                      <- built website (what Pages serves): index.html, shop/, products/, _astro/, 404.html,
                          robots.txt, sitemap.xml, llms.txt, CNAME, .nojekyll
/source/               <- Astro source project + docs (not part of the site)
```
Pages must be set to: **Settings → Pages → Deploy from a branch → main → / (root)**.
`.nojekyll` is required (it lets the `_astro/` folder be served).

## Update workflow
1. In `source/`: `npm install` (first time), edit, `npm run build`.
2. Run `npm run export` — this copies `dist/` over the repo root (keeping `source/`, `.git`, `CNAME`, `README.md`).
3. Commit and push. Pages publishes in about a minute.

## No-terminal option
Upload the contents of `hshygiene-site-ready.zip` to the repo root through GitHub → Add file → Upload files (up to 100 files per upload; the site is ~70 files). Upload `source/` separately if you want the source in the repo.

## After it is live — manual steps (NOT done by me)
- Tick **Enforce HTTPS** in Settings → Pages.
- **Google Search Console**: add property `https://hshygiene.com` (DNS TXT or HTML-tag method) → Sitemaps → submit `https://hshygiene.com/sitemap.xml`.
- **Bing Webmaster Tools**: add the site (or import from Search Console) → submit the same sitemap.
- IndexNow (optional): generate a key, upload `<key>.txt` to the root, then ping `https://api.indexnow.org/indexnow?url=<page>&key=<key>`. Not activated (needs your key).
- Google Business Profile (needs an address/service area you confirm) helps local SEO.

## GitHub Pages policy — please read
GitHub's Pages terms say Pages may not be used as a *free web hosting service to run your online business, e-commerce site, or any other website that is primarily directed at facilitating commercial transactions*. This site has no checkout or payments and only prepares WhatsApp inquiries, but it is a product catalogue for a business, so GitHub could consider it commercial. I could not re-verify the live wording from this environment — check https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits yourself. Keeping the site small (limits: 1 GB site, 100 GB/month bandwidth soft limits) also matters.
**Safe fallback:** the project is plain static files, so moving to Cloudflare Pages (free) needs no code change: build command `npm run build`, output `dist`, root directory `source` (or the repo root with `source` as the project path). Moving the domain would then need DNS changes — only do that when you decide to.

## Headers / redirects
GitHub Pages cannot set custom HTTP headers or `_redirects`. Redirects for `www` are handled by GitHub when the apex is the custom domain. If you move to Cloudflare Pages, add `_headers` / `_redirects` then. If Cloudflare proxies the domain later, make sure *Bot Fight Mode / AI Crawl Control* does not block Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot, PerplexityBot.
