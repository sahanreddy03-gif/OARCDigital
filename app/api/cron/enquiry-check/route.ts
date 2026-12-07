import { NextRequest, NextResponse } from "next/server";
import { enquiryCheck } from "@/lib/enquiry-check";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * The daily check of the enquiry path (see lib/enquiry-check.ts). Vercel's timer calls
 * this once a day (vercel.json "crons"). Only the timer can make it run, and at most once
 * in 20 hours; anyone else just reads the last result, which holds no personal details.
 */
export async function GET(request: NextRequest) {
  const fromTimer = (request.headers.get("user-agent") ?? "").includes("vercel-cron");
  try {
    const health = await enquiryCheck(fromTimer);
    return NextResponse.json(health ?? { ok: null, note: "No check has run yet" }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    console.error("Enquiry check: could not run");
    return NextResponse.json({ ok: false, note: "The check could not run" }, { status: 500 });
  }
}
