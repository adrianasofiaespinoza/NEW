import { describe, expect, it } from 'vitest';
import { fieldErrors, orderSchema, registerSchema } from '@/lib/validation';

const shipping = {
  email: 'ana@example.com', firstName: 'Ana', lastName: 'Pérez',
  address: 'Av. Amazonas 123', city: 'Quito', postalCode: '170135', country: 'Ecuador',
};

describe('registerSchema', () => {
  it('normalises the email', () => {
    const r = registerSchema.parse({ name: ' Ana ', email: ' Ana@Example.COM ', password: 'secreta123' });
    expect(r.email).toBe('ana@example.com');
    expect(r.name).toBe('Ana');
  });

  it('reports one message per invalid field', () => {
    const r = registerSchema.safeParse({ name: '', email: 'nope', password: '123' });
    expect(r.success).toBe(false);
    if (!r.success) expect(Object.keys(fieldErrors(r.error)).sort()).toEqual(['email', 'name', 'password']);
  });
});

describe('orderSchema', () => {
  it('accepts a valid order and drops unknown fields such as a client-side price', () => {
    const r = orderSchema.parse({ items: [{ productId: 1, size: 'M', quantity: 2, price: 1 }], shipping });
    expect(r.items[0]).toEqual({ productId: 1, size: 'M', quantity: 2 });
  });

  it.each([
    ['an empty cart', { items: [], shipping }],
    ['an unknown size', { items: [{ productId: 1, size: 'XXL', quantity: 1 }], shipping }],
    ['a zero quantity', { items: [{ productId: 1, size: 'M', quantity: 0 }], shipping }],
    ['too many units', { items: [{ productId: 1, size: 'M', quantity: 11 }], shipping }],
    ['a missing address', { items: [{ productId: 1, size: 'M', quantity: 1 }], shipping: { ...shipping, address: '' } }],
  ])('rejects %s', (_label, input) => {
    expect(orderSchema.safeParse(input).success).toBe(false);
  });
});
