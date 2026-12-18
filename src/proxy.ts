import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { getCollections, getProducts } from "./lib/catalog";

const handleI18n = createMiddleware(routing);

const PRODUCT_SLUGS = new Set<string>(getProducts().map((p) => p.slug));
const COLLECTION_SLUGS = new Set<string>(getCollections().map((c) => c.slug));
const DETAIL_ROUTE = new RegExp(`^/(${routing.locales.join("|")})/(product|collections)/([^/]+)/?$`);

/**
 * Locale routing (next-intl) plus a catalogue check: product and collection pages are
 * streamed, so a notFound() inside them could only show the 404 page with HTTP 200.
 * Unknown slugs are rewritten here to a path that renders the localized 404 page
 * with a real 404 status.
 */
export default function proxy(request: NextRequest) {
  const match = DETAIL_ROUTE.exec(request.nextUrl.pathname);
  if (match) {
    const [, locale, kind, rawSlug] = match;
    const slug = safeDecode(rawSlug);
    const known = kind === "product" ? PRODUCT_SLUGS.has(slug) : COLLECTION_SLUGS.has(slug);
    if (!known) {
      const url = request.nextUrl.clone();
      url.pathname = `/${locale}/not-found`;
      return NextResponse.rewrite(url);
    }
  }
  return handleI18n(request);
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export const config = {
  // Skip Next internals, metadata routes and any file with an extension.
  matcher: ["/((?!api|_next|_vercel|sitemap.xml|robots.txt|.*\\..*).*)"],
};
