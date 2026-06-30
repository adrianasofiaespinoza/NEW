import Link from 'next/link';
import { PRODUCTS } from '@/lib/data';
import { ProductCard }    from '@/components/ui/ProductCard';
import { ProductGallery } from '@/components/producto/ProductGallery';
import { ProductInfo }    from '@/components/producto/ProductInfo';
import { ProductReviews } from '@/components/producto/ProductReviews';

export default function ProductoPage({ params }: { params: { id: string } }) {
  const product = PRODUCTS.find((p) => p.id === Number(params.id)) ?? PRODUCTS[0];

  const related = PRODUCTS
    .filter((p) => p.cat === product.cat && p.id !== product.id)
    .concat(PRODUCTS.filter((p) => p.id !== product.id))
    .slice(0, 4);

  return (
    <div style={{ animation: 'fadeIn .5s ease both' }}>
      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '28px 32px 0' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8a8d84', marginBottom: '24px' }}>
          <Link href="/">Inicio</Link> · <Link href="/tienda">Tienda</Link> · <span style={{ color: '#3A3D37' }}>{product.name}</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: '56px', alignItems: 'start' }}>
          <ProductGallery product={product} />
          <ProductInfo product={product} />
        </div>
      </section>

      <ProductReviews />

      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '90px 32px 110px' }}>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '34px', margin: '0 0 26px' }}>Completa el look</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '20px 18px' }}>
          {related.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}
