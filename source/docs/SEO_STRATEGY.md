# SEO and AI-search (AEO/GEO) strategy

No keyword volumes, difficulty scores, rankings or traffic numbers are claimed: none were measured. Rankings are not guaranteed.

## Implemented
- Static HTML for every page (content is in the delivered HTML; JS is only for filtering, bag, forms and effects).
- Unique `<title>` and meta description per page, canonical URLs (trailing-slash, `https://hshygiene.com`), Open Graph + Twitter cards, `index, follow` (404 is `noindex`).
- One H1 per page with H2/H3 hierarchy, semantic landmarks, breadcrumbs (visible + `BreadcrumbList`).
- JSON-LD: `Organization` (+`ContactPoint`), `WebSite`, `WebPage`, `Product` (name, description, images, brand, category — **no** price/availability/ratings because none exist), `FAQPage` (home + category pages, matches visible FAQ), `CollectionPage/ItemList`, `AboutPage`, `ContactPage`.
- `/sitemap.xml` (generated from product data), `/robots.txt`, `llms.txt` (experimental, optional — not a ranking factor).
- Crawlable category URLs: `/shop/hand-wash/`, `/shop/dish-wash/`, product URLs `/products/<slug>/`, `/wholesale/`.
- Images: AVIF with WebP fallback, responsive `srcset`, explicit dimensions (no layout shift), lazy-loading below the fold, hero preloaded via `fetchpriority=high`; self-hosted variable font.
- Descriptive alt text; no hidden text, no cloaking.

## robots.txt policy
Allowed: Googlebot, Bingbot and all normal crawlers; AI **search/retrieval** agents OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User.
Blocked by default (training-only): GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot, Bytespider. This does not opt you into model training. Change in `public/robots.txt` if your preference differs. Token names/behaviour should be re-checked against each vendor's current documentation (could not be re-verified from this environment); robots.txt is advisory.

## Content plan (helpful, non-claim content to add next)
- "How to order from HS Hygiene" and "How to request a refund" guides (already partly in policies/FAQ).
- Product pages: add confirmed directions, ingredients, safety/storage, sizes, price when available.
- Informational articles (once facts are confirmed): hand-washing basics, choosing a dishwashing liquid, storing household cleaners safely, buying cleaning products in bulk for shops/offices in Karachi.
- Local: confirmed address/service area → Google Business Profile, consistent name/phone, `LocalBusiness` schema.
- Reviews: only real customer reviews with permission; add `AggregateRating` only then.

## Verification status
Search Console / Bing verification, sitemap submission and IndexNow are **not done** (need your accounts). Steps are in `DEPLOYMENT_GUIDE.md`.
