/**
 * ASAA MOTORS — Navigation Structure
 * Root-relative links ensure seamless navigation across `/`, `/vehicles`,
 * and `/vehicles/[slug]`. Dedicated `/about` and `/contact` pages ship in Phase 4.
 */

export interface NavItem {
  label: string;
  href: string;
  matchPrefix?: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Browse Vehicles', href: '/vehicles', matchPrefix: '/vehicles' },
  { label: 'About Us', href: '/#brand-story' },
  { label: 'Contact', href: '/#contact' },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { label: 'All Vehicles', href: '/vehicles' },
  { label: 'Featured Vehicles', href: '/#featured-vehicles' },
  { label: 'Latest Arrivals', href: '/#latest-arrivals' },
  { label: 'Why ASAA MOTORS', href: '/#why-asaa' },
  { label: 'FAQs', href: '/#faq' },
];
