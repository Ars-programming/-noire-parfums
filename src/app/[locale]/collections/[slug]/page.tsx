import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/Reveal";
import { CollectionArt } from "@/components/product/CollectionArt";
import { ProductCard } from "@/components/product/ProductCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getCollection, getCollections, getProductsByCollection } from "@/lib/catalog";
import { BRAND, localeUrl, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getCollections().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return {};
  const locale = (await getLocale()) as Locale;
  return pageMetadata({
    locale,
    path: `/collections/${slug}`,
    title: collection.copy[locale].title,
    description: collection.copy[locale].description,
  });
}

export default async function CollectionPage({ params }: PageProps<"/[locale]/collections/[slug]">) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const copy = collection.copy[locale];
  const items = getProductsByCollection(collection.slug);
  const others = getCollections().filter((c) => c.slug !== collection.slug);
  const dark = collection.slug === "nocturnes" || collection.slug === "absolus";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${copy.title} · ${BRAND}`,
          description: copy.description,
          url: localeUrl(locale, `/collections/${slug}`),
          hasPart: items.map((p) => ({ "@type": "Product", name: p.name, url: localeUrl(locale, `/product/${p.slug}`) })),
        }}
      />
      <section
        className="grain relative overflow-hidden"
        style={{ background: `linear-gradient(160deg, ${collection.palette.backdrop}, ${collection.palette.backdropDeep})` }}
      >
        <div className={`relative z-[2] container-luxe grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:py-24 ${dark ? "text-ivory" : "text-ink"}`}>
          <div>
            <Breadcrumbs
              tone={dark ? "light" : "dark"}
              label={t("common.breadcrumb")}
              items={[
                { href: "/", label: t("common.home") },
                { href: "/collections", label: t("nav.collections") },
                { label: copy.title },
              ]}
            />
            <p className={`mt-10 label ${dark ? "text-gold-soft" : "text-gold"}`}>{t("collections.fragranceCount", { count: items.length })}</p>
            <h1 className="mt-5 text-display">{copy.title}</h1>
            <p className="mt-6 font-serif text-2xl italic opacity-85">{copy.summary}</p>
            <p className="mt-5 max-w-lg text-[0.9375rem] leading-relaxed opacity-75">{copy.description}</p>
          </div>
          <CollectionArt collection={collection} bare className="relative aspect-[5/4] max-lg:hidden" />
        </div>
      </section>

      <section aria-labelledby="in-collection" className="container-luxe py-20 lg:py-28">
        <h2 id="in-collection" className="label font-sans">{t("collections.inCollection")}</h2>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
          {items.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.08}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="other-collections" className="border-t border-line bg-bone py-20">
        <div className="container-luxe">
          <h2 id="other-collections" className="label font-sans">{t("collections.otherCollections")}</h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {others.map((c) => (
              <li key={c.slug}>
                <Link href={`/collections/${c.slug}`} className="group block">
                  <div className="overflow-hidden">
                    <CollectionArt collection={c} className="relative aspect-[4/3] transition-transform duration-[1400ms] ease-[var(--ease-luxe)] group-hover:scale-[1.04]" />
                  </div>
                  <p className="mt-4 font-serif text-2xl">{c.copy[locale].title}</p>
                  <p className="mt-1 text-sm text-taupe">{c.copy[locale].summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
