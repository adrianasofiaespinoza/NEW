'use client';
import { useState } from 'react';
import Link from 'next/link';

const ORDERS = [
  { id: '#NEW-2418', date: '18 jun 2026', items: 3, total: '$377', status: 'Entregado', statusCol: '#3B4A3F' },
  { id: '#NEW-2390', date: '2 jun 2026',  items: 1, total: '$119', status: 'En camino',  statusCol: '#7a5c3e' },
  { id: '#NEW-2351', date: '14 may 2026', items: 2, total: '$208', status: 'Entregado', statusCol: '#3B4A3F' },
];

const TABS = [
  { key: 'pedidos',     label: 'Pedidos' },
  { key: 'datos',       label: 'Datos' },
  { key: 'direcciones', label: 'Direcciones' },
  { key: 'pagos',       label: 'Pagos' },
  { key: 'favoritos',   label: 'Favoritos' },
] as const;

type Tab = typeof TABS[number]['key'];

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '14px 16px', border: '1px solid #d6d0c2',
  background: '#FBFAF6', fontFamily: 'inherit', fontSize: '14px', outline: 'none', borderRadius: '2px',
};

function TabContent({ tab }: { tab: Tab }) {
  return (
    <>
      {tab === 'pedidos' && (
        <>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '28px', margin: '0 0 22px' }}>Mis pedidos</h2>
          {ORDERS.map((o) => (
            <div key={o.id} style={{ border: '1px solid #E2DFD5', borderRadius: '3px', padding: '22px 24px', marginBottom: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 600 }}>Pedido {o.id}</div>
                  <div style={{ fontSize: '12px', color: '#8a8d84', marginTop: '3px' }}>{o.date} · {o.items} artículos</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: o.statusCol }}>{o.status}</span>
                  <span style={{ fontSize: '15px' }}>{o.total}</span>
                  <Link href="/tienda" style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', border: '1px solid #20221E', padding: '9px 16px', borderRadius: '2px' }}>Repetir</Link>
                </div>
              </div>
            </div>
          ))}
        </>
      )}

      {tab === 'datos' && (
        <>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '28px', margin: '0 0 22px' }}>Datos personales</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', maxWidth: '560px' }}>
            <div>
              <div style={{ fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6B6E66', marginBottom: '6px' }}>Nombre</div>
              <input defaultValue="Alex" style={inputStyle} />
            </div>
            <div>
              <div style={{ fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6B6E66', marginBottom: '6px' }}>Apellidos</div>
              <input defaultValue="García" style={inputStyle} />
            </div>
            <div style={{ gridColumn: '1/3' }}>
              <div style={{ fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6B6E66', marginBottom: '6px' }}>Email</div>
              <input defaultValue="alex@correo.com" style={inputStyle} />
            </div>
          </div>
          <button style={{ cursor: 'pointer', display: 'inline-block', marginTop: '24px', background: '#3B4A3F', color: '#F3F1EA', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '14px 30px', borderRadius: '2px', border: 'none', fontFamily: 'inherit' }}>
            Guardar cambios
          </button>
        </>
      )}

      {tab === 'direcciones' && (
        <>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '28px', margin: '0 0 22px' }}>Direcciones</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', maxWidth: '640px' }}>
            <div style={{ border: '1px solid #20221E', borderRadius: '3px', padding: '22px' }}>
              <div style={{ fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#3B4A3F', marginBottom: '8px' }}>Principal</div>
              <div style={{ fontSize: '14px', color: '#3A3D37', lineHeight: 1.6 }}>Alex García<br />Calle Serrano 21<br />28001 Madrid · España</div>
            </div>
            <div style={{ border: '1px dashed #cfc9ba', borderRadius: '3px', padding: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8a8d84', fontSize: '13px', cursor: 'pointer' }}>
              + Añadir dirección
            </div>
          </div>
        </>
      )}

      {tab === 'pagos' && (
        <>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '28px', margin: '0 0 22px' }}>Métodos de pago</h2>
          <div style={{ border: '1px solid #E2DFD5', borderRadius: '3px', padding: '22px', maxWidth: '420px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '14px' }}>Visa •••• 4242</span>
            <span style={{ fontSize: '12px', color: '#8a8d84' }}>Caduca 09/28</span>
          </div>
        </>
      )}

      {tab === 'favoritos' && (
        <>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '28px', margin: '0 0 22px' }}>Mis favoritos</h2>
          <Link href="/favoritos" style={{ fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#3B4A3F', borderBottom: '1px solid #c3bdae' }}>
            Ver todos los favoritos →
          </Link>
        </>
      )}
    </>
  );
}

export default function CuentaPage() {
  const [tab, setTab] = useState<Tab>('pedidos');
  const [openAccordion, setOpenAccordion] = useState<Tab | null>(null);

  const toggleAccordion = (key: Tab) =>
    setOpenAccordion((prev) => (prev === key ? null : key));

  return (
    <div style={{ animation: 'fadeIn .5s ease both' }}>
      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '48px 32px 0' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#3B4A3F', marginBottom: '10px' }}>Mi cuenta</div>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: 'clamp(38px,4.5vw,58px)', margin: 0 }}>Hola, Alex</h1>
      </section>

      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '40px 32px 110px' }}>

        {/* ── Desktop: sidebar + contenido ── */}
        <div className="cuenta-desktop">
          <div style={{ borderTop: '1px solid #20221E', paddingTop: '8px' }}>
            {TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                style={{ cursor: 'pointer', display: 'block', width: '100%', textAlign: 'left', padding: '13px 0', fontSize: '13px', letterSpacing: '0.06em', borderTop: 'none', borderLeft: 'none', borderRight: 'none', borderBottom: '1px solid #E2DFD5', color: tab === t.key ? '#20221E' : '#8a8d84', background: 'none', fontFamily: 'inherit' }}
              >
                {t.label}
              </button>
            ))}
            <button style={{ cursor: 'pointer', display: 'block', width: '100%', textAlign: 'left', padding: '13px 0', fontSize: '13px', letterSpacing: '0.06em', color: '#a08f86', background: 'none', border: 'none', fontFamily: 'inherit' }}>
              Cerrar sesión
            </button>
          </div>
          <div style={{ minHeight: '300px' }}>
            <TabContent tab={tab} />
          </div>
        </div>

        {/* ── Mobile: acordeón ── */}
        <div className="cuenta-mobile">
          <div style={{ borderTop: '1px solid #20221E' }}>
            {TABS.map((t) => (
              <div key={t.key} style={{ borderBottom: '1px solid #E2DFD5' }}>
                <button
                  onClick={() => toggleAccordion(t.key)}
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', textAlign: 'left', padding: '17px 0', fontSize: '14px', letterSpacing: '0.06em', color: openAccordion === t.key ? '#20221E' : '#6B6E66', background: 'none', border: 'none', fontFamily: 'inherit', cursor: 'pointer' }}
                >
                  {t.label}
                  <span style={{ fontSize: '22px', fontWeight: 300, lineHeight: 1, color: '#8a8d84', flexShrink: 0, marginLeft: '12px' }}>
                    {openAccordion === t.key ? '−' : '+'}
                  </span>
                </button>
                {openAccordion === t.key && (
                  <div style={{ paddingBottom: '32px' }}>
                    <TabContent tab={t.key} />
                  </div>
                )}
              </div>
            ))}
          </div>
          <button style={{ display: 'block', padding: '17px 0', fontSize: '14px', letterSpacing: '0.06em', color: '#a08f86', background: 'none', border: 'none', fontFamily: 'inherit', cursor: 'pointer' }}>
            Cerrar sesión
          </button>
        </div>

      </section>
    </div>
  );
}
