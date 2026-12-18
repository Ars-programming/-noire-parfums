"use client";

import { useMemo } from "react";
import { useHydrated } from "@/hooks/useHydrated";
import { cartTotals, resolveLines } from "@/lib/cart";
import { useCart } from "@/stores/cart";

export function useResolvedCart() {
  const hydrated = useHydrated();
  const raw = useCart((s) => s.lines);
  const lines = useMemo(() => (hydrated ? resolveLines(raw) : []), [hydrated, raw]);
  const totals = useMemo(() => cartTotals(lines), [lines]);
  return { hydrated, lines, totals };
}
