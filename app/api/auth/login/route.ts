import { NextResponse } from 'next/server';
import { jsonError, parseBody } from '@/lib/api';
import { startSession } from '@/lib/auth';
import { authenticate } from '@/lib/users';
import { loginSchema } from '@/lib/validation';

export async function POST(request: Request) {
  const { data, response } = await parseBody(request, loginSchema);
  if (response) return response;
  const user = await authenticate(data.email, data.password);
  if (!user) return jsonError(401, 'Correo o contraseña incorrectos');
  await startSession(user.id);
  return NextResponse.json({ user });
}
