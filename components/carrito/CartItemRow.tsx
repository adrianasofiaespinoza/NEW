'use client';
import Image from 'next/image';
import { useStore } from '@/lib/store';
import { useShallow } from 'zustand/react/shallow';
import { tintFor } from '@/lib/data';
import type { Product } from '@/types';

interface Props {
  productId: number;
  size: string;
  qty: number;
  lineStr: string;
  product: Product;
}

export function CartItemRow({ productId, size, qty, lineStr, product }: Props) {
  const { changeQty, removeFromCart } = useStore(useShallow((s) => ({
    changeQty: s.changeQty,
    removeFromCart: s.removeFromCart,
  })));
  const tint = tintFor(product.id);

  return (
    <div style={{ display: 'flex', gap: '22px', padding: '26px 0', borderBottom: '1px solid #E2DFD5' }}>
      <div style={{ width: '108px', height: '140px', flexShrink: 0, background: tint, borderRadius: '2px', position: 'relative', overflow: 'hidden' }}>
        {product.image
          ? <Image src={product.image} alt={product.name} fill sizes="108px" style={{ objectFit: 'cover' }} />
          : <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontSize: '8px', color: 'rgba(60,52,40,0.4)', textAlign: 'center' }}>[ {product.name} ]</div>
        }
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '24px' }}>{product.name}</span>
          <span style={{ fontSize: '15px' }}>{lineStr}</span>
        </div>
        <div style={{ fontSize: '13px', color: '#8a8d84', marginTop: '4px' }}>{product.cat} · Talla {size}</div>
        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #cfc9ba', borderRadius: '30px' }}>
            <button onClick={() => changeQty(productId, size, -1)} style={{ cursor: 'pointer', padding: '7px 14px', fontSize: '16px', color: '#3A3D37', background: 'none', border: 'none' }}>−</button>
            <span style={{ fontSize: '14px', minWidth: '20px', textAlign: 'center' }}>{qty}</span>
            <button onClick={() => changeQty(productId, size, 1)} style={{ cursor: 'pointer', padding: '7px 14px', fontSize: '16px', color: '#3A3D37', background: 'none', border: 'none' }}>+</button>
          </div>
          <button onClick={() => removeFromCart(productId, size)} style={{ cursor: 'pointer', background: 'none', border: 'none', borderBottom: '1px solid #d8cfc7', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#a08f86', fontFamily: 'inherit', padding: 0 }}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}
