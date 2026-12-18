# NOIRÉ PARFUMS

Frontend for an independent luxury perfume house. Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS 4, Motion (Framer Motion), Zustand, next-intl (English / Russian) and Lucide icons. Frontend only: no backend, orders or payments.

## Run locally

Requires Node.js 20.9+ (tested with Node 22) and npm.

```bash
npm install
npm run dev          # http://localhost:3000  (redirects to /en)
```

Production build:

```bash
npm run build
npm start
```

Checks:

```bash
npx tsc --noEmit     # type check
npm run lint         # ESLint
```

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://www.your-domain.com`) before deploying so canonical URLs, hreflang, the sitemap and structured data use the real domain.

## Structure

```
messages/            en.json, ru.json (all interface copy)
src/app/[locale]/    pages: home, shop, collections, collections/[slug], product/[slug], about, cart, wishlist, contact, 404, error
src/app/             sitemap.ts, robots.ts, icon.svg
src/components/      ui, layout, product, shop, cart, home, forms, motion, brand, wishlist
src/data/            products.ts (14 fragrances, EN/RU), collections.ts, notes.ts
src/lib/             catalog (data access), filters, cart totals, seo, format, validation
src/stores/          cart, wishlist (persisted to localStorage), ui
src/i18n/            next-intl routing, request config, navigation
src/proxy.ts         locale detection and redirects
```

## Product imagery

Product and collection visuals are original SVG renderings (`src/components/product/BottleArt.tsx`) in a 4:5 frame. To use photography instead, add images under `public/images/products/<slug>/` and swap `BottleArt` for `next/image` in `ProductCard` and `ProductGallery`; AVIF/WebP output is already configured.
