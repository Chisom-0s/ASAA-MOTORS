/**
 * ASAA MOTORS — Navigation Structure
 * Future phase routes are defined cleanly so navigation updates stay centralized.
 * In Phase 1, links target active foundation sections until Phase 2–4 pages are added.
 */

export interface NavItem {
  label: string;
  href: string;
  /** Identifies whether the destination page ships in a later phase */
  phase: 1 | 2 | 3 | 4;
  description?: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Foundation', href: '#overview', phase: 1, description: 'Brand & project overview' },
  { label: 'Identity', href: '#logo-system', phase: 1, description: 'Logo asset matrix' },
  { label: 'Palette', href: '#colour-system', phase: 1, description: 'Official colour tokens' },
  { label: 'Typography', href: '#typography', phase: 1, description: 'Editorial type scale' },
  { label: 'Components', href: '#primitives', phase: 1, description: 'Core UI primitives' },
];

/** Planned showroom navigation map — activated progressively in Phases 2–4 */
export const PLANNED_SHOWROOM_NAV: NavItem[] = [
  { label: 'Home', href: '/', phase: 2 },
  { label: 'Browse Vehicles', href: '/vehicles', phase: 3 },
  { label: 'About Us', href: '/about', phase: 4 },
  { label: 'Contact', href: '/contact', phase: 4 },
];
