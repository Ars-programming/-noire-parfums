import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
  /\/$/,
  "",
);

export const BRAND = "NOIRÉ PARFUMS";

/** Absolute URL for a locale-less path, e.g. ("ru", "/shop") -> https://site/ru/shop */
export function localeUrl(locale: Locale, path = ""): string {
  const clean = path === "/" ? "" : path;
  return `${SITE_URL}/${locale}${clean}`;
}

export function alternates(locale: Locale, path = ""): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = localeUrl(l, path);
  languages["x-default"] = localeUrl(routing.defaultLocale, path);
  return { canonical: localeUrl(locale, path), languages };
}

interface PageMetaInput {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}

export function pageMetadata({ locale, path, title, description }: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: alternates(locale, path),
    openGraph: {
      title: `${title} · ${BRAND}`,
      description,
      url: localeUrl(locale, path),
      siteName: BRAND,
      locale: locale === "ru" ? "ru_RU" : "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: `${title} · ${BRAND}`, description },
  };
}
