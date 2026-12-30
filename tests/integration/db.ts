import { describe } from 'vitest';

const url = process.env.TEST_DATABASE_URL;
if (url) process.env.DATABASE_URL = url;

/** `describe` that only runs when a test database is configured. */
export const describeDb = describe.skipIf(!url);
