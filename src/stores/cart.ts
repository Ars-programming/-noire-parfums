"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface CartLine {
  slug: string;
  ml: number;
  qty: number;
}

export const MAX_QTY = 10;

interface CartState {
  lines: CartLine[];
  add: (slug: string, ml: number, qty?: number) => void;
  setQty: (slug: string, ml: number, qty: number) => void;
  remove: (slug: string, ml: number) => void;
  clear: () => void;
}

const same = (l: CartLine, slug: string, ml: number) => l.slug === slug && l.ml === ml;

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      add: (slug, ml, qty = 1) =>
        set((s) => {
          const existing = s.lines.find((l) => same(l, slug, ml));
          if (existing) {
            return {
              lines: s.lines.map((l) =>
                same(l, slug, ml) ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l,
              ),
            };
          }
          return { lines: [...s.lines, { slug, ml, qty: Math.min(MAX_QTY, qty) }] };
        }),
      setQty: (slug, ml, qty) =>
        set((s) => ({
          lines:
            qty <= 0
              ? s.lines.filter((l) => !same(l, slug, ml))
              : s.lines.map((l) =>
                  same(l, slug, ml) ? { ...l, qty: Math.min(MAX_QTY, qty) } : l,
                ),
        })),
      remove: (slug, ml) => set((s) => ({ lines: s.lines.filter((l) => !same(l, slug, ml)) })),
      clear: () => set({ lines: [] }),
    }),
    {
      name: "noire-cart",
      version: 1,
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
