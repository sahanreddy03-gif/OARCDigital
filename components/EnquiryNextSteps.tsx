"use client";

import { usePathname } from "next/navigation";
import { SiWhatsapp } from "react-icons/si";
import { CalendarDays } from "lucide-react";
import { bookingUrl, whatsappUrl } from "@/lib/utm";
import { leadWhatsAppText, type LeadDetails, type LeadLocale } from "@/lib/leadHandoff";

type EnquiryNextStepsProps = {
  /** Visitor's first name, if the form asked for it. Used in the WhatsApp text only. */
  name?: string;
  /** What they asked about, e.g. "AI Chatbot" or "Industry Scan". */
  topic?: string;
  /** Everything the visitor typed. When given, WhatsApp opens with all of it written out. */
  details?: LeadDetails;
  /** The send failed: WhatsApp becomes the way to reach us, not an extra. */
  failed?: boolean;
  /** Line shown above the buttons. */
  lead?: string;
  /** "dark" for the site's dark panels, "light" for the pale guide pages. */
  tone?: "dark" | "light";
  locale?: LeadLocale;
  className?: string;
};

const COPY: Record<
  LeadLocale,
  {
    lead: string;
    failedLead: string;
    whatsapp: string;
    alsoWhatsapp: string;
    sendWhatsapp: string;
    book: string;
    shortHi: string;
    shortAbout: string;
    myName: string;
  }
> = {
  en: {
    lead: "Want a faster answer?",
    failedLead: "That did not go through. Send it on WhatsApp instead. Your details are already typed in.",
    whatsapp: "Message us on WhatsApp",
    alsoWhatsapp: "Also send it on WhatsApp",
    sendWhatsapp: "Send it on WhatsApp",
    book: "Book a consultation call",
    shortHi: "Hi OARC Digital, I just sent an enquiry on your website",
    shortAbout: "about",
    myName: "My name is",
  },
  it: {
    lead: "Vuoi una risposta più veloce?",
    failedLead: "L’invio non è riuscito. Mandacelo su WhatsApp: i tuoi dati sono già scritti.",
    whatsapp: "Scrivici su WhatsApp",
    alsoWhatsapp: "Mandalo anche su WhatsApp",
    sendWhatsapp: "Mandalo su WhatsApp",
    book: "Prenota una chiamata di consulenza",
    shortHi: "Ciao OARC Digital, ho appena inviato una richiesta dal vostro sito",
    shortAbout: "su",
    myName: "Mi chiamo",
  },
  mt: {
    lead: "Trid tweġiba aktar malajr?",
    failedLead: "Ma ntbagħatx. Ibagħtu fuq WhatsApp minflok. Id-dettalji tiegħek diġà miktuba.",
    whatsapp: "Iktbilna fuq WhatsApp",
    alsoWhatsapp: "Ibagħtu wkoll fuq WhatsApp",
    sendWhatsapp: "Ibagħtu fuq WhatsApp",
    book: "Ibbukkja telefonata ta' konsultazzjoni",
    shortHi: "Hello OARC Digital, għadni kif bgħatt talba mill-websajt tagħkom",
    shortAbout: "dwar",
    myName: "Jisimni",
  },
};

/**
 * Shown after any form is sent (or fails to send). A sent form is not the end:
 * the visitor can also send the same details on WhatsApp (straight to the
 * owner's phone) or pick a slot on the Cal.com page. If the send failed,
 * WhatsApp is the fallback, with everything they typed already written in.
 */
export default function EnquiryNextSteps({
  name,
  topic,
  details,
  failed = false,
  lead,
  tone = "dark",
  locale = "en",
  className = "",
}: EnquiryNextStepsProps) {
  const pathname = usePathname() ?? "/";
  const c = COPY[locale];
  const firstName = name?.trim().split(/\s+/)[0];
  const message = details
    ? leadWhatsAppText({ topic, ...details }, locale)
    : `${c.shortHi}` +
      (topic ? ` ${c.shortAbout} ${topic}` : "") +
      "." +
      (firstName ? ` ${c.myName} ${firstName}.` : "");

  const waLabel = failed ? c.sendWhatsapp : details ? c.alsoWhatsapp : c.whatsapp;
  const leadText = lead ?? (failed ? c.failedLead : c.lead);

  const leadClass = tone === "dark" ? "text-zinc-300" : "text-[#1a1a1a]";
  const calClass =
    tone === "dark"
      ? "border-white/25 text-white hover:bg-white/10"
      : "border-black/20 text-[#1a1a1a] hover:bg-black/5";

  return (
    <div className={className} data-testid={failed ? "enquiry-fallback" : "enquiry-next-steps"}>
      <p className={`mb-3 text-sm font-medium ${leadClass}`}>{leadText}</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappUrl(pathname, message)}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="link-next-whatsapp"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
        >
          <SiWhatsapp className="h-5 w-5" aria-hidden="true" />
          {waLabel}
        </a>
        <a
          href={bookingUrl(pathname)}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="link-next-booking"
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-semibold transition-colors ${calClass}`}
        >
          <CalendarDays className="h-5 w-5" aria-hidden="true" />
          {c.book}
        </a>
      </div>
    </div>
  );
}
