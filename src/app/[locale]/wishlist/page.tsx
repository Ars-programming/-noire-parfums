import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/ui/PageHeader";
import { WishlistView } from "@/components/wishlist/WishlistView";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("meta");
  return {
    ...pageMetadata({ locale, path: "/wishlist", title: t("wishlist"), description: t("description") }),
    robots: { index: false, follow: true },
  };
}

export default async function WishlistPage() {
  const t = await getTranslations("wishlist");
  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <WishlistView />
    </>
  );
}
