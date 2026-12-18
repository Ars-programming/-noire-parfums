import type { Locale } from "@/i18n/routing";

export type Localized<T> = Record<Locale, T>;

export type Family =
  | "woody"
  | "floral"
  | "amber"
  | "leather"
  | "citrus"
  | "aromatic";

export type Concentration = "edp" | "extrait";

export type BottleShape = "column" | "flask" | "monolith";

export type CollectionSlug =
  | "nocturnes"
  | "matiere-brute"
  | "jardins-invisibles"
  | "absolus";

export interface ProductSize {
  ml: number;
  price: number;
}

export interface ProductPalette {
  /** Juice colour inside the glass */
  liquid: string;
  /** Darker tone of the juice for depth */
  liquidDeep: string;
  /** Background tone used behind the bottle */
  backdrop: string;
  /** Second backdrop tone for gradients */
  backdropDeep: string;
  /** Cap finish */
  cap: string;
}

export interface ProductCopy {
  tagline: string;
  description: string;
  story: string;
  mood: string;
}

export interface Product {
  slug: string;
  name: string;
  collection: CollectionSlug;
  family: Family;
  concentration: Concentration;
  sizes: ProductSize[];
  notes: { top: string[]; heart: string[]; base: string[] };
  intensity: 1 | 2 | 3 | 4 | 5;
  shape: BottleShape;
  palette: ProductPalette;
  year: number;
  featured?: boolean;
  isNew?: boolean;
  copy: Localized<ProductCopy>;
}

export interface Collection {
  slug: CollectionSlug;
  name: string;
  palette: Pick<ProductPalette, "backdrop" | "backdropDeep" | "liquid">;
  copy: Localized<{ title: string; summary: string; description: string }>;
}
