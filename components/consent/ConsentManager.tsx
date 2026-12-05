"use client";

// Cookie banner + everything that may only run after consent.
//
// - Renders nothing on the server and shows the banner only after the browser is idle,
//   so it never delays the first screen and never shifts the layout (it is position: fixed).
// - Accept: Google Consent Mode -> granted, Meta Pixel loads (PageView + page events).
// - Reject: Google stays denied, nothing from Meta ever loads.
// - Any element with data-cookie-settings (footer "Cookie settings") reopens the banner.
// - Contact clicks (WhatsApp / call / Instagram DM) are caught by ONE delegated listener,
//   and form leads arrive as the window event "oarc:lead" ({ detail: { form } }).

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  readConsent,
  writeConsent,
  updateGoogleConsent,
  type ConsentChoice,
} from "@/lib/tracking/consent";
import { loadMetaPixel, revokeMetaPixel, trackMeta } from "@/lib/tracking/metaPixel";

const OFFER_PAGE = /^\/(?:it\/|mt\/)?aeo\/digital-marketing-agency-malta\/?$/;

const COPY = {
  en: {
    label: "Cookie choice",
    text: "We use cookies to see which ads bring you here and to improve this site.",
    policy: "Cookie policy",
    accept: "Accept",
    reject: "Reject",
  },
  it: {
    label: "Scelta dei cookie",
    text: "Usiamo i cookie per capire quali annunci ti portano qui e per migliorare il sito.",
    policy: "Cookie policy",
    accept: "Accetta",
    reject: "Rifiuta",
  },
  mt: {
    label: "L-għażla tal-cookies",
    text: "Nużaw il-cookies biex naraw liema reklami jġibuk hawn u biex intejbu din il-websajt.",
    policy: "Il-policy tal-cookies",
    accept: "Aċċetta",
    reject: "Irrifjuta",
  },
} as const;

function contactChannel(href: string): string | null {
  const h = href.toLowerCase();
  if (h.startsWith("tel:")) return "call";
  if (h.includes("wa.me/") || h.includes("api.whatsapp.com") || h.includes("whatsapp.com/send")) return "whatsapp";
  if (h.includes("ig.me/") || h.includes("instagram.com/direct")) return "instagram";
  return null;
}

function pageEvents(pathname: string) {
  trackMeta("PageView");
  if (OFFER_PAGE.test(pathname)) trackMeta("ViewContent", { content_name: "500 offer page" });
}

export default function ConsentManager() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const consent = useRef<ConsentChoice | null>(null);
  const lastTrackedPath = useRef<string | null>(null);

  const locale = pathname.startsWith("/it/") || pathname === "/it" ? "it" : pathname.startsWith("/mt/") || pathname === "/mt" ? "mt" : "en";
  const t = COPY[locale];

  // First visit: read the stored choice once the page is idle.
  useEffect(() => {
    const stored = readConsent();
    consent.current = stored;
    if (stored === "granted") {
      loadMetaPixel();
      return;
    }
    if (stored === "denied") return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(() => setOpen(true), { timeout: 2500 });
    else setTimeout(() => setOpen(true), 1200);
  }, []);

  // One PageView (and ViewContent on the offer page) per page, only after Accept.
  useEffect(() => {
    if (consent.current !== "granted") return;
    if (lastTrackedPath.current === pathname) return;
    lastTrackedPath.current = pathname;
    pageEvents(pathname);
  }, [pathname]);

  // Contact clicks, form leads and "Cookie settings": one set of global listeners.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target || typeof target.closest !== "function") return;
      if (target.closest("[data-cookie-settings]")) {
        e.preventDefault();
        setOpen(true);
        return;
      }
      if (consent.current !== "granted") return;
      const a = target.closest("a[href]");
      if (!a) return;
      const channel = contactChannel(a.getAttribute("href") || "");
      if (channel) trackMeta("Contact", { content_name: channel });
    };
    const onLead = (e: Event) => {
      if (consent.current !== "granted") return;
      const form = (e as CustomEvent<{ form?: unknown }>).detail?.form;
      trackMeta("Lead", { content_name: typeof form === "string" && form ? form : "form" });
    };
    const onOpen = () => setOpen(true);
    document.addEventListener("click", onClick, true);
    window.addEventListener("oarc:lead", onLead);
    window.addEventListener("oarc:cookie-settings", onOpen);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("oarc:lead", onLead);
      window.removeEventListener("oarc:cookie-settings", onOpen);
    };
  }, []);

  const choose = useCallback(
    (choice: ConsentChoice) => {
      const before = consent.current;
      consent.current = choice;
      writeConsent(choice);
      updateGoogleConsent(choice);
      setOpen(false);
      if (choice === "granted" && before !== "granted") {
        loadMetaPixel();
        lastTrackedPath.current = pathname;
        pageEvents(pathname);
      }
      if (choice === "denied" && before === "granted") revokeMetaPixel();
    },
    [pathname],
  );

  if (!open) return null;

  const btn =
    "min-h-[40px] flex-1 rounded-full bg-white px-5 text-[14px] font-semibold text-black transition-colors hover:bg-zinc-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-[120px] sm:flex-none";

  // A slim bar along the bottom edge: below the first-screen calls to action on desktop
  // (one line) and as short as possible on phones.
  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label={t.label}
      data-testid="cookie-banner"
      lang={locale}
      className="fixed inset-x-0 bottom-0 z-[10000] border-t border-white/10 bg-zinc-950/95 text-white shadow-[0_-8px_30px_rgba(0,0,0,0.25)] backdrop-blur"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2.5 px-4 py-3 sm:flex-row sm:items-center sm:gap-6 sm:px-6">
        <p className="m-0 flex-1 text-[13px] leading-snug text-zinc-300 sm:text-[14px]">
          {t.text}{" "}
          <a href="/legal/cookie-policy" hrefLang="en" className="whitespace-nowrap text-white underline underline-offset-2">
            {t.policy}
          </a>
        </p>
        <div className="flex gap-2">
          <button type="button" className={btn} onClick={() => choose("denied")} data-testid="button-cookie-reject">
            {t.reject}
          </button>
          <button type="button" className={btn} onClick={() => choose("granted")} data-testid="button-cookie-accept">
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
