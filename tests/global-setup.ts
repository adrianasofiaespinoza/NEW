import { drizzle } from 'drizzle-orm/postgres-js';
import { migrate } from 'drizzle-orm/postgres-js/migrator';
import postgres from 'postgres';

/**
 * Prepares the test database when TEST_DATABASE_URL is set: applies migrations and empties every
 * table. Integration tests are skipped without it, so `npm test` also works with no database.
 */
export default async function setup() {
  const url = process.env.TEST_DATABASE_URL;
  if (!url) return;
  process.env.DATABASE_URL = url;
  const client = postgres(url, { max: 1, onnotice: () => {} });
  await migrate(drizzle(client), { migrationsFolder: './db/migrations' });
  await client`TRUNCATE favorites, order_items, orders, product_sizes, products, users RESTART IDENTITY CASCADE`;
  await client.end();
}
