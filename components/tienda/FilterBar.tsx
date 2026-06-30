'use client';

const CATS  = ['Todo', 'Abrigos', 'Camisas', 'Punto', 'Pantalones', 'Vestidos', 'Accesorios'];
const SORTS = ['Destacados', 'Precio ↑', 'Precio ↓'];

interface Props {
  cat: string;
  sort: string;
  onCat: (c: string) => void;
  onSort: (s: string) => void;
}

export function FilterBar({ cat, sort, onCat, onSort }: Props) {
  return (
    <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '36px 32px 0', position: 'sticky', top: '66px', zIndex: 20, background: 'rgba(243,241,234,0.92)', backdropFilter: 'blur(8px)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px', borderBottom: '1px solid #E2DFD5', paddingBottom: '18px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => onCat(c)}
              style={{
                cursor: 'pointer', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase',
                padding: '8px 16px', borderRadius: '40px',
                border: `1px solid ${cat === c ? '#20221E' : '#cfc9ba'}`,
                background: cat === c ? '#20221E' : 'transparent',
                color: cat === c ? '#F3F1EA' : '#3A3D37',
                fontFamily: 'inherit',
              }}
            >
              {c}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <span style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8a8d84' }}>Ordenar:</span>
          {SORTS.map((o) => (
            <button
              key={o}
              onClick={() => onSort(o)}
              style={{
                cursor: 'pointer', background: 'none', border: 'none',
                borderBottom: `1px solid ${sort === o ? '#3B4A3F' : 'transparent'}`,
                fontSize: '11px', letterSpacing: '0.08em', padding: '6px 12px',
                color: sort === o ? '#3B4A3F' : '#8a8d84',
                fontFamily: 'inherit',
              }}
            >
              {o}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
