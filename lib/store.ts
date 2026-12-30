'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, SessionUser } from '@/types';

interface StoreState {
  cart: CartItem[];
  favs: number[];
  user: SessionUser | null;
  cartOpen: boolean;
  searchOpen: boolean;
  toast: string | null;

  addToCart: (id: number, size: string) => void;
  removeFromCart: (id: number, size: string) => void;
  changeQty: (id: number, size: string, delta: number) => void;
  clearCart: () => void;

  toggleFav: (id: number) => void;
  setFavs: (ids: number[]) => void;
  setUser: (user: SessionUser | null) => void;

  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  showToast: (msg: string) => void;
}

export const MAX_QTY = 10;

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      favs: [],
      user: null,
      cartOpen: false,
      searchOpen: false,
      toast: null,

      addToCart: (id, size) => {
        set((s) => {
          const idx = s.cart.findIndex((c) => c.id === id && c.size === size);
          const cart =
            idx >= 0
              ? s.cart.map((c, i) => (i === idx ? { ...c, qty: Math.min(MAX_QTY, c.qty + 1) } : c))
              : [...s.cart, { id, size, qty: 1 }];
          return { cart, cartOpen: true };
        });
        get().showToast('Añadido al carrito');
      },

      removeFromCart: (id, size) =>
        set((s) => ({ cart: s.cart.filter((c) => !(c.id === id && c.size === size)) })),

      changeQty: (id, size, delta) =>
        set((s) => ({
          cart: s.cart.map((c) =>
            c.id === id && c.size === size ? { ...c, qty: Math.min(MAX_QTY, Math.max(1, c.qty + delta)) } : c
          ),
        })),

      clearCart: () => set({ cart: [] }),

      toggleFav: (id) => {
        const wasFaved = get().favs.includes(id);
        set((s) => ({ favs: wasFaved ? s.favs.filter((x) => x !== id) : [...s.favs, id] }));
        get().showToast(wasFaved ? 'Quitado de favoritos' : 'Añadido a favoritos');
        // Logged-in users keep their favorites in the database.
        if (get().user) {
          const request = wasFaved
            ? fetch(`/api/favorites/${id}`, { method: 'DELETE' })
            : fetch('/api/favorites', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ productIds: [id] }),
              });
          request.catch(() => get().showToast('No se pudo guardar el cambio'));
        }
      },

      setFavs: (ids) => set({ favs: ids }),
      setUser: (user) => set({ user }),

      setCartOpen: (open) => set({ cartOpen: open }),
      setSearchOpen: (open) => set({ searchOpen: open }),

      showToast: (msg) => {
        set({ toast: msg });
        setTimeout(() => set({ toast: null }), 2200);
      },
    }),
    {
      name: 'new-store',
      partialize: (s) => ({ cart: s.cart, favs: s.favs }),
    }
  )
);
