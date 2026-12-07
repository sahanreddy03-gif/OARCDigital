// Sends one website enquiry by two separate email services at the same time, so an
// outage at either one does not lose the lead. Server only.
//
// Environment (Vercel, production):
//   RESEND_API_KEY   turns on the second service. Without it only Formspree is used.
//   ENQUIRY_TO       comma-separated inboxes for Resend.
//   ENQUIRY_FROM     optional sender, once oarcdigital.com is verified at Resend.

export type EnquiryFields = Record<string, string>;

const FORMSPREE = "https://formspree.io/f/xlgavdlp";
const TIMEOUT_MS = 8000;

// Both services reject the whole message when the reply address is not a real email,
// and `contact` is often a phone number or "phone · email".
export function emailIn(value: string | undefined): string | undefined {
  return value?.match(/[^\s@·,;<>()]+@[^\s@·,;<>()]+\.[a-z]{2,}/i)?.[0];
}

async function attempt(label: string, url: string, init: RequestInit): Promise<boolean> {
  try {
    const res = await fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) });
    // Log the status only: contact details must never enter application logs.
    if (!res.ok) console.error(`Enquiry: ${label} returned`, res.status);
    return res.ok;
  } catch {
    console.error(`Enquiry: ${label} could not be reached`);
    return false;
  }
}

function viaFormspree(fields: EnquiryFields, subject: string, replyTo?: string) {
  const { email, _replyto, ...rest } = fields;
  return attempt("Formspree", FORMSPREE, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      ...rest,
      ...(replyTo ? { _replyto: replyTo, email: replyTo } : {}),
      _subject: subject,
    }),
  });
}

function viaResend(fields: EnquiryFields, subject: string, to: string, replyTo?: string) {
  const text = Object.entries(fields)
    .filter(([key, value]) => value && !key.startsWith("_"))
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");
  return attempt("Resend", "https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.RESEND_API_KEY?.trim()}`,
    },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM || "OARC website <onboarding@resend.dev>",
      to: [to],
      subject,
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });
}

/** True when at least one service accepted the enquiry. */
export async function sendEnquiry(fields: EnquiryFields): Promise<boolean> {
  const replyTo = emailIn(fields._replyto) ?? emailIn(fields.email) ?? emailIn(fields.contact);
  const who = fields.name || fields.business || fields.company || "website visitor";
  const subject = (fields._subject || `New OARC enquiry: ${who}`).replace(/\s+/g, " ").slice(0, 150);

  const sends = [viaFormspree(fields, subject, replyTo)];
  if (process.env.RESEND_API_KEY?.trim()) {
    const inboxes = (process.env.ENQUIRY_TO ?? "").split(",").map((v) => v.trim()).filter(Boolean);
    // One message per inbox: a refused address must not stop the other one.
    for (const to of inboxes) sends.push(viaResend(fields, subject, to, replyTo));
  }
  return (await Promise.all(sends)).some(Boolean);
}
