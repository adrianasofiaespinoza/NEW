'use client';
import { useCart, useProducts } from '@/lib/catalog-context';
import { formatUsd } from '@/lib/pricing';
import { ProductCard }  from '@/components/ui/ProductCard';
import { CartItemRow }  from '@/components/carrito/CartItemRow';
import { CartSummary }  from '@/components/carrito/CartSummary';
import { EmptyCart }    from '@/components/carrito/EmptyCart';

export default function CarritoPage() {
  const products = useProducts();
  const featured = products.filter((p) => p.badge).slice(0, 4);
  const { lines, count } = useCart();

  const cartItems = lines.map((l) => ({ ...l, lineStr: formatUsd(l.unitPriceCents * l.qty) }));

  return (
    <div style={{ animation: 'fadeIn .5s ease both' }}>
      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '48px 32px 0' }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: 'clamp(40px,5vw,64px)', margin: 0 }}>Tu carrito</h1>
        <p style={{ color: '#6B6E66', fontSize: '14px', margin: '10px 0 0' }}>{count} artículos</p>
      </section>

      {lines.length === 0 ? (
        <EmptyCart />
      ) : (
        <>
          <section className="mob-px" style={{ maxWidth: '1320px', margin: '0 auto', padding: '40px 32px 0' }}>
            <div className="g2-cart">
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

          <section className="mob-px" style={{ maxWidth: '1320px', margin: '0 auto', padding: '90px 32px 110px' }}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '32px', margin: '0 0 24px' }}>Quizá te guste</h2>
            <div className="g4">
              {featured.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
