import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ShopView } from "@/components/shop/ShopView";
import { PageHeader } from "@/components/ui/PageHeader";
import type { Locale } from "@/i18n/routing";
import { getProducts } from "@/lib/catalog";
import { applyFilters, parseFilters } from "@/lib/filters";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("meta");
  return pageMetadata({ locale, path: "/shop", title: t("shop"), description: t("shopDescription") });
}

export default async function ShopPage() {
  const t = await getTranslations("shop");
  const initial = applyFilters(getProducts(), parseFilters(new URLSearchParams()));

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />
      <Suspense
        fallback={
          <div className="container-luxe pt-24 pb-24">
            <ProductGrid products={initial} className="xl:grid-cols-3" />
          </div>
        }
      >
        <ShopView />
      </Suspense>
    </>
  );
}
