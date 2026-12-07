"use client";

// Maltese copy of components/contact/ContactCard.tsx.
// Same endpoint, same field names, same look. Only the visible text is Maltese,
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
    data.set("language", "Maltese");
    setStatus("sending");

    let ok = false;
    try {
      ok = (await fetch("/api/enquiry", { method: "POST", body: data })).ok;
    } catch {
      /* no connection: handled below */
    }
    if (ok) {
      setStatus("sent");
      announceLead("contact-mt");
    } else {
      // Keep what they typed, and hand it to WhatsApp so the enquiry is not lost.
      setStatus("failed");
      openWhatsApp(leadWhatsAppUrl({ email }, "mt"));
    }
  }

  const whatsapp = (
    <a className={s.button} href={leadWhatsAppUrl({ email }, "mt")} target="_blank" rel="noopener noreferrer" data-testid="link-next-whatsapp">
      <SiWhatsapp aria-hidden="true" size={18} /> Ibgħat fuq WhatsApp
    </a>
  );

  if (status === "sent") {
    return (
      <div className={s.result} role="status" data-testid="text-form-success">
        <p className={s.resultTitle}>Wasal il-messaġġ. Inwieġbuk dalwaqt.</p>
        <p className={s.small}>Trid tweġiba aktar malajr?</p>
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
          aria-label="L-email tiegħek"
          placeholder="L-email tiegħek"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          data-testid="input-email"
        />
        <button className={s.button} type="submit" disabled={status === "sending"} data-testid="button-submit-contact">
          {status === "sending" ? "Qed jintbagħat…" : "Ikkuntattjana"}
        </button>
      </div>
      <div className={s.trap} aria-hidden="true">
        <input name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>
      {status === "failed" && (
        <div className={s.result} role="alert" data-testid="text-form-error">
          <p className={s.small}>Ma ntbagħatx. L-email tiegħek diġà miktuba fuq WhatsApp, lesta biex tibgħatha:</p>
          {whatsapp}
        </div>
      )}
      <p className={s.small}>
        Meta tibgħat, tkun qed taqbel mal-<Link href="/legal/privacy-policy">Politika tal-Privatezza</Link> tagħna.
      </p>
    </form>
  );
}
