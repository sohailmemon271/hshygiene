// Single source of truth for business details. Only confirmed facts live here.
export const SITE = {
  name: 'HS Hygiene',
  url: 'https://hshygiene.com',
  phoneDisplay: '0321 2116197',
  phoneLocal: '03212116197',
  phoneIntl: '+923212116197',
  waNumber: '923212116197',
  tagline: 'H for Hand, S for Secure',
  lastUpdated: '19 December 2026',
  // Policies are drafts until the owner/legal review is complete (see docs/OWNER_APPROVALS.md).
  // Set to false after approval to hide the review notice on policy pages.
  policyReviewPending: true,
};

export const waLink = (text?: string) =>
  `https://wa.me/${SITE.waNumber}` + (text ? `?text=${encodeURIComponent(text)}` : '');

export const abs = (path: string) => new URL(path, SITE.url).toString();

// `key` selects the Urdu label in src/i18n/ui.ts; `href` is the English path (Urdu adds /ur).
export const NAV = [
  { key: 'home', href: '/', label: 'Home' },
  { key: 'shop', href: '/shop/', label: 'Shop' },
  { key: 'wholesale', href: '/wholesale/', label: 'Wholesale' },
  { key: 'about', href: '/about/', label: 'About' },
  { key: 'contact', href: '/contact/', label: 'Contact' },
];

export const POLICIES = [
  { key: 'refund', href: '/refund-policy/', label: 'Refund & Return Policy' },
  { key: 'shipping', href: '/shipping-policy/', label: 'Shipping & Delivery' },
  { key: 'privacy', href: '/privacy-policy/', label: 'Privacy Policy' },
  { key: 'terms', href: '/terms-and-conditions/', label: 'Terms & Conditions' },
];
