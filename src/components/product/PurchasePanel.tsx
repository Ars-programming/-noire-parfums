"use client";

import { Check } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/stores/cart";
import { useUI } from "@/stores/ui";
import type { Product } from "@/types/product";
import { WishlistButton } from "./WishlistButton";

export function PurchasePanel({ product }: { product: Product }) {
  const t = useTranslations("product");
  const locale = useLocale();
  const add = useCart((s) => s.add);
  const openPanel = useUI((s) => s.open);
  const [ml, setMl] = useState(product.sizes[product.sizes.length - 1].ml);
  const [added, setAdded] = useState(false);
  const price = product.sizes.find((s) => s.ml === ml)!.price;

  useEffect(() => {
    if (!added) return;
    const id = window.setTimeout(() => setAdded(false), 2200);
    return () => window.clearTimeout(id);
  }, [added]);

  return (
    <div>
      <p className="text-2xl tabular-nums" aria-live="polite">
        {formatPrice(price, locale)}
      </p>
      <fieldset className="mt-8">
        <legend className="label mb-3">{t("size")}</legend>
        <div className="grid grid-cols-2 gap-3">
          {product.sizes.map((s) => (
            <label
              key={s.ml}
              className={cn(
                "flex cursor-pointer items-center justify-between border px-4 py-3.5 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold",
                ml === s.ml ? "border-ink bg-ink text-ivory" : "border-line hover:border-ink",
              )}
            >
              <input
                type="radio"
                name={`size-${product.slug}`}
                value={s.ml}
                checked={ml === s.ml}
                onChange={() => setMl(s.ml)}
                className="sr-only"
              />
              <span>{t("sizeOption", { ml: s.ml })}</span>
              <span className={cn("tabular-nums", ml === s.ml ? "text-ivory/70" : "text-taupe")}>
                {formatPrice(s.price, locale)}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 flex gap-3">
        <Button
          className="flex-1"
          onClick={() => {
            add(product.slug, ml);
            setAdded(true);
            openPanel("cart");
          }}
        >
          {added ? (
            <>
              <Check className="size-4" strokeWidth={1.5} /> {t("added")}
            </>
          ) : (
            t("addToBag")
          )}
        </Button>
        <WishlistButton
          slug={product.slug}
          name={product.name}
          className="size-12 shrink-0 border border-line hover:border-ink"
        />
      </div>
    </div>
  );
}
