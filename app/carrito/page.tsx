'use client';
import { useStore, useCartTotals } from '@/lib/store';
import { PRODUCTS } from '@/lib/data';
import { ProductCard }  from '@/components/ui/ProductCard';
import { CartItemRow }  from '@/components/carrito/CartItemRow';
import { CartSummary }  from '@/components/carrito/CartSummary';
import { EmptyCart }    from '@/components/carrito/EmptyCart';

const featured = PRODUCTS.filter((p) => p.badge).slice(0, 4);

export default function CarritoPage() {
  const cart  = useStore((s) => s.cart);
  const { count } = useCartTotals();

  const cartItems = cart.map((c) => {
    const p = PRODUCTS.find((x) => x.id === c.id)!;
    return { ...c, product: p, lineStr: '$' + (p.price * c.qty).toLocaleString('en-US') };
  });

  return (
    <div style={{ animation: 'fadeIn .5s ease both' }}>
      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '48px 32px 0' }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: 'clamp(40px,5vw,64px)', margin: 0 }}>Tu carrito</h1>
        <p style={{ color: '#6B6E66', fontSize: '14px', margin: '10px 0 0' }}>{count} artículos</p>
      </section>

      {cart.length === 0 ? (
        <EmptyCart />
      ) : (
        <>
          <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '40px 32px 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '56px', alignItems: 'start' }}>
              <div style={{ borderTop: '1px solid #20221E' }}>
                {cartItems.map((item) => (
                  <CartItemRow
                    key={`${item.id}-${item.size}`}
                    productId={item.id}
                    size={item.size}
                    qty={item.qty}
                    lineStr={item.lineStr}
                    product={item.product}
                  />
                ))}
              </div>
              <CartSummary />
            </div>
          </section>

          <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '90px 32px 110px' }}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '32px', margin: '0 0 24px' }}>Quizá te guste</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '18px' }}>
              {featured.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
