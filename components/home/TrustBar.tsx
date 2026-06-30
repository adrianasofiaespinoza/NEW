const TRUST = [
  { title: 'Envío gratis', text: 'En pedidos superiores a $150' },
  { title: '30 días',      text: 'Devoluciones gratuitas' },
  { title: 'Pago seguro', text: 'Cifrado de extremo a extremo' },
  { title: 'Atención',    text: 'Lun–Vie · respuesta en 24 h' },
];

export function TrustBar() {
  return (
    <section style={{ borderTop: '1px solid #E2DFD5', borderBottom: '1px solid #E2DFD5' }}>
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)' }}>
        {TRUST.map((t) => (
          <div key={t.title} style={{ padding: '36px 22px', borderLeft: '1px solid #E2DFD5', textAlign: 'center' }}>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '13px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3B4A3F', marginBottom: '8px' }}>{t.title}</div>
            <div style={{ fontSize: '13px', color: '#6B6E66' }}>{t.text}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
