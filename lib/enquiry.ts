// Sends one website enquiry by two separate email services at the same time, so an
// outage at either one does not lose the lead. A private copy of every enquiry is also
// kept (lib/enquiry-store.ts), and the daily check (lib/enquiry-check.ts) emails again
// any enquiry that no service accepted. Server only.
//
// Environment (Vercel, production):
//   RESEND_API_KEY   turns on the second service. Without it only Formspree is used.
//   ENQUIRY_TO       comma-separated inboxes for Resend.
//   ENQUIRY_FROM     optional sender, once oarcdigital.com is verified at Resend.

import { enquiryDelivered, keepEnquiry } from "./enquiry-store";

export type EnquiryFields = Record<string, string>;

const FORMSPREE = "https://formspree.io/f/xlgavdlp";
const RESEND = "https://api.resend.com/emails";
const TIMEOUT_MS = 8000;
const RETRY_WAIT_MS = 400;
const RETRY_TIMEOUT_MS = 6000;

// Both services reject the whole message when the reply address is not a real email,
// and `contact` is often a phone number or "phone · email".
export function emailIn(value: string | undefined): string | undefined {
  return value?.match(/[^\s@·,;<>()]+@[^\s@·,;<>()]+\.[a-z]{2,}/i)?.[0];
}

type Outcome = { ok: boolean; status?: number; reason?: string };

async function once(label: string, url: string, init: RequestInit, timeout: number): Promise<Outcome> {
  try {
    const res = await fetch(url, { ...init, signal: AbortSignal.timeout(timeout) });
    if (res.ok) return { ok: true, status: res.status };
    // Log the status and the service's own error code only: contact details must never
    // enter application logs, and a service's error text can quote an address.
    const reason = await res
      .json()
      .then((body) => (typeof body?.name === "string" ? body.name.slice(0, 60) : undefined))
      .catch(() => undefined);
    console.error(`Enquiry: ${label} returned`, res.status, reason ?? "");
    return { ok: false, status: res.status, reason };
  } catch {
    console.error(`Enquiry: ${label} could not be reached`);
    return { ok: false };
  }
}

// A service that is briefly down, busy or slow gets one more try. A refusal (a wrong key,
// a rejected address) would only be refused again, so it is not repeated.
async function attempt(label: string, url: string, init: RequestInit): Promise<Outcome> {
  const first = await once(label, url, init, TIMEOUT_MS);
  const passing = first.status === undefined || first.status === 429 || first.status >= 500;
  if (first.ok || !passing) return first;
  await new Promise((resolve) => setTimeout(resolve, RETRY_WAIT_MS));
  const second = await once(`${label} (second try)`, url, init, RETRY_TIMEOUT_MS);
  if (second.ok) console.error(`Enquiry: ${label} accepted on the second try`);
  return second;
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
  }).then((outcome) => outcome.ok);
}

// A key pasted into Vercel with a line break, quotes, a label in front or pasted twice makes
// the request fail before it leaves. Read every key-shaped piece of the value instead of
// trusting the whole of it. Never log any part of the key.
export function resendKeys(raw: string | undefined): string[] {
  const value = raw ?? "";
  const keys = new Set<string>();
  for (const piece of value.match(/re_[A-Za-z0-9]+_[A-Za-z0-9]+/g) ?? []) {
    keys.add(piece);
    // Pasted twice with nothing between: the second key's "re" sticks to the end of the first.
    if (piece.endsWith("re")) keys.add(piece.slice(0, -2));
  }
  const plain = value.trim();
  if (!keys.size && /^[\x21-\x7e]+$/.test(plain)) keys.add(plain);
  return [...keys].slice(0, 4);
}

/** What is wrong with the stored key, in words that cannot reveal it. Empty when it looks right. */
export function resendKeyProblem(raw: string | undefined): string {
  const plain = (raw ?? "").trim();
  if (!plain) return "";
  if (/^re_[A-Za-z0-9]+_[A-Za-z0-9]+$/.test(plain)) return "";
  return (
    `length ${plain.length}, starts with re_: ${plain.startsWith("re_")}, ` +
    `spaces or line breaks inside: ${/\s/.test(plain)}, ` +
    `other odd characters: ${/[^\x21-\x7e\s]/.test(plain)}, ` +
    `key-shaped pieces found: ${(plain.match(/re_[A-Za-z0-9]+_[A-Za-z0-9]+/g) ?? []).length}`
  );
}

