import Image from 'next/image';
import Link from 'next/link';

export function CollectionFocus() {
  return (
    <section style={{ background: '#191B17', color: '#EDEBE3', marginTop: '80px' }}>
      <div className="g2" style={{ maxWidth: '1320px', margin: '0 auto' }}>
        <div style={{ aspectRatio: '1/1', position: 'relative', overflow: 'hidden' }}>
          <Image
            src="/images/colecciones/atelier-invierno.webp"
            alt="Lookbook"
            fill
            sizes="(max-width:768px) 100vw, (max-width:1320px) 50vw, 660px"
            style={{ objectFit: 'cover' }}
          />
        </div>
        <div style={{ padding: 'clamp(40px,6vw,72px) clamp(28px,5vw,64px)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: '11px', letterSpacing: '0.24em', textTransform: 'uppercase', color: '#8A9B86', marginBottom: '22px' }}>Colección destacada</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: 'clamp(34px,4vw,52px)', lineHeight: 1.02, margin: '0 0 22px' }}>
            Atelier <span style={{ fontStyle: 'italic' }}>Invierno</span>
          </h2>
          <p style={{ fontSize: '16px', color: '#b3b6ad', maxWidth: '420px', margin: '0 0 36px' }}>
            Lana virgen, cashmere y algodón orgánico en una paleta de tierra y bosque.
          </p>
          <Link href="/colecciones" style={{ alignSelf: 'flex-start', border: '1px solid #8A9B86', color: '#EDEBE3', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '15px 30px', borderRadius: '2px' }}>
            Comprar la colección
          </Link>
        </div>
      </div>
    </section>
  );
}
