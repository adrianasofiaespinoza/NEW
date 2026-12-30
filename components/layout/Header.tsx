'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useStore } from '@/lib/store';
import { useCart } from '@/lib/catalog-context';
import { useShallow } from 'zustand/react/shallow';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { setCartOpen, setSearchOpen, favs, user } = useStore(useShallow((s) => ({
    setCartOpen: s.setCartOpen,
    setSearchOpen: s.setSearchOpen,
    favs: s.favs,
    user: s.user,
  })));
  const { count: cartCount } = useCart();
  const accountLabel = user ? user.name.split(' ')[0] : 'Entrar';
  const accountHref = user ? '/cuenta' : '/login';

  const close = () => setMenuOpen(false);

  return (
    <header
      style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(243,241,234,0.92)',
        backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid #E2DFD5',
      }}
    >
      <div
        style={{
          maxWidth: '1320px', margin: '0 auto', padding: '0 24px',
          height: '66px', display: 'grid',
          gridTemplateColumns: '1fr auto 1fr', alignItems: 'center',
        }}
      >
        {/* Left — desktop nav */}
        <nav
          className="desk-nav"
          style={{ gap: '26px', fontSize: '11.5px', letterSpacing: '0.13em', textTransform: 'uppercase', color: '#3A3D37' }}
        >
          <Link href="/tienda"      style={{ padding: '4px 0' }}>Tienda</Link>
          <Link href="/colecciones" style={{ padding: '4px 0' }}>Colecciones</Link>
          <Link href="/nosotros"    style={{ padding: '4px 0' }}>Nosotros</Link>
          <Link href="/contacto"    style={{ padding: '4px 0' }}>Contacto</Link>
        </nav>

        {/* Left — mobile cart */}
        <button
          className="mob-nav"
          onClick={() => setCartOpen(true)}
          style={{ alignItems: 'center', gap: '4px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '11.5px', letterSpacing: '0.13em', textTransform: 'uppercase', color: '#3A3D37' }}
        >
          Carrito ({cartCount})
        </button>

        {/* Logo */}
        <Link
          href="/"
          style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontSize: '27px', letterSpacing: '0.24em', textAlign: 'center', paddingLeft: '0.24em' }}
        >
          NEW
        </Link>

        {/* Right — desktop actions */}
        <div
          className="desk-nav"
          style={{ gap: '22px', justifySelf: 'end', fontSize: '11.5px', letterSpacing: '0.13em', textTransform: 'uppercase', color: '#3A3D37', alignItems: 'center' }}
        >
          <button onClick={() => setSearchOpen(true)} style={{ cursor: 'pointer', background: 'none', border: 'none', font: 'inherit', color: 'inherit', letterSpacing: 'inherit', textTransform: 'inherit', padding: 0 }}>
            Buscar
          </button>
          <Link href="/favoritos">Favoritos<span style={{ color: '#3B4A3F' }}> ({favs.length})</span></Link>
          <Link href={accountHref}>{accountLabel}</Link>
          <button onClick={() => setCartOpen(true)} style={{ cursor: 'pointer', background: 'none', border: 'none', font: 'inherit', color: '#20221E', fontWeight: 500, letterSpacing: 'inherit', textTransform: 'inherit', padding: 0 }}>
            Carrito ({cartCount})
          </button>
        </div>

        {/* Right — mobile hamburger */}
        <button
          className="mob-nav"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ justifySelf: 'end', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px', color: '#20221E', lineHeight: 1, padding: '4px' }}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: 'rgba(243,241,234,0.98)', backdropFilter: 'blur(12px)',
            borderTop: '1px solid #E2DFD5', padding: '16px 24px 28px',
            animation: 'fadeIn .18s ease both',
          }}
        >
          <nav>
            {[
              { href: '/tienda',      label: 'Tienda' },
              { href: '/colecciones', label: 'Colecciones' },
              { href: '/nosotros',    label: 'Nosotros' },
              { href: '/contacto',    label: 'Contacto' },
            ].map(({ href, label }) => (
              <Link
                key={href} href={href} onClick={close}
                style={{ display: 'block', fontFamily: "'Cormorant Garamond', serif", fontSize: '26px', padding: '13px 0', borderBottom: '1px solid #E2DFD5', color: '#20221E' }}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div style={{ display: 'flex', gap: '24px', marginTop: '22px', fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#3A3D37' }}>
            <button onClick={() => { setSearchOpen(true); close(); }} style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'inherit', color: 'inherit', letterSpacing: 'inherit', textTransform: 'inherit', padding: 0 }}>
              Buscar
            </button>
            <Link href="/favoritos" onClick={close}>Favoritos ({favs.length})</Link>
            <Link href={accountHref} onClick={close}>{accountLabel}</Link>
          </div>
        </div>
      )}
    </header>
  );
}
