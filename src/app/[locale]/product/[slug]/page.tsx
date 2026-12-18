import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/Reveal";
import { NotesPyramid } from "@/components/product/NotesPyramid";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductGallery } from "@/components/product/ProductGallery";
import { PurchasePanel } from "@/components/product/PurchasePanel";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getCollection, getProduct, getProducts, getRelatedProducts, noteName } from "@/lib/catalog";
import { BRAND, localeUrl, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("concentration");
  return pageMetadata({
    locale,
    path: `/product/${slug}`,
    title: `${product.name} — ${t(product.concentration)}`,
    description: `${product.copy[locale].tagline} ${product.copy[locale].description}`,
    // Uses the product-specific opengraph-image.tsx in this folder.
    image: false,
  });
}

export default async function ProductPage({ params }: PageProps<"/[locale]/product/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const copy = product.copy[locale];
  const collection = getCollection(product.collection)!;
  const related = getRelatedProducts(product);
  const url = localeUrl(locale, `/product/${slug}`);
  const allNotes = [...product.notes.top, ...product.notes.heart, ...product.notes.base];

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: copy.description,
    sku: `NOIRE-${product.slug.toUpperCase()}`,
    url,
    image: localeUrl(locale, `/product/${slug}/opengraph-image`),
    brand: { "@type": "Brand", name: BRAND },
    category: t(`concentration.${product.concentration}`),
    additionalProperty: [
      { "@type": "PropertyValue", name: t("product.family"), value: t(`families.${product.family}`) },
      { "@type": "PropertyValue", name: t("product.notes"), value: [...new Set(allNotes)].map((n) => noteName(n, locale)).join(", ") },
    ],
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: Math.min(...product.sizes.map((s) => s.price)),
      highPrice: Math.max(...product.sizes.map((s) => s.price)),
      offerCount: product.sizes.length,
      availability: "https://schema.org/InStock",
      url,
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t("common.home"), item: localeUrl(locale) },
      { "@type": "ListItem", position: 2, name: t("nav.shop"), item: localeUrl(locale, "/shop") },
      { "@type": "ListItem", position: 3, name: collection.name, item: localeUrl(locale, `/collections/${collection.slug}`) },
      { "@type": "ListItem", position: 4, name: product.name, item: url },
    ],
  };

  return (
    <>
      <JsonLd data={productLd} />
      <JsonLd data={breadcrumbLd} />
      <div className="container-luxe pt-6 sm:pt-10">
        <Breadcrumbs
          label={t("common.breadcrumb")}
          items={[
            { href: "/", label: t("common.home") },
            { href: "/shop", label: t("nav.shop") },
            { href: `/collections/${collection.slug}`, label: collection.name },
            { label: product.name },
          ]}
        />
      </div>

      <div className="container-luxe grid gap-10 pt-6 pb-20 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:pt-10 lg:pb-28">
        <ProductGallery product={product} />

        <div className="lg:pt-6">
          <Link href={`/collections/${collection.slug}`} className="label text-gold link-underline">
            {collection.name}
          </Link>
          <h1 className="mt-4 text-headline">{product.name}</h1>
          <p className="mt-2 label text-taupe">{t(`concentration.${product.concentration}`)}</p>
          <p className="mt-6 font-serif text-2xl leading-snug text-umber italic">{copy.tagline}</p>
          <p className="mt-5 text-[0.9375rem] leading-relaxed text-umber">{copy.description}</p>

          <div className="mt-8 border-t border-line pt-8">
            <PurchasePanel product={product} />
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-8 text-sm">
            <div>
              <dt className="label text-taupe">{t("product.family")}</dt>
              <dd className="mt-1.5">{t(`families.${product.family}`)}</dd>
            </div>
            <div>
              <dt className="label text-taupe">{t("product.intensity")}</dt>
              <dd className="mt-2 flex items-center gap-1.5">
                <span className="sr-only">{t("product.intensityValue", { value: product.intensity })}</span>
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i} aria-hidden="true" className={i < product.intensity ? "h-1 w-5 bg-ink" : "h-1 w-5 bg-line"} />
                ))}
              </dd>
            </div>
            <div>
              <dt className="label text-taupe">{t("product.mood")}</dt>
              <dd className="mt-1.5">{copy.mood}</dd>
            </div>
            <div>
              <dt className="label text-taupe">{t("product.year")}</dt>
              <dd className="mt-1.5 tabular-nums">{product.year}</dd>
            </div>
          </dl>

          <div className="mt-10">
            <h2 className="label mb-4 font-sans">{t("product.notes")}</h2>
            <NotesPyramid product={product} />
          </div>

          <div className="mt-10 divide-y divide-line border-y border-line">
            {[
              { title: t("product.story"), body: copy.story, open: true },
              { title: t("product.details"), body: t("product.detailsBody") },
              { title: t("product.delivery"), body: t("product.deliveryBody") },
            ].map((item) => (
              <details key={item.title} className="group" open={item.open}>
                <summary className="flex cursor-pointer list-none items-center justify-between py-5 label [&::-webkit-details-marker]:hidden">
                  {item.title}
                  <span aria-hidden="true" className="text-lg font-light transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="pb-6 text-sm leading-relaxed text-umber">{item.body}</p>
              </details>
            ))}
          </div>
        </div>
      </div>

      <section aria-labelledby="related-title" className="border-t border-line bg-bone py-20 lg:py-28">
        <div className="container-luxe">
          <h2 id="related-title" className="text-headline">{t("product.related")}</h2>
          <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
            {related.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 0.08}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
