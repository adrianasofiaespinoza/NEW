import Link from 'next/link';
import { ProductCard } from '@/components/ui/ProductCard';
import { getProducts } from '@/lib/catalog';

export async function NewArrivals() {
  const products = await getProducts();
  const featured = products.filter((p) => p.badge).concat(products.filter((p) => !p.badge)).slice(0, 4);
  return (
    <section className="mob-px" style={{ maxWidth: '1320px', margin: '0 auto', padding: '80px 32px 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '24px' }}>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: 'clamp(26px,3vw,34px)', margin: 0 }}>Novedades</h2>
        <Link href="/tienda" style={{ fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#3B4A3F', borderBottom: '1px solid #c3bdae', paddingBottom: '3px' }}>Toda la tienda →</Link>
      </div>
      <div className="g4">
        {featured.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
