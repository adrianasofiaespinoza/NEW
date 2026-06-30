'use client';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { useCartTotals } from '@/lib/store';

export function Header() {
  const { setCartOpen, setSearchOpen, favs } = useStore((s) => ({
    setCartOpen: s.setCartOpen,
    setSearchOpen: s.setSearchOpen,
    favs: s.favs,
  }));
  const { count: cartCount } = useCartTotals();

  const navLink: React.CSSProperties = {
    cursor: 'pointer',
    padding: '4px 0',
    borderBottom: '1px solid transparent',
    transition: 'border-color 0.2s',
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(243,241,234,0.86)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid #E2DFD5',
      }}
    >
      <div
        style={{
          maxWidth: '1320px',
          margin: '0 auto',
          padding: '0 32px',
          height: '66px',
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          alignItems: 'center',
        }}
      >
        {/* Left nav */}
        <nav
          style={{
            display: 'flex',
            gap: '26px',
            fontSize: '11.5px',
            letterSpacing: '0.13em',
            textTransform: 'uppercase',
            color: '#3A3D37',
          }}
        >
          <Link href="/tienda" style={navLink}>Tienda</Link>
          <Link href="/colecciones" style={navLink}>Colecciones</Link>
          <Link href="/nosotros" style={navLink}>Nosotros</Link>
          <Link href="/contacto" style={navLink}>Contacto</Link>
        </nav>

        {/* Logo */}
        <Link
          href="/"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 600,
            fontSize: '27px',
            letterSpacing: '0.24em',
            textAlign: 'center',
            paddingLeft: '0.24em',
          }}
        >
          NEW
        </Link>

        {/* Right actions */}
        <div
          style={{
            display: 'flex',
            gap: '22px',
            justifySelf: 'end',
            fontSize: '11.5px',
            letterSpacing: '0.13em',
            textTransform: 'uppercase',
            color: '#3A3D37',
            alignItems: 'center',
          }}
        >
          <button
            onClick={() => setSearchOpen(true)}
            style={{ cursor: 'pointer', background: 'none', border: 'none', font: 'inherit', color: 'inherit', letterSpacing: 'inherit', textTransform: 'inherit', padding: 0 }}
          >
            Buscar
          </button>
          <Link href="/favoritos">
            Favoritos<span style={{ color: '#3B4A3F' }}> ({favs.length})</span>
          </Link>
          <Link href="/cuenta">Cuenta</Link>
          <button
            onClick={() => setCartOpen(true)}
            style={{ cursor: 'pointer', background: 'none', border: 'none', font: 'inherit', color: '#20221E', fontWeight: 500, letterSpacing: 'inherit', textTransform: 'inherit', padding: 0 }}
          >
            Carrito ({cartCount})
          </button>
        </div>
      </div>
    </header>
  );
}
