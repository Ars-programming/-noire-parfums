# NOIRÉ PARFUMS

[![CI](https://github.com/Ars-programming/-noire-parfums/actions/workflows/ci.yml/badge.svg)](https://github.com/Ars-programming/-noire-parfums/actions/workflows/ci.yml)

A bilingual (English / Russian) storefront for an original, independent luxury perfume house. It is built as a portfolio-grade frontend: editorial typography, restrained motion, a complete shopping flow and production-ready SEO, accessibility and security. Frontend only: there is no backend, and no orders or payments are processed.

**Live demo:** [noire-parfums-five.vercel.app](https://noire-parfums-five.vercel.app/en)

![Home page](docs/screenshots/home-desktop.jpg)

| Product page | Mobile (Russian) | Social preview |
| --- | --- | --- |
| ![Product page](docs/screenshots/product-desktop.jpg) | ![Mobile product page in Russian](docs/screenshots/product-mobile-ru.jpg) | ![Generated social preview](docs/screenshots/preview-product-en.jpg) |

## Features

- **Pages:** Home, Shop, Collections, collection detail, Product detail, About, Cart, Wishlist, Contact, localized 404 and error pages.
- **Catalogue:** 14 original fragrances in 4 collections, with full English and Russian copy, olfactory pyramids, sizes and prices in USD.
- **Shopping:** search across both languages, filters (collection, family, concentration, price), five sort orders, all kept in the URL so results can be shared.
- **Cart and wishlist:** cart drawer and cart page, quantity controls, free-delivery threshold, wishlist; both persist in localStorage and across languages. Checkout opens a clear "demo store" notice.
- **Forms:** contact form and newsletter sign-up with accessible, localized validation.
- **Experience:** Cormorant Garamond and Manrope with Cyrillic support, page transitions and scroll reveals that respect reduced-motion settings, responsive layouts from 360 px to wide desktop.
- **SEO:** localized metadata, canonical and hreflang links, sitemap, robots.txt, per-page and per-product social preview images, JSON-LD for Product, BreadcrumbList, Organization and FAQ.
- **Accessibility:** WCAG AA colour contrast, keyboard-operable menus, drawers and gallery, skip link, landmarks; axe-core reports no violations on all pages in both languages.
- **Hardening:** genuine HTTP 404 status for unknown URLs, Content Security Policy and other security headers, end-to-end tests in CI.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Cache Components / Partial Prerendering) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Animation | Motion (Framer Motion) |
| State | Zustand (persisted cart and wishlist) |
| i18n | next-intl (English, Russian) |
| Icons | Lucide React |
| Testing | Playwright, ESLint, TypeScript, GitHub Actions |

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
npm run typecheck    # TypeScript (generates route types first)
npm run lint         # ESLint
npm run build        # production build
npx playwright install chromium   # once, downloads the test browser
npm test             # end-to-end tests (starts the production server on port 3100)
```

The end-to-end suite (`tests/`) covers the cart, wishlist, filters, sorting, search in both languages, language switching, forms, mobile navigation, a broken-link crawl, real HTTP 404 status codes and the security headers. CI runs lint, type check, build and the tests on every push and pull request.

## Site URL

`NEXT_PUBLIC_SITE_URL` is the public address used for canonical URLs, hreflang, the sitemap, robots.txt, social preview images and structured data (see `.env.example`).

- `npm run dev`: optional, defaults to `http://localhost:3000`.
- Vercel: optional. Without it, the production domain Vercel assigns (`VERCEL_PROJECT_PRODUCTION_URL`) is used; set it when you connect your own domain.
- Any other production build: required. The build stops with a clear error if it is missing, so a localhost address can never go live.

Social preview images are generated per language at `/[locale]/opengraph-image` and per product at `/[locale]/product/[slug]/opengraph-image`. Their fonts are in `src/assets/fonts` (SIL Open Font License).

## Deploy to Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub (the free Hobby plan is enough).
2. **Add New → Project**, then import `Ars-programming/-noire-parfums`.
3. Keep the detected defaults (Framework: Next.js, Build: `next build`). No environment variables are required: the Vercel production domain is used for canonical URLs automatically.
4. Click **Deploy**. When you later connect your own domain, add `NEXT_PUBLIC_SITE_URL=https://your-domain` under Settings → Environment Variables and redeploy.

## Security headers

Set in `next.config.ts` for every route: Content-Security-Policy (production only; same-origin scripts, styles, images, fonts and connections, no framing), X-Frame-Options `DENY`, X-Content-Type-Options `nosniff`, Referrer-Policy `strict-origin-when-cross-origin`, Permissions-Policy (camera, microphone, geolocation, payment, USB and topics disabled), Cross-Origin-Opener-Policy `same-origin` and Strict-Transport-Security (2 years). The CSP allows inline scripts because pages are statically prerendered and cannot carry per-request nonces.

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
src/proxy.ts         locale detection, redirects, 404 for unknown product/collection slugs
tests/               Playwright end-to-end tests
.github/workflows/   CI
```

## Product imagery

Each product and editorial spot shows a photograph when one exists and the drawn flacon (`BottleArt`) otherwise, so the site never shows a broken image.

1. Generate the photographs with the prompts in [`docs/image-prompts.md`](docs/image-prompts.md) (3 per fragrance plus 6 editorial images).
2. Save originals as `images-src/products/<slug>/1.jpg`, `2.jpg`, `3.jpg` and `images-src/editorial/<key>.jpg` (originals are git-ignored).
3. Run `npm run images`. It writes resized WebP files to `public/images/` and their sizes and blur placeholders to `src/data/image-manifest.json`; `next/image` serves AVIF/WebP at the right width.

## License

Code © NOIRÉ PARFUMS demo project. Fonts are licensed under the SIL Open Font License (see `src/assets/fonts`). NOIRÉ PARFUMS is a fictional brand created for this project.
