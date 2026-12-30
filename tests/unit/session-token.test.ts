import { beforeAll, describe, expect, it } from 'vitest';
import { SignJWT } from 'jose';
import { signSession, verifySession } from '@/lib/session-token';

const SECRET = 'test-secret-that-is-at-least-32-characters';

beforeAll(() => {
  process.env.AUTH_SECRET = SECRET;
});

describe('session token', () => {
  it('round-trips the user id', async () => {
    expect(await verifySession(await signSession(42))).toBe(42);
  });

  it('rejects missing, malformed and tampered tokens', async () => {
    const token = await signSession(42);
    expect(await verifySession(undefined)).toBeNull();
    expect(await verifySession('not-a-jwt')).toBeNull();
    expect(await verifySession(token.slice(0, -2) + 'xx')).toBeNull();
  });

  it('rejects tokens signed with another secret', async () => {
    const forged = await new SignJWT({}).setProtectedHeader({ alg: 'HS256' }).setSubject('42')
      .setExpirationTime('1h').sign(new TextEncoder().encode('another-secret-another-secret-123'));
    expect(await verifySession(forged)).toBeNull();
  });

  it('rejects expired tokens', async () => {
    const expired = await new SignJWT({}).setProtectedHeader({ alg: 'HS256' }).setSubject('42')
      .setIssuedAt(Math.floor(Date.now() / 1000) - 7200).setExpirationTime(Math.floor(Date.now() / 1000) - 3600)
      .sign(new TextEncoder().encode(SECRET));
    expect(await verifySession(expired)).toBeNull();
  });
});
