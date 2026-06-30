'use client';
import { useState } from 'react';
import Image from 'next/image';
import { TINTS } from '@/lib/data';
import type { Product } from '@/types';

export function ProductGallery({ product }: { product: Product }) {
  const [gallery, setGallery] = useState(0);
  const mainTint = TINTS[(product.id - 1 + gallery) % TINTS.length];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '78px 1fr', gap: '16px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {[0, 1, 2, 3].map((i) => (
          <button
            key={i}
            onClick={() => setGallery(i)}
            style={{
              cursor: 'pointer',
              aspectRatio: '3/4',
              background: TINTS[(product.id - 1 + i) % TINTS.length],
              borderRadius: '2px',
              border: `1px solid ${gallery === i ? '#20221E' : 'transparent'}`,
              padding: 0,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {product.image && (
              <Image
                src={product.image}
                alt=""
                fill
                sizes="78px"
                style={{ objectFit: 'cover', opacity: gallery === i ? 1 : 0.6 }}
              />
            )}
          </button>
        ))}
      </div>
      <div style={{ aspectRatio: '3/4', background: mainTint, borderRadius: '3px', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {product.image
          ? <Image src={product.image} alt={product.name} fill sizes="(max-width:1320px) 45vw, 590px" style={{ objectFit: 'cover' }} />
          : <span style={{ fontFamily: 'monospace', fontSize: '10px', letterSpacing: '0.14em', color: 'rgba(60,52,40,0.4)', textTransform: 'uppercase' }}>[ {product.name} · vista {gallery + 1} ]</span>
        }
      </div>
    </div>
  );
}
