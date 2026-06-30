'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useStore } from '@/lib/store';

export function Footer() {
  const showToast = useStore((s) => s.showToast);
  const [email, setEmail] = useState('');

  const col: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '11px',
    fontSize: '13px',
    color: '#c5c3b9',
  };

  return (
    <footer style={{ background: '#191B17', color: '#EDEBE3', padding: '72px 0 30px' }}>
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 32px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.7fr 1fr 1fr 1fr',
            gap: '40px',
            paddingBottom: '48px',
            borderBottom: '1px solid #34372f',
          }}
        >
          {/* Brand + newsletter */}
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontSize: '30px', letterSpacing: '0.22em' }}>
              NEW
            </div>
            <p style={{ fontSize: '13px', color: '#9a9d94', margin: '18px 0 16px', maxWidth: '250px' }}>
              Recibe primero los lanzamientos y editoriales. Sin ruido, solo lo esencial.
            </p>
            <form
              onSubmit={(e) => { e.preventDefault(); showToast('¡Gracias por suscribirte!'); setEmail(''); }}
              style={{ display: 'flex', borderBottom: '1px solid #4a4d44', paddingBottom: '8px', maxWidth: '280px' }}
            >
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#EDEBE3', fontSize: '13px', fontFamily: 'inherit' }}
              />
              <button type="submit" style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#8A9B86', fontFamily: 'inherit' }}>
                Suscribir →
              </button>
            </form>
          </div>

          {/* Comprar */}
          <div>
            <div style={{ fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8A9B86', marginBottom: '16px' }}>Comprar</div>
            <div style={col}>
              <Link href="/tienda">Novedades</Link>
              <Link href="/tienda">Mujer</Link>
              <Link href="/tienda">Hombre</Link>
              <Link href="/tienda">Accesorios</Link>
              <Link href="/colecciones">Colecciones</Link>
            </div>
          </div>

          {/* Ayuda */}
          <div>
            <div style={{ fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8A9B86', marginBottom: '16px' }}>Ayuda</div>
            <div style={col}>
              <Link href="/contacto">Envíos</Link>
              <Link href="/contacto">Devoluciones</Link>
              <Link href="/contacto">Guía de tallas</Link>
              <Link href="/contacto">Contacto</Link>
              <Link href="/cuenta">Mi cuenta</Link>
            </div>
          </div>

          {/* Empresa */}
          <div>
            <div style={{ fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8A9B86', marginBottom: '16px' }}>Empresa</div>
            <div style={col}>
              <Link href="/nosotros">Nosotros</Link>
              <Link href="/nosotros">Sostenibilidad</Link>
              <span style={{ cursor: 'pointer' }}>Tiendas</span>
              <span style={{ cursor: 'pointer' }}>Trabaja con nosotros</span>
              <span style={{ cursor: 'pointer' }}>Prensa</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '22px', fontSize: '11px', letterSpacing: '0.08em', color: '#7d8077' }}>
          <span>© 2026 NEW · Todos los derechos reservados</span>
          <span>Privacidad · Cookies · Términos</span>
        </div>
      </div>
    </footer>
  );
}
