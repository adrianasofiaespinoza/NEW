import bcrypt from 'bcryptjs';
import { eq } from 'drizzle-orm';
import { getDb, schema } from '@/lib/db';
import type { SessionUser } from '@/types';

export class EmailTakenError extends Error {}

let dummyHash: string | undefined;

const toSessionUser = (u: { id: number; name: string; email: string }): SessionUser =>
  ({ id: u.id, name: u.name, email: u.email });

export async function registerUser(input: { name: string; email: string; password: string }): Promise<SessionUser> {
  const db = getDb();
  const passwordHash = await bcrypt.hash(input.password, 10);
  const [user] = await db.insert(schema.users)
    .values({ name: input.name, email: input.email, passwordHash })
    .onConflictDoNothing({ target: schema.users.email })
    .returning();
  if (!user) throw new EmailTakenError('Ese correo ya tiene una cuenta');
  return toSessionUser(user);
}

/** Returns the user if the email and password match. Same error for both cases, so emails cannot be guessed. */
export async function authenticate(email: string, password: string): Promise<SessionUser | null> {
  const db = getDb();
  const user = await db.query.users.findFirst({ where: eq(schema.users.email, email) });
  // Compare against a dummy hash when the user does not exist, so both paths take similar time.
  dummyHash ??= await bcrypt.hash('not-a-real-password', 10);
  const hash = user?.passwordHash ?? dummyHash;
  const ok = await bcrypt.compare(password, hash);
  return user && ok ? toSessionUser(user) : null;
}

export async function getUserById(id: number): Promise<SessionUser | null> {
  const user = await getDb().query.users.findFirst({ where: eq(schema.users.id, id) });
  return user ? toSessionUser(user) : null;
}

export async function updateUserName(id: number, name: string): Promise<SessionUser | null> {
  const [user] = await getDb().update(schema.users).set({ name }).where(eq(schema.users.id, id)).returning();
  return user ? toSessionUser(user) : null;
}
