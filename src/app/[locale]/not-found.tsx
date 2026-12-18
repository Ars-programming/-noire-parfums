import { getTranslations } from "next-intl/server";
import { buttonClass } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <section className="container-luxe flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-serif text-[clamp(6rem,20vw,14rem)] leading-none text-sand">{t("eyebrow")}</p>
      <h1 className="-mt-6 text-headline sm:-mt-10">{t("title")}</h1>
      <p className="mt-6 max-w-md text-taupe">{t("body")}</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className={buttonClass("primary")}>
          {t("cta")}
        </Link>
        <Link href="/shop" className={buttonClass("secondary")}>
          {t("shop")}
        </Link>
      </div>
    </section>
  );
}
