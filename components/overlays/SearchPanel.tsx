'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { useShallow } from 'zustand/react/shallow';
import { tintFor, usd } from '@/lib/data';
import { useProducts } from '@/lib/catalog-context';

const SUGGESTIONS = ['Abrigos', 'Punto', 'Vestidos', 'Camisas', 'Accesorios', 'Novedades'];

export function SearchPanel() {
  const { searchOpen, setSearchOpen } = useStore(useShallow((s) => ({
    searchOpen: s.searchOpen,
    setSearchOpen: s.setSearchOpen,
  })));
  const [query, setQuery] = useState('');
  const PRODUCTS = useProducts();
  const router = useRouter();

  if (!searchOpen) return null;

  const q = query.trim().toLowerCase();
  const results = q
    ? PRODUCTS.filter((p) => `${p.name} ${p.cat} ${p.gender}`.toLowerCase().includes(q))
    : [];

  const close = () => { setSearchOpen(false); setQuery(''); };

  const goProduct = (id: number) => { close(); router.push(`/producto/${id}`); };
  const goCategory = (cat: string) => {
    close();
    router.push(cat === 'Novedades' ? '/tienda' : `/tienda?cat=${cat}`);
  };

  return (
    <>
      <div onClick={close} style={{ position: 'fixed', inset: 0, zIndex: 80, background: 'rgba(25,27,23,0.35)', backdropFilter: 'blur(2px)', animation: 'fadeIn .25s ease both' }} />
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 81, background: '#F3F1EA', padding: '30px 32px 40px', animation: 'fadeUp .3s ease both', boxShadow: '0 20px 50px rgba(0,0,0,0.15)' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', borderBottom: '1px solid #20221E', paddingBottom: '14px' }}>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: '22px', color: '#3B4A3F' }}>Buscar</span>
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="¿Qué estás buscando?"
              style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: '24px', fontFamily: "'Cormorant Garamond', serif", color: '#20221E' }}
            />
            <button onClick={close} style={{ cursor: 'pointer', background: 'none', border: 'none', fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#6B6E66', fontFamily: 'inherit' }}>
              Cerrar ✕
            </button>
          </div>

          {/* Suggestions */}
          <div style={{ marginTop: '22px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => goCategory(s)} style={{ cursor: 'pointer', background: 'none', fontSize: '12px', letterSpacing: '0.08em', padding: '8px 16px', border: '1px solid #cfc9ba', borderRadius: '40px', color: '#3A3D37', fontFamily: 'inherit' }}>
                {s}
              </button>
            ))}
          </div>

          {/* Results */}
          {results.length > 0 && (
            <div style={{ marginTop: '26px', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px' }}>
              {results.slice(0, 4).map((p) => (
                <button key={p.id} onClick={() => goProduct(p.id)} style={{ cursor: 'pointer', background: 'none', border: 'none', textAlign: 'left', padding: 0, fontFamily: 'inherit' }}>
                  <div style={{ aspectRatio: '3/4', background: tintFor(p.id), borderRadius: '3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontSize: '9px', color: 'rgba(60,52,40,0.4)', textTransform: 'uppercase' }}>
                    [ {p.name} ]
                  </div>
                  <div style={{ fontSize: '13px', marginTop: '8px' }}>{p.name}</div>
                  <div style={{ fontSize: '12px', color: '#8a8d84' }}>{usd(p.price)}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
