import { SITE_CONFIG } from '@data/site';
import type { Vehicle } from '@data/vehicles';
import type { FaqItem } from '@data/site-content';

/**
 * ASAA MOTORS — Schema.org Structured Data Builders
 *
 * STRICT FACTUALITY RULE:
 * Only include verified, factual business data. Never fabricate ratings,
 * reviews, street addresses, telephone numbers, opening hours, or credentials.
 * Optional contact fields are emitted ONLY when configured with real values
 * in `SITE_CONFIG`.
 */

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

function absUrl(siteBase: string, path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const cleanBase = siteBase.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}

export function buildAutoDealerSchema(siteBase: string): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'AutoDealer',
    name: SITE_CONFIG.brand.name,
    slogan: SITE_CONFIG.brand.tagline,
    description: SITE_CONFIG.brand.description,
    url: absUrl(siteBase, '/'),
    logo: absUrl(siteBase, '/icons/asaa-logo-dark.svg'),
    image: absUrl(siteBase, '/images/hero-coupe.jpg'),
  };

  // Emit contact fields ONLY once real verified values exist (never placeholders)
  if (SITE_CONFIG.contact.email) {
    schema.email = SITE_CONFIG.contact.email;
  }

  const verifiedSocials = SITE_CONFIG.social
    .map((s): string | null => s.href)
    .filter((href): href is string => typeof href === 'string' && href.length > 0);
  if (verifiedSocials.length > 0) {
    schema.sameAs = verifiedSocials;
  }

  return schema;
}

export function buildWebSiteSchema(siteBase: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.brand.name,
    url: absUrl(siteBase, '/'),
    description: SITE_CONFIG.seo.defaultDescription,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${absUrl(siteBase, '/vehicles')}?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(
  siteBase: string,
  items: BreadcrumbEntry[],
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absUrl(siteBase, item.path),
    })),
  };
}

export function buildFaqSchema(items: FaqItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildInventoryCollectionSchema(
  siteBase: string,
  vehicles: Vehicle[],
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Vehicle Inventory — ${SITE_CONFIG.brand.name}`,
    description:
      'Demonstration vehicle inventory showcasing curated luxury SUVs, executive sedans, crossovers, and family vehicles.',
    url: absUrl(siteBase, '/vehicles'),
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: vehicles.length,
      itemListElement: vehicles.map((vehicle, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: absUrl(siteBase, `/vehicles/${vehicle.slug}`),
        name: `${vehicle.year} ${vehicle.make} ${vehicle.model}`,
      })),
    },
  };
}

export function buildVehicleSchema(
  siteBase: string,
  vehicle: Vehicle,
): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Car',
    name: `${vehicle.year} ${vehicle.make} ${vehicle.model}`,
    description: `${vehicle.description} (Demonstration listing)`,
    url: absUrl(siteBase, `/vehicles/${vehicle.slug}`),
    image: vehicle.images.map((img) => absUrl(siteBase, img.src)),
    brand: {
      '@type': 'Brand',
      name: vehicle.make,
    },
    model: vehicle.model,
    vehicleModelDate: String(vehicle.year),
    bodyType: vehicle.specs.bodyType,
    vehicleTransmission: vehicle.specs.transmission,
    fuelType: vehicle.specs.fuelType,
  };

  if (vehicle.specs.exteriorColor) {
    schema.color = vehicle.specs.exteriorColor;
  }
  if (vehicle.specs.interiorColor) {
    schema.vehicleInteriorColor = vehicle.specs.interiorColor;
  }
  if (vehicle.specs.seating) {
    schema.seatingCapacity = vehicle.specs.seating;
  }
  if (vehicle.specs.drivetrain) {
    schema.driveWheelConfiguration = vehicle.specs.drivetrain;
  }
  if (typeof vehicle.specs.mileageKm === 'number') {
    schema.mileageFromOdometer = {
      '@type': 'QuantitativeValue',
      value: vehicle.specs.mileageKm,
      unitCode: 'KMT',
    };
  }

  return schema;
}
