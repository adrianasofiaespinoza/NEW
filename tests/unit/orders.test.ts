import { describe, expect, it } from 'vitest';
import { mergeLines } from '@/lib/orders';

describe('mergeLines', () => {
  it('adds up repeated product and size pairs', () => {
    expect(mergeLines([
      { productId: 1, size: 'M', quantity: 1 },
      { productId: 1, size: 'L', quantity: 1 },
      { productId: 1, size: 'M', quantity: 2 },
    ])).toEqual([
      { productId: 1, size: 'M', quantity: 3 },
      { productId: 1, size: 'L', quantity: 1 },
    ]);
  });
});
