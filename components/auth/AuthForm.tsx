'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';

type Mode = 'login' | 'register';

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '14px 16px', border: '1px solid #d6d0c2',
  background: '#FBFAF6', fontFamily: 'inherit', fontSize: '14px', outline: 'none', borderRadius: '2px',
};
const labelStyle: React.CSSProperties = {
  fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6B6E66', marginBottom: '6px', display: 'block',
};

export function AuthForm({ redirectTo }: { redirectTo: string }) {
  const [mode, setMode] = useState<Mode>('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const setUser = useStore((s) => s.setUser);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    setError(null);
    const body = mode === 'login' ? { email: form.email, password: form.password } : form;
    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors(data.fields ?? {});
        setError(data.error);
        return;
      }
      setUser(data.user);
      router.push(redirectTo);
      router.refresh();
    } catch {
      setError('No se pudo conectar con el servidor');
    } finally {
      setLoading(false);
    }
  };

  const fieldError = (key: string) =>
    errors[key] ? <div style={{ color: '#9c3b32', fontSize: '12px', marginTop: '6px' }}>{errors[key]}</div> : null;

  return (
    <div style={{ animation: 'fadeIn .5s ease both' }}>
      <section style={{ maxWidth: '460px', margin: '0 auto', padding: '64px 24px 110px' }}>
        <div style={{ textAlign: 'center', fontSize: '11px', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#3B4A3F', marginBottom: '10px' }}>Mi cuenta</div>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: 'clamp(38px,4.5vw,52px)', margin: 0, textAlign: 'center' }}>
          {mode === 'login' ? 'Bienvenida de nuevo' : 'Crea tu cuenta'}
        </h1>

        <div role="tablist" style={{ display: 'flex', marginTop: '32px', borderBottom: '1px solid #E2DFD5' }}>
          {(['login', 'register'] as const).map((m) => (
            <button
              key={m}
              role="tab"
              aria-selected={mode === m}
              onClick={() => { setMode(m); setErrors({}); setError(null); }}
              style={{ flex: 1, cursor: 'pointer', padding: '12px 0', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', background: 'none', border: 'none', borderBottom: `2px solid ${mode === m ? '#20221E' : 'transparent'}`, color: mode === m ? '#20221E' : '#8a8d84', fontFamily: 'inherit' }}
            >
              {m === 'login' ? 'Entrar' : 'Registrarse'}
            </button>
          ))}
        </div>

        <form onSubmit={submit} noValidate style={{ display: 'grid', gap: '16px', marginTop: '28px' }}>
          {mode === 'register' && (
            <div>
              <label htmlFor="name" style={labelStyle}>Nombre</label>
              <input id="name" name="name" autoComplete="name" value={form.name} onChange={onChange} style={inputStyle} />
              {fieldError('name')}
            </div>
          )}
          <div>
            <label htmlFor="email" style={labelStyle}>Email</label>
            <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} style={inputStyle} />
            {fieldError('email')}
          </div>
          <div>
            <label htmlFor="password" style={labelStyle}>Contraseña</label>
            <input id="password" name="password" type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={form.password} onChange={onChange} style={inputStyle} />
            {fieldError('password')}
          </div>
          {error && !Object.keys(errors).length && (
            <div role="alert" style={{ color: '#9c3b32', fontSize: '13px' }}>{error}</div>
          )}
          <button type="submit" disabled={loading} style={{ cursor: loading ? 'wait' : 'pointer', marginTop: '8px', background: '#3B4A3F', color: '#F3F1EA', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '16px', borderRadius: '2px', border: 'none', fontFamily: 'inherit', opacity: loading ? 0.7 : 1 }}>
            {loading ? 'Un momento…' : mode === 'login' ? 'Entrar' : 'Crear cuenta'}
          </button>
        </form>
      </section>
    </div>
  );
}
