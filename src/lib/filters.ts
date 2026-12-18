import type { Locale } from "@/i18n/routing";
import type { Concentration, Family, Product } from "@/types/product";
import { fromPrice, noteName } from "./catalog";

export const FAMILIES: Family[] = ["woody", "floral", "amber", "leather", "citrus", "aromatic"];
export const CONCENTRATIONS: Concentration[] = ["edp", "extrait"];
export const PRICE_BANDS = ["under-200", "200-250", "over-250"] as const;
export const SORTS = ["featured", "newest", "price-asc", "price-desc", "name"] as const;

export type PriceBand = (typeof PRICE_BANDS)[number];
export type SortKey = (typeof SORTS)[number];

export interface ShopFilters {
  q: string;
  collections: string[];
  families: string[];
  concentrations: string[];
  price: PriceBand | null;
  sort: SortKey;
}

const list = (v: string | null) => (v ? v.split(",").filter(Boolean) : []);

export function parseFilters(params: URLSearchParams): ShopFilters {
  const price = params.get("price");
  const sort = params.get("sort");
  return {
    q: (params.get("q") ?? "").trim(),
    collections: list(params.get("collection")),
    families: list(params.get("family")),
    concentrations: list(params.get("concentration")),
    price: PRICE_BANDS.includes(price as PriceBand) ? (price as PriceBand) : null,
    sort: SORTS.includes(sort as SortKey) ? (sort as SortKey) : "featured",
  };
}

export function countActive(f: ShopFilters): number {
  return f.collections.length + f.families.length + f.concentrations.length + (f.price ? 1 : 0);
}

function normalise(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ё/g, "е");
}

/** Text a product can be found by, in both languages so a search works whichever UI language is active. */
function searchText(p: Product): string {
  const parts = [p.name, p.family, p.collection];
  for (const locale of ["en", "ru"] as Locale[]) {
    parts.push(p.copy[locale].tagline, p.copy[locale].mood);
    for (const id of [...p.notes.top, ...p.notes.heart, ...p.notes.base]) {
      parts.push(noteName(id, locale));
    }
  }
  return normalise(parts.join(" "));
}

export function searchProducts(products: Product[], query: string): Product[] {
  const terms = normalise(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return products;
  return products.filter((p) => {
    const text = searchText(p);
    return terms.every((t) => text.includes(t));
  });
}

function inBand(price: number, band: PriceBand) {
  if (band === "under-200") return price < 200;
  if (band === "200-250") return price >= 200 && price <= 250;
  return price > 250;
}

export function applyFilters(products: Product[], f: ShopFilters): Product[] {
  let result = searchProducts(products, f.q);
  if (f.collections.length) result = result.filter((p) => f.collections.includes(p.collection));
  if (f.families.length) result = result.filter((p) => f.families.includes(p.family));
  if (f.concentrations.length)
    result = result.filter((p) => f.concentrations.includes(p.concentration));
  if (f.price) result = result.filter((p) => inBand(fromPrice(p), f.price!));

  const sorted = [...result];
  switch (f.sort) {
    case "newest":
      sorted.sort((a, b) => b.year - a.year || Number(!!b.isNew) - Number(!!a.isNew));
      break;
    case "price-asc":
      sorted.sort((a, b) => fromPrice(a) - fromPrice(b));
      break;
    case "price-desc":
      sorted.sort((a, b) => fromPrice(b) - fromPrice(a));
      break;
    case "name":
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      sorted.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }
  return sorted;
}
