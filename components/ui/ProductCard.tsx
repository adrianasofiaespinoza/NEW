'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { useShallow } from 'zustand/react/shallow';
import { tintFor, usd } from '@/lib/data';
import type { Product } from '@/types';

interface Props {
  product: Product;
  showQuickAdd?: boolean;
}

export function ProductCard({ product, showQuickAdd = false }: Props) {
  const { toggleFav, faved, addToCart } = useStore(useShallow((s) => ({
    toggleFav: s.toggleFav,
    faved: s.favs.includes(product.id),
    addToCart: s.addToCart,
  })));

  const tint = tintFor(product.id);

  return (
    <div style={{ position: 'relative' }}>
      <Link href={`/producto/${product.id}`} style={{ display: 'block' }}>
        <div
          style={{
            aspectRatio: '3/4',
            background: tint,
            borderRadius: '3px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              style={{ objectFit: 'cover' }}
            />
          ) : (
            <div
              style={{
                position: 'absolute', inset: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'monospace', fontSize: '9.5px', letterSpacing: '0.14em',
                color: 'rgba(60,52,40,0.38)', textTransform: 'uppercase',
              }}
            >
              [ {product.name} ]
            </div>
          )}
          {product.badge && (
            <div
              style={{
                position: 'absolute', top: '12px', left: '12px', zIndex: 1,
                background: '#191B17', color: '#EDEBE3',
                fontSize: '9px', letterSpacing: '0.14em', textTransform: 'uppercase',
                padding: '5px 9px', borderRadius: '2px',
              }}
            >
              {product.badge}
            </div>
          )}
        </div>
      </Link>

      {/* Fav button */}
      <button
        onClick={() => toggleFav(product.id)}
        style={{
          cursor: 'pointer', position: 'absolute', top: '10px', right: '10px',
          width: '30px', height: '30px', borderRadius: '50%',
          background: 'rgba(243,241,234,0.85)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '13px', color: faved ? '#3B4A3F' : '#7d7a70',
          border: 'none', zIndex: 1,
        }}
      >
        {faved ? '●' : '○'}
      </button>

      {/* Info */}
      <div style={{ padding: '12px 2px 0' }}>
        <div style={{ fontSize: '14px', fontWeight: 500 }}>{product.name}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3px' }}>
          <span style={{ fontSize: '12px', color: '#8a8d84', letterSpacing: '0.04em' }}>{product.cat}</span>
          <span style={{ fontSize: '13px' }}>{usd(product.price)}</span>
        </div>
      </div>

      {showQuickAdd && (
        <button
          onClick={() => addToCart(product.id, 'M')}
          style={{
            cursor: 'pointer', display: 'block', width: '100%', textAlign: 'center',
            marginTop: '10px', border: '1px solid #20221E', background: 'none',
            fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase',
            padding: '11px', borderRadius: '2px', fontFamily: 'inherit', color: '#20221E',
          }}
        >
          Añadir al carrito
        </button>
      )}
    </div>
  );
}
