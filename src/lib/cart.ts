import type { CartLine } from "@/stores/cart";
import type { Product } from "@/types/product";
import { getPrice, getProduct } from "./catalog";

export const FREE_SHIPPING_THRESHOLD = 250;
export const SHIPPING_FEE = 15;

export interface ResolvedLine extends CartLine {
  product: Product;
  unitPrice: number;
  lineTotal: number;
}

/** Joins persisted cart lines with catalogue data, dropping lines whose product no longer exists. */
export function resolveLines(lines: CartLine[]): ResolvedLine[] {
  return lines.flatMap((line) => {
    const product = getProduct(line.slug);
    if (!product || !product.sizes.some((s) => s.ml === line.ml)) return [];
    const unitPrice = getPrice(product, line.ml);
    return [{ ...line, product, unitPrice, lineTotal: unitPrice * line.qty }];
  });
}

export function cartTotals(lines: ResolvedLine[]) {
  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  return {
    subtotal,
    count,
    shipping,
    total: subtotal + shipping,
    remainingForFree: Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal),
  };
}
