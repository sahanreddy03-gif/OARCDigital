import { NextRequest, NextResponse } from "next/server";
import { sendEnquiry, type EnquiryFields } from "@/lib/enquiry";
import { sendMetaLead } from "@/lib/meta-capi";

export const runtime = "nodejs";

const MAX_FIELDS = 30;
const MAX_LENGTH = 5000;

/** Every website form posts here, as form data or JSON. */
export async function POST(request: NextRequest) {
  try {
    const isJson = request.headers.get("content-type")?.includes("application/json");
    const raw: Record<string, unknown> = isJson
      ? await request.json()
      : Object.fromEntries(await request.formData());

    const fields: EnquiryFields = {};
    for (const [key, value] of Object.entries(raw ?? {}).slice(0, MAX_FIELDS)) {
      if (!["string", "number", "boolean"].includes(typeof value)) continue;
      const text = String(value).trim().slice(0, MAX_LENGTH);
      if (text) fields[key.slice(0, 60)] = text;
    }

    // Hidden field people never see: only bots fill it. Pretend it worked.
    if (fields._gotcha) return NextResponse.json({ ok: true });

    if (!fields.email && !fields.phone && !fields.contact) {
      return NextResponse.json({ error: "An email or phone number is required" }, { status: 400 });
    }
    if (!(await sendEnquiry(fields))) {
      return NextResponse.json({ error: "That did not send" }, { status: 502 });
    }
    const response = NextResponse.json({ ok: true });
    sendMetaLead(request, response, fields);
    return response;
  } catch {
    return NextResponse.json({ error: "Invalid enquiry" }, { status: 400 });
  }
}
