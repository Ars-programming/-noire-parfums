import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { fromPrice } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/product";
import { ProductImage } from "./ProductImage";
import { WishlistButton } from "./WishlistButton";

const CARD_SIZES =
  "(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw";

export function ProductCard({
  product,
  className,
  priority = false,
}: {
  product: Product;
  className?: string;
  priority?: boolean;
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations();
  const copy = product.copy[locale];

  return (
    <article
      className={cn("group relative flex flex-col", className)}
      data-priority={priority || undefined}
    >
      <div className="bg-sand relative aspect-[4/5] overflow-hidden">
        <ProductImage
          product={product}
          sizes={CARD_SIZES}
          priority={priority}
          className="transition-transform duration-[1400ms] ease-[var(--ease-luxe)] group-hover:scale-[1.04]"
        />
        <ProductImage
          product={product}
          index={1}
          sizes={CARD_SIZES}
          className="opacity-0 transition-opacity duration-700 ease-[var(--ease-luxe)] group-hover:opacity-100"
        />
        {product.isNew && (
          <span className="bg-ivory/90 label text-ink absolute top-4 left-4 px-2.5 py-1 text-[0.5625rem]">
            {t("common.new")}
          </span>
        )}
        <WishlistButton
          slug={product.slug}
          name={product.name}
          className={cn(
            "absolute top-2 right-2 z-10 size-11",
            isDark(product) ? "text-ivory" : "text-ink",
          )}
        />
      </div>
      <div className="mt-4 flex flex-col gap-1.5 sm:mt-5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <p className="label text-taupe sm:tracking-label truncate text-[0.5625rem] tracking-[0.16em]">
            {t(`concentration.${product.concentration}`)}
          </p>
          <h3 className="mt-2 font-serif text-xl leading-tight sm:text-2xl">
            <Link
              href={`/product/${product.slug}`}
              className="after:absolute after:inset-0 after:content-['']"
            >
              {product.name}
            </Link>
          </h3>
          <p className="text-taupe mt-1.5 line-clamp-2 text-sm leading-relaxed max-sm:text-[0.8125rem]">
            {copy.tagline}
          </p>
        </div>
        <p className="shrink-0 text-sm tabular-nums sm:pt-6">
          {t("common.from", { price: formatPrice(fromPrice(product), locale) })}
        </p>
      </div>
    </article>
  );
}

function isDark(product: Product) {
  const h = product.palette.backdrop.replace("#", "");
  const n = parseInt(h, 16);
  const lum =
    (0.2126 * ((n >> 16) & 255) +
      0.7152 * ((n >> 8) & 255) +
      0.0722 * (n & 255)) /
    255;
  return lum < 0.5;
}
