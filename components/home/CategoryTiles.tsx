import Image from 'next/image';
import Link from 'next/link';

const TILES = [
  { name: 'Novedades',        count: 4, tint: '#DED9CD', href: '/tienda',                img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=800&fit=crop&q=80&auto=format' },
  { name: 'Prendas de punto', count: 2, tint: '#D6CFC2', href: '/tienda?cat=Punto',      img: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=800&fit=crop&q=80&auto=format' },
  { name: 'Accesorios',       count: 2, tint: '#E3DDD0', href: '/tienda?cat=Accesorios', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=800&fit=crop&q=80&auto=format' },
];

export function CategoryTiles() {
  return (
    <section className="mob-px" style={{ maxWidth: '1320px', margin: '0 auto', padding: '80px 32px 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '24px' }}>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: 'clamp(26px,3vw,34px)', margin: 0 }}>Comprar por categoría</h2>
        <Link href="/tienda" style={{ fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#3B4A3F', borderBottom: '1px solid #c3bdae', paddingBottom: '3px' }}>Ver todo →</Link>
      </div>
      <div className="g3">
        {TILES.map((c) => (
          <Link key={c.name} href={c.href} style={{ display: 'block' }}>
            <div style={{ aspectRatio: '3/4', background: c.tint, borderRadius: '3px', position: 'relative', overflow: 'hidden' }}>
              <Image src={c.img} alt={c.name} fill sizes="(max-width:768px) 50vw, (max-width:1320px) 33vw, 420px" style={{ objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 55%)' }} />
              <div style={{ position: 'absolute', bottom: '18px', left: '18px', color: '#fff' }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(20px,2.2vw,28px)', lineHeight: 1 }}>{c.name}</div>
                <div style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', marginTop: '5px', opacity: 0.85 }}>{c.count} artículos</div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
