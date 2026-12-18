"use client";

import { Minus, Plus } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { ProductImage } from "@/components/product/ProductImage";
import { Link } from "@/i18n/navigation";
import type { ResolvedLine } from "@/lib/cart";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { MAX_QTY, useCart } from "@/stores/cart";
import { useWishlist } from "@/stores/wishlist";

export function CartLineItem({
  line,
  onNavigate,
  size = "sm",
}: {
  line: ResolvedLine;
  onNavigate?: () => void;
  size?: "sm" | "lg";
}) {
  const t = useTranslations();
  const locale = useLocale();
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const addWish = useWishlist((s) => s.add);
  const { product } = line;

  return (
    <li className="flex gap-5 py-6">
      <Link
        href={`/product/${product.slug}`}
        onClick={onNavigate}
        className={cn(
          "bg-sand relative shrink-0 overflow-hidden",
          size === "lg" ? "w-28 sm:w-36" : "w-24",
        )}
        tabIndex={-1}
        aria-hidden="true"
      >
        <span className="relative block aspect-[4/5] size-full">
          <ProductImage product={product} sizes="96px" />
        </span>
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3
              className={cn(
                "font-serif leading-tight",
                size === "lg" ? "text-2xl sm:text-3xl" : "text-xl",
              )}
            >
              <Link
                href={`/product/${product.slug}`}
                onClick={onNavigate}
                className="hover:text-taupe"
              >
                {product.name}
              </Link>
            </h3>
            <p className="text-taupe mt-1 text-xs">
              {t("cart.lineSize", {
                ml: line.ml,
                concentration: t(`concentration.${product.concentration}`),
              })}
            </p>
          </div>
          <p className="text-sm tabular-nums">
            {formatPrice(line.lineTotal, locale)}
          </p>
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <div
            className="border-line flex items-center border"
            role="group"
            aria-label={t("cart.quantity")}
          >
            <button
              type="button"
              onClick={() => setQty(product.slug, line.ml, line.qty - 1)}
              className="hover:bg-sand grid size-9 place-items-center"
              aria-label={t("cart.decrease", { name: product.name })}
            >
              <Minus className="size-3.5" strokeWidth={1.5} />
            </button>
            <span
              className="w-8 text-center text-sm tabular-nums"
              aria-live="polite"
            >
              {line.qty}
            </span>
            <button
              type="button"
              onClick={() => setQty(product.slug, line.ml, line.qty + 1)}
              disabled={line.qty >= MAX_QTY}
              className="hover:bg-sand grid size-9 place-items-center disabled:opacity-30"
              aria-label={t("cart.increase", { name: product.name })}
            >
              <Plus className="size-3.5" strokeWidth={1.5} />
            </button>
          </div>
          <div className="flex items-center gap-4 text-xs">
            {size === "lg" && (
              <button
                type="button"
                onClick={() => {
                  addWish(product.slug);
                  remove(product.slug, line.ml);
                }}
                className="link-underline text-taupe hover:text-ink"
              >
                {t("cart.moveToWishlist")}
              </button>
            )}
            <button
              type="button"
              onClick={() => remove(product.slug, line.ml)}
              className="link-underline text-taupe hover:text-ink"
              aria-label={t("cart.removeItem", { name: product.name })}
            >
              {t("cart.remove")}
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}
