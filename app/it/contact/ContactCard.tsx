"use client";

// Italian copy of components/contact/ContactCard.tsx.
// Same endpoint, same field names, same look. Only the visible text is Italian,
// plus one hidden field ("language") so the team knows which language the person reads.

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { SiWhatsapp } from "react-icons/si";
import s from "@/components/contact/contact-page.module.css";
import { announceLead, leadWhatsAppUrl, openWhatsApp } from "@/lib/leadHandoff";

type Status = "idle" | "sending" | "sent" | "failed";

export default function ContactCard() {
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    data.set("source", "Contact page");
    data.set("language", "Italian");
    setStatus("sending");

    let ok = false;
    try {
      ok = (await fetch("/api/enquiry", { method: "POST", body: data })).ok;
    } catch {
      /* no connection: handled below */
    }
    if (ok) {
      setStatus("sent");
      announceLead("contact-it");
    } else {
      // Keep what they typed, and hand it to WhatsApp so the enquiry is not lost.
      setStatus("failed");
      openWhatsApp(leadWhatsAppUrl({ email }, "it"));
    }
  }

  const whatsapp = (
    <a className={s.button} href={leadWhatsAppUrl({ email }, "it")} target="_blank" rel="noopener noreferrer" data-testid="link-next-whatsapp">
      <SiWhatsapp aria-hidden="true" size={18} /> Invia su WhatsApp
    </a>
  );

  if (status === "sent") {
    return (
      <div className={s.result} role="status" data-testid="text-form-success">
        <p className={s.resultTitle}>Ricevuto. Ti rispondiamo presto.</p>
        <p className={s.small}>Vuoi una risposta più veloce?</p>
        {whatsapp}
      </div>
    );
  }

  return (
    <form className={s.form} onSubmit={onSubmit} data-testid="form-contact">
      <div className={s.pill}>
        <input
          className={s.input}
          name="email"
          type="email"
          aria-label="La tua email"
          placeholder="La tua email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          data-testid="input-email"
        />
        <button className={s.button} type="submit" disabled={status === "sending"} data-testid="button-submit-contact">
          {status === "sending" ? "Invio…" : "Contattaci"}
        </button>
      </div>
      <div className={s.trap} aria-hidden="true">
        <input name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>
      {status === "failed" && (
        <div className={s.result} role="alert" data-testid="text-form-error">
          <p className={s.small}>L’invio non è riuscito. La tua email è già scritta su WhatsApp, pronta da inviare:</p>
          {whatsapp}
        </div>
      )}
      <p className={s.small}>
        Inviando, accetti la nostra <Link href="/legal/privacy-policy">Informativa sulla privacy</Link>.
      </p>
    </form>
  );
}
