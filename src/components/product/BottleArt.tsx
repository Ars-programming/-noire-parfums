import { useId } from "react";
import type { Product } from "@/types/product";

export type BottleView = "front" | "angle" | "detail" | "box";

interface BottleArtProps {
  product: Pick<
    Product,
    "name" | "shape" | "palette" | "concentration" | "sizes"
  >;
  view?: BottleView;
  /** Render without a backdrop, for use on coloured sections. */
  transparent?: boolean;
  className?: string;
  title?: string;
  style?: React.CSSProperties;
}

/**
 * Original, art-directed product rendering of a NOIRÉ flacon.
 * Pure SVG: crisp at any size, no network request and no layout shift.
 * The 4:5 frame matches product photography so real photos can replace it 1:1.
 */
export function BottleArt(props: BottleArtProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return renderBottleSvg({ ...props, uid });
}

interface RenderOptions extends BottleArtProps {
  /** Unique suffix for gradient ids. */
  uid: string;
  /** Font families for the label text. Defaults to the site's CSS font variables. */
  fonts?: { serif: string; sans: string };
  /** Render SVG <text>. Off for ImageResponse, which cannot draw SVG text; see bottleLabelBox(). */
  text?: boolean;
}

/**
 * Hook-free renderer behind BottleArt. Also used directly for social preview
 * images (ImageResponse), where React hooks are not available.
 */
