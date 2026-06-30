'use client';
import { useStore } from '@/lib/store';

const FAQS = [
  { q: '¿Cuánto tarda el envío?',      a: '2–4 días laborables en península. Envío exprés 24 h disponible en el pago.' },
  { q: '¿Cómo devuelvo una prenda?',   a: 'Tienes 30 días. Genera la devolución desde Mi cuenta y elige recogida a domicilio o punto.' },
  { q: '¿Las tallas son fieles?',       a: 'Sí. Consulta la guía de tallas en cada producto; ante la duda, escríbenos y te asesoramos.' },
];

export default function ContactoPage() {
  const showToast = useStore((s) => s.showToast);

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '14px 16px', border: '1px solid #d6d0c2',
    background: '#FBFAF6', fontFamily: 'inherit', fontSize: '14px', outline: 'none', borderRadius: '2px',
  };
  const labelStyle: React.CSSProperties = {
    fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6B6E66', marginBottom: '6px',
  };

  return (
    <div style={{ animation: 'fadeIn .5s ease both' }}>
      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '56px 32px 0' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#3B4A3F', marginBottom: '10px' }}>Estamos aquí</div>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: 'clamp(40px,5vw,68px)', margin: 0 }}>Contacto</h1>
      </section>

      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '44px 32px 90px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '64px', alignItems: 'start' }}>
          {/* Form */}
          <form
            onSubmit={(e) => { e.preventDefault(); showToast('Mensaje enviado. Te responderemos pronto.'); }}
            style={{ display: 'grid', gap: '16px' }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div><div style={labelStyle}>Nombre</div><input required style={inputStyle} /></div>
              <div><div style={labelStyle}>Email</div><input required type="email" style={inputStyle} /></div>
            </div>
            <div><div style={labelStyle}>Asunto</div><input style={inputStyle} /></div>
            <div>
              <div style={labelStyle}>Mensaje</div>
              <textarea rows={5} style={{ ...inputStyle, resize: 'vertical' }} />
            </div>
            <button type="submit" style={{ cursor: 'pointer', justifySelf: 'start', background: '#3B4A3F', color: '#F3F1EA', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '16px 34px', border: 'none', borderRadius: '2px', fontFamily: 'inherit' }}>
              Enviar mensaje
            </button>
          </form>

          {/* Info */}
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '22px', borderTop: '1px solid #20221E', paddingTop: '22px' }}>
              {[
                { label: 'Email',    val: 'hola@new-store.com' },
                { label: 'Teléfono', val: '+34 900 123 456' },
                { label: 'Horario',  val: 'Lun–Vie · 9:00–18:00' },
                { label: 'Flagship', val: 'Calle Serrano 21, Madrid' },
              ].map((item) => (
                <div key={item.label}>
                  <div style={{ fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#3B4A3F', marginBottom: '5px' }}>{item.label}</div>
                  <div style={{ fontSize: '15px' }}>{item.val}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '36px' }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '24px', marginBottom: '10px' }}>Preguntas frecuentes</div>
              {FAQS.map((f) => (
                <details key={f.q} style={{ borderBottom: '1px solid #E2DFD5' }}>
                  <summary style={{ cursor: 'pointer', listStyle: 'none', padding: '15px 0', fontSize: '14px', display: 'flex', justifyContent: 'space-between' }}>
                    {f.q} <span style={{ color: '#8a8d84' }}>+</span>
                  </summary>
                  <p style={{ fontSize: '13px', color: '#6B6E66', margin: '0 0 16px', lineHeight: 1.6 }}>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
