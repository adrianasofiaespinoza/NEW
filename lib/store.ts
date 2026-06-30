'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from '@/types';

interface StoreState {
  cart: CartItem[];
  favs: number[];
  cartOpen: boolean;
  searchOpen: boolean;
  toast: string | null;

  addToCart: (id: number, size: string) => void;
  removeFromCart: (id: number, size: string) => void;
  changeQty: (id: number, size: string, delta: number) => void;
  clearCart: () => void;

  toggleFav: (id: number) => void;
  isFaved: (id: number) => boolean;

  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  showToast: (msg: string) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      favs: [],
      cartOpen: false,
      searchOpen: false,
      toast: null,

      addToCart: (id, size) => {
        set((s) => {
          const idx = s.cart.findIndex((c) => c.id === id && c.size === size);
          const cart =
            idx >= 0
              ? s.cart.map((c, i) => (i === idx ? { ...c, qty: c.qty + 1 } : c))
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
            c.id === id && c.size === size ? { ...c, qty: Math.max(1, c.qty + delta) } : c
          ),
        })),

      clearCart: () => set({ cart: [] }),

      toggleFav: (id) => {
        const wasFaved = get().favs.includes(id);
        set((s) => ({
          favs: wasFaved ? s.favs.filter((x) => x !== id) : [...s.favs, id],
        }));
        get().showToast(wasFaved ? 'Quitado de favoritos' : 'Añadido a favoritos');
      },

      isFaved: (id) => get().favs.includes(id),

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

export function useCartTotals() {
  const cart = useStore((s) => s.cart);
  const { PRODUCTS } = require('@/lib/data');
  const { usd } = require('@/lib/data');

  const subtotal = cart.reduce((acc, c) => {
    const p = PRODUCTS.find((x: { id: number }) => x.id === c.id);
    return acc + (p ? p.price * c.qty : 0);
  }, 0);
  const count = cart.reduce((a, c) => a + c.qty, 0);
  const freeShip = subtotal >= 150 || subtotal === 0;
  const shipping = freeShip ? 0 : 4.95;
  const total = subtotal + shipping;

  return {
    subtotal,
    count,
    freeShip,
    shipping,
    total,
    subtotalStr: usd(subtotal),
    shippingStr: freeShip ? 'Gratis' : usd(shipping),
    totalStr: usd(total),
    shipMsg: freeShip
      ? 'Tu pedido tiene envío gratuito.'
      : `Te faltan ${usd(150 - subtotal)} para el envío gratis.`,
  };
}
