"use client";

import { X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { ProductImage } from "@/components/product/ProductImage";
import { Button, buttonClass } from "@/components/ui/Button";
import { useHydrated } from "@/hooks/useHydrated";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { fromPrice, getProduct } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/stores/cart";
import { useUI } from "@/stores/ui";
import { useWishlist } from "@/stores/wishlist";

export function WishlistView() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const hydrated = useHydrated();
  const slugs = useWishlist((s) => s.slugs);
  const remove = useWishlist((s) => s.remove);
  const add = useCart((s) => s.add);
  const openPanel = useUI((s) => s.open);

  if (!hydrated)
    return (
      <div
        className="container-luxe min-h-[40vh]"
        aria-busy="true"
        aria-label={t("common.loading")}
      />
    );

  const items = slugs.map(getProduct).filter((p) => p !== undefined);

  if (items.length === 0) {
    return (
      <div className="container-luxe pb-28">
        <div className="border-line flex flex-col items-center border px-6 py-24 text-center">
          <p className="font-serif text-4xl">{t("wishlist.empty")}</p>
          <p className="text-taupe mt-4 max-w-md text-sm">
            {t("wishlist.emptyBody")}
          </p>
          <Link href="/shop" className={buttonClass("primary", "mt-8")}>
            {t("common.shopNow")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-luxe pb-28">
      <p className="border-line text-taupe border-b pb-4 text-sm">
        {t("wishlist.count", { count: items.length })}
      </p>
      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-14 sm:gap-x-6 lg:grid-cols-4">
        {items.map((p) => {
          const defaultMl = p.sizes[p.sizes.length - 1].ml;
          return (
            <li key={p.slug} className="flex flex-col">
              <div className="relative">
                <Link
                  href={`/product/${p.slug}`}
                  className="group bg-sand block overflow-hidden"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <span className="relative block aspect-[4/5] w-full transition-transform duration-1000 group-hover:scale-105">
                    <ProductImage
                      product={p}
                      sizes="(min-width: 1024px) 25vw, 50vw"
                    />
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => remove(p.slug)}
                  aria-label={t("wishlist.remove", { name: p.name })}
                  className="bg-ivory/85 hover:bg-ivory absolute top-2 right-2 grid size-10 place-items-center"
                >
                  <X className="size-4" strokeWidth={1.25} />
                </button>
              </div>
              <h2 className="mt-4 font-serif text-2xl">
                <Link href={`/product/${p.slug}`} className="hover:text-taupe">
                  {p.name}
                </Link>
              </h2>
              <p className="text-taupe mt-1 text-sm">
                {p.copy[locale].tagline}
              </p>
              <p className="mt-2 text-sm tabular-nums">
                {t("common.from", { price: formatPrice(fromPrice(p), locale) })}
              </p>
              <Button
                variant="secondary"
                className="mt-4 w-full px-3"
                onClick={() => {
                  add(p.slug, defaultMl);
                  openPanel("cart");
                }}
              >
                {t("wishlist.moveToBag")} ·{" "}
                {t("product.sizeOption", { ml: defaultMl })}
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
