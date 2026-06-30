import Link from 'next/link';

export function EmptyCart() {
  return (
    <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '80px 32px 120px', textAlign: 'center' }}>
      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: '38px', color: '#3B4A3F' }}>Tu carrito está vacío</div>
      <p style={{ fontSize: '15px', color: '#6B6E66', margin: '16px 0 28px' }}>Descubre las novedades y empieza a llenarlo.</p>
      <Link href="/tienda" style={{ display: 'inline-block', background: '#3B4A3F', color: '#F3F1EA', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '16px 34px', borderRadius: '2px' }}>
        Ir a la tienda
      </Link>
    </section>
  );
}
