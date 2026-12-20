/**
 * PRODUCT CATALOGUE — add or edit products here. See docs/PRODUCT_MANAGEMENT_GUIDE.md.
 * Only put details the owner has confirmed. Leave price out until confirmed.
 */
import type { ImageMetadata } from 'astro';
import hwRange from '../assets/products/hand-wash-colour-range.jpg';
import hwBlueOrange from '../assets/products/hand-wash-blue-orange.jpg';
import dwBottle from '../assets/products/dish-wash-lemon.jpg';
import dwDetail from '../assets/products/dish-wash-lemon-detail.jpg';

export type CategorySlug = 'hand-wash' | 'dish-wash' | 'toilet-cleaner';

export interface Variant { id: string; label: string; swatch?: string }
export interface ProductImage { src: ImageMetadata; alt: string }
export interface Product {
  slug: string;
  name: string;
  category: CategorySlug;
  summary: string;
  description: string[];
  variants: Variant[];
  /** Pack size only if confirmed. */
  size?: string;
  sizeNote?: string;
  images: ProductImage[];
  featured?: boolean;
  /** Optional price in PKR. Leave undefined => "Request price on WhatsApp". */
  pricePKR?: number;
  /** false = not built into the site (draft / awaiting approval). */
  published: boolean;
  seoTitle: string;
  seoDescription: string;
  specs?: { label: string; value: string }[];
}

export interface Category {
  slug: CategorySlug;
  name: string;
  h1: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  comingSoon?: boolean;
  blurb: string;
}

export const CATEGORIES: Category[] = [
  {
    slug: 'hand-wash',
    name: 'Hand Wash',
    h1: 'Liquid Hand Wash in Karachi, Pakistan',
    blurb: 'Pump-bottle liquid hand wash in five colour variants.',
    intro:
      'HS Hand Wash comes in a pump-dispenser bottle and is available in five colour variants. Browse the range below, pick your colour and send your order inquiry on WhatsApp.',
    seoTitle: 'Liquid Hand Wash in Karachi | HS Hand Wash – HS Hygiene',
    seoDescription:
      'Browse HS Hand Wash by HS Hygiene: pump-bottle liquid hand wash in blue, orange, transparent, purple and pink. Request prices and order on WhatsApp in Karachi, Pakistan.',
  },
  {
    slug: 'dish-wash',
    name: 'Dish Wash',
    h1: 'Dishwashing Liquid in Karachi, Pakistan',
    blurb: 'Lemon dishwashing liquid for everyday kitchen use.',
    intro:
      'HS Dish Wash is a lemon-variant dishwashing liquid for everyday kitchen use. View the product, check the pack and send your order inquiry on WhatsApp.',
    seoTitle: 'Dishwashing Liquid in Karachi | HS Dish Wash Lemon – HS Hygiene',
    seoDescription:
      'HS Dish Wash lemon dishwashing liquid by HS Hygiene. See the product, request the price and order on WhatsApp in Karachi, Pakistan. Bulk inquiries welcome.',
  },
  {
    slug: 'toilet-cleaner',
    name: 'Toilet Cleaner',
    h1: 'Toilet Cleaner',
    blurb: 'Coming soon. Ask us on WhatsApp.',
    comingSoon: true,
    intro: 'Toilet cleaner is coming soon. Ask us on WhatsApp for updates.',
    seoTitle: 'Toilet Cleaner – HS Hygiene',
    seoDescription: 'Toilet cleaner from HS Hygiene is coming soon.',
  },
];

