'use client';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { PRODUCTS } from '@/lib/data';
import { ProductCard } from '@/components/ui/ProductCard';

export default function FavoritosPage() {
  const favs = useStore((s) => s.favs);
  const favProducts = PRODUCTS.filter((p) => favs.includes(p.id));

  return (
    <div style={{ animation: 'fadeIn .5s ease both' }}>
      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '48px 32px 0', textAlign: 'center' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#3B4A3F', marginBottom: '10px' }}>Tu selección</div>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: 'clamp(40px,5vw,64px)', margin: 0 }}>Favoritos</h1>
      </section>

      {favProducts.length === 0 ? (
        <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '70px 32px 120px', textAlign: 'center' }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: '34px', color: '#3B4A3F' }}>Aún no has guardado nada</div>
          <p style={{ fontSize: '15px', color: '#6B6E66', margin: '16px 0 28px' }}>Toca el círculo en cualquier prenda para guardarla aquí.</p>
          <Link href="/tienda" style={{ display: 'inline-block', background: '#3B4A3F', color: '#F3F1EA', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '16px 34px', borderRadius: '2px' }}>Explorar la tienda</Link>
        </section>
      ) : (
        <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '40px 32px 110px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '24px 18px' }}>
            {favProducts.map((p) => <ProductCard key={p.id} product={p} showQuickAdd />)}
          </div>
        </section>
      )}
    </div>
  );
}
