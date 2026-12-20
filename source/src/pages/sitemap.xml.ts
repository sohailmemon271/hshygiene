import type { APIRoute } from 'astro';
import { publishedProducts, liveCategories } from '../data/products';

const SITE = 'https://hshygiene.com';
export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const pages: [string, string, string][] = [
    ['/', '1.0', 'weekly'], ['/shop/', '0.9', 'weekly'],
    ...liveCategories().map((c): [string, string, string] => [`/shop/${c.slug}/`, '0.8', 'weekly']),
    ...publishedProducts().map((p): [string, string, string] => [`/products/${p.slug}/`, '0.8', 'monthly']),
    ['/wholesale/', '0.7', 'monthly'], ['/about/', '0.6', 'monthly'], ['/contact/', '0.6', 'monthly'],
    ['/refund-policy/', '0.4', 'yearly'], ['/shipping-policy/', '0.4', 'yearly'], ['/privacy-policy/', '0.3', 'yearly'], ['/terms-and-conditions/', '0.3', 'yearly'],
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map(([p, pr, cf]) => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod><changefreq>${cf}</changefreq><priority>${pr}</priority></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
