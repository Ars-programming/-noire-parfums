import { ImageResponse } from "next/og";

export const alt = "NOIRÉ PARFUMS — Maison de parfum";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
        <div style={{ fontSize: 120, letterSpacing: 40, paddingLeft: 40, fontFamily: "serif" }}>NOIRÉ</div>
        <div style={{ marginTop: 20, width: 120, height: 2, background: "#a9844f" }} />
        <div style={{ marginTop: 28, fontSize: 26, letterSpacing: 14, paddingLeft: 14, opacity: 0.75 }}>PARFUMS</div>
      </div>
    ),
    size,
  );
}
