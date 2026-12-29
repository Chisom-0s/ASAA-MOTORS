/**
 * ASAA MOTORS — Navigation Structure
 * Phase 2 routes map cleanly to live homepage sections so every link
 * and button has a real destination with zero dead links or 404s.
 * Dedicated multi-page routes (/vehicles, /about, /contact) ship in Phases 3–4.
 */

export interface NavItem {
  label: string;
  href: string;
  phase: 1 | 2 | 3 | 4;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', href: '#top', phase: 2 },
  { label: 'Browse Vehicles', href: '#discover', phase: 2 },
  { label: 'About Us', href: '#brand-story', phase: 2 },
  { label: 'Contact', href: '#contact', phase: 2 },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { label: 'Home', href: '#top', phase: 2 },
  { label: 'Featured Vehicles', href: '#featured-vehicles', phase: 2 },
  { label: 'Latest Arrivals', href: '#latest-arrivals', phase: 2 },
  { label: 'Why ASAA MOTORS', href: '#why-asaa', phase: 2 },
  { label: 'FAQs', href: '#faq', phase: 2 },
];
