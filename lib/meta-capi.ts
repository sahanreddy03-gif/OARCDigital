// Conversions API: the server's copy of the Meta "Lead" event. Server only.
//
// Sent after a form succeeds, and only for visitors who accepted ad cookies. The browser's
// Lead carries the same event_id (handed over in a one-minute cookie, read by
// lib/tracking/metaPixel.ts), so Meta counts the two as one.
//
// Environment (Vercel, production):
//   META_CAPI_TOKEN        turns this on. Without it nothing is sent.
//   META_TEST_EVENT_CODE   optional: shows the events under "Test events" in Events Manager.

import { createHash, randomUUID } from "node:crypto";
import { after, type NextRequest, type NextResponse } from "next/server";
import { emailIn, type EnquiryFields } from "@/lib/enquiry";
import { CONSENT_COOKIE } from "@/lib/tracking/consent";
import { LEAD_ID_COOKIE, META_PIXEL_ID } from "@/lib/tracking/metaPixel";

const EVENTS_URL = `https://graph.facebook.com/v26.0/${META_PIXEL_ID}/events`;
const TIMEOUT_MS = 4000;

const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");

/** Digits with the country code, as Meta wants. Undefined when the country is unclear. */
function phoneIn(value: string | undefined): string | undefined {
  // `contact` may hold "phone · email": digits inside the email are not a phone.
  const found = value?.replace(/\S+@\S+/g, " ").match(/\+?\(?\d[\d\s().-]{5,}\d/)?.[0];
  if (!found) return undefined;
  const international = /^\(?(?:\+|00)/.test(found);
  const digits = found.replace(/\(0\)/g, "").replace(/\D/g, "").replace(/^00/, "");
  if (!international) {
    if (/^[2579]\d{7}$/.test(digits)) return `356${digits}`; // Malta, typed without +356
    if (!/^356\d{8}$/.test(digits)) return undefined;
  }
  return /^[1-9]\d{7,14}$/.test(digits) ? digits : undefined;
}

async function send(event: Record<string, unknown>, token: string): Promise<void> {
  try {
    const testCode = process.env.META_TEST_EVENT_CODE?.trim();
    const res = await fetch(EVENTS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        data: [event],
        access_token: token,
        ...(testCode ? { test_event_code: testCode } : {}),
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    // Log the status only: contact details must never enter application logs.
    if (!res.ok) console.error("Meta Lead returned", res.status);
  } catch {
    console.error("Meta Lead could not be reached");
  }
}

/** Call once a form has succeeded. Runs after the reply is sent and never throws. */
export function sendMetaLead(request: NextRequest, response: NextResponse, fields: EnquiryFields): void {
  try {
    const token = process.env.META_CAPI_TOKEN?.trim();
    const cookie = (name: string) => request.cookies.get(name)?.value;
    if (!token || fields._gotcha || cookie(CONSENT_COOKIE) !== "granted") return;

    const email = emailIn(fields.email) ?? emailIn(fields._replyto) ?? emailIn(fields.contact);
    const phone = phoneIn(fields.phone) ?? phoneIn(fields.contact);
    const id = randomUUID();
    const event = {
      event_name: "Lead",
      event_time: Math.floor(Date.now() / 1000),
      event_id: id,
      action_source: "website",
      event_source_url: request.headers.get("referer") ?? request.nextUrl.origin,
      // JSON.stringify leaves out whatever is undefined.
      user_data: {
        em: email ? [sha256(email.toLowerCase())] : undefined,
        ph: phone ? [sha256(phone)] : undefined,
        fbp: cookie("_fbp"),
        fbc: cookie("_fbc"),
        client_ip_address: request.headers.get("x-forwarded-for")?.split(",")[0].trim() || undefined,
        client_user_agent: request.headers.get("user-agent") ?? undefined,
      },
    };

    after(() => send(event, token));
    response.cookies.set(LEAD_ID_COOKIE, id, {
      maxAge: 60,
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
  } catch {
    console.error("Meta Lead was not sent");
  }
}
