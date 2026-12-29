/**
 * ASAA MOTORS — Navigation Structure
 * Complete multi-page showroom navigation across `/`, `/vehicles`,
 * `/vehicles/[slug]`, `/about`, and `/contact`.
 */

export interface NavItem {
  label: string;
  href: string;
  matchPrefix?: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Browse Vehicles', href: '/vehicles', matchPrefix: '/vehicles' },
  { label: 'About Us', href: '/about', matchPrefix: '/about' },
  { label: 'Contact', href: '/contact', matchPrefix: '/contact' },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { label: 'All Vehicles', href: '/vehicles' },
  { label: 'Featured Vehicles', href: '/#featured-vehicles' },
  { label: 'Latest Arrivals', href: '/#latest-arrivals' },
  { label: 'Why ASAA MOTORS', href: '/#why-asaa' },
  { label: 'FAQs', href: '/contact#faq' },
];