async function viaResend(fields: EnquiryFields, subject: string, to: string, keys: string[], replyTo?: string) {
  const text = Object.entries(fields)
    .filter(([key, value]) => value && !key.startsWith("_"))
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");
  const body = JSON.stringify({
    from: process.env.ENQUIRY_FROM || "OARC website <onboarding@resend.dev>",
    to: [to],
    subject,
    text,
    ...(replyTo ? { reply_to: replyTo } : {}),
  });
  for (const key of keys) {
    const outcome = await attempt("Resend", RESEND, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body,
    });
    if (outcome.ok) return true;
    // Only a refused key is worth a second reading of the value; anything else would fail again.
    const refusedKey = outcome.status === 401 || /api_key/.test(outcome.reason ?? "");
    if (!refusedKey) return false;
  }
  return false;
}

/** The subject line and reply address every copy of this enquiry is sent with. */
export function enquiryHeading(fields: EnquiryFields): { subject: string; replyTo?: string } {
  const replyTo = emailIn(fields._replyto) ?? emailIn(fields.email) ?? emailIn(fields.contact);
  const who = fields.name || fields.business || fields.company || "website visitor";
  const subject = (fields._subject || `New OARC enquiry: ${who}`).replace(/\s+/g, " ").slice(0, 150);
  return { subject, replyTo };
}

function inboxes(): string[] {
  return (process.env.ENQUIRY_TO ?? "").split(",").map((v) => v.trim()).filter(Boolean);
}

export type Delivery = {
  /** At least one service took it: the visitor can be told it was sent. */
  accepted: boolean;
  /**
   * It is on its way to an inbox the owner reads: Resend took it for at least one inbox.
   * Formspree alone does not count while Resend is switched on, because Formspree has
   * accepted enquiries before that never reached the owner. Without a Resend key,
   * Formspree is all there is, so its yes counts.
   */
  reached: boolean;
};

/** Email it by every service. Keeps no copy. */
export async function deliverEnquiry(fields: EnquiryFields, subject: string, replyTo?: string): Promise<Delivery> {
  const formspree = viaFormspree(fields, subject, replyTo);
  const resend: Promise<boolean>[] = [];
  const stored = process.env.RESEND_API_KEY;
  const resendOn = Boolean(stored?.trim());
  if (resendOn) {
    const problem = resendKeyProblem(stored);
    if (problem) console.error(`Enquiry: RESEND_API_KEY in Vercel is not a clean key (${problem})`);
    const keys = resendKeys(stored);
    const to = inboxes();
    if (!keys.length) console.error("Enquiry: Resend skipped, no usable key");
    if (!to.length) console.error("Enquiry: Resend skipped, ENQUIRY_TO is empty");
    // One message per inbox: a refused address must not stop the other one.
    if (keys.length) for (const inbox of to) resend.push(viaResend(fields, subject, inbox, keys, replyTo));
  }
  const [byFormspree, byResend] = await Promise.all([formspree, Promise.all(resend).then((all) => all.some(Boolean))]);
  return { accepted: byFormspree || byResend, reached: resendOn ? byResend : byFormspree };
}

/**
 * Does Resend still take a message from our sender? Sends one line to Resend's own test
 * inbox, which reaches nobody. "off" when no key is set. Used by the daily check.
 */
export async function resendWorks(): Promise<"ok" | "problem" | "off"> {
  const stored = process.env.RESEND_API_KEY;
  if (!stored?.trim()) return "off";
  const keys = resendKeys(stored);
  if (!keys.length || !inboxes().length) return "problem";
  const sent = await viaResend({ check: "Daily check of the website enquiry emails." }, "OARC website: daily enquiry check", "delivered@resend.dev", keys);
  return sent ? "ok" : "problem";
}

/** True when at least one service accepted the enquiry. */
export async function sendEnquiry(fields: EnquiryFields): Promise<boolean> {
  const { subject, replyTo } = enquiryHeading(fields);
  // The copy is saved while the emails go out, so saving never delays them.
  const [kept, delivery] = await Promise.all([keepEnquiry(subject, fields), deliverEnquiry(fields, subject, replyTo)]);
  // Only an enquiry that is on its way to the owner stops waiting. Any other stays in the
  // store, and the daily check emails it again.
  if (kept && delivery.reached) await enquiryDelivered(kept);
  return delivery.accepted;
}
