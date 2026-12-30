import { NextResponse } from 'next/server';
import { getProducts } from '@/lib/catalog';

/** GET /api/products?category=Abrigos&sort=price_asc|price_desc */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const sort = searchParams.get('sort');
  let products = await getProducts();
  if (category) products = products.filter((p) => p.cat === category);
  if (sort === 'price_asc') products = [...products].sort((a, b) => a.price - b.price);
  if (sort === 'price_desc') products = [...products].sort((a, b) => b.price - a.price);
  return NextResponse.json({ products });
}
