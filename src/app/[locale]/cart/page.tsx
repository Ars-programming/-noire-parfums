import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { CartView } from "@/components/cart/CartView";
import { PageHeader } from "@/components/ui/PageHeader";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("meta");
  return {
    ...pageMetadata({ locale, path: "/cart", title: t("cart"), description: t("description") }),
    robots: { index: false, follow: true },
  };
}

export default async function CartPage() {
  const t = await getTranslations("cart");
  return (
    <>
      <PageHeader title={t("title")} />
      <CartView />
    </>
  );
}
