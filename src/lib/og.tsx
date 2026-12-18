import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { bottleLabelBox, renderBottleSvg } from "@/components/product/BottleArt";
import type { Product } from "@/types/product";

export const OG_SIZE = { width: 1200, height: 630 };

const FONT_DIR = join(process.cwd(), "src/assets/fonts");

/** Fonts for social images, with Cyrillic so Russian previews render correctly. */
export async function ogFonts() {
  const load = (file: string) => readFile(join(FONT_DIR, file));
  const [serif, sansLatin, sansCyr] = await Promise.all([
    // Full TTF: the subset WOFF files position accents (é, è) incorrectly in ImageResponse.
    load("CormorantGaramond-Regular.ttf"),
    load("manrope-latin-500-normal.woff"),
    load("manrope-cyrillic-500-normal.woff"),
  ]);
  return [
    { name: "Cormorant", data: serif, weight: 400 as const, style: "normal" as const },
    { name: "Manrope", data: sansLatin, weight: 500 as const, style: "normal" as const },
    { name: "Manrope Cyrillic", data: sansCyr, weight: 500 as const, style: "normal" as const },
  ];
}

/**
 * The product's flacon for ImageResponse (4:5 frame). The SVG is drawn without <text>,
 * which ImageResponse cannot render, and the label lettering is laid over it as HTML.
 */
export function OgBottle({ product, width }: { product: Product; width: number }) {
  const height = (width * 750) / 600;
  const k = width / 600;
  const box = bottleLabelBox(product.shape);
  const lightJuice = isLight(product.palette.liquid);
  const ink = lightJuice ? "#f4efe6" : "#14110e";
  const sub = lightJuice ? "#d9d1c4" : "#3a342d";
  return (
    <div style={{ position: "relative", display: "flex", width, height }}>
      {renderBottleSvg({ product, transparent: true, uid: "og", text: false, style: { width, height } })}
      <div
        style={{
          position: "absolute",
          left: box.x * k,
          top: box.y * k,
          width: box.w * k,
          height: box.h * k,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ fontFamily: "Cormorant", fontSize: box.font * k, letterSpacing: 4 * k, color: ink, lineHeight: 1 }}>NOIRÉ</div>
        <div style={{ width: box.w * k * 0.36, height: 1, background: "#9a7645", marginTop: 5 * k, marginBottom: 5 * k }} />
        <div style={{ fontFamily: "Manrope, Manrope Cyrillic", fontSize: box.font * 0.34 * k, letterSpacing: 2 * k, color: sub }}>
          {product.name.toUpperCase()}
        </div>
      </div>
    </div>
  );
}

function isLight(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  return (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255 > 0.6;
}
