import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";
export const contentType = "image/png";
export const size = { width: 1200, height: 630 };

// Gallery look: near-black, ivory serif headline, hairline frame. No green.
const BG = "#0b0b0c";
const INK = "#f4efe6"; // warm ivory
const MUTED = "#8f8a82";
const LINE = "rgba(244,239,230,0.22)";

// Shorten to at most `max` characters (ellipsis included), cutting at the last
// whole word so cards never end mid-word ("…how to beat comp…"). Falls back to
// a hard cut only when one word would eat most of the space (e.g. a long URL).
function clamp(text: string, max: number): string {
  if (text.length <= max) return text;
  const head = text.slice(0, max);
  const lastSpace = head.lastIndexOf(" ");
  const kept = lastSpace > max * 0.6 ? head.slice(0, lastSpace) : head.slice(0, max - 1);
  return kept.replace(/[\s.,;:\-–—]+$/, "") + "…";
}

// The wordmark is already on the card, so drop a trailing "| OARC Digital".
function stripBrand(title: string): string {
  const t = title.replace(/\s*[|–—-]\s*OARC Digital\s*$/i, "").trim();
  return t || title;
}

// Load Instrument Serif (the site's display serif) from Google Fonts, subset
// to the characters on this card. Any failure falls back to the default font,
// so the card always renders.
async function loadSerif(text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=Instrument+Serif&text=${encodeURIComponent(text)}`,
      )
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

// Each /og URL fully describes its card (title/subtitle/eyebrow in the query),
// so the PNG can be cached: 1 day in browsers, 7 days at the Vercel edge.
const CACHE_CONTROL =
  "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400";

export async function GET(req: NextRequest): Promise<ImageResponse> {
  const { searchParams } = new URL(req.url);
  const title = clamp(stripBrand(searchParams.get("title") || "OARC Digital"), 80);
  const subtitle = clamp(
    searchParams.get("subtitle") ||
      "Malta's first Creative + AI Systems Agency",
    130,
  );
  const eyebrow = clamp(searchParams.get("eyebrow") || "Malta", 40);

  // Subset covers every character on the card, so no glyph falls back to
  // another font and the whole card stays in one typeface.
  const serif = await loadSerif(
    `${title}${subtitle}${eyebrow.toUpperCase()}OARC DIGITALoarcdigital.comBirkirkara · Malta`,
  );
  const face = serif ? "Instrument Serif" : "sans-serif";
  const big = title.length > 48 ? 72 : 92;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: BG,
          padding: 28,
          fontFamily: face,
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: `1px solid ${LINE}`,
            padding: "48px 60px 44px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              color: INK,
              fontSize: 20,
              letterSpacing: 6,
              textTransform: "uppercase",
            }}
          >
            <div style={{ display: "flex" }}>OARC Digital</div>
            <div style={{ display: "flex", color: MUTED }}>{eyebrow}</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: big,
                lineHeight: 1.02,
                letterSpacing: -1,
                color: INK,
                maxWidth: 1000,
              }}
            >
              {title}
            </div>
            <div
              style={{
                display: "flex",
                width: 72,
                height: 1,
                background: INK,
                margin: "34px 0 26px",
              }}
            />
            <div
              style={{
                display: "flex",
                fontSize: 30,
                lineHeight: 1.35,
                color: MUTED,
                maxWidth: 900,
              }}
            >
              {subtitle}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              color: MUTED,
              fontSize: 18,
              letterSpacing: 3,
            }}
          >
            <div style={{ display: "flex" }}>oarcdigital.com</div>
            <div style={{ display: "flex" }}>Birkirkara · Malta</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      ...(serif
        ? { fonts: [{ name: "Instrument Serif", data: serif, weight: 400 as const, style: "normal" as const }] }
        : {}),
      headers: { "Cache-Control": CACHE_CONTROL },
    },
  );
}
