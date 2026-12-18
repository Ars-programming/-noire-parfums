"use client";

import { useLocale, useTranslations } from "next-intl";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

export function FreeShippingBar({ subtotal, remaining }: { subtotal: number; remaining: number }) {
  const t = useTranslations("cart");
  const locale = useLocale();
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  return (
    <div>
      <p className="text-xs text-umber">
        {remaining > 0
          ? t("freeShippingProgress", { amount: formatPrice(remaining, locale) })
          : t("freeShippingReached")}
      </p>
      <div className="mt-3 h-px w-full bg-line" aria-hidden="true">
        <div className="h-px bg-gold transition-[width] duration-700" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
