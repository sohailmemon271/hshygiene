# Testing report (19 Dec 2026)

Environment: local production build (`astro build`, 14 pages) served over HTTP, Chromium via Playwright, Lighthouse 12 (simulated mobile). Results are **measured locally** and are not a guarantee for the live site — re-test with PageSpeed Insights after deployment.

| Check | Result |
|---|---|
| Production build | Passed, 14 pages, 70 files, ~3.4 MB |
| Internal links / assets (all `href`/`src` in every built page) | 0 broken |
| Layout at 360, 390, 768, 1024, 1440 px | No horizontal overflow on home, shop, both product pages, contact, about, wholesale, refund policy |
| Browser console / JS errors | None (the only 404 logged was the deliberate test of a non-existent URL) |
| Product page: variant select, quantity, WhatsApp link | Works; message contains product, variant, quantity and product URL |
| Bag: add from two products, badge count, persists after reload, prefilled WhatsApp message with name/area | Works (count 4 persisted) |
| Shop filter and search | Category filter → "1 product"; search with no match shows empty state |
| Contact form (refund type) | Conditional fields show; submit opens a WhatsApp link (`wa.me` is blocked inside the test sandbox, so the final WhatsApp page could not be loaded here) |
| Lighthouse (home) | Performance 99, Accessibility 100, Best Practices 96, SEO 100; LCP 2.0 s, CLS 0.008, TBT 20 ms |
| Lighthouse (product page) | Performance 99, Accessibility 100, Best Practices 96, SEO 100; LCP 2.1 s, CLS 0.004, TBT 0 ms |
| Structured data | Generated and inspected as JSON; **not** yet run through Google's Rich Results Test / Schema validator (needs the live URL) |
| Sitemap / robots / llms.txt | Present in build output |

Not tested / limits: real devices, iOS Safari, Windows high-contrast, screen-reader walkthrough, slow-3G throttled field data, live GitHub Pages behaviour (HTTPS, custom 404 serving), WhatsApp delivery.
