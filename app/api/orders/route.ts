import { NextResponse } from 'next/server';
import { jsonError, parseBody, requireUser } from '@/lib/api';
import { createOrder, listOrders, OrderError } from '@/lib/orders';
import { orderSchema } from '@/lib/validation';

export async function GET() {
  const { user, response } = await requireUser();
  if (response) return response;
  return NextResponse.json({ orders: await listOrders(user.id) });
}

export async function POST(request: Request) {
  const { user, response } = await requireUser();
  if (response) return response;
  const body = await parseBody(request, orderSchema);
  if (body.response) return body.response;
  try {
    const order = await createOrder(user.id, body.data);
    return NextResponse.json({ order }, { status: 201 });
  } catch (err) {
    if (err instanceof OrderError) return jsonError(err.status, err.message);
    throw err;
  }
}
