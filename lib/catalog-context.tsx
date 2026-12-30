'use client';
import { createContext, useContext, useEffect, useMemo, useRef } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { computeTotals, formatUsd, FREE_SHIPPING_FROM_CENTS } from '@/lib/pricing';
import { useStore } from '@/lib/store';
import type { Product, SessionUser } from '@/types';

const CatalogContext = createContext<Product[]>([]);

/**
 * Receives the catalog and the session from the server layout. On login it merges the favorites
 * saved as a guest into the account and loads the ones stored in the database.
 */
export function AppProviders({ products, user, children }: {
  products: Product[];
  user: SessionUser | null;
  children: React.ReactNode;
}) {
  const setUser = useStore((s) => s.setUser);
  const setFavs = useStore((s) => s.setFavs);
  const synced = useRef<number | null>(null);

  useEffect(() => {
    setUser(user);
    if (!user || synced.current === user.id) return;
    synced.current = user.id;
    const guestFavs = useStore.getState().favs;
    fetch('/api/favorites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productIds: guestFavs }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => data && setFavs(data.productIds))
      .catch(() => {});
  }, [user, setUser, setFavs]);

  return <CatalogContext.Provider value={products}>{children}</CatalogContext.Provider>;
}

export function useProducts(): Product[] {
  return useContext(CatalogContext);
}

export function useProduct(id: number): Product | undefined {
  return useProducts().find((p) => p.id === id);
}

/** Cart lines joined with the catalog, plus totals for display (the server recalculates them). */
export function useCart() {
  const products = useProducts();
  const cart = useStore(useShallow((s) => s.cart));
  return useMemo(() => {
    const lines = cart.flatMap((c) => {
      const product = products.find((p) => p.id === c.id);
      return product ? [{ ...c, product, unitPriceCents: Math.round(product.price * 100), quantity: c.qty }] : [];
    });
    const totals = computeTotals(lines);
    const count = lines.reduce((n, l) => n + l.qty, 0);
    return {
      lines,
      count,
      ...totals,
      subtotalStr: formatUsd(totals.subtotalCents),
      shippingStr: totals.freeShipping ? 'Gratis' : formatUsd(totals.shippingCents),
      totalStr: formatUsd(totals.totalCents),
      shipMsg: totals.freeShipping
        ? 'Tu pedido tiene envío gratuito.'
        : `Te faltan ${formatUsd(FREE_SHIPPING_FROM_CENTS - totals.subtotalCents)} para el envío gratis.`,
    };
  }, [cart, products]);
}
