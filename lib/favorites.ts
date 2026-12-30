import { and, eq } from 'drizzle-orm';
import { getDb, schema } from '@/lib/db';

export async function listFavorites(userId: number): Promise<number[]> {
  const rows = await getDb().select({ productId: schema.favorites.productId })
    .from(schema.favorites).where(eq(schema.favorites.userId, userId));
  return rows.map((r) => r.productId);
}

/** Saves the given products as favorites; ids that do not exist or are already saved are ignored. */
export async function addFavorites(userId: number, productIds: number[]): Promise<void> {
  if (productIds.length === 0) return;
  const db = getDb();
  const existing = await db.select({ id: schema.products.id }).from(schema.products);
  const valid = new Set(existing.map((p) => p.id));
  const rows = productIds.filter((id) => valid.has(id)).map((productId) => ({ userId, productId }));
  if (rows.length) await db.insert(schema.favorites).values(rows).onConflictDoNothing();
}

export async function removeFavorite(userId: number, productId: number): Promise<void> {
  await getDb().delete(schema.favorites)
    .where(and(eq(schema.favorites.userId, userId), eq(schema.favorites.productId, productId)));
}
