import { existsSync } from 'node:fs';

/** Loads .env.local / .env for the CLI scripts (Next.js does this by itself). Existing variables win. */
for (const file of ['.env.local', '.env']) {
  if (existsSync(file)) process.loadEnvFile(file);
}
