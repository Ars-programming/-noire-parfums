import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { fromPrice } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/product";
import { BottleArt } from "./BottleArt";
import { WishlistButton } from "./WishlistButton";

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
    <article className={cn("group relative flex flex-col", className)} data-priority={priority || undefined}>
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        <BottleArt
          product={product}
          className="absolute inset-0 size-full transition-transform duration-[1400ms] ease-[var(--ease-luxe)] group-hover:scale-[1.04]"
        />
        <BottleArt
          product={product}
          view="angle"
          className="absolute inset-0 size-full opacity-0 transition-opacity duration-700 ease-[var(--ease-luxe)] group-hover:opacity-100"
        />
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-ivory/90 px-2.5 py-1 label text-[0.5625rem] text-ink">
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
      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="label text-[0.5625rem] text-taupe">
            {t(`concentration.${product.concentration}`)}
          </p>
          <h3 className="mt-2 font-serif text-2xl leading-tight">
            <Link href={`/product/${product.slug}`} className="after:absolute after:inset-0 after:content-['']">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-taupe">{copy.tagline}</p>
        </div>
        <p className="shrink-0 pt-6 text-sm tabular-nums">
          {t("common.from", { price: formatPrice(fromPrice(product), locale) })}
        </p>
      </div>
    </article>
  );
}

function isDark(product: Product) {
  const h = product.palette.backdrop.replace("#", "");
  const n = parseInt(h, 16);
  const lum = (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255;
  return lum < 0.5;
}
