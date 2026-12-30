import 'server-only';
import { NextResponse } from 'next/server';
import type { ZodType } from 'zod';
import { currentUser } from '@/lib/auth';
import { fieldErrors } from '@/lib/validation';

export const jsonError = (status: number, error: string, fields?: Record<string, string>) =>
  NextResponse.json({ error, ...(fields ? { fields } : {}) }, { status });

/** Parses and validates a JSON body. Returns the data or a 400 response. */
export async function parseBody<T>(request: Request, schema: ZodType<T>) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return { response: jsonError(400, 'El cuerpo de la petición no es JSON válido') };
  }
  const result = schema.safeParse(body);
  if (!result.success) {
    return { response: jsonError(400, 'Revisa los datos del formulario', fieldErrors(result.error)) };
  }
  return { data: result.data };
}

/** The logged-in user, or a 401 response. */
export async function requireUser() {
  const user = await currentUser();
  return user ? { user } : { response: jsonError(401, 'Inicia sesión para continuar') };
}
