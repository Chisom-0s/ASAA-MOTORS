/**
 * Formatting helpers for ASAA MOTORS vehicle demonstration listings.
 */

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatMileage(mileageKm?: number): string {
  if (mileageKm === undefined || mileageKm === null) return '—';
  if (mileageKm < 500) return `${mileageKm.toLocaleString('en-US')} km (Delivery)`;
  return `${mileageKm.toLocaleString('en-US')} km`;
}
