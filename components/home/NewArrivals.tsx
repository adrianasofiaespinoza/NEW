import Link from 'next/link';
import { ProductCard } from '@/components/ui/ProductCard';
import { PRODUCTS } from '@/lib/data';

const featured = PRODUCTS.filter((p) => p.badge).concat(PRODUCTS).slice(0, 4);

export function NewArrivals() {
  return (
    <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '96px 32px 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '30px' }}>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '34px', margin: 0 }}>Novedades</h2>
        <Link href="/tienda" style={{ fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#3B4A3F', borderBottom: '1px solid #c3bdae', paddingBottom: '3px' }}>Toda la tienda →</Link>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '20px 18px' }}>
        {featured.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
