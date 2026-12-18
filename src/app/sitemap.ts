import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getCollections, getProducts } from "@/lib/catalog";
import { localeUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: "", priority: 1 },
    { path: "/shop", priority: 0.9 },
    { path: "/collections", priority: 0.8 },
    { path: "/about", priority: 0.6 },
    { path: "/contact", priority: 0.5 },
    ...getCollections().map((c) => ({ path: `/collections/${c.slug}`, priority: 0.8 })),
    ...getProducts().map((p) => ({ path: `/product/${p.slug}`, priority: 0.9 })),
  ];

  return paths.flatMap(({ path, priority }) =>
    routing.locales.map((locale) => ({
      url: localeUrl(locale, path),
      changeFrequency: "weekly" as const,
      priority,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, localeUrl(l, path)])),
      },
    })),
  );
}
