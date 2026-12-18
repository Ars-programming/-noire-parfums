"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/product";
import { getProductPhotos } from "@/lib/images";
import type { BottleView } from "./BottleArt";
import { ProductImage } from "./ProductImage";

const VIEWS: BottleView[] = ["front", "angle", "detail", "box"];

export function ProductGallery({ product }: { product: Product }) {
  const t = useTranslations("product");
  const [index, setIndex] = useState(0);
  const photoCount = getProductPhotos(product.slug).length;
  const views = photoCount ? VIEWS.slice(0, photoCount) : VIEWS;
  const total = views.length;
  const go = (i: number) => setIndex((i + total) % total);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t("gallery")}
      className="lg:sticky lg:top-24"
    >
      <div
        className="bg-sand relative aspect-[4/5] overflow-hidden"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(index + 1);
          if (e.key === "ArrowLeft") go(index - 1);
        }}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={views[index]}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(index + 1);
              else if (info.offset.x > 60) go(index - 1);
            }}
          >
            <ProductImage
              product={product}
              index={index}
              priority={index === 0}
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt={t(`views.${views[index]}`, { name: product.name })}
              className="pointer-events-none select-none"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
          <p
            className="bg-ivory/85 px-2.5 py-1 text-[0.625rem] tracking-[0.18em] tabular-nums"
            aria-live="polite"
          >
            <span className="sr-only">
              {t("imageOf", { current: index + 1, total })}
            </span>
            <span aria-hidden="true">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
          </p>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label={t("prev")}
              className="bg-ivory/85 hover:bg-ivory grid size-10 place-items-center"
            >
              <ChevronLeft className="size-4" strokeWidth={1.25} />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label={t("next")}
              className="bg-ivory/85 hover:bg-ivory grid size-10 place-items-center"
            >
              <ChevronRight className="size-4" strokeWidth={1.25} />
            </button>
          </div>
        </div>
      </div>
      <ul className="mt-3 grid grid-cols-4 gap-3">
        {views.map((v, i) => (
          <li key={v}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={t("viewImage", { index: i + 1 })}
              aria-current={i === index}
              className={cn(
                "bg-sand block w-full overflow-hidden transition-opacity",
                i === index
                  ? "ring-ink ring-offset-ivory opacity-100 ring-1 ring-offset-2"
                  : "opacity-60 hover:opacity-100",
              )}
            >
              <span className="relative block aspect-[4/5] w-full">
                <ProductImage product={product} index={i} sizes="12vw" />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
