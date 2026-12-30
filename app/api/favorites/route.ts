import { NextResponse } from 'next/server';
import { z } from 'zod';
import { parseBody, requireUser } from '@/lib/api';
import { addFavorites, listFavorites } from '@/lib/favorites';

export async function GET() {
  const { user, response } = await requireUser();
  if (response) return response;
  return NextResponse.json({ productIds: await listFavorites(user.id) });
}

/** POST { productIds: number[] }: saves one or more favorites (also used to merge guest favorites on login). */
export async function POST(request: Request) {
  const { user, response } = await requireUser();
  if (response) return response;
  const body = await parseBody(request, z.object({ productIds: z.array(z.number().int().positive()).max(100) }));
  if (body.response) return body.response;
  await addFavorites(user.id, body.data.productIds);
  return NextResponse.json({ productIds: await listFavorites(user.id) });
}
