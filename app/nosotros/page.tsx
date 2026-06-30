import Link from 'next/link';
import Image from 'next/image';

const VALUES = [
  { num: '01', title: 'Calidad que dura',        text: 'Tejidos nobles y confección cuidada para prendas que envejecen bien y se quedan en tu armario.' },
  { num: '02', title: 'Producción responsable',   text: 'Talleres de comercio justo, materiales certificados y series cortas para evitar el exceso.' },
  { num: '03', title: 'Diseño atemporal',         text: 'Siluetas limpias y paleta neutra: piezas que se combinan entre sí, temporada tras temporada.' },
];

export default function NosotrosPage() {
  return (
    <div style={{ animation: 'fadeIn .5s ease both' }}>
      <section style={{ maxWidth: '1000px', margin: '0 auto', padding: '90px 32px 80px', textAlign: 'center' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.24em', textTransform: 'uppercase', color: '#3B4A3F', marginBottom: '26px' }}>Nuestra historia</div>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: 'clamp(40px,5.5vw,76px)', lineHeight: 1.04, margin: 0 }}>
          Creemos en vestir<br /><span style={{ fontStyle: 'italic' }}>con intención.</span>
        </h1>
        <p style={{ fontSize: '18px', color: '#4A4D45', maxWidth: '600px', margin: '32px auto 0', lineHeight: 1.7 }}>
          NEW nació de una idea simple: menos prendas, mejor hechas. Diseñamos básicos elevados que perduran, lejos del ritmo frenético de la moda rápida.
        </p>
      </section>

      <section style={{ background: '#191B17', color: '#EDEBE3' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
          <div style={{ aspectRatio: '4/3', position: 'relative', overflow: 'hidden' }}>
            <Image src="/images/Contacto.jpg" alt="Del taller a tu armario" fill sizes="(max-width:1320px) 50vw, 660px" style={{ objectFit: 'cover' }} />
          </div>
          <div style={{ padding: '72px 60px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '42px', margin: '0 0 20px' }}>Del taller a tu armario</h2>
            <p style={{ fontSize: '16px', color: '#b3b6ad', lineHeight: 1.7, margin: 0 }}>Trabajamos con talleres familiares en Portugal e Italia, con tejidos certificados y procesos de comercio justo.</p>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '90px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '48px' }}>
          {VALUES.map((v) => (
            <div key={v.num}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '40px', color: '#3B4A3F' }}>{v.num}</div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '24px', margin: '14px 0 10px' }}>{v.title}</h3>
              <p style={{ fontSize: '15px', color: '#4A4D45', margin: 0, lineHeight: 1.7 }}>{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 32px 110px', textAlign: 'center' }}>
        <div style={{ borderTop: '1px solid #E2DFD5', paddingTop: '64px' }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '44px', margin: '0 0 24px' }}>Descubre nuestras prendas</h2>
          <Link href="/tienda" style={{ display: 'inline-block', background: '#3B4A3F', color: '#F3F1EA', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '17px 36px', borderRadius: '2px' }}>Ir a la tienda</Link>
        </div>
      </section>
    </div>
  );
}