export const PRODUCTS: Product[] = [
  {
    slug: 'hs-hand-wash',
    name: 'HS Hand Wash',
    category: 'hand-wash',
    summary: 'Liquid hand wash in a pump-dispenser bottle. Five colour variants.',
    description: [
      'HS Hand Wash is a liquid hand wash supplied in a pump-dispenser bottle carrying the HS logo.',
      'It is available in five colour variants: Blue, Orange, Transparent, Purple and Pink.',
      'Ask us on WhatsApp for current pack sizes, fragrance details and prices.',
    ],
    variants: [
      { id: 'blue', label: 'Blue', swatch: '#1f5fe0' },
      { id: 'orange', label: 'Orange', swatch: '#f08a1c' },
      { id: 'transparent', label: 'Transparent', swatch: '#e6f1f6' },
      { id: 'purple', label: 'Purple', swatch: '#7b2fd0' },
      { id: 'pink', label: 'Pink', swatch: '#e83fa0' },
    ],
    images: [
      { src: hwRange, alt: 'HS Hand Wash pump bottles in blue, orange, transparent, purple and pink' },
      { src: hwBlueOrange, alt: 'HS Hand Wash pump bottles in blue and orange' },
    ],
    featured: true,
    published: true,
    seoTitle: 'HS Hand Wash – Liquid Hand Wash in Karachi | HS Hygiene',
    seoDescription:
      'HS Hand Wash liquid hand wash in blue, orange, transparent, purple and pink pump bottles. Request price and order on WhatsApp in Karachi, Pakistan.',
    specs: [
      { label: 'Category', value: 'Liquid hand wash' },
      { label: 'Container', value: 'Pump-dispenser bottle' },
      { label: 'Colour variants', value: 'Blue, Orange, Transparent, Purple, Pink' },
      { label: 'Pack size', value: 'Ask on WhatsApp' },
      { label: 'Price', value: 'Request price on WhatsApp' },
    ],
  },
  {
    slug: 'hs-dish-wash-lemon',
    name: 'HS Dish Wash – Lemon',
    category: 'dish-wash',
    summary: 'Lemon-variant dishwashing liquid in a 500 ml squeeze bottle.',
    description: [
      'HS Dish Wash is a dishwashing liquid for everyday kitchen use, in the Lemon variant.',
      'The pack shown is a 500 ml squeeze bottle with a green cap and the HS Dish Wash label.',
      'Ask us on WhatsApp for current prices, availability and bulk quantities.',
    ],
    variants: [{ id: 'lemon', label: 'Lemon', swatch: '#f5d90a' }],
    size: '500 ml',
    sizeNote: 'Size as shown on the pack image.',
    images: [
      { src: dwBottle, alt: 'HS Dish Wash lemon dishwashing liquid 500 ml bottle with splashing water' },
      { src: dwDetail, alt: 'HS Dish Wash lemon bottle beside fresh lemons, plates and a glass' },
    ],
    featured: true,
    published: true,
    seoTitle: 'HS Dish Wash Lemon – Dishwashing Liquid in Karachi | HS Hygiene',
    seoDescription:
      'HS Dish Wash lemon dishwashing liquid, 500 ml pack. Request price and order on WhatsApp in Karachi, Pakistan. Bulk and wholesale inquiries welcome.',
    specs: [
      { label: 'Category', value: 'Dishwashing liquid' },
      { label: 'Variant', value: 'Lemon' },
      { label: 'Pack size', value: '500 ml (as shown on pack image)' },
      { label: 'Container', value: 'Squeeze bottle with green cap' },
      { label: 'Price', value: 'Request price on WhatsApp' },
    ],
  },
  // Toilet cleaner is prepared but NOT published: the supplied images show third-party
  // (Harpic) branding. Add own-brand images + owner approval, then set published: true.
  {
    slug: 'hs-toilet-cleaner',
    name: 'HS Toilet Cleaner',
    category: 'toilet-cleaner',
    summary: 'Toilet cleaner (awaiting owner-approved product images).',
    description: ['Details to be added once own-brand product images and information are confirmed.'],
    variants: [{ id: 'standard', label: 'Standard' }],
    images: [],
    published: false,
    seoTitle: 'HS Toilet Cleaner – HS Hygiene',
    seoDescription: 'HS Toilet Cleaner from HS Hygiene.',
  },
];

export const publishedProducts = () => PRODUCTS.filter((p) => p.published && p.images.length > 0);
export const productsIn = (c: CategorySlug) => publishedProducts().filter((p) => p.category === c);
export const liveCategories = () => CATEGORIES.filter((c) => productsIn(c.slug).length > 0);
export const categoryOf = (slug: CategorySlug) => CATEGORIES.find((c) => c.slug === slug)!;
export const priceLabel = (p: Product) =>
  p.pricePKR ? `Rs. ${p.pricePKR.toLocaleString('en-PK')}` : 'Request price on WhatsApp';
