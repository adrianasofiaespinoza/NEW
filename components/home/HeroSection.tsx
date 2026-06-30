import Image from 'next/image';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="mob-px" style={{ maxWidth: '1320px', margin: '0 auto', padding: '8px 32px 0' }}>
      <div className="hero-grid">
        <div className="hero-text" style={{ animation: 'fadeUp .7s ease both' }}>
          <div style={{ fontSize: '11px', letterSpacing: '0.24em', textTransform: 'uppercase', color: '#3B4A3F', marginBottom: '26px' }}>Otoño · Invierno 2026</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: 'clamp(42px,6.6vw,104px)', lineHeight: 0.98, letterSpacing: '-0.01em', margin: 0 }}>
            El arte de vestir<br /><span style={{ fontStyle: 'italic', color: '#3B4A3F' }}>sin esfuerzo.</span>
          </h1>
          <p style={{ fontSize: '16px', maxWidth: '430px', color: '#4A4D45', margin: '28px 0 34px' }}>
            Prendas atemporales, tejidos nobles y una silueta limpia. Una colección pensada para durar más que una temporada.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link href="/colecciones" style={{ background: '#3B4A3F', color: '#F3F1EA', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '15px 26px', borderRadius: '2px' }}>
              Ver la colección
            </Link>
            <Link href="/tienda" style={{ border: '1px solid #20221E', color: '#20221E', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '15px 26px', borderRadius: '2px' }}>
              Explorar tienda
            </Link>
          </div>
        </div>
        <div className="hero-img" style={{ animation: 'fadeUp .7s .12s ease both' }}>
          <div style={{ position: 'relative', aspectRatio: '4/5', borderRadius: '3px', overflow: 'hidden' }}>
            <Image
              src="https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=900&h=1125&fit=crop&q=80&auto=format"
              alt="Campaña FW26"
              fill
              sizes="(max-width:768px) 100vw, (max-width:1320px) 50vw, 660px"
              style={{ objectFit: 'cover' }}
              priority
            />
            <div style={{ position: 'absolute', bottom: '26px', left: '26px', color: '#fff', fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: '26px', textShadow: '0 1px 4px rgba(0,0,0,0.35)' }}>
              Campaña FW26
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
