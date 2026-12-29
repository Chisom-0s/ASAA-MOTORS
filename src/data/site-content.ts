/**
 * ASAA MOTORS — Phase 2 Homepage Editorial Content
 *
 * Strictly adheres to brand boundaries:
 * - No invented founding year, team members, certifications, or awards.
 * - No unconfirmed financing, delivery, or warranty guarantees.
 * - Testimonials are explicitly labeled as demonstration content.
 */

export interface TrustPillar {
  index: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface DemoTestimonial {
  quote: string;
  label: string;
  context: string;
}

export interface VehicleCategoryLink {
  label: string;
  filterKey: 'bodyType';
  filterValue: string;
  summary: string;
}

export const TRUST_PILLARS: TrustPillar[] = [
  {
    index: '01',
    title: 'Quality Vehicle Selection',
    description:
      'A curated showroom approach centered on well-presented vehicles selected for dependability, visual poise, and driver confidence.',
  },
  {
    index: '02',
    title: 'Transparent Vehicle Information',
    description:
      'Key specifications, condition notes, mileage, and availability are surfaced clearly so buyers can compare vehicles without guesswork.',
  },
  {
    index: '03',
    title: 'Customer-Focused Service',
    description:
      'Calm, attentive guidance built around helping each client evaluate options at their own pace rather than high-pressure sales tactics.',
  },
  {
    index: '04',
    title: 'Convenient Enquiries',
    description:
      'Every listing connects directly to a structured enquiry workflow—ready for one-tap WhatsApp messaging once verified contact details are active.',
  },
  {
    index: '05',
    title: 'Commitment to Satisfaction',
    description:
      'Anchored by our brand promise: Driven by Trust. Defined by Excellence—focusing on lasting confidence at every touchpoint.',
  },
];

export const VEHICLE_CATEGORIES: VehicleCategoryLink[] = [
  {
    label: 'SUVs',
    filterKey: 'bodyType',
    filterValue: 'SUV',
    summary: 'Full-size presence & versatility',
  },
  {
    label: 'Sedans',
    filterKey: 'bodyType',
    filterValue: 'Sedan',
    summary: 'Poised executive comfort',
  },
  {
    label: 'Luxury',
    filterKey: 'bodyType',
    filterValue: 'Luxury',
    summary: 'Flagship craftsmanship & space',
  },
  {
    label: 'Crossovers',
    filterKey: 'bodyType',
    filterValue: 'Crossover',
    summary: 'Dynamic proportions & efficiency',
  },
  {
    label: 'Family',
    filterKey: 'bodyType',
    filterValue: 'Family',
    summary: 'Everyday practicality refined',
  },
];

export const DEMO_TESTIMONIALS: DemoTestimonial[] = [
  {
    quote:
      'Sample layout copy demonstrating how verified client reflections on clarity, communication, and vehicle presentation will appear here.',
    label: 'Sample Client Entry 01',
    context: 'Demonstration Content · Pending Real Review',
  },
  {
    quote:
      'Placeholder testimonial slot illustrating editorial pacing for genuine buyer experiences supplied by the ASAA MOTORS team.',
    label: 'Sample Client Entry 02',
    context: 'Demonstration Content · Pending Real Review',
  },
  {
    quote:
      'Illustrative quote demonstrating visual balance across the trust section before authentic customer feedback is published.',
    label: 'Sample Client Entry 03',
    context: 'Demonstration Content · Pending Real Review',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Are the vehicles displayed on this site currently available for purchase?',
    answer:
      'This website is currently a client-facing frontend demonstration showcasing sample vehicles, layouts, and enquiry workflows. Live availability, pricing, and vehicle details will be supplied by ASAA MOTORS upon launch.',
  },
  {
    question: 'How can I confirm specifications or arrange a vehicle inspection?',
    answer:
      'Each vehicle listing includes an enquiry action that prepares a prefilled message with the vehicle name, year, and reference. Once the dealership’s verified WhatsApp number and showroom address are configured, you can contact the team directly to confirm specifications and inspection scheduling.',
  },
  {
    question: 'Are vehicle specifications listed transparently?',
    answer:
      'Every listing format prioritizes clear technical specs—including year, condition, transmission, mileage where available, fuel type, engine capacity, and colour details—so buyers have essential context upfront.',
  },
  {
    question: 'How does the enquiry and purchase process work?',
    answer:
      'Simply browse or filter the inventory, open the listing you are interested in, and send an enquiry. A representative from ASAA MOTORS will follow up to discuss availability, viewing arrangements, and exact purchase terms.',
  },
  {
    question: 'How do I contact ASAA MOTORS directly?',
    answer:
      'Official phone, WhatsApp, email, showroom address, and opening hours are currently displayed as placeholders pending confirmation from the business owner. They can be updated centrally in the site configuration before launch.',
  },
  {
    question: 'Can this digital showroom grow with live inventory management later?',
    answer:
      'Yes. Although Phase 1–2 operates as a fast, frontend-only demonstration using structured local data, the architecture is organized so a production database, CMS, and inventory management backend can be integrated cleanly in a future phase.',
  },
];
