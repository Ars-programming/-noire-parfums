import { cacheLife } from "next/cache";
import { getTranslations } from "next-intl/server";
import { Logo } from "@/components/brand/Logo";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "./LocaleSwitcher";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const t = await getTranslations();
  const year = await currentYear();

  const columns = [
    {
      title: t("footer.shop"),
      links: [
        { href: "/shop", label: t("footer.allFragrances") },
        { href: "/shop?sort=newest", label: t("footer.newArrivals") },
        { href: "/collections/absolus", label: t("footer.extraits") },
        { href: "/collections", label: t("nav.collections") },
      ],
    },
    {
      title: t("footer.house"),
      links: [
        { href: "/about", label: t("footer.ourStory") },
        { href: "/about#craft", label: t("footer.craft") },
        { href: "/wishlist", label: t("nav.wishlist") },
      ],
    },
    {
      title: t("footer.help"),
      links: [
        { href: "/contact", label: t("footer.contact") },
        { href: "/contact#faq", label: t("footer.shipping") },
        { href: "/contact#faq", label: t("footer.faq") },
      ],
    },
  ];

  return (
    <footer className="grain bg-ink text-ivory">
      <section aria-labelledby="newsletter-title" className="border-b border-ivory/10">
        <div className="container-luxe grid gap-10 py-20 lg:grid-cols-2 lg:items-end lg:py-28">
          <div>
            <p className="label text-gold-soft">{t("newsletter.eyebrow")}</p>
            <h2 id="newsletter-title" className="mt-5 text-headline">
              {t("newsletter.title")}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ivory/70">{t("newsletter.body")}</p>
          </div>
          <div className="lg:pl-16">
            <NewsletterForm tone="light" />
          </div>
        </div>
      </section>

      <div className="container-luxe grid gap-12 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Link href="/" aria-label="NOIRÉ PARFUMS" className="inline-block">
            <Logo />
          </Link>
          <p className="mt-6 text-sm leading-relaxed text-ivory/60">{t("footer.tagline")}</p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="label font-sans text-ivory/50">{col.title}</h3>
            <ul className="mt-5 space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="link-underline text-sm text-ivory/85 hover:text-ivory">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-luxe flex flex-col gap-4 py-6 text-[0.6875rem] tracking-[0.12em] text-ivory/50 uppercase md:flex-row md:items-center md:justify-between">
          <p>{t("footer.rights", { year })}</p>
          <p className="hidden lg:block">{t("footer.madeIn")}</p>
          <div className="flex items-center gap-6">
            <span>{t("footer.currency")}</span>
            <LocaleSwitcher tone="light" />
          </div>
        </div>
        <p className="container-luxe pb-6 text-[0.6875rem] text-ivory/35">{t("common.demoNote")}</p>
      </div>
    </footer>
  );
}
