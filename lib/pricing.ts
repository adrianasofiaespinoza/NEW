/** Order totals, in cents. Shared by the browser (display) and the server (source of truth). */
export const FREE_SHIPPING_FROM_CENTS = 15000;
export const SHIPPING_CENTS = 495;

export interface PricedLine {
  unitPriceCents: number;
  quantity: number;
}

export function computeTotals(lines: PricedLine[]) {
  const subtotalCents = lines.reduce((sum, l) => sum + l.unitPriceCents * l.quantity, 0);
  const freeShipping = subtotalCents === 0 || subtotalCents >= FREE_SHIPPING_FROM_CENTS;
  const shippingCents = freeShipping ? 0 : SHIPPING_CENTS;
  return { subtotalCents, shippingCents, totalCents: subtotalCents + shippingCents, freeShipping };
}

export function formatUsd(cents: number): string {
  const n = cents / 100;
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 !== 0 ? 2 : 0, maximumFractionDigits: 2 });
}
