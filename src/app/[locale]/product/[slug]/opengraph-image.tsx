import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { fromPrice, getCollection, getProduct } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { OG_SIZE, OgBottle, ogFonts } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "NOIRÉ PARFUMS";

export default async function ProductOgImage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const t = await getTranslations({ locale, namespace: "concentration" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const collection = getCollection(product.collection)!;
  const copy = product.copy[locale as Locale] ?? product.copy.en;
  const { palette } = product;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#faf8f4" }}>
        <div
          style={{
            width: 504,
            height: "100%",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            background: `linear-gradient(160deg, ${palette.backdrop}, ${palette.backdropDeep})`,
          }}
        >
          <OgBottle product={product} width={504} />
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: "Manrope, Manrope Cyrillic", fontSize: 18, letterSpacing: 5, color: "#7a5c33", textTransform: "uppercase" }}>
              {collection.name}
            </div>
            <div style={{ fontFamily: "Cormorant", fontSize: 92, lineHeight: 1, marginTop: 28, color: "#0e0d0b" }}>{product.name}</div>
            <div style={{ fontFamily: "Manrope, Manrope Cyrillic", fontSize: 18, letterSpacing: 4, marginTop: 18, color: "#6f655a", textTransform: "uppercase" }}>
              {t(product.concentration)}
            </div>
            <div style={{ fontFamily: "Cormorant", fontSize: 36, lineHeight: 1.2, marginTop: 34, color: "#3a342d" }}>{copy.tagline}</div>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", color: "#0e0d0b" }}>
              <div style={{ fontFamily: "Cormorant", fontSize: 38, letterSpacing: 12, paddingLeft: 12 }}>NOIRÉ</div>
              <div style={{ fontFamily: "Manrope, Manrope Cyrillic", fontSize: 11, letterSpacing: 6, paddingLeft: 6, marginTop: 2 }}>PARFUMS</div>
            </div>
            <div style={{ fontFamily: "Manrope, Manrope Cyrillic", fontSize: 26, color: "#0e0d0b" }}>
              {tc("from", { price: formatPrice(fromPrice(product), locale) })}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
