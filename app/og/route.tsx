import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";
export const contentType = "image/png";
export const size = { width: 1200, height: 630 };

// Share card (link preview) for every page that uses /og.
// Style: one bold brand colour + giant name (like DEPT) over a strip of real
// client work (like Instrument). No small text. Each page gets its own mix
// and order of work photos, picked from the page title, so links look
// different but always on-brand.

const ORANGE = "#f26f22";
const INK = "#16181d";

// Real client work, 360x360, in public/og/work/.
const WORK_COUNT = 8;
const TILES = 5;

// Small stable hash so the same page always gets the same photos.
function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pickTiles(seed: number): number[] {
  const order = Array.from({ length: WORK_COUNT }, (_, i) => i);
  let s = seed || 1;
  for (let i = order.length - 1; i > 0; i--) {
    s = Math.imul(s ^ (s >>> 15), 2246822507) >>> 0;
    const j = s % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order.slice(0, TILES);
}

// Instrument Serif (the site's display serif) from Google Fonts, subset to
// the letters used. On any failure the card still renders in the default font.
async function loadSerif(text: string, italic: boolean): Promise<ArrayBuffer | null> {
  try {
    const family = italic ? "Instrument+Serif:ital@1" : "Instrument+Serif";
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

// Each /og URL fully describes its card, so the PNG can be cached:
// 1 day in browsers, 7 days at the Vercel edge.
const CACHE_CONTROL =
  "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400";

export async function GET(req: NextRequest): Promise<ImageResponse> {
  const { searchParams, origin } = new URL(req.url);
  const key = `${searchParams.get("title") || ""}|${searchParams.get("eyebrow") || ""}`;
  const tiles = pickTiles(hash(key));

  const [regular, italic] = await Promise.all([
    loadSerif("OARC", false),
    loadSerif("Digital", true),
  ]);
  const fonts = [
    ...(regular ? [{ name: "Serif", data: regular, style: "normal" as const, weight: 400 as const }] : []),
    ...(italic ? [{ name: "Serif", data: italic, style: "italic" as const, weight: 400 as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: `linear-gradient(135deg, #f7843f 0%, ${ORANGE} 45%, #d9561a 100%)`,
          fontFamily: fonts.length ? "Serif" : "sans-serif",
          color: INK,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            padding: "10px 0 0 64px",
            lineHeight: 1,
          }}
        >
          <div style={{ display: "flex", fontSize: 300, letterSpacing: -12 }}>OARC</div>
          <div
            style={{
              display: "flex",
              fontSize: 170,
              letterSpacing: -5,
              fontStyle: "italic",
              marginLeft: 34,
            }}
          >
            Digital
          </div>
        </div>

        <div style={{ display: "flex", gap: 22, marginTop: 8, marginLeft: -70 }}>
          {tiles.map((n, i) => (
            <img
              key={n}
              src={`${origin}/og/work/${n}.jpg`}
              width={250}
              height={250}
              style={{
                borderRadius: 18,
                marginTop: i % 2 ? 34 : 0,
                boxShadow: "0 18px 40px rgba(0,0,0,0.28)",
              }}
            />
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      ...(fonts.length ? { fonts } : {}),
      headers: { "Cache-Control": CACHE_CONTROL },
    },
  );
}
