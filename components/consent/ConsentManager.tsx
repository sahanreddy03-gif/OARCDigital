"use client";

// Cookie banner + everything that may only run after consent.
//
// - Renders nothing on the server and shows a small, quiet card only after the browser is
//   idle: it never delays the first screen and never shifts the layout (position: fixed).
//   It floats ABOVE any fixed bar or button at the bottom of the screen (offer page
//   WhatsApp/Call bar, MobileStickyCTA, chat buttons) so it never covers them.
// - Accept: Google Consent Mode -> granted, Meta Pixel loads (PageView + page events).
// - Reject: Google stays denied, nothing from Meta ever loads.
// - Any element with data-cookie-settings (footer "Cookie settings") reopens the banner.
// - Contact clicks (WhatsApp / call / Instagram DM) are caught by ONE delegated listener,
//   and form leads arrive as the window event "oarc:lead" ({ detail: { form } }).

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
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
    text: "We use cookies for ads measurement.",
    policy: "Cookie policy",
    accept: "Accept",
    reject: "Reject",
  },
  it: {
    label: "Scelta dei cookie",
    text: "Usiamo i cookie per misurare gli annunci.",
    policy: "Cookie policy",
    accept: "Accetta",
    reject: "Rifiuta",
  },
  mt: {
    label: "L-għażla tal-cookies",
    text: "Nużaw il-cookies biex inkejlu r-reklami.",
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
  const [lift, setLift] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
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

  // Keep the card above anything fixed at the bottom of the screen in its column
  // (sticky WhatsApp/Call bars, floating WhatsApp/chat buttons). Re-checked on scroll,
  // resize and once a second while the card is open, because some of those appear late
  // (the chat button fades in ~2s after load, the WhatsApp button after scrolling).
  useLayoutEffect(() => {
    if (!open) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const card = cardRef.current;
      if (!card) return;
      const vh = window.innerHeight;
      const r = card.getBoundingClientRect();
      const seen = new Set<Element>();
      let top = vh;
      for (let x = r.left + 4; x <= r.right - 4; x += Math.max(24, (r.width - 8) / 8)) {
        for (let y = vh - 2; y > vh - 160; y -= 18) {
          for (const el of document.elementsFromPoint(x, y)) {
            if (card.contains(el) || seen.has(el)) continue;
            seen.add(el);
            let n: Element | null = el;
            while (n && n !== document.body) {
              if (getComputedStyle(n).position === "fixed") {
                const box = n.getBoundingClientRect();
                // Only small things pinned to the bottom, not headers or full-screen layers.
                if (box.height > 0 && box.height < 200 && box.bottom >= vh - 140 && box.top > vh / 2) top = Math.min(top, box.top);
                break;
              }
              n = n.parentElement;
            }
          }
        }
      }
      setLift(top < vh ? Math.ceil(vh - top) : 0);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    const poll = setInterval(schedule, 1000);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      clearInterval(poll);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [open, pathname]);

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
    "h-8 flex-1 rounded-full border border-zinc-300 bg-white px-3 text-[13px] font-medium text-zinc-900 hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-zinc-900";

  // Small, quiet card: bottom-left, no overlay, no animation. `lift` moves it above any
  // bottom bar/button so it never covers WhatsApp, Call, prices or headlines.
  return (
    <div
      ref={cardRef}
      role="dialog"
      aria-modal="false"
      aria-label={t.label}
      data-testid="cookie-banner"
      lang={locale}
      className="fixed left-3 right-3 z-[10000] rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-zinc-700 shadow-[0_4px_16px_rgba(0,0,0,0.08)] sm:left-5 sm:right-auto sm:w-[340px]"
      style={{ bottom: `calc(env(safe-area-inset-bottom, 0px) + ${12 + lift}px)` }}
    >
      <p className="m-0 text-[13px] leading-snug">
        {t.text}{" "}
        <a href="/legal/cookie-policy" hrefLang="en" className="whitespace-nowrap text-zinc-900 underline underline-offset-2">
          {t.policy}
        </a>
      </p>
      <div className="mt-2 flex gap-2">
        <button type="button" className={btn} onClick={() => choose("denied")} data-testid="button-cookie-reject">
          {t.reject}
        </button>
        <button type="button" className={btn} onClick={() => choose("granted")} data-testid="button-cookie-accept">
          {t.accept}
        </button>
      </div>
    </div>
  );
}
