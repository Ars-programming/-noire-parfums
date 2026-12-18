import { collections } from "@/data/collections";
import { notes, type NoteId } from "@/data/notes";
import { products } from "@/data/products";
import type { Locale } from "@/i18n/routing";
import type { CollectionSlug, Product } from "@/types/product";

/**
 * Catalogue access layer. Pages only talk to these functions, so the static
 * data can later be replaced by a CMS or commerce API without touching the UI.
 */

export function getProducts(): Product[] {
  return products;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getCollections() {
  return collections;
}

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

export function getProductsByCollection(slug: CollectionSlug): Product[] {
  return products.filter((p) => p.collection === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCollection = products.filter(
    (p) => p.slug !== product.slug && p.collection === product.collection,
  );
  const sameFamily = products.filter(
    (p) =>
      p.slug !== product.slug &&
      p.collection !== product.collection &&
      p.family === product.family,
  );
  const rest = products.filter(
    (p) => p.slug !== product.slug && !sameCollection.includes(p) && !sameFamily.includes(p),
  );
  return [...sameCollection, ...sameFamily, ...rest].slice(0, limit);
}

export function noteName(id: string, locale: Locale): string {
  return notes[id as NoteId]?.[locale] ?? id;
}

export function fromPrice(product: Product): number {
  return Math.min(...product.sizes.map((s) => s.price));
}

export function getPrice(product: Product, ml: number): number {
  return product.sizes.find((s) => s.ml === ml)?.price ?? fromPrice(product);
}
