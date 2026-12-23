# Owner approvals and missing information

Items the website deliberately does **not** state because they were not confirmed. Nothing below is published as fact.

| # | Item | Current site behaviour | What is needed |
|---|------|------------------------|----------------|
| 1 | Product prices | **HS Hand Wash: Rs. 320 per 500 ml bottle (owner-confirmed 22 Dec 2026, applied to all 5 colours). HS Dish Wash Lemon: Rs. 180 per 250 ml bottle (owner-confirmed 23 Dec 2026).** Offer data is in the product structured data. | Prices for future products. Add `pricePKR` in `src/data/products.ts` |
| 2 | Product sizes | Hand Wash: 500 ml (owner-confirmed 22 Dec 2026). Dish Wash: 250 ml (owner-confirmed 23 Dec 2026). **Conflict:** the Dish Wash product photo on the site still shows the pack text "Net Wt. 500ml" | Provide a photo of the real 250 ml pack (or approve cropping/replacing the current image) so the picture matches the stated size. Also confirm the label should read "Net Vol." for a liquid |
| 3 | Fragrance names / ingredients / directions / warnings | Not shown; page says they will be added once confirmed | Written product information |
| 4 | **Toilet cleaner images show Harpic branding** (Reckitt). | Product exists in data as `published: false`. Category shown as "Coming soon". Images are NOT in the public repo | Own-brand packaging images, or written authorization from the brand owner |
| 5 | Packaging text claims | The supplied images carry on-pack/graphic text such as "Protection", "Tough on Grease, Gentle on Hands", "Germ Protection", "Kills 99.9% Germs". The website copy does **not** repeat these. The graphics' badge areas were cropped out of the images | Test evidence/lab report for any germ-kill, antibacterial, dermatological ("gentle on hands") or performance claim before using it. Consider whether on-pack claims themselves need substantiation |
| 6 | Delivery areas, charges, times | Policy says these are confirmed on WhatsApp per order | Delivery coverage, charges, timings |
| 7 | Refund processing time, refund method, return shipping responsibility | Policy says confirmed on WhatsApp when approved | Decide and provide |
| 8 | Business address, business email, business hours | Not shown anywhere | Provide if you want them shown (also helps local SEO / Google Business Profile) |
| 9 | Legal review of Terms, Refund, Privacy, Shipping | Pages show a "Pending final review" notice | Lawyer/owner approval, then set `policyReviewPending: false` in `src/data/site.ts` |
| 10 | AI-training crawlers | robots.txt blocks training-only bots (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot, Bytespider); allows search/retrieval bots | Confirm this is your preference |
| 11 | Hosting | Site is built to run on GitHub Pages as you requested. See the policy risk in `DEPLOYMENT_GUIDE.md` | Decide whether to stay on GitHub Pages or move to Cloudflare Pages (no code change needed) |
| 12 | Brand line | "H for Hand, S for Secure" is used as the brand tagline because it appears in your supplied artwork | Confirm you want it public |
| 13 | Logo | Cropped from your supplied artwork (transparent background, original pixels). It is ~700 px wide | Provide a vector/high-resolution logo for sharper results |
| 14 | Urdu translation (`/ur/` pages) | All pages, policies, FAQ, product copy and WhatsApp messages have an Urdu version, written by the assistant | Have a native Urdu speaker (ideally also the legal reviewer for the 4 policies) proofread. Edit Urdu text in `src/pages/ur/`, `src/i18n/ui.ts`, `src/data/faq.ts` (HOME_FAQ_UR) and the `ur:` blocks in `src/data/products.ts` |
