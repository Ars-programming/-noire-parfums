import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";

/**
 * Public origin of the site, used for canonical URLs, hreflang, the sitemap,
 * robots.txt, Open Graph and structured data. Resolution order:
 *
 * 1. NEXT_PUBLIC_SITE_URL: set this to your real domain (e.g. https://www.example.com).
 * 2. On Vercel, the system variables Vercel provides automatically:
 *    VERCEL_PROJECT_PRODUCTION_URL for production deployments,
 *    VERCEL_URL for preview deployments.
 * 3. In development only: http://localhost:3000.
 *
 * A production build with none of these set fails with a clear message,
 * so a localhost URL can never reach a live site.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return normalise(explicit);

  const vercelHost =
    process.env.VERCEL_ENV === "production"
      ? (process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL)
      : (process.env.VERCEL_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL);
  if (vercelHost) return normalise(vercelHost);

  if (process.env.NODE_ENV !== "production") return "http://localhost:3000";

  throw new Error(
    "NEXT_PUBLIC_SITE_URL is not set. Set it to the site's public URL (for example in .env.local or in your hosting provider's environment variables). See .env.example.",
  );
}

function normalise(value: string): string {
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  const url = new URL(withProtocol);
  return url.origin;
}

export const SITE_URL = resolveSiteUrl();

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
  /**
   * Social preview image. Defaults to the localized brand image at /[locale]/opengraph-image.
   * Pass `false` for routes that have their own opengraph-image file (e.g. products),
   * so the file-based image is used without a duplicate.
   */
  image?: string | false;
}

/** URL of the localized default social image (src/app/[locale]/opengraph-image.tsx). */
export function defaultOgImage(locale: Locale): string {
  return localeUrl(locale, "/opengraph-image");
}

export function pageMetadata({ locale, path, title, description, image }: PageMetaInput): Metadata {
  const imageUrl = image === false ? undefined : (image ?? defaultOgImage(locale));
  const images = imageUrl ? [{ url: imageUrl, width: 1200, height: 630, alt: `${title} · ${BRAND}` }] : undefined;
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
      alternateLocale: locale === "ru" ? ["en_US"] : ["ru_RU"],
      type: "website",
      ...(images && { images }),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${BRAND}`,
      description,
      ...(images && { images: images.map((i) => i.url) }),
    },
  };
}
