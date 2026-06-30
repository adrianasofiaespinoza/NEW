import Image from 'next/image';
import Link from 'next/link';

export function EditorialSection() {
  return (
    <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '104px 32px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px', alignItems: 'center' }}>
        <div style={{ order: 2 }}>
          <div style={{ fontSize: '11px', letterSpacing: '0.24em', textTransform: 'uppercase', color: '#3B4A3F', marginBottom: '22px' }}>Nuestra filosofía</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '46px', lineHeight: 1.05, margin: '0 0 22px' }}>
            Menos prendas,<br /><span style={{ fontStyle: 'italic' }}>mejor elegidas.</span>
          </h2>
          <p style={{ fontSize: '16px', color: '#4A4D45', maxWidth: '440px', margin: '0 0 30px' }}>Diseñamos para el armario que de verdad usas.</p>
          <Link href="/nosotros" style={{ fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#20221E', borderBottom: '1px solid #20221E', paddingBottom: '4px' }}>Conócenos</Link>
        </div>
        <div style={{ order: 1, aspectRatio: '4/5', borderRadius: '3px', position: 'relative', overflow: 'hidden' }}>
          <Image
            src="/images/imagen-filosofia.jpg"
            alt="Nuestra filosofía"
            fill
            sizes="(max-width:1320px) 50vw, 630px"
            style={{ objectFit: 'cover' }}
          />
        </div>
      </div>
    </section>
  );
}
