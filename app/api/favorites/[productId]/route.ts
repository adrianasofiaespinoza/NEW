import { NextResponse } from 'next/server';
import { jsonError, requireUser } from '@/lib/api';
import { listFavorites, removeFavorite } from '@/lib/favorites';

export async function DELETE(_request: Request, { params }: { params: Promise<{ productId: string }> }) {
  const { user, response } = await requireUser();
  if (response) return response;
  const productId = Number((await params).productId);
  if (!Number.isInteger(productId) || productId <= 0) return jsonError(400, 'Producto no válido');
  await removeFavorite(user.id, productId);
  return NextResponse.json({ productIds: await listFavorites(user.id) });
}
