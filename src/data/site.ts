/**
 * ASAA MOTORS — Centralized Site & Brand Configuration
 *
 * IMPORTANT: All contact details, addresses, hours, and social handles below
 * are explicit placeholders pending confirmation from the business owner.
 * Do not substitute invented business credentials.
 */

export interface SocialLinkPlaceholder {
  label: string;
  platform: 'instagram' | 'facebook' | 'x' | 'youtube' | 'linkedin';
  href: string | null;
  placeholderHandle: string;
}

export const SITE_CONFIG = {
  brand: {
    name: 'ASAA MOTORS',
    shortName: 'ASAA',
    tagline: 'DRIVEN BY TRUST. DEFINED BY EXCELLENCE.',
    industry: 'Premium Automotive Dealership',
    description:
      'ASAA MOTORS — Premium automotive dealership digital showroom demonstration. Driven by trust. Defined by excellence.',
    /** Flag displayed across the demonstration build */
    isDemonstration: true,
    demoNotice:
      'Client demonstration build — sample content and placeholders shown pending owner confirmation.',
  },
  seo: {
    /** Update to production domain prior to Phase 5 launch */
    canonicalBase: 'https://asaamotors.example',
    defaultTitle: 'ASAA MOTORS — Driven by Trust. Defined by Excellence.',
    titleTemplate: '%s | ASAA MOTORS',
    defaultDescription:
      'Explore the ASAA MOTORS digital showroom demonstration. Curated vehicle presentation built around quality, clarity, and customer confidence.',
    locale: 'en_US',
    twitterCard: 'summary_large_image' as const,
    ogImage: '/icons/asaa-logo-dark.svg',
    themeColor: '#0B1F44',
  },
  /**
   * Editable placeholders — replace with verified ASAA MOTORS details
   * once supplied by the dealership owner.
   */
  contact: {
    /** Leave empty or null until confirmed. Format for production: international digits only e.g. '2348000000000' */
    whatsappNumber: null as string | null,
    whatsappPlaceholderLabel: '[WhatsApp number pending confirmation]',
    phoneDisplay: '[Phone number pending confirmation]',
    email: null as string | null,
    emailDisplay: '[Email address pending confirmation]',
    addressDisplay: '[Showroom address pending confirmation]',
    hoursDisplay: '[Opening hours pending confirmation]',
  },
  social: [
    { label: 'Instagram', platform: 'instagram', href: null, placeholderHandle: '@asaamotors [pending]' },
    { label: 'Facebook', platform: 'facebook', href: null, placeholderHandle: 'ASAA MOTORS [pending]' },
    { label: 'X', platform: 'x', href: null, placeholderHandle: '@asaamotors [pending]' },
    { label: 'YouTube', platform: 'youtube', href: null, placeholderHandle: 'ASAA MOTORS [pending]' },
  ] satisfies SocialLinkPlaceholder[],
} as const;

export type SiteConfig = typeof SITE_CONFIG;
