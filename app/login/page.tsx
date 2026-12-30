import type { Metadata } from 'next';
import { AuthForm } from '@/components/auth/AuthForm';

export const metadata: Metadata = { title: 'Entrar — NEW' };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  // Only allow redirects inside the site.
  const redirectTo = next && next.startsWith('/') && !next.startsWith('//') ? next : '/cuenta';
  return <AuthForm redirectTo={redirectTo} />;
}
