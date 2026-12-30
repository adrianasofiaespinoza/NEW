'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@/lib/store';
import { useCart } from '@/lib/catalog-context';
import { tintFor } from '@/lib/data';
import { formatUsd } from '@/lib/pricing';
import { fieldErrors, shippingSchema } from '@/lib/validation';

const STEP_LABELS = { 1: 'Envío', 2: 'Pago', 3: 'Revisión' };

type Shipping = { email: string; firstName: string; lastName: string; address: string; city: string; postalCode: string; country: string };
const EMPTY: Shipping = { email: '', firstName: '', lastName: '', address: '', city: '', postalCode: '', country: 'Ecuador' };

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [shipping, setShipping] = useState<Shipping>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [placing, setPlacing] = useState(false);
  const router = useRouter();
  const { clearCart, showToast } = useStore(useShallow((s) => ({ clearCart: s.clearCart, showToast: s.showToast })));
  const { lines, subtotalStr, shippingStr, totalStr } = useCart();

  // Prefill with the account email and the last address used.
  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then(({ user, lastAddress }) => {
        if (lastAddress) setShipping(lastAddress);
        else if (user) setShipping((s) => ({ ...s, email: user.email, firstName: user.name.split(' ')[0] ?? '' }));
      })
      .catch(() => {});
  }, []);

  const cartItems = lines.map((l) => ({
    ...l, name: l.product.name, tint: tintFor(l.id), lineStr: formatUsd(l.unitPriceCents * l.qty),
  }));

  const field = (key: keyof Shipping) => ({
    value: shipping[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setShipping((s) => ({ ...s, [key]: e.target.value })),
  });
  const err = (key: keyof Shipping) =>
    errors[key] ? <div style={{ color: '#9c3b32', fontSize: '12px', marginTop: '6px' }}>{errors[key]}</div> : null;

  const goToPayment = () => {
    const result = shippingSchema.safeParse(shipping);
    if (!result.success) { setErrors(fieldErrors(result.error)); return; }
    setErrors({});
    setStep(2);
  };

  const handlePlace = async () => {
    setPlacing(true);
    setSubmitError(null);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: lines.map((l) => ({ productId: l.id, size: l.size, quantity: l.qty })),
          shipping,
        }),
      });
      const data = await res.json();
      if (!res.ok) { setSubmitError(data.error ?? 'No se pudo completar el pedido'); return; }
      clearCart();
      showToast(`Pedido #NEW-${data.order.id} confirmado`);
      router.push('/cuenta');
      router.refresh();
    } catch {
      setSubmitError('No se pudo conectar con el servidor. Inténtalo de nuevo.');
    } finally {
      setPlacing(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '14px 16px',
    border: '1px solid #d6d0c2', background: '#FBFAF6',
    fontFamily: 'inherit', fontSize: '14px', outline: 'none', borderRadius: '2px',
  };
  const labelStyle: React.CSSProperties = {
    fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6B6E66', marginBottom: '6px',
  };

  return (
    <div style={{ animation: 'fadeIn .5s ease both' }}>
      <section style={{ maxWidth: '1080px', margin: '0 auto', padding: '44px 32px 0' }}>
        <div style={{ textAlign: 'center' }}>
          <Link href="/" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontSize: '26px', letterSpacing: '0.24em' }}>NEW</Link>
        </div>

        {/* Steps */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '30px' }}>
          {([1, 2, 3] as const).map((n) => {
            const active = step === n, done = step > n;
            return (
              <div key={n} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '26px', height: '26px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', background: active || done ? '#3B4A3F' : 'transparent', color: active || done ? '#F3F1EA' : '#8a8d84', border: `1px solid ${active || done ? '#3B4A3F' : '#cfc9ba'}` }}>{done ? '✓' : n}</span>
                <span style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: active || done ? '#20221E' : '#8a8d84' }}>{STEP_LABELS[n]}</span>
                {n < 3 && <span style={{ width: '36px', height: '1px', background: '#d6d0c2', margin: '0 6px' }} />}
              </div>
            );
          })}
        </div>
      </section>

      <section style={{ maxWidth: '1080px', margin: '0 auto', padding: '44px 32px 110px' }}>
        <div className="g-checkout">

          {/* Left — step content */}
          <div>
            {step === 1 && (
              <div style={{ animation: 'fadeUp .4s ease both' }}>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '30px', margin: '0 0 24px' }}>Datos de envío</h2>
                <div style={{ display: 'grid', gap: '16px' }}>
                  <div><div style={labelStyle}>Email</div><input type="email" placeholder="tu@correo.com" style={inputStyle} {...field('email')} />{err('email')}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div><div style={labelStyle}>Nombre</div><input style={inputStyle} {...field('firstName')} />{err('firstName')}</div>
                    <div><div style={labelStyle}>Apellidos</div><input style={inputStyle} {...field('lastName')} />{err('lastName')}</div>
                  </div>
                  <div><div style={labelStyle}>Dirección</div><input placeholder="Calle y número" style={inputStyle} {...field('address')} />{err('address')}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                    <div><div style={labelStyle}>Ciudad</div><input style={inputStyle} {...field('city')} />{err('city')}</div>
                    <div><div style={labelStyle}>Código postal</div><input style={inputStyle} {...field('postalCode')} />{err('postalCode')}</div>
                    <div><div style={labelStyle}>País</div><input style={inputStyle} {...field('country')} />{err('country')}</div>
                  </div>
                </div>
                <button onClick={goToPayment} disabled={lines.length === 0} style={{ cursor: 'pointer', display: 'block', width: '100%', textAlign: 'center', background: '#3B4A3F', color: '#F3F1EA', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '16px', borderRadius: '2px', marginTop: '28px', border: 'none', fontFamily: 'inherit' }}>Continuar al pago</button>
              </div>
            )}

            {step === 2 && (
              <div style={{ animation: 'fadeUp .4s ease both' }}>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '30px', margin: '0 0 24px' }}>Pago</h2>
                <div style={{ border: '1px solid #E2DFD5', borderRadius: '3px', padding: '22px', background: '#FBFAF6' }}>
                  <div style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#3B4A3F', marginBottom: '8px' }}>Pago simulado</div>
                  <div style={{ fontSize: '14px', color: '#3A3D37', lineHeight: 1.6 }}>
                    NEW es una tienda de demostración: no se cobra nada y no se piden datos de tarjeta.
                    Al confirmar, el pedido se guarda en la base de datos y se descuenta el stock.
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }}>
                  <button onClick={() => setStep(1)} style={{ cursor: 'pointer', padding: '16px 24px', border: '1px solid #20221E', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', borderRadius: '2px', background: 'none', fontFamily: 'inherit' }}>Atrás</button>
                  <button onClick={() => setStep(3)} style={{ cursor: 'pointer', flex: 1, textAlign: 'center', background: '#3B4A3F', color: '#F3F1EA', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '16px', borderRadius: '2px', border: 'none', fontFamily: 'inherit' }}>Revisar pedido</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div style={{ animation: 'fadeUp .4s ease both' }}>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '30px', margin: '0 0 24px' }}>Revisión</h2>
                {[
                  { label: 'Envío a', body: `${shipping.firstName} ${shipping.lastName}\n${shipping.address}, ${shipping.postalCode} ${shipping.city}\n${shipping.country} · ${shipping.email}` },
                  { label: 'Método de pago', body: 'Pago simulado (tienda de demostración)' },
                  { label: 'Entrega estimada', body: '2–4 días laborables · Envío estándar' },
                ].map((item) => (
                  <div key={item.label} style={{ border: '1px solid #E2DFD5', borderRadius: '3px', padding: '22px', marginBottom: '16px' }}>
                    <div style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#3B4A3F', marginBottom: '8px' }}>{item.label}</div>
                    <div style={{ fontSize: '14px', color: '#3A3D37', whiteSpace: 'pre-line' }}>{item.body}</div>
                  </div>
                ))}
                {submitError && (
                  <div role="alert" style={{ border: '1px solid #e3c4bf', background: '#f8ecea', color: '#9c3b32', borderRadius: '3px', padding: '14px 18px', fontSize: '14px', marginBottom: '16px' }}>
                    {submitError}. <Link href="/carrito" style={{ textDecoration: 'underline' }}>Revisar el carrito</Link>
                  </div>
                )}
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button onClick={() => setStep(2)} style={{ cursor: 'pointer', padding: '16px 24px', border: '1px solid #20221E', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', borderRadius: '2px', background: 'none', fontFamily: 'inherit' }}>Atrás</button>
                  <button onClick={handlePlace} disabled={placing || lines.length === 0} style={{ cursor: placing ? 'wait' : 'pointer', opacity: placing ? 0.7 : 1, flex: 1, textAlign: 'center', background: '#3B4A3F', color: '#F3F1EA', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '16px', borderRadius: '2px', border: 'none', fontFamily: 'inherit' }}>
                    {placing ? 'Procesando…' : `Confirmar pedido — ${totalStr}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order summary */}
          <div style={{ background: '#FBFAF6', border: '1px solid #E2DFD5', borderRadius: '3px', padding: '28px' }}>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '24px', marginBottom: '20px' }}>Tu pedido</div>
            {cartItems.map((item) => (
              <div key={`${item.id}-${item.size}`} style={{ display: 'flex', gap: '14px', padding: '12px 0', borderBottom: '1px solid #ECE8DE' }}>
                <div style={{ width: '54px', height: '70px', background: item.tint, borderRadius: '2px', flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: 500 }}>{item.name}</div>
                  <div style={{ fontSize: '12px', color: '#8a8d84' }}>Talla {item.size} · x{item.qty}</div>
                </div>
                <div style={{ fontSize: '13px' }}>{item.lineStr}</div>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginTop: '16px' }}><span style={{ color: '#6B6E66' }}>Subtotal</span><span>{subtotalStr}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginTop: '8px' }}><span style={{ color: '#6B6E66' }}>Envío</span><span style={{ color: '#3B4A3F' }}>{shippingStr}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '17px', borderTop: '1px solid #E2DFD5', paddingTop: '14px', marginTop: '14px' }}><span>Total</span><span>{totalStr}</span></div>
            <div style={{ textAlign: 'center', fontSize: '11px', color: '#8a8d84', marginTop: '18px', letterSpacing: '0.14em', textTransform: 'uppercase' }}>Pago simulado · tienda de demostración</div>
          </div>
        </div>
      </section>
    </div>
  );
}
