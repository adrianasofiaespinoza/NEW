'use client';
import { useState, useMemo } from 'react';
import { useProducts } from '@/lib/catalog-context';
import { ProductCard } from '@/components/ui/ProductCard';
import { FilterBar }   from '@/components/tienda/FilterBar';

export default function TiendaPage() {
  const [cat, setCat]   = useState('Todo');
  const [sort, setSort] = useState('Destacados');
  const PRODUCTS = useProducts();

  const products = useMemo(() => {
    let list = cat === 'Todo' ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat);
    if (sort === 'Precio ↑') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'Precio ↓') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [cat, sort, PRODUCTS]);

  return (
    <div style={{ animation: 'fadeIn .5s ease both' }}>
      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '48px 32px 0' }}>
        <div style={{ textAlign: 'center', marginBottom: '8px', fontSize: '11px', letterSpacing: '0.24em', textTransform: 'uppercase', color: '#3B4A3F' }}>Tienda</div>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: 'clamp(40px,5vw,68px)', textAlign: 'center', margin: 0 }}>Toda la colección</h1>
        <p style={{ textAlign: 'center', color: '#6B6E66', fontSize: '14px', margin: '14px 0 0' }}>{products.length} artículos · {cat}</p>
      </section>

      <FilterBar cat={cat} sort={sort} onCat={setCat} onSort={setSort} />

      <section className="mob-px" style={{ maxWidth: '1320px', margin: '0 auto', padding: '30px 32px 110px' }}>
        <div className="g4-store">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}
