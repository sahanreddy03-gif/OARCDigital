// What every form does after it is sent, so no enquiry is lost.
//
// 1. The form still sends to Formspree exactly as before.
// 2. On success it fires `oarc:lead` (a separate tracking script listens for it)
//    and offers "Also send it on WhatsApp" with the visitor's details typed in.
// 3. On failure the same WhatsApp message is the fallback, never a dead end.
//
// No hooks here: safe to import from server and client components alike.

import { NAP } from "@/lib/seo/nap";

export type LeadLocale = "en" | "it" | "mt";

export type LeadDetails = {
  name?: string;
  business?: string;
  phone?: string;
  email?: string;
  /** Phone and/or email in one field, when the form asks for it that way. */
  contact?: string;
  message?: string;
  /** What they asked about, e.g. "AI Chatbot" or "the guide". */
  topic?: string;
};

const TEXT: Record<
  LeadLocale,
  { hi: string; about: string; name: string; business: string; phone: string; email: string; contact: string; message: string }
> = {
  en: {
    hi: "Hi OARC, I just sent an enquiry on your website",
    about: "about",
    name: "Name",
    business: "Business",
    phone: "Phone",
    email: "Email",
    contact: "Contact",
    message: "Message",
  },
  it: {
    hi: "Ciao OARC, ho appena inviato una richiesta dal vostro sito",
    about: "su",
    name: "Nome",
    business: "Attività",
    phone: "Telefono",
    email: "Email",
    contact: "Contatto",
    message: "Messaggio",
  },
  mt: {
    hi: "Hello OARC, għadni kif bgħatt talba mill-websajt tagħkom",
    about: "dwar",
    name: "Isem",
    business: "Negozju",
    phone: "Telefon",
    email: "Email",
    contact: "Kuntatt",
    message: "Messaġġ",
  },
};

const MAX_FIELD = 120;
const MAX_MESSAGE = 300;

function clip(value: string | undefined, max: number): string {
  const v = (value ?? "").replace(/\s+/g, " ").trim();
  return v.length > max ? `${v.slice(0, max - 1).trimEnd()}…` : v;
}

/** The short WhatsApp message with the visitor's details already typed. */
export function leadWhatsAppText(details: LeadDetails, locale: LeadLocale = "en"): string {
  const t = TEXT[locale];
  const topic = clip(details.topic, MAX_FIELD);
  const lines = [`${t.hi}${topic ? ` ${t.about} ${topic}` : ""}.`];
  const add = (label: string, value: string | undefined, max = MAX_FIELD) => {
    const v = clip(value, max);
    if (v) lines.push(`${label}: ${v}`);
  };
  add(t.name, details.name);
  add(t.business, details.business);
  add(t.phone, details.phone);
  add(t.email, details.email);
  add(t.contact, details.contact);
  add(t.message, details.message, MAX_MESSAGE);
  return lines.join("\n");
}

/** wa.me link to the main OARC line with the message typed in (safely encoded). */
export function leadWhatsAppUrl(details: LeadDetails, locale: LeadLocale = "en"): string {
  return `https://wa.me/${NAP.whatsappNumber}?text=${encodeURIComponent(leadWhatsAppText(details, locale))}`;
}

/**
 * Tell the page a lead was sent. The tracking chat listens for this one event;
 * nothing else (no pixel, no consent logic) lives here.
 */
export function announceLead(form: string): void {
  if (typeof window === "undefined") return;
  try {
    window.dispatchEvent(new CustomEvent("oarc:lead", { detail: { form } }));
  } catch {
    /* very old browsers: never let tracking break a form */
  }
}

/**
 * Try to open WhatsApp in a new tab. Browsers may block this after an async
 * send (and with "noopener" there is no way to tell), so callers always show
 * a button with the same link as well.
 */
export function openWhatsApp(url: string): void {
  if (typeof window === "undefined") return;
  try {
    window.open(url, "_blank", "noopener");
  } catch {
    /* blocked: the visible button is the way through */
  }
}
