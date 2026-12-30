'use client';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { useCart } from '@/lib/catalog-context';
import { formatUsd } from '@/lib/pricing';
import { useShallow } from 'zustand/react/shallow';
import { tintFor } from '@/lib/data';

export function CartDrawer() {
  const { cartOpen, setCartOpen, changeQty, removeFromCart } = useStore(useShallow((s) => ({
    cartOpen: s.cartOpen,
    setCartOpen: s.setCartOpen,
    changeQty: s.changeQty,
    removeFromCart: s.removeFromCart,
  })));
  const { lines, subtotalStr, shippingStr, totalStr, shipMsg } = useCart();

  if (!cartOpen) return null;

  const cartItems = lines.map((l) => ({
    ...l, name: l.product.name, cat: l.product.cat, price: l.product.price, tint: tintFor(l.id),
    lineStr: formatUsd(l.unitPriceCents * l.qty),
  }));

  return (
    <>
      <div
        onClick={() => setCartOpen(false)}
        style={{ position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(25,27,23,0.4)', animation: 'fadeIn .3s ease both' }}
      />
      <aside
        style={{
          position: 'fixed', top: 0, right: 0, bottom: 0, zIndex: 91,
          width: '440px', maxWidth: '92vw',
          background: '#F3F1EA',
          display: 'flex', flexDirection: 'column',
          animation: 'slideIn .35s cubic-bezier(.2,.8,.2,1) both',
          boxShadow: '-12px 0 40px rgba(0,0,0,0.18)',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '26px 28px', borderBottom: '1px solid #E2DFD5' }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '26px' }}>
            Tu carrito <span style={{ fontSize: '16px', color: '#8a8d84' }}>({cartItems.reduce((a, c) => a + c.qty, 0)})</span>
          </div>
          <button onClick={() => setCartOpen(false)} style={{ cursor: 'pointer', background: 'none', border: 'none', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6B6E66', fontFamily: 'inherit' }}>
            Cerrar ✕
          </button>
        </div>

        {/* Empty */}
        {cartItems.length === 0 && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '18px', padding: '40px', textAlign: 'center' }}>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: '28px', color: '#3B4A3F' }}>Aún está vacío</div>
            <p style={{ fontSize: '14px', color: '#6B6E66', margin: 0 }}>Las prendas que añadas aparecerán aquí.</p>
            <Link href="/tienda" onClick={() => setCartOpen(false)} style={{ background: '#3B4A3F', color: '#F3F1EA', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '14px 28px', borderRadius: '2px' }}>
              Explorar la tienda
            </Link>
          </div>
        )}

        {/* Items */}
        {cartItems.length > 0 && (
          <>
            <div style={{ flex: 1, overflowY: 'auto', padding: '8px 28px' }}>
              {cartItems.map((item) => (
                <div key={`${item.id}-${item.size}`} style={{ display: 'flex', gap: '16px', padding: '20px 0', borderBottom: '1px solid #E2DFD5' }}>
                  <div style={{ width: '84px', height: '108px', flexShrink: 0, background: item.tint, borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontSize: '8px', color: 'rgba(60,52,40,0.4)', textAlign: 'center' }}>
                    [ {item.name} ]
                  </div>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '14px', fontWeight: 500 }}>{item.name}</span>
                      <span style={{ fontSize: '13px' }}>{item.lineStr}</span>
                    </div>
                    <div style={{ fontSize: '12px', color: '#8a8d84', marginTop: '3px' }}>Talla {item.size}</div>
                    <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #cfc9ba', borderRadius: '30px' }}>
                        <button onClick={() => changeQty(item.id, item.size, -1)} style={{ cursor: 'pointer', padding: '5px 12px', fontSize: '15px', color: '#3A3D37', background: 'none', border: 'none' }}>−</button>
                        <span style={{ fontSize: '13px', minWidth: '18px', textAlign: 'center' }}>{item.qty}</span>
                        <button onClick={() => changeQty(item.id, item.size, 1)} style={{ cursor: 'pointer', padding: '5px 12px', fontSize: '15px', color: '#3A3D37', background: 'none', border: 'none' }}>+</button>
                      </div>
                      <button onClick={() => removeFromCart(item.id, item.size)} style={{ cursor: 'pointer', background: 'none', border: 'none', borderBottom: '1px solid #d8cfc7', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#a08f86', fontFamily: 'inherit', padding: 0 }}>
                        Quitar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div style={{ padding: '22px 28px', borderTop: '1px solid #E2DFD5', background: '#EDEAE1' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '8px' }}>
                <span style={{ color: '#6B6E66' }}>Subtotal</span><span>{subtotalStr}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '14px' }}>
                <span style={{ color: '#6B6E66' }}>Envío</span><span style={{ color: '#3B4A3F' }}>{shippingStr}</span>
              </div>
              <div style={{ fontSize: '11px', color: '#8a8d84', marginBottom: '16px' }}>{shipMsg}</div>
              <Link href="/checkout" onClick={() => setCartOpen(false)} style={{ display: 'block', textAlign: 'center', background: '#3B4A3F', color: '#F3F1EA', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '16px', borderRadius: '2px' }}>
                Finalizar compra — {totalStr}
              </Link>
              <Link href="/carrito" onClick={() => setCartOpen(false)} style={{ display: 'block', textAlign: 'center', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6B6E66', marginTop: '14px' }}>
                Ver carrito completo
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
