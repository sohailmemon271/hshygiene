# HS Hygiene website

Static website for **hshygiene.com** (HS Hygiene, Karachi, Pakistan) built with [Astro](https://astro.build). Catalogue + WhatsApp ordering; no backend, database or paid service.

## Quick start
```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs dist/
npm run export     # copy dist/ into the repo root for GitHub Pages
```

## Structure
- `src/data/site.ts` business details · `src/data/products.ts` **products (edit here)** · `src/data/faq.ts`
- `src/pages/` routes · `src/layouts/` · `src/components/` · `src/scripts/` (bag, shop filter, forms) · `src/styles/global.css`
- `public/` robots.txt, llms.txt, CNAME, favicons, OG image
- `docs/` COMPETITOR_ANALYSIS · SEO_STRATEGY · KEYWORD_MAPPING · DEPLOYMENT_GUIDE · PRODUCT_MANAGEMENT_GUIDE · TESTING_REPORT · **OWNER_APPROVALS**

## Languages
English at `/` and Urdu (RTL, Noto Nastaliq) at `/ur/`. Every English page has an Urdu twin; `hreflang` tags and the sitemap link them. Add a product in `products.ts` with an `ur:` block to get its Urdu page automatically. UI strings: `src/i18n/ui.ts`; Urdu pages: `src/pages/ur/`.

## Principles
No invented prices, claims, addresses, reviews or certifications. Policies are drafts pending owner/legal review. Never commit secrets or customer data.
