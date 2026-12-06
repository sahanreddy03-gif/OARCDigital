"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { SiWhatsapp } from "react-icons/si";
import { announceLead, leadWhatsAppUrl, openWhatsApp } from "@/lib/leadHandoff";
import s from "./contact-page.module.css";

type Status = "idle" | "sending" | "sent" | "failed";

/** The enquiry form on /contact: one email box, one button. */
export default function ContactCard() {
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    data.set("source", "Contact page");
    setStatus("sending");

    let ok = false;
    try {
      ok = (await fetch("/api/enquiry", { method: "POST", body: data })).ok;
    } catch {
      /* no connection: handled below */
    }
    if (ok) {
      setStatus("sent");
      announceLead("contact");
    } else {
      // Keep what they typed, and hand it to WhatsApp so the enquiry is not lost.
      setStatus("failed");
      openWhatsApp(leadWhatsAppUrl({ email }));
    }
  }

  const whatsapp = (
    <a className={s.button} href={leadWhatsAppUrl({ email })} target="_blank" rel="noopener noreferrer" data-testid="link-next-whatsapp">
      <SiWhatsapp aria-hidden="true" size={18} /> Send on WhatsApp
    </a>
  );

  if (status === "sent") {
    return (
      <div className={s.result} role="status" data-testid="text-form-success">
        <p className={s.resultTitle}>Got it. We’ll reply soon.</p>
        <p className={s.small}>Want a faster answer?</p>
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
          aria-label="Your email"
          placeholder="Your email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          data-testid="input-email"
        />
        <button className={s.button} type="submit" disabled={status === "sending"} data-testid="button-submit-contact">
          {status === "sending" ? "Sending…" : "Get in touch"}
        </button>
      </div>
      <div className={s.trap} aria-hidden="true">
        <input name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>
      {status === "failed" && (
        <div className={s.result} role="alert" data-testid="text-form-error">
          <p className={s.small}>That did not send. Your email is typed into WhatsApp, ready to go:</p>
          {whatsapp}
        </div>
      )}
      <p className={s.small}>
        By sending, you agree to our <Link href="/legal/privacy-policy">Privacy Policy</Link>.
      </p>
    </form>
  );
}
