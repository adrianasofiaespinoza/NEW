'use client';
import { useState } from 'react';
import Link from 'next/link';
import { SIZES, usd } from '@/lib/data';
import { useStore } from '@/lib/store';
import type { Product } from '@/types';

const ACCORDION = [
  { label: 'Detalles y materiales', body: 'Composición: 80% lana virgen, 20% cashmere. Forro de viscosa. Confeccionado en Portugal en talleres de comercio justo.' },
  { label: 'Envíos',               body: 'Envío estándar $4.95 (gratis +$150), 2–4 días laborables.' },
  { label: 'Devoluciones',         body: '30 días para devoluciones gratuitas. Recogida a domicilio o en punto.' },
];

export function ProductInfo({ product }: { product: Product }) {
  const [size, setSize]       = useState<string | null>(null);
  const [colorIdx, setColorIdx] = useState(0);

  const { addToCart, toggleFav, isFaved, showToast } = useStore((s) => ({
    addToCart: s.addToCart,
    toggleFav: s.toggleFav,
    isFaved: s.isFaved,
    showToast: s.showToast,
  }));
  const faved = isFaved(product.id);

  const handleAdd = () => {
    if (!size) { showToast('Selecciona una talla'); return; }
    addToCart(product.id, size);
  };

  return (
    <div className="product-info-sticky" style={{ position: 'sticky', top: '90px' }}>
      <div style={{ fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#3B4A3F', marginBottom: '14px' }}>{product.cat}</div>
      <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '46px', lineHeight: 1.02, margin: 0 }}>{product.name}</h1>
      <div style={{ fontSize: '22px', margin: '16px 0 4px' }}>{usd(product.price)}</div>
      <div style={{ fontSize: '12px', color: '#8a8d84' }}>Impuestos incluidos · Envío calculado en el pago</div>
      <p style={{ fontSize: '15px', color: '#4A4D45', margin: '26px 0 0', lineHeight: 1.7 }}>
        Confección en tejido noble con caída fluida y acabados cosidos a mano.
      </p>

      {/* Color */}
      <div style={{ marginTop: '30px' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#3A3D37', marginBottom: '12px' }}>Color</div>
        <div style={{ display: 'flex', gap: '10px' }}>
          {product.colors.map((hex, i) => (
            <button
              key={hex}
              onClick={() => setColorIdx(i)}
              style={{ cursor: 'pointer', width: '30px', height: '30px', borderRadius: '50%', background: hex, border: '1px solid #cfc9ba', outline: colorIdx === i ? '2px solid #3B4A3F' : 'none', outlineOffset: '2px', padding: 0 }}
            />
          ))}
        </div>
      </div>

      {/* Size */}
      <div style={{ marginTop: '26px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <span style={{ fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#3A3D37' }}>Talla</span>
          <Link href="/contacto" style={{ fontSize: '11px', letterSpacing: '0.08em', color: '#8a8d84', borderBottom: '1px solid #d8cfc7' }}>Guía de tallas</Link>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {SIZES.map((z) => (
            <button
              key={z}
              onClick={() => setSize(z)}
              style={{ cursor: 'pointer', minWidth: '48px', textAlign: 'center', padding: '12px 0', fontSize: '13px', border: `1px solid ${size === z ? '#20221E' : '#cfc9ba'}`, background: size === z ? '#20221E' : 'transparent', color: size === z ? '#F3F1EA' : '#20221E', borderRadius: '2px', fontFamily: 'inherit' }}
            >
              {z}
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '12px', marginTop: '30px' }}>
        <button onClick={handleAdd} style={{ cursor: 'pointer', flex: 1, textAlign: 'center', background: '#3B4A3F', color: '#F3F1EA', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '17px', borderRadius: '2px', border: 'none', fontFamily: 'inherit' }}>
          Añadir al carrito
        </button>
        <button onClick={() => toggleFav(product.id)} style={{ cursor: 'pointer', padding: '17px 22px', border: '1px solid #20221E', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', borderRadius: '2px', background: 'none', fontFamily: 'inherit' }}>
          {faved ? '♥ En favoritos' : '♡ Guardar'}
        </button>
      </div>

      {/* Accordion */}
      <div style={{ marginTop: '34px', borderTop: '1px solid #E2DFD5' }}>
        {ACCORDION.map((item) => (
          <details key={item.label} style={{ borderBottom: '1px solid #E2DFD5' }}>
            <summary style={{ cursor: 'pointer', listStyle: 'none', padding: '18px 0', fontSize: '13px', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'flex', justifyContent: 'space-between' }}>
              {item.label} <span style={{ color: '#8a8d84' }}>+</span>
            </summary>
            <p style={{ fontSize: '14px', color: '#6B6E66', margin: '0 0 18px', lineHeight: 1.7 }}>{item.body}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
