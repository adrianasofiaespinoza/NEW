import { NextResponse } from 'next/server';
import { jsonError, parseBody, requireUser } from '@/lib/api';
import { currentUser } from '@/lib/auth';
import { lastShippingAddress } from '@/lib/orders';
import { updateUserName } from '@/lib/users';
import { updateProfileSchema } from '@/lib/validation';

/** The session user (or null) and the last shipping address used, to prefill the checkout. */
export async function GET() {
  const user = await currentUser();
  const lastAddress = user ? await lastShippingAddress(user.id) : null;
  return NextResponse.json({ user, lastAddress });
}

export async function PATCH(request: Request) {
  const { user, response } = await requireUser();
  if (response) return response;
  const body = await parseBody(request, updateProfileSchema);
  if (body.response) return body.response;
  const updated = await updateUserName(user.id, body.data.name);
  return updated ? NextResponse.json({ user: updated }) : jsonError(404, 'Usuario no encontrado');
}
