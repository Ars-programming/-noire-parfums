#!/usr/bin/env node
/**
 * Optimizes photography for the site.
 *
 * Put originals (JPG, PNG or WebP, ideally 2000 px or larger, 4:5 portrait for products) in:
 *   images-src/products/<product-slug>/1.jpg   packshot (front)
 *   images-src/products/<product-slug>/2.jpg   editorial still life (angle)
 *   images-src/products/<product-slug>/3.jpg   detail close-up
 *   images-src/editorial/<key>.jpg             hero, atelier, collection-<collection-slug>
 *
 * Run `npm run images`. Each image is resized, saved as WebP under public/images/,
 * and listed with its size and a blur placeholder in src/data/image-manifest.json.
 * next/image then serves AVIF/WebP at the right width for each screen.
 */
import { readdir, mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const SRC = path.join(root, "images-src");
const OUT = path.join(root, "public/images");
const MANIFEST = path.join(root, "src/data/image-manifest.json");
const EXT = /\.(jpe?g|png|webp|avif)$/i;

async function optimize(input, outFile, maxWidth) {
  await mkdir(path.dirname(outFile), { recursive: true });
  const img = sharp(input).rotate();
  const { width, height } = await img
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: 80, effort: 6 })
    .toFile(outFile);
  const blur = await sharp(input).rotate().resize(16).webp({ quality: 40 }).toBuffer();
  return {
    src: "/" + path.relative(path.join(root, "public"), outFile).split(path.sep).join("/"),
    width,
    height,
    blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
  };
}

const list = async (dir) => (existsSync(dir) ? (await readdir(dir)).filter((f) => EXT.test(f)).sort() : []);

const manifest = { products: {}, editorial: {} };

const productsDir = path.join(SRC, "products");
if (existsSync(productsDir)) {
  for (const slug of (await readdir(productsDir)).sort()) {
    const files = await list(path.join(productsDir, slug));
    if (!files.length) continue;
    manifest.products[slug] = [];
    for (const [i, f] of files.entries()) {
      const out = path.join(OUT, "products", slug, `${i + 1}.webp`);
      manifest.products[slug].push(await optimize(path.join(productsDir, slug, f), out, 1600));
    }
    console.log(`products/${slug}: ${files.length}`);
  }
}

for (const f of await list(path.join(SRC, "editorial"))) {
  const key = f.replace(EXT, "");
  manifest.editorial[key] = await optimize(path.join(SRC, "editorial", f), path.join(OUT, "editorial", `${key}.webp`), 2400);
  console.log(`editorial/${key}`);
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`Wrote ${path.relative(root, MANIFEST)}`);
