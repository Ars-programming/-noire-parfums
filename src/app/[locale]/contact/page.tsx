import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { ContactForm } from "@/components/forms/ContactForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

const CONCIERGE_EMAIL = "concierge@noire-parfums.example";

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("meta");
  return pageMetadata({ locale, path: "/contact", title: t("contact"), description: t("contactDescription") });
}

export default async function ContactPage() {
  const t = await getTranslations("contact");
  const faq = t.raw("faq") as { q: string; a: string }[];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />
      <div className="container-luxe grid gap-16 pb-24 lg:grid-cols-[1.3fr_1fr] lg:gap-24 lg:pb-32">
        <ContactForm />
        <aside className="space-y-10 lg:pt-16">
          <h2 className="label font-sans">{t("details")}</h2>
          <dl className="space-y-8">
            <div>
              <dt className="label text-taupe">{t("emailLabel")}</dt>
              <dd className="mt-2 font-serif text-2xl">
                <a href={`mailto:${CONCIERGE_EMAIL}`} className="link-underline break-all">
                  {CONCIERGE_EMAIL}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label text-taupe">{t("hoursLabel")}</dt>
              <dd className="mt-2 text-sm text-umber">{t("hours")}</dd>
            </div>
            <div>
              <dt className="label text-taupe">{t("atelierLabel")}</dt>
              <dd className="mt-2 text-sm text-umber">{t("atelier")}</dd>
            </div>
          </dl>
        </aside>
      </div>

      <section id="faq" aria-labelledby="faq-title" className="scroll-mt-28 border-t border-line bg-bone py-24">
        <div className="container-luxe grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-24">
          <h2 id="faq-title" className="text-headline">{t("faqTitle")}</h2>
          <div className="divide-y divide-line border-y border-line">
            {faq.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-serif text-2xl [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="font-sans text-xl font-light transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pb-6 text-sm leading-relaxed text-umber">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
