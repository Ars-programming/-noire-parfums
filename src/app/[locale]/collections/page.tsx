import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/Reveal";
import { CollectionArt } from "@/components/product/CollectionArt";
import { PageHeader } from "@/components/ui/PageHeader";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getCollections, getProductsByCollection } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("meta");
  return pageMetadata({ locale, path: "/collections", title: t("collections"), description: t("collectionsDescription") });
}

export default async function CollectionsPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("collections");

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />
      <div className="container-luxe space-y-20 pb-24 lg:space-y-32 lg:pb-32">
        {getCollections().map((c, i) => {
          const count = getProductsByCollection(c.slug).length;
          return (
            <Reveal key={c.slug}>
              <article className={cn("grid items-center gap-8 lg:grid-cols-2 lg:gap-20", i % 2 === 1 && "lg:[&>*:first-child]:order-2")}>
                <Link href={`/collections/${c.slug}`} className="group block overflow-hidden" tabIndex={-1} aria-hidden="true">
                  <CollectionArt collection={c} className="relative aspect-[5/4] transition-transform duration-[1400ms] ease-[var(--ease-luxe)] group-hover:scale-[1.03]" />
                </Link>
                <div>
                  <p className="label text-gold">
                    0{i + 1} · {t("fragranceCount", { count })}
                  </p>
                  <h2 className="mt-5 text-headline">
                    <Link href={`/collections/${c.slug}`} className="hover:text-umber">
                      {c.copy[locale].title}
                    </Link>
                  </h2>
                  <p className="mt-4 font-serif text-2xl text-umber italic">{c.copy[locale].summary}</p>
                  <p className="mt-5 max-w-lg text-[0.9375rem] leading-relaxed text-taupe">{c.copy[locale].description}</p>
                  <Link href={`/collections/${c.slug}`} className="mt-8 inline-block label link-underline">
                    {t("viewCollection")}
                  </Link>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
