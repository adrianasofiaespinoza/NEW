import Link from 'next/link';
import Image from 'next/image';
import { COLLECTIONS } from '@/lib/data';

export default function ColeccionesPage() {
  return (
    <div style={{ animation: 'fadeIn .5s ease both' }}>
      {/* Hero */}
      <section style={{ position: 'relative', height: '64vh', minHeight: '440px', background: 'linear-gradient(135deg,#23241f,#191B17)', color: '#EDEBE3', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', padding: '18px', fontFamily: 'monospace', fontSize: '10px', letterSpacing: '0.15em', color: '#4d5048', textTransform: 'uppercase' }}>[ Portada de colección · full-bleed ]</div>
        <div style={{ position: 'relative', animation: 'fadeUp .7s ease both' }}>
          <div style={{ fontSize: '11px', letterSpacing: '0.24em', textTransform: 'uppercase', color: '#8A9B86', marginBottom: '22px' }}>Otoño · Invierno 2026</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: 'clamp(48px,7vw,90px)', lineHeight: 1, margin: 0 }}>Las colecciones</h1>
          <p style={{ fontSize: '16px', color: '#b3b6ad', maxWidth: '480px', margin: '24px auto 0' }}>Cápsulas con intención. Cada una cuenta una historia y se puede vestir como un todo.</p>
        </div>
      </section>

      {/* List */}
      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 32px 110px' }}>
        {COLLECTIONS.map((c, i) => (
          <div key={c.id} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, alignItems: 'stretch', borderBottom: '1px solid #E2DFD5' }}>
            <div style={{ aspectRatio: '16/11', background: c.tint, position: 'relative', overflow: 'hidden', order: i % 2 === 0 ? 1 : 2 }}>
              {c.image
                ? <Image src={c.image} alt={c.name} fill sizes="(max-width:1320px) 50vw, 660px" style={{ objectFit: 'cover' }} />
                : <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontSize: '10px', letterSpacing: '0.14em', color: 'rgba(160,150,135,0.7)', textTransform: 'uppercase' }}>[ {c.name} ]</div>
              }
            </div>
            <div style={{ padding: '64px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'center', order: i % 2 === 0 ? 2 : 1 }}>
              <div style={{ fontSize: '11px', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#3B4A3F', marginBottom: '18px' }}>{c.season}</div>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '46px', lineHeight: 1.02, margin: '0 0 18px' }}>{c.name}</h2>
              <p style={{ fontSize: '16px', color: '#4A4D45', maxWidth: '400px', margin: '0 0 30px' }}>{c.desc}</p>
              <Link href="/tienda" style={{ alignSelf: 'flex-start', background: '#3B4A3F', color: '#F3F1EA', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '15px 30px', borderRadius: '2px' }}>
                Comprar la colección
              </Link>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
