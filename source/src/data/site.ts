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

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/shop/', label: 'Shop' },
  { href: '/wholesale/', label: 'Wholesale' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

export const POLICIES = [
  { href: '/refund-policy/', label: 'Refund & Return Policy' },
  { href: '/shipping-policy/', label: 'Shipping & Delivery' },
  { href: '/privacy-policy/', label: 'Privacy Policy' },
  { href: '/terms-and-conditions/', label: 'Terms & Conditions' },
];
