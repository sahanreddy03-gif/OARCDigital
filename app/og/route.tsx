import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";
export const contentType = "image/png";
export const size = { width: 1200, height: 630 };

const BG = "#0a0a0a";
const ACCENT = "#ffffff";
const FG = "#ffffff";
const SUB = "#a3a3a3";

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

// Each /og URL fully describes its card (title/subtitle/eyebrow in the query),
// so the PNG can be cached: 1 day in browsers, 7 days at the Vercel edge.
const CACHE_CONTROL =
  "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400";

export async function GET(req: NextRequest): Promise<ImageResponse> {
  const { searchParams } = new URL(req.url);
  const title = clamp(searchParams.get("title") || "OARC Digital", 90);
  const subtitle = clamp(
    searchParams.get("subtitle") ||
      "Malta's first Creative + AI Systems Agency",
    140,
  );
  const eyebrow = clamp(searchParams.get("eyebrow") || "OARC Digital", 60);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: BG,
          color: FG,
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: SUB,
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: 1.2,
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: ACCENT,
              display: "flex",
            }}
          />
          {eyebrow}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              fontSize: title.length > 60 ? 64 : 76,
              lineHeight: 1.06,
              fontWeight: 800,
              letterSpacing: -1.2,
              color: FG,
              maxWidth: 1040,
              display: "flex",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.35,
              color: SUB,
              maxWidth: 980,
              display: "flex",
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            color: SUB,
            fontSize: 22,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ fontWeight: 800, color: FG, letterSpacing: 3 }}>OARC DIGITAL</div>
            <div style={{ display: "flex" }}>oarcdigital.com</div>
          </div>
          <div style={{ display: "flex" }}>Birkirkara · Malta</div>
        </div>
      </div>
    ),
    { ...size, headers: { "Cache-Control": CACHE_CONTROL } },
  );
}
