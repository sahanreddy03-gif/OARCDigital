import type { NextRequest } from "next/server";

export const runtime = "edge";

// Old share-card address. The share picture is now one photo
// (public/og/share.jpg), so links already posted as /og?title=... get it too.
// Served as the light JPG itself: a photo re-encoded as PNG is over 1 MB and
// WhatsApp drops previews that heavy.
export async function GET(req: NextRequest): Promise<Response> {
  const photo = await fetch(new URL("/og/share.jpg", req.url));
  if (!photo.ok) return new Response("Not found", { status: 404 });
  return new Response(photo.body, {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
    },
  });
}
