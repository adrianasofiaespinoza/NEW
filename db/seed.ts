import './load-env';
import { sql } from 'drizzle-orm';
import { getDb, schema } from '@/lib/db';
import { SEED_PRODUCTS, SEED_SIZES, seedStock } from './seed-data';

/** Inserts the catalog (idempotent: products are upserted by id and stock is reset). */
export async function seed() {
  const db = getDb();
  for (const p of SEED_PRODUCTS) {
    const row = {
      id: p.id, name: p.name, category: p.cat, gender: p.gender, priceCents: Math.round(p.price * 100),
      badge: p.badge ?? '', colors: p.colors, image: p.image ?? null,
      description: p.description ?? null, materials: p.materials ?? null,
    };
    await db.insert(schema.products).values(row).onConflictDoUpdate({ target: schema.products.id, set: row });
    for (const size of SEED_SIZES) {
      const stock = seedStock(p.id, size);
      await db.insert(schema.productSizes).values({ productId: p.id, size, stock })
        .onConflictDoUpdate({ target: [schema.productSizes.productId, schema.productSizes.size], set: { stock } });
    }
  }
  // Keep the id sequence ahead of the explicit ids used above.
  await db.execute(sql`SELECT setval('products_id_seq', (SELECT MAX(id) FROM products))`);
}

if (process.argv[1]?.endsWith('seed.ts')) {
  seed()
    .then(() => { console.log(`Seeded ${SEED_PRODUCTS.length} products.`); process.exit(0); })
    .catch((err) => { console.error(err); process.exit(1); });
}
