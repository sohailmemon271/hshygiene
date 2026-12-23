/**
 * PRODUCT CATALOGUE — add or edit products here. See docs/PRODUCT_MANAGEMENT_GUIDE.md.
 * Only put details the owner has confirmed. Leave price out until confirmed.
 */
import type { ImageMetadata } from 'astro';
import hwRange from '../assets/products/hand-wash-colour-range.jpg';
import hwBlueOrange from '../assets/products/hand-wash-blue-orange.jpg';
import dwBottle from '../assets/products/dish-wash-lemon.jpg';
import dwDetail from '../assets/products/dish-wash-lemon-detail.jpg';

import type { Lang } from '../i18n/ui';

export type CategorySlug = 'hand-wash' | 'dish-wash' | 'toilet-cleaner';

export interface Variant { id: string; label: string; swatch?: string }
export interface ProductImage { src: ImageMetadata; alt: string }
/** Urdu copy for a product. Variant labels are keyed by variant id. */
export interface ProductUr {
  name: string;
  summary: string;
  description: string[];
  variants?: Record<string, string>;
  size?: string;
  sizeNote?: string;
  imageAlts?: string[];
  seoTitle: string;
  seoDescription: string;
  specs?: { label: string; value: string }[];
}
export interface CategoryUr {
  name: string;
  h1: string;
  intro: string;
  blurb: string;
  seoTitle: string;
  seoDescription: string;
}
export interface Product {
  /** Urdu translation (shown on /ur/ pages). Edit together with the English fields. */
  ur?: ProductUr;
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
  ur?: CategoryUr;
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
    ur: {
      name: 'ہینڈ واش',
      h1: 'کراچی، پاکستان میں لیکوئڈ ہینڈ واش',
      blurb: 'پمپ بوتل میں لیکوئڈ ہینڈ واش، پانچ رنگوں میں۔',
      intro:
        'HS Hand Wash پمپ ڈسپنسر بوتل میں آتا ہے اور پانچ رنگوں میں دستیاب ہے۔ نیچے پوری رینج دیکھیں، اپنا رنگ منتخب کریں اور واٹس ایپ پر اپنی آرڈر انکوائری بھیجیں۔',
      seoTitle: 'ہینڈ واش کراچی | HS Hand Wash لیکوئڈ ہینڈ واش – HS Hygiene',
      seoDescription:
        'HS Hygiene کا HS Hand Wash دیکھیں: نیلے، نارنجی، شفاف، جامنی اور گلابی رنگ کی پمپ بوتلوں میں لیکوئڈ ہینڈ واش۔ کراچی، پاکستان میں قیمت پوچھیں اور واٹس ایپ پر آرڈر کریں۔',
    },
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
    ur: {
      name: 'ڈش واش',
      h1: 'کراچی، پاکستان میں ڈش واش لیکوئڈ',
      blurb: 'روزمرہ باورچی خانے کے استعمال کے لیے لیمن (لیموں) ڈش واش لیکوئڈ۔',
      intro:
        'HS Dish Wash روزمرہ باورچی خانے کے استعمال کے لیے لیمن ویریئنٹ کا ڈش واش لیکوئڈ ہے۔ پروڈکٹ دیکھیں، پیک چیک کریں اور واٹس ایپ پر اپنی آرڈر انکوائری بھیجیں۔',
      seoTitle: 'ڈش واش لیکوئڈ کراچی | HS Dish Wash لیمن – HS Hygiene',
      seoDescription:
        'HS Hygiene کا HS Dish Wash لیمن ڈش واش لیکوئڈ۔ پروڈکٹ دیکھیں، قیمت پوچھیں اور کراچی، پاکستان میں واٹس ایپ پر آرڈر کریں۔ تھوک اور بلک انکوائری کا خیرمقدم ہے۔',
    },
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
    ur: {
      name: 'ٹوائلٹ کلینر',
      h1: 'ٹوائلٹ کلینر',
      blurb: 'جلد آ رہا ہے۔ واٹس ایپ پر پوچھیں۔',
      intro: 'ٹوائلٹ کلینر جلد آ رہا ہے۔ تازہ اطلاع کے لیے واٹس ایپ پر پوچھیں۔',
      seoTitle: 'ٹوائلٹ کلینر – HS Hygiene',
      seoDescription: 'HS Hygiene کا ٹوائلٹ کلینر جلد آ رہا ہے۔',
    },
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
      'Each bottle is 500 ml and costs Rs. 320. Ask us on WhatsApp for fragrance details, availability and bulk quantities.',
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
    size: '500 ml',
    pricePKR: 320,
    featured: true,
    published: true,
    seoTitle: 'HS Hand Wash – Liquid Hand Wash in Karachi | HS Hygiene',
    seoDescription:
      'HS Hand Wash 500 ml liquid hand wash in blue, orange, transparent, purple and pink pump bottles. Rs. 320. Order on WhatsApp in Karachi, Pakistan.',
    specs: [
      { label: 'Category', value: 'Liquid hand wash' },
      { label: 'Container', value: 'Pump-dispenser bottle' },
      { label: 'Colour variants', value: 'Blue, Orange, Transparent, Purple, Pink' },
      { label: 'Pack size', value: '500 ml' },
      { label: 'Price', value: 'Rs. 320 per 500 ml bottle' },
    ],
    ur: {
      name: 'ایچ ایس ہینڈ واش',
      summary: 'پمپ ڈسپنسر بوتل میں لیکوئڈ ہینڈ واش۔ پانچ رنگوں میں دستیاب۔',
      description: [
        'HS Hand Wash ایک لیکوئڈ ہینڈ واش ہے جو HS لوگو والی پمپ ڈسپنسر بوتل میں فراہم کیا جاتا ہے۔',
        'یہ پانچ رنگوں میں دستیاب ہے: نیلا، نارنجی، شفاف، جامنی اور گلابی۔',
        'ہر بوتل 500 ملی لیٹر کی ہے اور اس کی قیمت Rs. 320 ہے۔ خوشبو کی تفصیل، دستیابی اور تھوک مقدار کے لیے ہم سے واٹس ایپ پر پوچھیں۔',
      ],
      size: '500 ملی لیٹر',
      variants: { blue: 'نیلا', orange: 'نارنجی', transparent: 'شفاف', purple: 'جامنی', pink: 'گلابی' },
      imageAlts: [
        'نیلے، نارنجی، شفاف، جامنی اور گلابی رنگ کی HS Hand Wash پمپ بوتلیں',
        'نیلے اور نارنجی رنگ کی HS Hand Wash پمپ بوتلیں',
      ],
      seoTitle: 'ایچ ایس ہینڈ واش – کراچی میں لیکوئڈ ہینڈ واش | HS Hygiene',
      seoDescription:
        'HS Hand Wash لیکوئڈ ہینڈ واش، 500 ملی لیٹر، نیلی، نارنجی، شفاف، جامنی اور گلابی پمپ بوتلوں میں۔ قیمت Rs. 320۔ کراچی، پاکستان میں واٹس ایپ پر آرڈر کریں۔',
      specs: [
        { label: 'کیٹیگری', value: 'لیکوئڈ ہینڈ واش' },
        { label: 'کنٹینر', value: 'پمپ ڈسپنسر بوتل' },
        { label: 'رنگ', value: 'نیلا، نارنجی، شفاف، جامنی، گلابی' },
        { label: 'پیک سائز', value: '500 ملی لیٹر' },
        { label: 'قیمت', value: 'Rs. 320 فی 500 ملی لیٹر بوتل' },
      ],
    },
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
    ur: {
      name: 'ایچ ایس ڈش واش – لیمن',
      summary: 'لیمن ویریئنٹ ڈش واش لیکوئڈ، 500 ملی لیٹر کی اسکویز بوتل میں۔',
      description: [
        'HS Dish Wash روزمرہ باورچی خانے کے استعمال کے لیے ڈش واش لیکوئڈ ہے، لیمن ویریئنٹ میں۔',
        'دکھایا گیا پیک 500 ملی لیٹر کی اسکویز بوتل ہے جس پر سبز ڈھکن اور HS Dish Wash کا لیبل ہے۔',
        'موجودہ قیمتوں، دستیابی اور تھوک مقدار کے لیے ہم سے واٹس ایپ پر پوچھیں۔',
      ],
      variants: { lemon: 'لیمن' },
      size: '500 ملی لیٹر',
      sizeNote: 'سائز پیک کی تصویر کے مطابق ہے۔',
      imageAlts: [
        'چھینٹے اڑاتے پانی کے ساتھ HS Dish Wash لیمن ڈش واش لیکوئڈ کی 500 ملی لیٹر بوتل',
        'تازہ لیموں، پلیٹوں اور گلاس کے ساتھ HS Dish Wash لیمن کی بوتل',
      ],
      seoTitle: 'ایچ ایس ڈش واش لیمن – کراچی میں ڈش واش لیکوئڈ | HS Hygiene',
      seoDescription:
        'HS Dish Wash لیمن ڈش واش لیکوئڈ، 500 ملی لیٹر پیک۔ کراچی، پاکستان میں قیمت پوچھیں اور واٹس ایپ پر آرڈر کریں۔ تھوک اور بلک انکوائری کا خیرمقدم ہے۔',
      specs: [
        { label: 'کیٹیگری', value: 'ڈش واش لیکوئڈ' },
        { label: 'ویریئنٹ', value: 'لیمن' },
        { label: 'پیک سائز', value: '500 ملی لیٹر (پیک کی تصویر کے مطابق)' },
        { label: 'کنٹینر', value: 'سبز ڈھکن والی اسکویز بوتل' },
        { label: 'قیمت', value: 'قیمت واٹس ایپ پر پوچھیں' },
      ],
    },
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
export const priceLabel = (p: Product, lang: Lang = 'en') =>
  p.pricePKR ? `Rs. ${p.pricePKR.toLocaleString('en-PK')}` : lang === 'ur' ? 'قیمت واٹس ایپ پر پوچھیں' : 'Request price on WhatsApp';

/** Category as shown in the given language (English object is returned unchanged). */
export const catT = (c: Category, lang: Lang): Category => (lang === 'ur' && c.ur ? { ...c, ...c.ur } : c);

/** Product as shown in the given language (English object is returned unchanged). */
export const prodT = (p: Product, lang: Lang): Product => {
  if (lang !== 'ur' || !p.ur) return p;
  const u = p.ur;
  return {
    ...p,
    name: u.name,
    summary: u.summary,
    description: u.description,
    size: u.size ?? p.size,
    sizeNote: u.sizeNote ?? p.sizeNote,
    seoTitle: u.seoTitle,
    seoDescription: u.seoDescription,
    specs: u.specs ?? p.specs,
    variants: p.variants.map((v) => ({ ...v, label: u.variants?.[v.id] ?? v.label })),
    images: p.images.map((im, i) => ({ ...im, alt: u.imageAlts?.[i] ?? im.alt })),
  };
};
