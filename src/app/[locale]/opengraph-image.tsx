import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { OG_SIZE, ogFonts } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "NOIRÉ PARFUMS — Maison de parfum";

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 70% 40%, #3a2d20 0%, #0e0d0b 70%)",
          color: "#f4f0e9",
        }}
      >
        <div style={{ fontFamily: "Cormorant", fontSize: 128, letterSpacing: 40, paddingLeft: 40 }}>NOIRÉ</div>
        <div style={{ fontFamily: "Manrope, Manrope Cyrillic", marginTop: 8, fontSize: 22, letterSpacing: 16, paddingLeft: 16, opacity: 0.75 }}>PARFUMS</div>
        <div style={{ marginTop: 40, width: 120, height: 2, background: "#c9ad7f" }} />
        <div style={{ fontFamily: "Cormorant", marginTop: 40, fontSize: 44, opacity: 0.9 }}>{t("heroTitle")}</div>
      </div>
    ),
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
