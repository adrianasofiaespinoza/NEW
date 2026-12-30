import { NextResponse } from 'next/server';
import { jsonError } from '@/lib/api';
import { getProduct } from '@/lib/catalog';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const product = await getProduct(Number((await params).id));
  return product ? NextResponse.json({ product }) : jsonError(404, 'Producto no encontrado');
}
