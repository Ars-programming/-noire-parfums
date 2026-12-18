import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/Reveal";
import { BottleArt } from "@/components/product/BottleArt";
import { CollectionArt } from "@/components/product/CollectionArt";
import { buttonClass } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getCollection, getProduct } from "@/lib/catalog";
import { getEditorial } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("meta");
  return pageMetadata({
    locale,
    path: "/about",
    title: t("about"),
    description: t("aboutDescription"),
  });
}

export default async function AboutPage() {
  const t = await getTranslations("about");
  const ti = await getTranslations("images");
  const atelier = getEditorial("atelier");
  const chapters = t.raw("chapters") as { title: string; body: string }[];
  const values = t.raw("values") as { title: string; body: string }[];
  const numbers = t.raw("numbers") as { value: string; label: string }[];
  const art = [
    getCollection("matiere-brute")!,
    getCollection("jardins-invisibles")!,
    getCollection("nocturnes")!,
  ];

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")}>
        <p className="text-umber mt-8 max-w-3xl font-serif text-2xl leading-snug sm:text-3xl">
          {t("intro")}
        </p>
      </PageHeader>

      <div className="container-luxe">
        <Reveal className="grain bg-ink relative aspect-[16/9] overflow-hidden sm:aspect-[21/9]">
          {atelier ? (
            <Image
              src={atelier.src}
              alt={ti("atelier")}
              fill
              priority
              sizes="(min-width: 1440px) 1320px, 100vw"
              placeholder="blur"
              blurDataURL={atelier.blurDataURL}
              className="object-cover"
            />
          ) : (
            <>
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(50% 80% at 50% 60%, rgba(169,132,79,0.32), transparent 70%), linear-gradient(180deg,#1b1713,#0e0d0b)",
                }}
              />
              <div className="absolute inset-0 z-[2] flex items-end justify-center gap-[2%] pb-[3%]">
                {[
                  "cedre-nu",
                  "velours-noir",
                  "neroli-blanc",
                  "oud-lumiere",
                  "sel-d-iris",
                ].map((slug, i) => (
                  <BottleArt
                    key={slug}
                    product={getProduct(slug)!}
                    transparent
                    className="h-[78%] w-auto"
                    style={{ transform: `translateY(${[6, 2, 0, 2, 6][i]}%)` }}
                  />
                ))}
              </div>
            </>
          )}
        </Reveal>
      </div>

      <section
        id="craft"
        className="container-luxe scroll-mt-28 py-24 lg:py-32"
      >
        <ol className="space-y-20 lg:space-y-28">
          {chapters.map((c, i) => (
            <li
              key={c.title}
              className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20"
            >
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                <CollectionArt
                  collection={art[i]}
                  className="relative aspect-[4/3]"
                />
              </Reveal>
              <Reveal delay={0.1}>
                <span className="text-gold font-serif text-xl">0{i + 1}</span>
                <h2 className="text-headline mt-3">{c.title}</h2>
                <p className="text-umber mt-6 max-w-lg text-[0.9375rem] leading-relaxed">
                  {c.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-label={t("eyebrow")}
        className="border-line bg-bone border-y"
      >
        <dl className="bg-line mx-auto grid max-w-[1440px] grid-cols-2 gap-px lg:grid-cols-4">
          {numbers.map((n, i) => (
            <Reveal
              key={n.label}
              delay={i * 0.08}
              className="bg-bone px-4 py-12 text-center"
            >
              <dt className="sr-only">{n.label}</dt>
              <dd>
                <span className="block font-serif text-6xl">{n.value}</span>
                <span
                  className="label text-taupe mt-2 block"
                  aria-hidden="true"
                >
                  {n.label}
                </span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section
        aria-labelledby="values-title"
        className="container-luxe py-24 lg:py-32"
      >
        <p id="values-title" className="label text-gold">
          {t("valuesEyebrow")}
        </p>
        <ul className="mt-10 grid gap-12 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal
              as="li"
              key={v.title}
              delay={i * 0.1}
              className="border-ink border-t pt-6"
            >
              <h3 className="font-serif text-3xl">{v.title}</h3>
              <p className="text-taupe mt-3 text-sm leading-relaxed">
                {v.body}
              </p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="grain bg-ink text-ivory relative py-24 text-center lg:py-32">
        <div className="container-luxe relative z-[2]">
          <h2 className="text-headline">{t("ctaTitle")}</h2>
          <p className="text-ivory/70 mx-auto mt-5 max-w-md">{t("ctaBody")}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              href="/shop"
              className={buttonClass(
                "primary",
                "bg-ivory text-ink hover:bg-gold-soft",
              )}
            >
              {t("ctaPrimary")}
            </Link>
            <Link href="/contact" className={buttonClass("light")}>
              {t("ctaSecondary")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
