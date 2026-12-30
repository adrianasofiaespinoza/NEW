import { NextResponse } from 'next/server';
import { jsonError, parseBody } from '@/lib/api';
import { startSession } from '@/lib/auth';
import { EmailTakenError, registerUser } from '@/lib/users';
import { registerSchema } from '@/lib/validation';

export async function POST(request: Request) {
  const { data, response } = await parseBody(request, registerSchema);
  if (response) return response;
  try {
    const user = await registerUser(data);
    await startSession(user.id);
    return NextResponse.json({ user }, { status: 201 });
  } catch (err) {
    if (err instanceof EmailTakenError) return jsonError(409, err.message, { email: err.message });
    throw err;
  }
}
