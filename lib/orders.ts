import { and, desc, eq, gte, inArray, sql } from 'drizzle-orm';
import { getDb, schema } from '@/lib/db';
import { computeTotals } from '@/lib/pricing';
import type { OrderInput } from '@/lib/validation';
import type { OrderSummary } from '@/types';

export class OrderError extends Error {
  constructor(message: string, readonly status = 409) {
    super(message);
  }
}

/** Adds up repeated lines (same product and size) so stock is checked once per variant. */
export function mergeLines(items: OrderInput['items']) {
  const merged = new Map<string, OrderInput['items'][number]>();
  for (const item of items) {
    const key = `${item.productId}:${item.size}`;
    const prev = merged.get(key);
    merged.set(key, prev ? { ...prev, quantity: prev.quantity + item.quantity } : { ...item });
  }
  return [...merged.values()];
}

/**
 * Creates an order in one transaction: reads prices from the database, reserves stock with a
 * conditional update (it never goes below zero, even with concurrent orders) and saves the order.
 * If any line fails, nothing is written.
 */
export async function createOrder(userId: number, input: OrderInput): Promise<OrderSummary> {
  const lines = mergeLines(input.items);
  return getDb().transaction(async (tx) => {
    const ids = [...new Set(lines.map((l) => l.productId))];
    const rows = await tx.select().from(schema.products).where(inArray(schema.products.id, ids));
    const byId = new Map(rows.map((p) => [p.id, p]));

    const priced = [];
    for (const line of lines) {
      const product = byId.get(line.productId);
      if (!product) throw new OrderError('Uno de los productos ya no existe', 400);
      const reserved = await tx.update(schema.productSizes)
        .set({ stock: sql`${schema.productSizes.stock} - ${line.quantity}` })
        .where(and(
          eq(schema.productSizes.productId, line.productId),
          eq(schema.productSizes.size, line.size),
          gte(schema.productSizes.stock, line.quantity),
        ))
        .returning({ stock: schema.productSizes.stock });
      if (reserved.length === 0) {
        throw new OrderError(`No hay stock suficiente de ${product.name} en talla ${line.size}`);
      }
      priced.push({ ...line, productName: product.name, unitPriceCents: product.priceCents });
    }

    const totals = computeTotals(priced);
    const [order] = await tx.insert(schema.orders).values({
      userId,
      subtotalCents: totals.subtotalCents,
      shippingCents: totals.shippingCents,
      totalCents: totals.totalCents,
      shippingAddress: input.shipping,
    }).returning();
    await tx.insert(schema.orderItems).values(priced.map((l) => ({
      orderId: order.id,
      productId: l.productId,
      productName: l.productName,
      size: l.size,
      quantity: l.quantity,
      unitPriceCents: l.unitPriceCents,
    })));

    return {
      id: order.id,
      createdAt: order.createdAt.toISOString(),
      status: order.status,
      totalCents: order.totalCents,
      itemCount: priced.reduce((n, l) => n + l.quantity, 0),
      items: priced.map(({ productId, productName, size, quantity, unitPriceCents }) =>
        ({ productId, productName, size, quantity, unitPriceCents })),
    };
  });
}

export async function listOrders(userId: number): Promise<OrderSummary[]> {
  const rows = await getDb().query.orders.findMany({
    where: eq(schema.orders.userId, userId),
    with: { items: true },
    orderBy: desc(schema.orders.createdAt),
  });
  return rows.map((o) => ({
    id: o.id,
    createdAt: o.createdAt.toISOString(),
    status: o.status,
    totalCents: o.totalCents,
    itemCount: o.items.reduce((n, i) => n + i.quantity, 0),
    items: o.items.map(({ productId, productName, size, quantity, unitPriceCents }) =>
      ({ productId, productName, size, quantity, unitPriceCents })),
  }));
}

/** Last shipping address used by the user, to prefill the checkout and show it in the account. */
export async function lastShippingAddress(userId: number) {
  const order = await getDb().query.orders.findFirst({
    where: eq(schema.orders.userId, userId),
    orderBy: desc(schema.orders.createdAt),
  });
  return order?.shippingAddress ?? null;
}
