"use client";

import { useLocale, useTranslations } from "next-intl";
import { buttonClass } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import { formatPrice } from "@/lib/format";
import { CartLineItem } from "./CartLineItem";
import { CheckoutButton } from "./CheckoutButton";
import { FreeShippingBar } from "./FreeShippingBar";
import { useResolvedCart } from "./useResolvedCart";

export function CartView() {
  const t = useTranslations();
  const locale = useLocale();
  const { hydrated, lines, totals } = useResolvedCart();

  if (!hydrated) {
    return <div className="container-luxe min-h-[40vh] pb-24" aria-busy="true" aria-label={t("common.loading")} />;
  }

  if (lines.length === 0) {
    return (
      <div className="container-luxe pb-28">
        <div className="flex flex-col items-center border border-line px-6 py-24 text-center">
          <p className="font-serif text-4xl">{t("cart.empty")}</p>
          <p className="mt-4 max-w-md text-sm text-taupe">{t("cart.emptyBody")}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/shop" className={buttonClass("primary")}>
              {t("common.shopNow")}
            </Link>
            <Link href="/wishlist" className={buttonClass("secondary")}>
              {t("nav.wishlist")}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-luxe grid gap-12 pb-28 lg:grid-cols-[1fr_400px] lg:gap-20">
      <section aria-label={t("cart.title")}>
        <h2 className="border-b border-line pb-4 font-sans text-sm text-taupe">{t("cart.itemCount", { count: totals.count })}</h2>
        <ul className="divide-y divide-line border-b border-line">
          {lines.map((line) => (
            <CartLineItem key={`${line.slug}-${line.ml}`} line={line} size="lg" />
          ))}
        </ul>
        <Link href="/shop" className="mt-8 inline-block label link-underline">
          {t("cart.continue")}
        </Link>
      </section>

      <aside aria-labelledby="summary-title" className="h-fit bg-bone p-8 lg:sticky lg:top-28">
        <h2 id="summary-title" className="label font-sans">{t("cart.summary")}</h2>
        <div className="mt-6">
          <FreeShippingBar subtotal={totals.subtotal} remaining={totals.remainingForFree} />
        </div>
        <dl className="mt-8 space-y-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-umber">{t("cart.subtotal")}</dt>
            <dd className="tabular-nums">{formatPrice(totals.subtotal, locale)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-umber">{t("cart.shipping")}</dt>
            <dd className="tabular-nums">
              {totals.shipping === 0 ? t("cart.shippingFree") : formatPrice(totals.shipping, locale)}
            </dd>
          </div>
          <div className="flex items-baseline justify-between border-t border-line pt-4">
            <dt className="label">{t("cart.total")}</dt>
            <dd className="font-serif text-3xl tabular-nums">{formatPrice(totals.total, locale)}</dd>
          </div>
        </dl>
        <p className="mt-4 text-xs text-taupe">{t("cart.samples")}</p>
        <div className="mt-8">
          <CheckoutButton />
        </div>
        <p className="mt-4 text-center text-[0.6875rem] text-taupe">{t("cart.secure")}</p>
      </aside>
    </div>
  );
}
