import Image from "next/image";
import { getProductPhotos } from "@/lib/images";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/product";
import { BottleArt, type BottleView } from "./BottleArt";

const FALLBACK_VIEWS: BottleView[] = ["front", "angle", "detail", "box"];

/**
 * A product's photograph when one exists in the image manifest, otherwise the
 * drawn flacon. Fills its (relatively positioned) parent.
 */
export function ProductImage({
  product,
  index = 0,
  sizes,
  alt = "",
  priority = false,
  className,
}: {
  product: Product;
  index?: number;
  sizes: string;
  alt?: string;
  priority?: boolean;
  className?: string;
}) {
  const photo = getProductPhotos(product.slug)[index];
  if (!photo) {
    return (
      <BottleArt
        product={product}
        view={FALLBACK_VIEWS[index] ?? "front"}
        title={alt || undefined}
        className={cn("absolute inset-0 size-full", className)}
      />
    );
  }
  return (
    <Image
      src={photo.src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      blurDataURL={photo.blurDataURL}
      className={cn("object-cover", className)}
    />
  );
}
