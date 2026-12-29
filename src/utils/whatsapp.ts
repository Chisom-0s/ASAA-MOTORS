import { SITE_CONFIG } from '@data/site';

/**
 * Generates a prefilled WhatsApp enquiry message for ASAA MOTORS.
 * Uses the configurable placeholder in `SITE_CONFIG.contact.whatsappNumber`.
 * Returns `href: null` until a verified phone number is configured.
 */

export interface VehicleEnquiryPayload {
  make: string;
  model: string;
  year: number;
  priceFormatted: string;
  pageUrl?: string;
}

export function buildGeneralEnquiryMessage(): string {
  return [
    `Hello ${SITE_CONFIG.brand.name},`,
    '',
    'I would like to make an enquiry regarding your vehicle inventory.',
    'Please share availability and next steps.',
  ].join('\n');
}

export function buildVehicleEnquiryMessage(vehicle: VehicleEnquiryPayload): string {
  const lines = [
    `Hello ${SITE_CONFIG.brand.name},`,
    '',
    'I am interested in the following demonstration listing:',
    `- Vehicle: ${vehicle.year} ${vehicle.make} ${vehicle.model}`,
    `- Listed Demo Price: ${vehicle.priceFormatted}`,
  ];

  if (vehicle.pageUrl) {
    lines.push(`- Reference: ${vehicle.pageUrl}`);
  }

  lines.push('', 'Could you please confirm current availability and inspection details?');
  return lines.join('\n');
}

export function getWhatsAppLink(message: string): {
  href: string | null;
  isPlaceholder: boolean;
  encodedMessage: string;
} {
  const encodedMessage = encodeURIComponent(message);
  const rawNumber = SITE_CONFIG.contact.whatsappNumber;

  if (!rawNumber) {
    return {
      href: null,
      isPlaceholder: true,
      encodedMessage,
    };
  }

  const sanitized = rawNumber.replace(/\D/g, '');
  return {
    href: `https://wa.me/${sanitized}?text=${encodedMessage}`,
    isPlaceholder: false,
    encodedMessage,
  };
}
