import { beforeAll, beforeEach, expect, it } from 'vitest';
import { eq, and, count } from 'drizzle-orm';
import { describeDb } from './db';
import { seed } from '@/db/seed';
import { getDb, schema } from '@/lib/db';
import { authenticate, EmailTakenError, registerUser, updateUserName } from '@/lib/users';
import { createOrder, lastShippingAddress, listOrders, OrderError } from '@/lib/orders';
import { addFavorites, listFavorites, removeFavorite } from '@/lib/favorites';
import { getProduct, getProducts } from '@/lib/catalog';

const shipping = {
  email: 'ana@example.com', firstName: 'Ana', lastName: 'Pérez',
  address: 'Av. Amazonas 123', city: 'Quito', postalCode: '170135', country: 'Ecuador',
};

async function stockOf(productId: number, size: string) {
  const [row] = await getDb().select().from(schema.productSizes)
    .where(and(eq(schema.productSizes.productId, productId), eq(schema.productSizes.size, size)));
  return row.stock;
}

let n = 0;
const newUser = () => registerUser({ name: 'Ana Pérez', email: `ana${++n}@example.com`, password: 'secreta123' });

describeDb('database', () => {
  beforeAll(async () => {
    await seed();
  });

  beforeEach(async () => {
    // Every test starts with the seeded stock.
    await seed();
  });

  describeDb('catalog', () => {
    it('returns the seeded products with prices in dollars and sizes in order', async () => {
      const products = await getProducts();
      expect(products).toHaveLength(12);
      const coat = await getProduct(1);
      expect(coat?.price).toBe(249);
      expect(coat?.sizes?.map((s) => s.size)).toEqual(['XS', 'S', 'M', 'L', 'XL']);
      expect(await getProduct(999)).toBeNull();
    });
  });

  describeDb('users', () => {
    it('registers, stores a bcrypt hash and authenticates', async () => {
      const user = await registerUser({ name: 'Ana', email: 'login@example.com', password: 'secreta123' });
      const [row] = await getDb().select().from(schema.users).where(eq(schema.users.id, user.id));
      expect(row.passwordHash).toMatch(/^\$2[aby]\$/);
      expect(row.passwordHash).not.toContain('secreta123');
      expect(await authenticate('login@example.com', 'secreta123')).toEqual(user);
      expect(await authenticate('login@example.com', 'wrong-pass')).toBeNull();
      expect(await authenticate('nobody@example.com', 'secreta123')).toBeNull();
    });

    it('refuses a second account with the same email', async () => {
      await registerUser({ name: 'Ana', email: 'dup@example.com', password: 'secreta123' });
      await expect(registerUser({ name: 'Otra', email: 'dup@example.com', password: 'secreta123' }))
        .rejects.toBeInstanceOf(EmailTakenError);
    });

    it('updates the name', async () => {
      const user = await newUser();
      expect((await updateUserName(user.id, 'Ana María'))?.name).toBe('Ana María');
    });
  });

  describeDb('orders', () => {
    it('uses database prices, applies shipping and decrements stock', async () => {
      const user = await newUser();
      const before = await stockOf(7, 'S');
      const order = await createOrder(user.id, { items: [{ productId: 7, size: 'S', quantity: 1 }], shipping });
      const tee = await getProduct(7);
      expect(order.totalCents).toBe(tee!.price * 100 + 495);
      expect(await stockOf(7, 'S')).toBe(before - 1);
      expect(await listOrders(user.id)).toHaveLength(1);
      expect(await lastShippingAddress(user.id)).toEqual(shipping);
    });

    it('merges repeated lines before checking stock', async () => {
      const user = await newUser();
      // Size M of product 1 is seeded with 2 units.
      await expect(createOrder(user.id, {
        items: [{ productId: 1, size: 'M', quantity: 2 }, { productId: 1, size: 'M', quantity: 1 }], shipping,
      })).rejects.toThrow(/No hay stock suficiente/);
      expect(await stockOf(1, 'M')).toBe(2);
    });

    it('writes nothing when one line fails (transaction rollback)', async () => {
      const user = await newUser();
      const before = await stockOf(7, 'S');
      // 5-XS is sold out, so the whole order must fail, including the line for 7-S.
      const attempt = createOrder(user.id, {
        items: [{ productId: 7, size: 'S', quantity: 1 }, { productId: 5, size: 'XS', quantity: 1 }], shipping,
      });
      await expect(attempt).rejects.toBeInstanceOf(OrderError);
      expect(await stockOf(7, 'S')).toBe(before);
      const [{ value }] = await getDb().select({ value: count() }).from(schema.orders).where(eq(schema.orders.userId, user.id));
      expect(value).toBe(0);
    });

    it('never oversells under concurrent orders', async () => {
      const users = await Promise.all([newUser(), newUser(), newUser()]);
      // Three buyers race for the last 2 units of 1-M.
      const results = await Promise.allSettled(users.map((u) =>
        createOrder(u.id, { items: [{ productId: 1, size: 'M', quantity: 1 }], shipping })));
      expect(results.filter((r) => r.status === 'fulfilled')).toHaveLength(2);
      expect(await stockOf(1, 'M')).toBe(0);
    });

    it('rejects unknown products', async () => {
      const user = await newUser();
      await expect(createOrder(user.id, { items: [{ productId: 999, size: 'M', quantity: 1 }], shipping }))
        .rejects.toMatchObject({ status: 400 });
    });

    it('only lists the orders of the given user', async () => {
      const [a, b] = await Promise.all([newUser(), newUser()]);
      await createOrder(a.id, { items: [{ productId: 7, size: 'M', quantity: 1 }], shipping });
      expect(await listOrders(b.id)).toEqual([]);
    });
  });

  describeDb('favorites', () => {
    it('ignores unknown products and duplicates', async () => {
      const user = await newUser();
      await addFavorites(user.id, [3, 3, 999, 5]);
      expect((await listFavorites(user.id)).sort()).toEqual([3, 5]);
      await removeFavorite(user.id, 3);
      expect(await listFavorites(user.id)).toEqual([5]);
    });
  });
});
