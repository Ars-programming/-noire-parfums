"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { getPathname, usePathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";

/** EN / RU toggle that keeps the current page and its query string. */
export function LocaleSwitcher({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const locale = useLocale() as Locale;
  const t = useTranslations();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();

  const switchTo = (next: Locale) => {
    if (next === locale) return;
    const { search, hash } = window.location;
    // A full navigation swaps the root layout (html lang, fonts, messages) cleanly.
    startTransition(() => {
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- intentional full reload on locale change
      window.location.assign(`${getPathname({ href: pathname, locale: next })}${search}${hash}`);
    });
  };

  return (
    <div
      role="group"
      aria-label={t("nav.language")}
      className={cn("flex items-center gap-1 text-[0.6875rem] font-medium tracking-[0.18em]", pending && "opacity-60", className)}
    >
      {routing.locales.map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 && <span aria-hidden="true" className={tone === "light" ? "text-ivory/40" : "text-taupe"}>/</span>}
          <button
            type="button"
            lang={l}
            onClick={() => switchTo(l)}
            aria-pressed={l === locale}
            className={cn(
              "px-1 py-2 uppercase transition-colors",
              l === locale
                ? tone === "light" ? "text-ivory" : "text-ink"
                : tone === "light" ? "text-ivory/65 hover:text-ivory" : "text-taupe hover:text-ink",
            )}
          >
            {l}
            {/* Accessible name starts with the visible code: "EN, English". */}
            <span className="sr-only">, {t(`languages.${l}`)}</span>
          </button>
        </span>
      ))}
    </div>
  );
}
