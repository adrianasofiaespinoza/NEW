import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

function createDb() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set. Copy .env.example to .env.local.');
  // Serverless functions keep few connections open; `prepare: false` works with poolers (Neon, PgBouncer).
  const client = postgres(url, { max: 5, prepare: false });
  return drizzle(client, { schema });
}

type Db = ReturnType<typeof createDb>;

// One client per process (and per hot reload in development).
const globalForDb = globalThis as unknown as { db?: Db };

export function getDb(): Db {
  globalForDb.db ??= createDb();
  return globalForDb.db;
}

export type Transaction = Parameters<Parameters<Db['transaction']>[0]>[0];
export { schema };
