import 'server-only';
import { cookies } from 'next/headers';
import { SESSION_COOKIE, SESSION_DAYS, signSession, verifySession } from '@/lib/session-token';
import { getUserById } from '@/lib/users';
import type { SessionUser } from '@/types';

export async function startSession(userId: number) {
  const store = await cookies();
  store.set(SESSION_COOKIE, await signSession(userId), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
}

export async function endSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

/** The logged-in user, or null. Reads the cookie and checks that the user still exists. */
export async function currentUser(): Promise<SessionUser | null> {
  const userId = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  return userId ? getUserById(userId) : null;
}
