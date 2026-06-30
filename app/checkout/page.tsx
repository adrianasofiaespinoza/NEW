'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore, useCartTotals } from '@/lib/store';
import { PRODUCTS, tintFor } from '@/lib/data';

const STEP_LABELS = { 1: 'Envío', 2: 'Pago', 3: 'Revisión' };

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const router = useRouter();
  const { cart, clearCart, showToast } = useStore((s) => ({ cart: s.cart, clearCart: s.clearCart, showToast: s.showToast }));
  const { subtotalStr, shippingStr, totalStr } = useCartTotals();

  const cartItems = cart.map((c) => {
    const p = PRODUCTS.find((x) => x.id === c.id)!;
    return { ...c, name: p.name, tint: tintFor(p.id), lineStr: '$' + (p.price * c.qty).toLocaleString('en-US') };
  });

  const handlePlace = () => {
    clearCart();
    showToast('¡Pedido confirmado! Gracias.');
    router.push('/cuenta');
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
        <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: '56px', alignItems: 'start' }}>

          {/* Left — step content */}
          <div>
            {step === 1 && (
              <div style={{ animation: 'fadeUp .4s ease both' }}>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '30px', margin: '0 0 24px' }}>Datos de envío</h2>
                <div style={{ display: 'grid', gap: '16px' }}>
                  <div><div style={labelStyle}>Email</div><input placeholder="tu@correo.com" style={inputStyle} /></div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div><div style={labelStyle}>Nombre</div><input style={inputStyle} /></div>
                    <div><div style={labelStyle}>Apellidos</div><input style={inputStyle} /></div>
                  </div>
                  <div><div style={labelStyle}>Dirección</div><input placeholder="Calle y número" style={inputStyle} /></div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                    <div><div style={labelStyle}>Ciudad</div><input style={inputStyle} /></div>
                    <div><div style={labelStyle}>Código postal</div><input style={inputStyle} /></div>
                    <div><div style={labelStyle}>País</div><input defaultValue="España" style={inputStyle} /></div>
                  </div>
                </div>
                <button onClick={() => setStep(2)} style={{ cursor: 'pointer', display: 'block', width: '100%', textAlign: 'center', background: '#3B4A3F', color: '#F3F1EA', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '16px', borderRadius: '2px', marginTop: '28px', border: 'none', fontFamily: 'inherit' }}>Continuar al pago</button>
              </div>
            )}

            {step === 2 && (
              <div style={{ animation: 'fadeUp .4s ease both' }}>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '30px', margin: '0 0 24px' }}>Pago</h2>
                <div style={{ display: 'grid', gap: '16px' }}>
                  <div><div style={labelStyle}>Titular de la tarjeta</div><input style={inputStyle} /></div>
                  <div><div style={labelStyle}>Número de tarjeta</div><input placeholder="0000 0000 0000 0000" style={inputStyle} /></div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div><div style={labelStyle}>Caducidad</div><input placeholder="MM / AA" style={inputStyle} /></div>
                    <div><div style={labelStyle}>CVV</div><input placeholder="123" style={inputStyle} /></div>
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
                  { label: 'Envío a', body: 'Calle Serrano 21, 28001 Madrid\nEspaña · +34 600 000 000' },
                  { label: 'Método de pago', body: 'Visa terminada en •••• 4242' },
                  { label: 'Entrega estimada', body: '2–4 días laborables · Envío estándar' },
                ].map((item) => (
                  <div key={item.label} style={{ border: '1px solid #E2DFD5', borderRadius: '3px', padding: '22px', marginBottom: '16px' }}>
                    <div style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#3B4A3F', marginBottom: '8px' }}>{item.label}</div>
                    <div style={{ fontSize: '14px', color: '#3A3D37', whiteSpace: 'pre-line' }}>{item.body}</div>
                  </div>
                ))}
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button onClick={() => setStep(2)} style={{ cursor: 'pointer', padding: '16px 24px', border: '1px solid #20221E', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', borderRadius: '2px', background: 'none', fontFamily: 'inherit' }}>Atrás</button>
                  <button onClick={handlePlace} style={{ cursor: 'pointer', flex: 1, textAlign: 'center', background: '#3B4A3F', color: '#F3F1EA', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '16px', borderRadius: '2px', border: 'none', fontFamily: 'inherit' }}>
                    Pagar de forma segura — {totalStr}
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
            <div style={{ textAlign: 'center', fontSize: '11px', color: '#8a8d84', marginTop: '18px', letterSpacing: '0.14em', textTransform: 'uppercase' }}>Pago cifrado y seguro</div>
          </div>
        </div>
      </section>
    </div>
  );
}
