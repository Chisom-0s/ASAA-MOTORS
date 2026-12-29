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
      'This website is currently a client-facing frontend demonstration showcasing sample vehicles, layouts, and enquiry workflows. Live stock availability, final pricing, and exact vehicle listings will be supplied by ASAA MOTORS upon launch.',
  },
  {
    question: 'Can I arrange a physical inspection before making a decision?',
    answer:
      'Yes—the showroom workflow is designed so prospective buyers can enquire about a specific vehicle and schedule an in-person inspection directly with ASAA MOTORS once verified showroom hours and location details are published.',
  },
  {
    question: 'How are vehicle specifications presented?',
    answer:
      'Every listing format prioritizes clear technical data—including model year, condition, mileage where available, transmission, fuel type, engine capacity, body style, drivetrain, and exterior/interior colour details—so buyers can compare vehicles with clarity.',
  },
  {
    question: 'How do vehicle enquiries work?',
    answer:
      'Each vehicle detail page generates a structured WhatsApp enquiry message containing the ASAA MOTORS brand reference, vehicle make, model, year, advertised demonstration price, and page link—making it simple to request current status and next steps.',
  },
  {
    question: 'What is the purchase process once I choose a vehicle?',
    answer:
      'Browse the inventory, open the vehicle you are interested in, and send an enquiry to the dealership team. A representative from ASAA MOTORS will confirm current availability, arrange viewing or inspection, and walk you through the dealership’s official purchase terms.',
  },
  {
    question: 'How do I contact ASAA MOTORS directly?',
    answer:
      'Official phone, WhatsApp number, email address, showroom location, business hours, and social channels are currently marked as placeholders pending confirmation from the business owner. Visit the Contact page to preview the enquiry flow or see which details are ready for final configuration.',
  },
];
