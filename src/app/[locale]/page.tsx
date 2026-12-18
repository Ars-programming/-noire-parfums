import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { BottleArt } from "@/components/product/BottleArt";
import { CollectionArt } from "@/components/product/CollectionArt";
import { ProductCard } from "@/components/product/ProductCard";
import { buttonClass } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import {
  getCollections,
  getFeaturedProducts,
  getProduct,
  getProductsByCollection,
} from "@/lib/catalog";
import { getEditorial, getProductPhotos } from "@/lib/images";
import { ProductImage } from "@/components/product/ProductImage";
import { BRAND, localeUrl, pageMetadata, SITE_URL } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("meta");
  const meta = pageMetadata({
    locale,
    path: "",
    title: t("title"),
    description: t("description"),
  });
  return { ...meta, title: { absolute: t("title") } };
}

export default async function HomePage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("home");
  const tc = await getTranslations("collections");
  const tCommon = await getTranslations("common");
  const hero = getProduct("velours-noir")!;
  const spotlight = getProduct("oud-lumiere")!;
  const featured = getFeaturedProducts()
    .filter((p) => p.slug !== spotlight.slug)
    .slice(0, 4);
  const pillars = t.raw("pillars") as { title: string; body: string }[];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: BRAND,
          url: SITE_URL,
          logo: `${SITE_URL}/icon.svg`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: BRAND,
          url: localeUrl(locale),
          inLanguage: locale,
          potentialAction: {
            "@type": "SearchAction",
            target: `${localeUrl(locale, "/shop")}?q={search_term_string}`,
            "query-input": "required name=search_term_string",
          },
        }}
      />

      <Hero
        product={hero}
        companions={[getProduct("rose-obscure")!, getProduct("encre-sacree")!]}
        photo={getEditorial("hero")}
      />

      <Marquee items={t.raw("marquee") as string[]} />

      {/* Signature fragrances */}
      <section
        aria-labelledby="featured-title"
        className="container-luxe py-24 lg:py-36"
      >
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="label text-gold">{t("featuredEyebrow")}</p>
            <h2 id="featured-title" className="text-headline mt-5">
              {t("featuredTitle")}
            </h2>
            <p className="text-taupe mt-5 max-w-lg text-[0.9375rem] leading-relaxed">
              {t("featuredBody")}
            </p>
          </Reveal>
          <Link href="/shop" className="label link-underline shrink-0">
            {tCommon("viewAll")}
          </Link>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
          {featured.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.1}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Spotlight */}
      <section
        aria-labelledby="spotlight-title"
        className="grain text-ivory relative overflow-hidden bg-[#17120d]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 80% at 30% 50%, rgba(168,105,30,0.35), transparent 70%)",
          }}
        />
        <div className="container-luxe relative z-[2] grid items-center gap-10 py-20 lg:grid-cols-2 lg:py-0">
          <Reveal className="relative mx-auto aspect-[4/5] w-full max-w-[480px] lg:max-w-[560px]">
            {getProductPhotos(spotlight.slug).length > 1 ? (
              <ProductImage
                product={spotlight}
                index={1}
                sizes="(min-width: 1024px) 560px, 90vw"
                alt={t("spotlightImageAlt", { name: spotlight.name })}
              />
            ) : (
              <BottleArt
                product={spotlight}
                transparent
                className="absolute inset-0 size-full"
              />
            )}
          </Reveal>
          <Reveal delay={0.15} className="lg:py-32">
            <p className="label text-gold-soft">{t("spotlightEyebrow")}</p>
            <h2 id="spotlight-title" className="text-display mt-5">
              {spotlight.name}
            </h2>
            <p className="text-ivory/85 mt-6 font-serif text-2xl italic">
              {spotlight.copy[locale].tagline}
            </p>
            <p className="text-ivory/65 mt-5 max-w-md text-[0.9375rem] leading-relaxed">
              {t("spotlightBody")}
            </p>
            <Link
              href={`/product/${spotlight.slug}`}
              className={buttonClass("light", "mt-10")}
            >
              {t("spotlightCta", { name: spotlight.name })}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Signature collections */}
      <section
        aria-labelledby="collections-title"
        className="container-luxe py-24 lg:py-36"
      >
        <Reveal className="max-w-2xl">
          <p className="label text-gold">{t("collectionsEyebrow")}</p>
          <h2 id="collections-title" className="text-headline mt-5">
            {t("collectionsTitle")}
          </h2>
        </Reveal>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2">
          {getCollections().map((c, i) => (
            <Reveal as="li" key={c.slug} delay={(i % 2) * 0.12}>
              <Link href={`/collections/${c.slug}`} className="group block">
                <div className="overflow-hidden">
                  <CollectionArt
                    collection={c}
                    className="relative aspect-[4/3] transition-transform duration-[1400ms] ease-[var(--ease-luxe)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-3xl">
                      {c.copy[locale].title}
                    </h3>
                    <p className="text-taupe mt-1 text-sm">
                      {c.copy[locale].summary}
                    </p>
                  </div>
                  <span className="label text-taupe shrink-0">
                    {tc("fragranceCount", {
                      count: getProductsByCollection(c.slug).length,
                    })}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Story */}
      <section
        aria-labelledby="story-title"
        className="border-line bg-bone border-t py-24 lg:py-36"
      >
        <div className="container-luxe grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <Reveal>
            <p className="label text-gold">{t("storyEyebrow")}</p>
            <h2 id="story-title" className="text-headline mt-5">
              {t("storyTitle")}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-umber font-serif text-2xl leading-snug sm:text-[1.75rem]">
              {t("storyBody")}
            </p>
            <Link
              href="/about"
              className="label link-underline mt-8 inline-block"
            >
              {t("storyCta")}
            </Link>
          </Reveal>
        </div>
        <ul className="container-luxe border-line mt-20 grid gap-10 border-t pt-12 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.1}>
              <span className="text-gold font-serif text-lg">0{i + 1}</span>
              <h3 className="mt-3 font-serif text-3xl">{p.title}</h3>
              <p className="text-taupe mt-3 text-sm leading-relaxed">
                {p.body}
              </p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Quote */}
      <section className="container-luxe py-24 text-center lg:py-36">
        <Reveal>
          <blockquote className="mx-auto max-w-4xl">
            <p className="font-serif text-3xl leading-tight italic sm:text-5xl">
              “{t("quoteBody")}”
            </p>
            <footer className="label text-taupe mt-8">
              — {t("quoteAuthor")}
            </footer>
          </blockquote>
        </Reveal>
      </section>
    </>
  );
}
