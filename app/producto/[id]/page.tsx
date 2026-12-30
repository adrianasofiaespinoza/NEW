import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProduct, getProducts } from '@/lib/catalog';
import { ProductCard }    from '@/components/ui/ProductCard';
import { ProductGallery } from '@/components/producto/ProductGallery';
import { ProductInfo }    from '@/components/producto/ProductInfo';
import { ProductReviews } from '@/components/producto/ProductReviews';

export default async function ProductoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(Number(id));
  if (!product) notFound();
  const PRODUCTS = await getProducts();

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
        <div className="g-product">
          <ProductGallery product={product} />
          <ProductInfo product={product} />
        </div>
      </section>

      <ProductReviews />

      <section className="mob-px" style={{ maxWidth: '1320px', margin: '0 auto', padding: '90px 32px 110px' }}>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '34px', margin: '0 0 26px' }}>Completa el look</h2>
        <div className="g4">
          {related.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}
