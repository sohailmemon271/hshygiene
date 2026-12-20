# Product management guide

All products live in **`src/data/products.ts`**. No page code needs to change.

## Add a product
1. Put the photo(s) in `src/assets/products/` (JPG/PNG/WebP; originals are fine, the build creates AVIF/WebP sizes).
2. In `products.ts` import the image, then add an object to `PRODUCTS`:
```ts
import newImg from '../assets/products/my-new-product.jpg';
{
  slug: 'hs-floor-cleaner',            // becomes /products/hs-floor-cleaner/
  name: 'HS Floor Cleaner',
  category: 'hand-wash' | 'dish-wash' | 'toilet-cleaner',   // add a new category in CATEGORIES if needed
  summary: 'One short line.',
  description: ['Paragraph 1', 'Paragraph 2'],
  variants: [{ id: 'standard', label: 'Standard' }],        // several variants => choose-variant buttons
  size: '1 L',                         // only if confirmed
  images: [{ src: newImg, alt: 'Describe the real pack' }],
  featured: true,                      // show on the home page
  pricePKR: 450,                       // optional; omit to show "Request price on WhatsApp"
  published: true,
  seoTitle: '… | HS Hygiene', seoDescription: '≈150 characters',
  specs: [{ label: 'Pack size', value: '1 L' }],
}
```
3. `npm run build`. The product page, shop card, category page, sitemap entry, JSON-LD and WhatsApp/bag support are generated automatically.

## New category
Add an entry to `CATEGORIES` (slug, name, h1, intro, SEO fields). It appears once it has a published product.

## Rules
- Only add facts you can prove (size, ingredients, directions). No fake prices, discounts or stock claims.
- Do not publish germ-kill / antibacterial / dermatological claims without evidence.
- Do not publish images that show another company's brand unless authorized.
- Image tips: aim for ~1200 px wide, show the real pack. Keep file names lowercase-with-dashes.

## Publish the toilet cleaner later
In `products.ts` find `hs-toilet-cleaner`, add approved own-brand image(s) to `images`, update description/specs, set `published: true`. The "Coming soon" card turns into a normal category automatically.
