"use client";

// Italian copy of components/contact/ContactForm.tsx.
// Same endpoint, same field names, same behaviour. Only the visible text is Italian,
// plus one hidden field ("language") so the team knows which language the person wrote in.

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Send } from "lucide-react";
import { NAP } from "@/lib/seo/nap";
import { announceLead, leadWhatsAppUrl, openWhatsApp, type LeadDetails } from "@/lib/leadHandoff";
import EnquiryNextSteps from "./EnquiryNextSteps";

type Status = "idle" | "sending" | "success" | "error";
type ContactFormProps = {
  funnelTheme?: string;
  submitLabel?: string;
  successMessage?: string;
};

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xlgavdlp";

export default function ContactForm({
  funnelTheme,
  submitLabel = "Invia il messaggio",
  successMessage = "Messaggio inviato. Ti rispondiamo entro 24 ore.",
}: ContactFormProps = {}) {
  const [status, setStatus] = useState<Status>("idle");
  const [sentName, setSentName] = useState("");
  const [details, setDetails] = useState<LeadDetails>({});
  const isBlueprintForm = funnelTheme !== undefined;
  const fieldClasses = isBlueprintForm
    ? "bg-white/5 border-white/10 text-white placeholder:text-zinc-600 focus:border-[#c8102e]/60 focus:ring-1 focus:ring-[#c8102e]/30 transition-all"
    : "bg-white/5 border-white/10 text-white placeholder:text-zinc-600 focus:border-[#ff914d]/50 focus:ring-1 focus:ring-[#ff914d]/30 transition-all";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    const typed: LeadDetails = {
      name: String(data.get("name") ?? ""),
      business: String(data.get("company") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
      topic: funnelTheme,
    };
    setDetails(typed);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setSentName(String(data.get("name") ?? ""));
        setStatus("success");
        announceLead("contact-it");
        form.reset();
      } else {
        setStatus("error");
        openWhatsApp(leadWhatsAppUrl(typed, "it"));
      }
    } catch {
      setStatus("error");
      openWhatsApp(leadWhatsAppUrl(typed, "it"));
    }
  }

  return (
    <div className="w-full bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl border border-white/10 p-6 md:p-8 rounded-2xl shadow-2xl relative overflow-hidden">
      <div
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10">
        <form onSubmit={handleSubmit} className="space-y-5" data-testid="form-contact">
          <input type="hidden" name="language" value="Italian" />
          {funnelTheme ? <input type="hidden" name="starting_theme" value={funnelTheme} /> : null}
          {funnelTheme ? (
            <div className="border border-[#c8102e]/35 bg-[#c8102e]/10 px-4 py-3 text-sm text-[#f2efe9]">
              <span className="block font-mono text-[10px] uppercase tracking-[.16em] text-[#f2efe9]/50">Punto di partenza</span>
              <span className="mt-1 block font-semibold">{funnelTheme}</span>
            </div>
          ) : null}
          <div className="space-y-1.5">
            <label htmlFor="contact-name" className="text-sm font-medium text-zinc-300">
              Il tuo nome *
            </label>
            <Input
              id="contact-name"
              name="name"
              type="text"
              required
              placeholder="Maria Rossi"
              autoComplete="name"
              disabled={status === "sending"}
              data-testid="input-name"
              className={fieldClasses}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-email" className="text-sm font-medium text-zinc-300">
              La tua email *
            </label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder="maria@azienda.it"
              autoComplete="email"
              disabled={status === "sending"}
              data-testid="input-email"
              className={fieldClasses}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-company" className="text-sm font-medium text-zinc-300">
              Azienda <span className="text-zinc-500 font-normal">(facoltativo)</span>
            </label>
            <Input
              id="contact-company"
              name="company"
              type="text"
              placeholder="Rossi S.r.l."
              autoComplete="organization"
              disabled={status === "sending"}
              data-testid="input-company"
              className={fieldClasses}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="text-sm font-medium text-zinc-300">
              Raccontaci il tuo progetto *
            </label>
            <Textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              minLength={10}
              placeholder="Cosa vuoi costruire, sistemare o far crescere?"
              disabled={status === "sending"}
              data-testid="input-message"
              className={`min-h-[120px] resize-none ${fieldClasses}`}
            />
          </div>

          <Button
            type="submit"
            disabled={status === "sending"}
            data-testid="button-submit-contact"
            className={isBlueprintForm
              ? "w-full bg-[#c8102e] text-[#f2efe9] font-bold py-6 rounded-xl shadow-lg shadow-[#c8102e]/20 hover:bg-[#a70d26] transition-colors"
              : "w-full bg-gradient-to-r from-[#ff914d] to-orange-500 text-black font-bold py-6 rounded-xl shadow-lg shadow-[#ff914d]/20"}
          >
            <span className="flex items-center justify-center gap-2">
              {status === "sending" ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Invio in corso...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  {submitLabel}
                </>
              )}
            </span>
          </Button>

          {status === "success" && (
            <div className="rounded-xl border border-green-400/25 bg-green-400/5 p-4">
              <p
                role="status"
                data-testid="text-form-success"
                className="text-green-400 text-center text-sm font-medium"
              >
                {successMessage}
              </p>
              <EnquiryNextSteps
                name={sentName}
                topic={funnelTheme}
                details={details}
                lead="Vuoi una risposta più veloce? Scegli:"
                className="mt-4 text-center"
              />
            </div>
          )}
          {status === "error" && (
            <div role="alert" data-testid="text-form-error" className="rounded-xl border border-amber-400/30 bg-amber-400/5 p-4">
              <EnquiryNextSteps name={sentName} topic={funnelTheme} details={details} failed className="text-center" />
              <p className="mt-3 text-center text-xs text-zinc-400">Qualcosa è andato storto. Scrivici a {NAP.email}</p>
            </div>
          )}

          <p className="text-xs text-center text-zinc-500">
            Inviando questo modulo accetti la nostra Informativa sulla privacy.
          </p>
        </form>
      </div>
    </div>
  );
}
