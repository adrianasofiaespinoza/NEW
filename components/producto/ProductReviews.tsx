const REVIEWS = [
  { name: 'Lucía M.',  stars: '★★★★★', text: 'La calidad supera lo que esperaba por el precio. El corte es impecable y el tejido tiene un peso precioso.' },
  { name: 'Daniel R.', stars: '★★★★★', text: 'Fiel a la talla. Lo llevo casi a diario desde que llegó. Volveré a comprar.' },
  { name: 'Aina P.',   stars: '★★★★☆', text: 'Muy elegante y versátil. El color es tal cual la foto. El envío llegó en dos días.' },
];

export function ProductReviews() {
  return (
    <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '90px 32px 0' }}>
      <div style={{ borderTop: '1px solid #E2DFD5', paddingTop: '44px', display: 'grid', gridTemplateColumns: '0.7fr 1.3fr', gap: '48px' }}>
        <div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '36px', margin: 0 }}>Opiniones</h2>
          <div style={{ fontSize: '40px', fontFamily: "'Cormorant Garamond', serif", marginTop: '10px' }}>
            4,8 <span style={{ fontSize: '18px', color: '#3B4A3F' }}>★★★★★</span>
          </div>
          <div style={{ fontSize: '13px', color: '#8a8d84' }}>Sobre 126 valoraciones</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          {REVIEWS.map((r) => (
            <div key={r.name} style={{ borderBottom: '1px solid #E2DFD5', paddingBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '14px', fontWeight: 600 }}>{r.name}</span>
                <span style={{ color: '#3B4A3F', fontSize: '13px' }}>{r.stars}</span>
              </div>
              <p style={{ fontSize: '14px', color: '#4A4D45', margin: '8px 0 0', lineHeight: 1.65 }}>{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
