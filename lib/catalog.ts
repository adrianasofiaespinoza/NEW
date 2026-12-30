import 'server-only';
import { asc, eq } from 'drizzle-orm';
import { getDb, schema } from '@/lib/db';
import type { Product } from '@/types';

const SIZE_ORDER = ['XS', 'S', 'M', 'L', 'XL'];

type ProductRow = typeof schema.products.$inferSelect & { sizes: (typeof schema.productSizes.$inferSelect)[] };

function toProduct(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    cat: row.category,
    gender: row.gender,
    price: row.priceCents / 100,
    badge: row.badge,
    colors: row.colors,
    image: row.image ?? undefined,
    description: row.description ?? undefined,
    materials: row.materials ?? undefined,
    sizes: row.sizes
      .map((s) => ({ size: s.size, stock: s.stock }))
      .sort((a, b) => SIZE_ORDER.indexOf(a.size) - SIZE_ORDER.indexOf(b.size)),
  };
}

export async function getProducts(): Promise<Product[]> {
  const rows = await getDb().query.products.findMany({ with: { sizes: true }, orderBy: asc(schema.products.id) });
  return rows.map(toProduct);
}

export async function getProduct(id: number): Promise<Product | null> {
  if (!Number.isInteger(id) || id <= 0) return null;
  const row = await getDb().query.products.findFirst({ where: eq(schema.products.id, id), with: { sizes: true } });
  return row ? toProduct(row) : null;
}
