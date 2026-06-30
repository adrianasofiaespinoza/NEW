'use client';
import Link from 'next/link';
import { useCartTotals } from '@/lib/store';

export function CartSummary() {
  const { subtotalStr, shippingStr, totalStr, shipMsg } = useCartTotals();

  return (
    <div style={{ position: 'sticky', top: '90px', background: '#FBFAF6', border: '1px solid #E2DFD5', borderRadius: '3px', padding: '30px' }}>
      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '26px', marginBottom: '22px' }}>Resumen</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '12px' }}>
        <span style={{ color: '#6B6E66' }}>Subtotal</span><span>{subtotalStr}</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '18px' }}>
        <span style={{ color: '#6B6E66' }}>Envío</span><span style={{ color: '#3B4A3F' }}>{shippingStr}</span>
      </div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '18px' }}>
        <input
          placeholder="Código promocional"
          style={{ flex: 1, padding: '12px 14px', border: '1px solid #d6d0c2', background: '#fff', fontFamily: 'inherit', fontSize: '13px', outline: 'none', borderRadius: '2px' }}
        />
        <button style={{ cursor: 'pointer', padding: '12px 16px', border: '1px solid #20221E', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', borderRadius: '2px', background: 'none', fontFamily: 'inherit' }}>
          Aplicar
        </button>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', borderTop: '1px solid #E2DFD5', paddingTop: '16px', marginBottom: '6px' }}>
        <span>Total</span><span>{totalStr}</span>
      </div>
      <div style={{ fontSize: '11px', color: '#8a8d84', marginBottom: '20px' }}>{shipMsg}</div>
      <Link href="/checkout" style={{ display: 'block', textAlign: 'center', background: '#3B4A3F', color: '#F3F1EA', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '16px', borderRadius: '2px' }}>
        Finalizar compra
      </Link>
      <div style={{ textAlign: 'center', fontSize: '11px', color: '#8a8d84', marginTop: '16px', letterSpacing: '0.06em' }}>
        Pago seguro · Visa · Mastercard · PayPal
      </div>
    </div>
  );
}
