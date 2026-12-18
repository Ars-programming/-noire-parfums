# NOIRÉ PARFUMS

Frontend for an independent luxury perfume house. Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS 4, Motion (Framer Motion), Zustand, next-intl (English / Russian) and Lucide icons. Frontend only: no backend, orders or payments.

## Run locally

Requires Node.js 20.9+ (tested with Node 22) and npm.

```bash
npm install
npm run dev          # http://localhost:3000  (redirects to /en)
```

Production build (needs the site URL, see below):

```bash
cp .env.example .env.local   # then set NEXT_PUBLIC_SITE_URL=http://localhost:3000 for a local test
npm run build
npm start
```

Checks:

```bash
npx tsc --noEmit     # type check
npm run lint         # ESLint
```

## Site URL

`NEXT_PUBLIC_SITE_URL` is the public address used for canonical URLs, hreflang, the sitemap, robots.txt, social preview images and structured data (see `.env.example`).

- `npm run dev`: optional, defaults to `http://localhost:3000`.
- Vercel: optional. Without it, the production domain Vercel assigns (`VERCEL_PROJECT_PRODUCTION_URL`) is used; set it when you connect your own domain.
- Any other production build: required. The build stops with a clear error if it is missing, so a localhost address can never go live.

Social preview images are generated per language at `/[locale]/opengraph-image` and per product at `/[locale]/product/[slug]/opengraph-image`. Their fonts are in `src/assets/fonts` (SIL Open Font License).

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
