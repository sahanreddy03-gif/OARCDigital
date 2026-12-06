"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import Layout from "@/components/layout/Layout";
import { FLAGSHIP_CSS } from "./flagshipCss";
import { waLink } from "./parts";
import HtmlLang from "@/components/i18n/HtmlLang";
import LangFooter from "@/components/i18n/LangFooter";
import LanguageSwitch from "@/components/i18n/LanguageSwitch";
import type { Locale } from "@/lib/i18n/twins";
import { announceLead } from "@/lib/leadHandoff";

/** Words the WhatsApp box adds itself, per page language. */
const BOX_WORDS = {
  en: { contact: "My phone or email", sent: "Got it. Your details reached our team. Press send in WhatsApp too." },
  it: { contact: "Il mio telefono o email", sent: "Ricevuto. I tuoi dati sono arrivati al team. Premi invio anche su WhatsApp." },
  mt: { contact: "It-telefon jew l-email tiegħi", sent: "Waslitilna. Id-dettalji tiegħek waslu għand it-tim. Agħfas ibgħat fuq WhatsApp ukoll." },
} as const;

/**
 * Wrapper for the flagship service pages. The page content is plain server-rendered
 * markup passed in as children; this adds the shared look and two small behaviours:
 *
 * 1. `<form data-wa="Hi OARC. My business is {x}. ...">` opens WhatsApp with the typed
 *    business name dropped into the message. Without JavaScript the form still works:
 *    it is a normal GET to wa.me with the name as the message.
 * 2. Elements marked `data-rv` fade in when scrolled to. Only elements below the first
 *    screen are ever hidden, so nothing is lost if the script does not run.
 */
export default function FlagshipShell({
  children,
  accent,
  accentSoft,
  navTheme = "light",
  locale,
  langPath,
}: {
  children: ReactNode;
  accent?: string;
  accentSoft?: string;
  /** "dark" when the page opens on a black hero, so the menu is light. */
  navTheme?: "dark" | "light";
  /** Set on a translated page: marks the content language and swaps in the translated footer. */
  locale?: Locale;
  /** The ENGLISH path of this page when it has language twins, for example "/ai". */
  langPath?: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const words = BOX_WORDS[locale ?? "en"];

    const onSubmit = (e: Event) => {
      const form = (e.target as HTMLElement).closest<HTMLFormElement>("form[data-wa]");
      if (!form) return;
      e.preventDefault();
      const input = form.querySelector<HTMLInputElement>("input[name=text]");
      const contactInput = form.querySelector<HTMLInputElement>("input[name=contact]");
      const value = (input?.value ?? "").trim();
      const contact = (contactInput?.value ?? "").trim();
      const contactOk = !contactInput || /@\S+\.\S+/.test(contact) || contact.replace(/\D/g, "").length >= 7;
      input?.classList.toggle("bad", !value);
      contactInput?.classList.toggle("bad", !contactOk);
      if (!value || !contactOk) {
        form.classList.add("bad");
        (!value ? input : contactInput)?.focus();
        return;
      }
      form.classList.remove("bad");
      const base = (form.dataset.wa ?? "{x}").replace("{x}", value);
      const message = contact ? `${base}\n${words.contact}: ${contact}` : base;
      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof w.gtag === "function") {
        w.gtag("event", "generate_lead", { method: "whatsapp", page: window.location.pathname });
      }

      // 1. The details go to the OARC inbox first (same Formspree route as every
      //    other form), so the owner has them even if the visitor never presses
      //    send in WhatsApp. keepalive lets it finish while WhatsApp opens.
      const status = form.querySelector<HTMLElement>(".wok");
      if (contactInput) {
        const formName = `flagship-${form.dataset.testid?.replace(/^form-/, "") ?? "box"}`;
        fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          keepalive: true,
          body: JSON.stringify({
            name: value,
            contact,
            service: `WhatsApp box (${window.location.pathname})`,
            source: window.location.pathname,
            transcript: message,
          }),
        })
          .then((res) => {
            if (!res.ok) return;
            announceLead(formName);
            if (status) {
              status.textContent = words.sent;
              status.hidden = false;
            }
          })
          .catch(() => {
            /* WhatsApp below already carries the same details */
          });
      }

      // 2. WhatsApp opens in the same click (browsers block it after a wait),
      //    with the name and contact already typed.
      window.open(waLink(message), "_blank", "noopener");
    };
    el.addEventListener("submit", onSubmit);

    let io: IntersectionObserver | null = null;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.remove("rv-wait");
            entry.target.classList.add("rv-in");
            io?.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      el.querySelectorAll<HTMLElement>("[data-rv]").forEach((node) => {
        if (node.getBoundingClientRect().top > window.innerHeight * 0.92) {
          node.classList.add("rv-wait");
          io?.observe(node);
        }
      });
    }

    return () => {
      el.removeEventListener("submit", onSubmit);
      io?.disconnect();
    };
  }, [locale]);

  const style = {
    ...(accent ? { "--acc": accent } : {}),
    ...(accentSoft ? { "--acc-soft": accentSoft } : {}),
  } as CSSProperties;

  return (
    <Layout navTheme={navTheme} showFooter={!locale}>
      {locale && <meta httpEquiv="content-language" content={locale} />}
      {locale && <HtmlLang locale={locale} />}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Instrument+Sans:wght@400;500;600;700&display=swap"
      />
      <style dangerouslySetInnerHTML={{ __html: FLAGSHIP_CSS }} />
      <div className="fs" ref={root} style={style} lang={locale}>
        {children}
      </div>
      {locale && langPath && <LangFooter locale={locale} path={langPath} />}
      {!locale && langPath && <LanguageSwitch current="en" path={langPath} />}
    </Layout>
  );
}
