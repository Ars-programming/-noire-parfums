import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { noteName } from "@/lib/catalog";
import type { Product } from "@/types/product";

export function NotesPyramid({ product }: { product: Product }) {
  const t = useTranslations("product");
  const locale = useLocale() as Locale;
  const tiers = [
    { key: "top", notes: product.notes.top },
    { key: "heart", notes: product.notes.heart },
    { key: "base", notes: product.notes.base },
  ] as const;

  return (
    <dl className="divide-y divide-line border-y border-line">
      {tiers.map((tier, i) => (
        <div key={tier.key} className="grid grid-cols-[110px_1fr] items-baseline gap-4 py-5 sm:grid-cols-[140px_1fr]">
          <dt className="flex items-center gap-3 label text-taupe">
            <span className="font-serif text-base tracking-normal text-gold normal-case">0{i + 1}</span>
            {t(tier.key)}
          </dt>
          <dd className="font-serif text-xl leading-snug sm:text-2xl">
            {tier.notes.map((n) => noteName(n, locale)).join(" · ")}
          </dd>
        </div>
      ))}
    </dl>
  );
}
