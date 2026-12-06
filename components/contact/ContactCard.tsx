"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { SiWhatsapp } from "react-icons/si";
import { bookingUrl } from "@/lib/utm";
import { announceLead, leadWhatsAppUrl, openWhatsApp, type LeadDetails } from "@/lib/leadHandoff";
import s from "./contact-page.module.css";

type Status = "idle" | "sending" | "sent" | "failed";

const FIELDS = [
  { id: "name", label: "Your name", type: "text", placeholder: "Enter your full name", autoComplete: "name", required: true },
  { id: "email", label: "Email", type: "email", placeholder: "Enter your email", autoComplete: "email", required: true },
  { id: "phone", label: "Phone or WhatsApp", type: "tel", placeholder: "Enter your number", autoComplete: "tel", required: false },
  { id: "company", label: "Business name", type: "text", placeholder: "Your business", autoComplete: "organization", required: false },
] as const;

/** The enquiry card on /contact: four short fields, one message box, one button. */
export default function ContactCard() {
  const [status, setStatus] = useState<Status>("idle");
  const [details, setDetails] = useState<LeadDetails>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const typed: LeadDetails = {
      name: get("name"),
      business: get("company"),
      phone: get("phone"),
      email: get("email"),
      message: get("message"),
    };
    data.set("source", "Contact page");
    setDetails(typed);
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
      openWhatsApp(leadWhatsAppUrl(typed));
    }
  }

  const whatsapp = (label: string) => (
    <a className={s.button} href={leadWhatsAppUrl(details)} target="_blank" rel="noopener noreferrer" data-testid="link-next-whatsapp">
      <SiWhatsapp aria-hidden="true" size={20} /> {label}
    </a>
  );

  if (status === "sent") {
    return (
      <div className={s.card} role="status" data-testid="text-form-success">
        <h2 className={s.cardTitle}>
          <span className={s.serif}>Got it.</span> We’ll reply soon.
        </h2>
        <p className={s.lead}>Want a faster answer? Send the same message on WhatsApp.</p>
        <div className={s.actions}>
          {whatsapp("Send on WhatsApp")}
          <a className={s.ghost} href={bookingUrl("/contact")} target="_blank" rel="noopener noreferrer">
            Book a 20-minute call
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={s.card}>
      <h2 className={s.cardTitle}>
        <span className={s.serif}>Talk</span> with our experts
      </h2>
      <form onSubmit={onSubmit} data-testid="form-contact">
        <div className={s.fields}>
          {FIELDS.map((f) => (
            <div key={f.id}>
              <label className={s.label} htmlFor={`contact-${f.id}`}>
                {f.label}
                {f.required ? "" : " (optional)"}
              </label>
              <input
                className={s.input}
                id={`contact-${f.id}`}
                name={f.id}
                type={f.type}
                placeholder={f.placeholder}
                autoComplete={f.autoComplete}
                required={f.required}
                data-testid={`input-${f.id}`}
              />
            </div>
          ))}
          <div className={s.wide}>
            <label className={s.label} htmlFor="contact-message">
              What do you need? (optional)
            </label>
            <textarea
              className={s.input}
              id="contact-message"
              name="message"
              rows={3}
              placeholder="A website, more customers, an AI assistant…"
              data-testid="input-message"
            />
          </div>
          <div className={s.trap} aria-hidden="true">
            <input name="_gotcha" tabIndex={-1} autoComplete="off" />
          </div>
          <div className={s.wide}>
            <button className={s.button} type="submit" disabled={status === "sending"} data-testid="button-submit-contact">
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            {status === "failed" && (
              <div role="alert" data-testid="text-form-error">
                <p className={s.small}>That did not send. Your details are typed into WhatsApp, ready to go:</p>
                <div className={s.actions}>{whatsapp("Send on WhatsApp")}</div>
              </div>
            )}
            <p className={s.small}>
              By sending this, you agree to our <Link href="/legal/privacy-policy">Privacy Policy</Link>. OARC Digital is
              registered in Malta and follows GDPR.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
