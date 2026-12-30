'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@/lib/store';
import { formatUsd } from '@/lib/pricing';
import type { OrderSummary, SessionUser } from '@/types';

type Address = { firstName: string; lastName: string; address: string; city: string; postalCode: string; country: string };

const STATUS: Record<string, { label: string; color: string }> = {
  confirmed: { label: 'Confirmado', color: '#3B4A3F' },
};

const TABS = [
  { key: 'pedidos',     label: 'Pedidos' },
  { key: 'datos',       label: 'Datos' },
  { key: 'direcciones', label: 'Dirección' },
  { key: 'favoritos',   label: 'Favoritos' },
] as const;

type Tab = typeof TABS[number]['key'];

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '14px 16px', border: '1px solid #d6d0c2',
  background: '#FBFAF6', fontFamily: 'inherit', fontSize: '14px', outline: 'none', borderRadius: '2px',
};
const labelStyle: React.CSSProperties = {
  fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6B6E66', marginBottom: '6px',
};
const h2Style: React.CSSProperties = {
  fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '28px', margin: '0 0 22px',
};

const dateFmt = new Intl.DateTimeFormat('es-EC', { day: 'numeric', month: 'short', year: 'numeric' });

interface AccountData {
  user: SessionUser | null;
  orders: OrderSummary[] | null;
  address: Address | null;
  onNameSaved: (user: SessionUser) => void;
}

function Orders({ orders }: { orders: OrderSummary[] | null }) {
  if (orders === null) return <p style={{ color: '#8a8d84', fontSize: '14px' }}>Cargando pedidos…</p>;
  if (orders.length === 0) {
    return (
      <p style={{ color: '#6B6E66', fontSize: '14px' }}>
        Aún no tienes pedidos. <Link href="/tienda" style={{ borderBottom: '1px solid #c3bdae' }}>Explorar la tienda</Link>
      </p>
    );
  }
  return (
    <>
      {orders.map((o) => {
        const status = STATUS[o.status] ?? { label: o.status, color: '#3B4A3F' };
        return (
          <div key={o.id} style={{ border: '1px solid #E2DFD5', borderRadius: '3px', padding: '22px 24px', marginBottom: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 600 }}>Pedido #NEW-{o.id}</div>
                <div style={{ fontSize: '12px', color: '#8a8d84', marginTop: '3px' }}>
                  {dateFmt.format(new Date(o.createdAt))} · {o.itemCount} {o.itemCount === 1 ? 'artículo' : 'artículos'}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: status.color }}>{status.label}</span>
                <span style={{ fontSize: '15px' }}>{formatUsd(o.totalCents)}</span>
              </div>
            </div>
            <div style={{ fontSize: '13px', color: '#6B6E66', marginTop: '12px', lineHeight: 1.6 }}>
              {o.items.map((i) => `${i.productName} (talla ${i.size}) ×${i.quantity}`).join(' · ')}
            </div>
          </div>
        );
      })}
    </>
  );
}

