import { describe, expect, it } from 'vitest';
import { computeTotals, formatUsd, FREE_SHIPPING_FROM_CENTS, SHIPPING_CENTS } from '@/lib/pricing';

describe('computeTotals', () => {
  it('adds shipping below the free-shipping threshold', () => {
    const t = computeTotals([{ unitPriceCents: 2900, quantity: 2 }]);
    expect(t).toEqual({ subtotalCents: 5800, shippingCents: SHIPPING_CENTS, totalCents: 5800 + SHIPPING_CENTS, freeShipping: false });
  });

  it('ships for free from the threshold', () => {
    const t = computeTotals([{ unitPriceCents: FREE_SHIPPING_FROM_CENTS, quantity: 1 }]);
    expect(t.shippingCents).toBe(0);
    expect(t.totalCents).toBe(FREE_SHIPPING_FROM_CENTS);
  });

  it('charges nothing for an empty cart', () => {
    expect(computeTotals([]).totalCents).toBe(0);
  });
});

describe('formatUsd', () => {
  it('hides cents for whole amounts and keeps two decimals otherwise', () => {
    expect(formatUsd(24900)).toBe('$249');
    expect(formatUsd(3395)).toBe('$33.95');
    expect(formatUsd(123450)).toBe('$1,234.50');
  });
});