export function renderBottleSvg({
  product,
  view = "front",
  transparent = false,
  className,
  title,
  style,
  uid,
  fonts = { serif: "var(--font-serif)", sans: "var(--font-sans)" },
  text = true,
}: RenderOptions) {
  const id = (name: string) => `${name}-${uid}`;
  const { palette, shape } = product;
  const isLightJuice = luminance(palette.liquid) > 0.6;
  const isLightBackdrop = luminance(palette.backdrop) > 0.5;
  const isGoldCap = palette.cap.toLowerCase() === "#b08d57";

  const geo = GEOMETRY[shape];
  const bx = 300 - geo.w / 2; // bottle x
  const floor = view === "angle" ? 560 : view === "box" ? 610 : 600;
  const by = floor - geo.h; // bottle top (glass shoulder)
  const capTop = by - geo.neck - geo.capH;

  const transform =
    view === "detail"
      ? `translate(300 ${by + 40}) scale(1.9) translate(-300 ${-(by + 40)}) translate(0 70)`
      : undefined;

  const labelW = geo.w * 0.56;
  const labelH = geo.labelH;
  const labelY = by + geo.h * 0.42;

  return (
    <svg
      viewBox="0 0 600 750"
      className={className}
      style={style}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={id("bg")} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor={palette.backdrop} />
          <stop offset="1" stopColor={palette.backdropDeep} />
        </linearGradient>
        <radialGradient id={id("halo")} cx="0.5" cy="0.42" r="0.55">
          <stop
            offset="0"
            stopColor="#ffffff"
            stopOpacity={isLightBackdrop ? 0.55 : 0.16}
          />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("liquid")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={palette.liquidDeep} />
          <stop offset="0.35" stopColor={palette.liquid} />
          <stop offset="0.7" stopColor={palette.liquid} stopOpacity="0.92" />
          <stop offset="1" stopColor={palette.liquidDeep} />
        </linearGradient>
        <linearGradient id={id("liquidV")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.18" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id={id("glass")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.32" />
          <stop offset="0.12" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="0.85" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.26" />
        </linearGradient>
        <linearGradient id={id("cap")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={shade(palette.cap, -0.35)} />
          <stop
            offset="0.3"
            stopColor={shade(palette.cap, isGoldCap ? 0.35 : 0.25)}
          />
          <stop offset="0.55" stopColor={palette.cap} />
          <stop offset="1" stopColor={shade(palette.cap, -0.45)} />
        </linearGradient>
        <linearGradient id={id("plinth")} x1="0" y1="0" x2="1" y2="0">
          <stop
            offset="0"
            stopColor={shade(palette.backdrop, isLightBackdrop ? -0.05 : 0.18)}
          />
          <stop
            offset="1"
            stopColor={shade(palette.backdrop, isLightBackdrop ? -0.22 : 0.02)}
          />
        </linearGradient>
        <linearGradient id={id("box")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#efe9df" />
          <stop offset="1" stopColor="#d8d0c3" />
        </linearGradient>
        <radialGradient id={id("shadow")} cx="0.5" cy="0.5" r="0.5">
          <stop
            offset="0"
            stopColor="#000000"
            stopOpacity={isLightBackdrop ? 0.28 : 0.55}
          />
          <stop offset="1" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("reflect")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={palette.liquid} stopOpacity="0.22" />
          <stop offset="1" stopColor={palette.liquid} stopOpacity="0" />
        </linearGradient>
        <clipPath id={id("glassClip")}>
          <rect x={bx} y={by} width={geo.w} height={geo.h} rx={geo.r} />
        </clipPath>
      </defs>

      {!transparent && (
        <>
          <rect width="600" height="750" fill={`url(#${id("bg")})`} />
          <rect width="600" height="750" fill={`url(#${id("halo")})`} />
        </>
      )}

      <g transform={transform}>
        {view === "angle" && (
          <g>
            <rect
              x="120"
              y={floor}
              width="360"
              height="200"
              fill={`url(#${id("plinth")})`}
            />
            <rect
              x="120"
              y={floor}
              width="360"
              height="3"
              fill="#ffffff"
              opacity="0.18"
            />
          </g>
        )}

        {view === "box" && (
          <g>
            <rect
              x="320"
              y={floor - 400}
              width="210"
              height="400"
              fill={`url(#${id("box")})`}
            />
            <rect
              x="320"
              y={floor - 400}
              width="10"
              height="400"
              fill="#000"
              opacity="0.06"
            />
            {text && (
              <text
                x="425"
                y={floor - 230}
                textAnchor="middle"
                fill="#1a1714"
                style={{
                  fontFamily: fonts.serif,
                  fontSize: 30,
                  letterSpacing: 6,
                }}
              >
                NOIRÉ
              </text>
            )}
            <line
              x1="395"
              x2="455"
              y1={floor - 212}
              y2={floor - 212}
              stroke="#9a7645"
              strokeWidth="1"
            />
            {text && (
              <text
                x="425"
                y={floor - 190}
                textAnchor="middle"
                fill="#3a342d"
                style={{
                  fontFamily: fonts.sans,
                  fontSize: 9,
                  letterSpacing: 3,
                }}
              >
                {product.name.toUpperCase()}
              </text>
            )}
            <ellipse
              cx="425"
              cy={floor + 4}
              rx="130"
              ry="10"
              fill={`url(#${id("shadow")})`}
            />
          </g>
        )}

        {/* floor shadow */}
        <ellipse
          cx={view === "box" ? 260 : 300}
          cy={floor + 6}
          rx={geo.w * 0.75}
          ry={14}
          fill={`url(#${id("shadow")})`}
        />

        <g transform={view === "box" ? "translate(-50 0)" : undefined}>
          {/* reflection on the floor */}
          {view === "front" && (
            <rect
              x={bx + 6}
              y={floor + 2}
              width={geo.w - 12}
              height={70}
              fill={`url(#${id("reflect")})`}
              rx="4"
            />
          )}

          {/* neck */}
          <rect
            x={300 - geo.neckW / 2}
            y={by - geo.neck}
            width={geo.neckW}
            height={geo.neck + 4}
            fill={shade(palette.liquidDeep, -0.1)}
            opacity="0.9"
          />
          {/* cap */}
          <rect
            x={300 - geo.capW / 2}
            y={capTop}
            width={geo.capW}
            height={geo.capH}
            rx={geo.capR}
            fill={`url(#${id("cap")})`}
          />
          <rect
            x={300 - geo.capW / 2 + geo.capW * 0.18}
            y={capTop + 6}
            width={3}
            height={geo.capH - 12}
            fill="#ffffff"
            opacity={isGoldCap ? 0.55 : 0.22}
          />
          <rect
            x={300 - geo.capW / 2}
            y={capTop + geo.capH - 3}
            width={geo.capW}
            height={3}
            fill="#000000"
            opacity="0.25"
          />

          {/* glass body */}
          <g clipPath={`url(#${id("glassClip")})`}>
            <rect
              x={bx}
              y={by}
              width={geo.w}
              height={geo.h}
              fill={palette.liquidDeep}
              opacity="0.35"
            />
            {/* juice */}
            <rect
              x={bx + geo.wall}
              y={by + geo.h * 0.08}
              width={geo.w - geo.wall * 2}
              height={geo.h - geo.h * 0.08 - geo.base}
              fill={`url(#${id("liquid")})`}
            />
            <rect
              x={bx + geo.wall}
              y={by + geo.h * 0.08}
              width={geo.w - geo.wall * 2}
              height={geo.h - geo.h * 0.08 - geo.base}
              fill={`url(#${id("liquidV")})`}
            />
            {/* meniscus */}
            <rect
              x={bx + geo.wall}
              y={by + geo.h * 0.08}
              width={geo.w - geo.wall * 2}
              height="2"
              fill="#ffffff"
              opacity="0.35"
            />
            {/* thick glass base */}
            <rect
              x={bx}
              y={by + geo.h - geo.base}
              width={geo.w}
              height={geo.base}
              fill={palette.liquid}
              opacity="0.28"
            />
            <rect
              x={bx}
              y={by + geo.h - geo.base}
              width={geo.w}
              height="1.5"
              fill="#ffffff"
              opacity="0.4"
            />
            {/* glass sheen */}
            <rect
              x={bx}
              y={by}
              width={geo.w}
              height={geo.h}
              fill={`url(#${id("glass")})`}
            />
            <rect
              x={bx + geo.w * 0.09}
              y={by + 10}
              width={geo.w * 0.05}
              height={geo.h - 20}
              fill="#ffffff"
              opacity="0.28"
            />
            <rect
              x={bx + geo.w * 0.17}
              y={by + 10}
              width={2}
              height={geo.h - 20}
              fill="#ffffff"
              opacity="0.22"
            />
            <rect
              x={bx + geo.w * 0.88}
              y={by + 14}
              width={3}
              height={geo.h - 28}
              fill="#ffffff"
              opacity="0.18"
            />
          </g>
          {/* glass edge */}
          <rect
            x={bx + 0.5}
            y={by + 0.5}
            width={geo.w - 1}
            height={geo.h - 1}
            rx={geo.r}
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.35"
          />

          {/* label */}
          <g>
            <rect
              x={300 - labelW / 2}
              y={labelY}
              width={labelW}
              height={labelH}
              fill={isLightJuice ? "#1a1714" : "#f4efe6"}
              opacity="0.94"
            />
            {text && (
              <text
                x="300"
                y={labelY + labelH * 0.36}
                textAnchor="middle"
                fill={isLightJuice ? "#f4efe6" : "#14110e"}
                style={{
                  fontFamily: fonts.serif,
                  fontSize: geo.labelFont,
                  letterSpacing: 4,
                }}
              >
                NOIRÉ
              </text>
            )}
            <line
              x1={300 - labelW * 0.18}
              x2={300 + labelW * 0.18}
              y1={labelY + labelH * 0.5}
              y2={labelY + labelH * 0.5}
              stroke="#9a7645"
              strokeWidth="0.8"
            />
            {text && (
              <text
                x="300"
                y={labelY + labelH * 0.7}
                textAnchor="middle"
                fill={isLightJuice ? "#d9d1c4" : "#3a342d"}
                style={{
                  fontFamily: fonts.sans,
                  fontSize: geo.labelFont * 0.34,
                  letterSpacing: 2.2,
                }}
              >
                {product.name.toUpperCase()}
              </text>
            )}
            {text && (
              <text
                x="300"
                y={labelY + labelH * 0.87}
                textAnchor="middle"
                fill={isLightJuice ? "#a89e91" : "#7d7266"}
                style={{
                  fontFamily: fonts.sans,
                  fontSize: geo.labelFont * 0.26,
                  letterSpacing: 1.8,
                }}
              >
                {product.concentration === "extrait"
                  ? "EXTRAIT DE PARFUM"
                  : "EAU DE PARFUM"}
              </text>
            )}
          </g>
        </g>
      </g>
    </svg>
  );
}

/** Label rectangle of a front-view flacon, in the 600×750 viewBox. */
export function bottleLabelBox(shape: Product["shape"]) {
  const geo = GEOMETRY[shape];
  const by = 600 - geo.h;
  const w = geo.w * 0.56;
  return {
    x: 300 - w / 2,
    y: by + geo.h * 0.42,
    w,
    h: geo.labelH,
    font: geo.labelFont,
  };
}

const GEOMETRY = {
  column: {
    w: 190,
    h: 300,
    r: 6,
    wall: 9,
    base: 34,
    neck: 18,
    neckW: 46,
    capW: 74,
    capH: 118,
    capR: 3,
    labelH: 92,
    labelFont: 26,
  },
  flask: {
    w: 250,
    h: 250,
    r: 34,
    wall: 12,
    base: 30,
    neck: 16,
    neckW: 54,
    capW: 96,
    capH: 82,
    capR: 4,
    labelH: 86,
    labelFont: 26,
  },
  monolith: {
    w: 230,
    h: 290,
    r: 4,
    wall: 16,
    base: 46,
    neck: 14,
    neckW: 60,
    capW: 112,
    capH: 96,
    capR: 2,
    labelH: 90,
    labelFont: 27,
  },
} as const;

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, "$1$1") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

/** Lighten (amount > 0) or darken (amount < 0) a hex colour. */
function shade(hex: string, amount: number): string {
  const [r, g, b] = hexToRgb(hex);
  const f = (c: number) =>
    Math.round(amount >= 0 ? c + (255 - c) * amount : c * (1 + amount))
      .toString(16)
      .padStart(2, "0");
  return `#${f(r)}${f(g)}${f(b)}`;
}
