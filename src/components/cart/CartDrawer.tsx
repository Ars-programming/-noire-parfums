"use client";

import { ShoppingBag } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { buttonClass } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { Link } from "@/i18n/navigation";
import { formatPrice } from "@/lib/format";
import { useUI } from "@/stores/ui";
import { CartLineItem } from "./CartLineItem";
import { CheckoutButton } from "./CheckoutButton";
import { FreeShippingBar } from "./FreeShippingBar";
import { useResolvedCart } from "./useResolvedCart";

export function CartDrawer() {
  const t = useTranslations();
  const locale = useLocale();
  const panel = useUI((s) => s.panel);
  const close = useUI((s) => s.close);
  const { lines, totals } = useResolvedCart();

  return (
    <Drawer
      open={panel === "cart"}
      onClose={close}
      title={`${t("cart.title")}${totals.count ? ` (${totals.count})` : ""}`}
      closeLabel={t("common.close")}
    >
      {lines.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <ShoppingBag className="size-8 text-stone" strokeWidth={1} />
          <p className="mt-6 font-serif text-3xl">{t("cart.empty")}</p>
          <p className="mt-3 max-w-xs text-sm text-taupe">{t("cart.emptyBody")}</p>
          <Link href="/shop" onClick={close} className={buttonClass("primary", "mt-8")}>
            {t("common.shopNow")}
          </Link>
        </div>
      ) : (
        <>
          <div className="border-b border-line px-6 py-4">
            <FreeShippingBar subtotal={totals.subtotal} remaining={totals.remainingForFree} />
          </div>
          <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
            {lines.map((line) => (
              <CartLineItem key={`${line.slug}-${line.ml}`} line={line} onNavigate={close} />
            ))}
          </ul>
          <div className="border-t border-line bg-bone px-6 py-6">
            <div className="flex items-baseline justify-between">
              <span className="label">{t("cart.subtotal")}</span>
              <span className="text-lg tabular-nums">{formatPrice(totals.subtotal, locale)}</span>
            </div>
            <p className="mt-2 text-xs text-taupe">{t("cart.samples")}</p>
            <div className="mt-5 grid gap-3">
              <CheckoutButton />
              <Link href="/cart" onClick={close} className={buttonClass("secondary", "w-full")}>
                {t("cart.viewBag")}
              </Link>
            </div>
          </div>
        </>
      )}
    </Drawer>
  );
}
