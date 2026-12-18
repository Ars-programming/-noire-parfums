import manifest from "@/data/image-manifest.json";

export type Photo = { src: string; width: number; height: number; blurDataURL: string };

type Manifest = { products: Record<string, Photo[]>; editorial: Record<string, Photo> };
const data = manifest as Manifest;

/** Optimized photographs of a product, in gallery order (packshot first). Empty if none yet. */
export function getProductPhotos(slug: string): Photo[] {
  return data.products[slug] ?? [];
}

/** An editorial photograph: "hero", "atelier" or "collection-<slug>". */
export function getEditorial(key: string): Photo | undefined {
  return data.editorial[key];
}
