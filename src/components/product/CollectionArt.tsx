import Image from "next/image";
import { getProductsByCollection } from "@/lib/catalog";
import { getEditorial } from "@/lib/images";
import type { Collection } from "@/types/product";
import { BottleArt } from "./BottleArt";

/** Composition of a collection's flacons on its signature backdrop. */
export function CollectionArt({
  collection,
  className,
  bare = false,
}: {
  collection: Collection;
  className?: string;
  /** Without backdrop or grain, for placing on an already coloured section. */
  bare?: boolean;
}) {
  const photo = getEditorial(`collection-${collection.slug}`);
  if (photo) {
    return (
      <div className={className}>
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={photo.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            placeholder="blur"
            blurDataURL={photo.blurDataURL}
            className="object-cover"
          />
        </div>
      </div>
    );
  }
  const items = getProductsByCollection(collection.slug).slice(0, 3);
  return (
    <div
      className={className}
      style={
        bare
          ? undefined
          : {
              background: `linear-gradient(160deg, ${collection.palette.backdrop}, ${collection.palette.backdropDeep})`,
            }
      }
    >
      {!bare && <div className="grain absolute inset-0" />}
      <div className="absolute inset-0 flex items-end justify-center overflow-hidden">
        {items.map((p, i) => (
          <BottleArt
            key={p.slug}
            product={p}
            transparent
            className="relative h-[82%] w-auto shrink-0"
            style={{
              marginLeft: i === 0 ? 0 : "-14%",
              zIndex: i === 1 ? 2 : 1,
              transform: i === 1 ? "translateY(-4%) scale(1.06)" : undefined,
            }}
          />
        ))}
      </div>
    </div>
  );
}
