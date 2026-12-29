import type { Vehicle } from '@data/vehicles';

/**
 * ASAA MOTORS — Demonstration Vehicle Inventory (Phase 2 Sample Data)
 *
 * IMPORTANT: All listings, specifications, and prices below are illustrative
 * demonstration records created for layout and interaction preview ONLY.
 * They do NOT represent actual inventory owned or offered by ASAA MOTORS.
 *
 * Every listing uses a unique, locally bundled editorial photograph in
 * `public/images/` to guarantee zero broken links during presentation.
 * Phase 3 will expand this catalog to 8–12 vehicles with dedicated detail pages.
 */

export const DEMO_VEHICLES: Vehicle[] = [
  {
    id: 'demo-001',
    slug: '2024-mercedes-benz-s580-4matic',
    make: 'Mercedes-Benz',
    model: 'S 580',
    trim: '4MATIC Executive',
    year: 2024,
    price: 132000,
    currency: 'USD',
    condition: 'New',
    availability: 'Available',
    featured: true,
    latestArrival: true,
    summary: 'Flagship executive saloon pairing poised obsidian proportions with warm brass-accented refinement.',
    description:
      'Demonstration listing showcasing flagship luxury saloon presentation. Quiet cabin acoustics, expressive low-slung proportions, and modern driver-assistance architecture define this sample configuration.',
    features: [
      'Ambient interior lighting suite',
      'Digital instrument & central OLED display',
      'Soft-close doors',
      'Active lane-keeping & adaptive cruise',
      'Heated & ventilated front and rear seats',
      'Surround sound acoustic package',
    ],
    specs: {
      mileageKm: 420,
      engineCapacity: '4.0L V8 Mild-Hybrid',
      transmission: 'Automatic',
      fuelType: 'Hybrid',
      bodyType: 'Luxury',
      exteriorColor: 'Obsidian Black Metallic',
      interiorColor: 'Ivory Beige Leather',
      drivetrain: 'AWD',
      seating: 5,
    },
    images: [
      {
        src: '/images/veh-mercedes-sclass.jpg',
        alt: '2024 Mercedes-Benz S 580 demonstration sedan photographed on dark basalt studio floor',
        width: 1408,
        height: 792,
      },
    ],
    isDemonstration: true,
  },
  {
    id: 'demo-002',
    slug: '2024-lexus-gx-550-luxury',
    make: 'Lexus',
    model: 'GX 550',
    trim: 'Overtrail Luxury',
    year: 2024,
    price: 92900,
    currency: 'USD',
    condition: 'Foreign Used',
    availability: 'Available',
    featured: true,
    latestArrival: true,
    summary: 'Commanding twin-turbo V6 luxury SUV engineered for confident urban and highway composure.',
    description:
      'Demonstration listing highlighting architectural full-size SUV versatility with quiet cabin polish, durable body-on-frame architecture, and multi-terrain capability.',
    features: [
      'Full-time four-wheel drive with multi-terrain select',
      'Dual-display cockpit interface',
      'Power-folding third-row seating',
      'Head-up display',
      'Heated & cooled leather seats',
      'Adaptive variable suspension',
    ],
    specs: {
      mileageKm: 12400,
      engineCapacity: '3.4L Twin-Turbo V6',
      transmission: 'Automatic',
      fuelType: 'Petrol',
      bodyType: 'SUV',
      exteriorColor: 'Titanium Graphite',
      interiorColor: 'Caramel Semi-Aniline',
      drivetrain: '4WD',
      seating: 7,
    },
    images: [
      {
        src: '/images/veh-lexus-gx.jpg',
        alt: '2024 Lexus GX 550 demonstration SUV in minimalist concrete courtyard at dusk',
        width: 1408,
        height: 792,
      },
    ],
    isDemonstration: true,
  },
  {
    id: 'demo-003',
    slug: '2024-audi-q8-55-tfsi',
    make: 'Audi',
    model: 'Q8',
    trim: '55 TFSI quattro',
    year: 2024,
    price: 96500,
    currency: 'USD',
    condition: 'Certified Pre-Owned',
    availability: 'Available',
    featured: true,
    latestArrival: true,
    summary: 'Driver-focused luxury SUV coupe combining sculpted midnight bodywork with everyday utility.',
    description:
      'Demonstration listing presenting a dynamic luxury crossover silhouette. Balanced steering precision, fastback roofline geometry, and crisp cockpit ergonomics.',
    features: [
      'Drive-select adaptive damper control',
      'Panoramic tinted glass roof',
      'Matrix LED headlights',
      'Adaptive air suspension',
      '21-inch forged alloy wheels',
      'Wireless smartphone integration',
    ],
    specs: {
      mileageKm: 8900,
      engineCapacity: '3.0L Turbo V6 Mild-Hybrid',
      transmission: 'Automatic',
      fuelType: 'Hybrid',
      bodyType: 'Crossover',
      exteriorColor: 'Midnight Blue Metallic',
      interiorColor: 'Slate Grey Leather',
      drivetrain: 'AWD',
      seating: 5,
    },
    images: [
      {
        src: '/images/veh-audi-q8.jpg',
        alt: '2024 Audi Q8 demonstration crossover at modern twilight glass pavilion',
        width: 1408,
        height: 792,
      },
    ],
    isDemonstration: true,
  },
  {
    id: 'demo-004',
    slug: '2023-volvo-xc60-ultimate',
    make: 'Volvo',
    model: 'XC60',
    trim: 'Ultimate B6 AWD',
    year: 2023,
    price: 68500,
    currency: 'USD',
    condition: 'Foreign Used',
    availability: 'Available',
    featured: false,
    latestArrival: true,
    summary: 'Scandinavian luxury family SUV balancing calm cabin ergonomics, safety, and daily practicality.',
    description:
      'Demonstration listing for the mid-size family SUV segment, featuring understated European styling, generous cargo versatility, and composed touring manners.',
    features: [
      'Digital driver display with integrated navigation',
      'Panoramic laminated moonroof',
      'Hands-free power tailgate',
      '360-degree camera & driver-assist suite',
      'Tailored ventilated leather seating',
      'Four-zone clean-zone climate system',
    ],
    specs: {
      mileageKm: 21600,
      engineCapacity: '2.0L Turbo & Supercharged Mild-Hybrid',
      transmission: 'Automatic',
      fuelType: 'Hybrid',
      bodyType: 'Family',
      exteriorColor: 'Osmium Graphite Metallic',
      interiorColor: 'Blond Leather',
      drivetrain: 'AWD',
      seating: 5,
    },
    images: [
      {
        src: '/images/veh-volvo-xc60.jpg',
        alt: '2023 Volvo XC60 demonstration family SUV outside contemporary limestone residence',
        width: 1408,
        height: 792,
      },
    ],
    isDemonstration: true,
  },
  {
    id: 'demo-005',
    slug: '2023-audi-a8-l-55-tfsi',
    make: 'Audi',
    model: 'A8 L',
    trim: '55 TFSI quattro',
    year: 2023,
    price: 94200,
    currency: 'USD',
    condition: 'Certified Pre-Owned',
    availability: 'Reserved',
    featured: false,
    latestArrival: true,
    summary: 'Understated executive sedan highlighting clean horizontal proportions and quiet refinement.',
    description:
      'Demonstration listing illustrating a reserved vehicle status state. Long-wheelbase comfort, crisp liquid-silver styling, and smooth all-wheel-drive stability.',
    features: [
      'All-wheel drive stability system',
      'Acoustic laminated glass',
      'Dual touchscreen MMI console',
      'Rear executive comfort package',
      'Adaptive air suspension',
      'HD Matrix LED lighting',
    ],
    specs: {
      mileageKm: 15800,
      engineCapacity: '3.0L Turbo V6 Hybrid',
      transmission: 'Automatic',
      fuelType: 'Hybrid',
      bodyType: 'Sedan',
      exteriorColor: 'Liquid Silver Metallic',
      interiorColor: 'Charcoal Leather',
      drivetrain: 'AWD',
      seating: 5,
    },
    images: [
      {
        src: '/images/veh-audi-a8.jpg',
        alt: '2023 Audi A8 L demonstration executive sedan on dusk coastal highway',
        width: 1408,
        height: 792,
      },
    ],
    isDemonstration: true,
  },
];

export const FEATURED_VEHICLES = DEMO_VEHICLES.filter((v) => v.featured);
export const LATEST_ARRIVALS = DEMO_VEHICLES.filter((v) => v.latestArrival);

export const UNIQUE_MAKES = Array.from(new Set(DEMO_VEHICLES.map((v) => v.make))).sort();
export const UNIQUE_YEARS = Array.from(new Set(DEMO_VEHICLES.map((v) => v.year))).sort((a, b) => b - a);
export const UNIQUE_CONDITIONS = Array.from(new Set(DEMO_VEHICLES.map((v) => v.condition)));
export const UNIQUE_TRANSMISSIONS = Array.from(new Set(DEMO_VEHICLES.map((v) => v.specs.transmission)));