function ProfileForm({ user, onNameSaved }: { user: SessionUser | null; onNameSaved: (user: SessionUser) => void }) {
  const [name, setName] = useState(user?.name ?? '');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const save = async () => {
    setSaving(true);
    setMessage(null);
    const res = await fetch('/api/auth/me', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
    const body = await res.json();
    setSaving(false);
    if (res.ok) {
      onNameSaved(body.user);
      setMessage('Cambios guardados');
    } else {
      setMessage(body.fields?.name ?? body.error);
    }
  };

  return (
    <>
      <div style={{ display: 'grid', gap: '16px', maxWidth: '560px' }}>
        <div>
          <div style={labelStyle}>Nombre</div>
          <input value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <div style={labelStyle}>Email</div>
          <input value={user?.email ?? ''} readOnly style={{ ...inputStyle, color: '#8a8d84' }} />
        </div>
      </div>
      <button onClick={save} disabled={saving} style={{ cursor: 'pointer', display: 'inline-block', marginTop: '24px', background: '#3B4A3F', color: '#F3F1EA', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '14px 30px', borderRadius: '2px', border: 'none', fontFamily: 'inherit' }}>
        {saving ? 'Guardando…' : 'Guardar cambios'}
      </button>
      {message && <div style={{ fontSize: '13px', color: '#3B4A3F', marginTop: '12px' }}>{message}</div>}
    </>
  );
}

function TabContent({ tab, data }: { tab: Tab; data: AccountData }) {
  const { user, orders, address, onNameSaved } = data;
  return (
    <>
      {tab === 'pedidos' && (
        <>
          <h2 style={h2Style}>Mis pedidos</h2>
          <Orders orders={orders} />
        </>
      )}

      {tab === 'datos' && (
        <>
          <h2 style={h2Style}>Datos personales</h2>
          <ProfileForm key={user?.id ?? 0} user={user} onNameSaved={onNameSaved} />
        </>
      )}

      {tab === 'direcciones' && (
        <>
          <h2 style={h2Style}>Dirección</h2>
          {address ? (
            <div style={{ border: '1px solid #20221E', borderRadius: '3px', padding: '22px', maxWidth: '360px' }}>
              <div style={{ fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#3B4A3F', marginBottom: '8px' }}>Último envío</div>
              <div style={{ fontSize: '14px', color: '#3A3D37', lineHeight: 1.6 }}>
                {address.firstName} {address.lastName}<br />{address.address}<br />{address.postalCode} {address.city} · {address.country}
              </div>
            </div>
          ) : (
            <p style={{ color: '#6B6E66', fontSize: '14px' }}>Guardaremos la dirección de tu primer pedido.</p>
          )}
        </>
      )}

      {tab === 'favoritos' && (
        <>
          <h2 style={h2Style}>Mis favoritos</h2>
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
  const router = useRouter();
  const { user, setUser, setFavs, showToast } = useStore(useShallow((s) => ({
    user: s.user, setUser: s.setUser, setFavs: s.setFavs, showToast: s.showToast,
  })));
  const [orders, setOrders] = useState<OrderSummary[] | null>(null);
  const [address, setAddress] = useState<Address | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch('/api/auth/me').then((r) => r.json()),
      fetch('/api/orders').then((r) => (r.ok ? r.json() : { orders: [] })),
    ])
      .then(([me, list]) => {
        if (cancelled) return;
        if (me.user) setUser(me.user);
        setAddress(me.lastAddress);
        setOrders(list.orders);
      })
      .catch(() => !cancelled && setOrders([]));
    return () => { cancelled = true; };
  }, [setUser]);

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    setFavs([]);
    showToast('Sesión cerrada');
    router.push('/');
    router.refresh();
  };

  const toggleAccordion = (key: Tab) =>
    setOpenAccordion((prev) => (prev === key ? null : key));

  const data: AccountData = { user, orders, address, onNameSaved: setUser };

  return (
    <div style={{ animation: 'fadeIn .5s ease both' }}>
      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '48px 32px 0' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#3B4A3F', marginBottom: '10px' }}>Mi cuenta</div>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: 'clamp(38px,4.5vw,58px)', margin: 0 }}>
          Hola{user ? `, ${user.name.split(' ')[0]}` : ''}
        </h1>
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
            <button onClick={logout} style={{ cursor: 'pointer', display: 'block', width: '100%', textAlign: 'left', padding: '13px 0', fontSize: '13px', letterSpacing: '0.06em', color: '#a08f86', background: 'none', border: 'none', fontFamily: 'inherit' }}>
              Cerrar sesión
            </button>
          </div>
          <div style={{ minHeight: '300px' }}>
            <TabContent tab={tab} data={data} />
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
                    <TabContent tab={t.key} data={data} />
                  </div>
                )}
              </div>
            ))}
          </div>
          <button onClick={logout} style={{ display: 'block', padding: '17px 0', fontSize: '14px', letterSpacing: '0.06em', color: '#a08f86', background: 'none', border: 'none', fontFamily: 'inherit', cursor: 'pointer' }}>
            Cerrar sesión
          </button>
        </div>

      </section>
    </div>
  );
}
