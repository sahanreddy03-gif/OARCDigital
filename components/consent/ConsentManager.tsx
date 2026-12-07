"use client";

// Cookie banner + everything that may only run after consent.
//
// - Renders nothing on the server. Only visitors from a Meta ad (fbclid or
//   utm_source=meta/facebook/instagram, remembered for the visit) see a small, quiet card,
//   and only after they scroll or after 8 seconds: the first screen is never disturbed,
//   never delayed and never shifted (position: fixed). Nobody else sees it or is tracked.
//   It floats ABOVE any fixed bar or button at the bottom of the screen (offer page
//   WhatsApp/Call bar, MobileStickyCTA, chat buttons) so it never covers them.
// - Accept: Google Consent Mode -> granted, Meta Pixel loads (PageView + page events).
// - Reject: Google stays denied, nothing from Meta ever loads.
// - Any element with data-cookie-settings (footer "Cookie settings") reopens the banner.
// - Contact clicks (WhatsApp / call / Instagram DM) and "Get my plan" buttons
//   ([data-get-my-plan]) are caught by ONE delegated listener, and form leads arrive as the
//   window event "oarc:lead" ({ detail: { form } }).

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  readConsent,
  writeConsent,
  updateGoogleConsent,
  type ConsentChoice,
} from "@/lib/tracking/consent";
import { loadMetaPixel, revokeMetaPixel, takeLeadId, trackMeta, trackMetaCustom } from "@/lib/tracking/metaPixel";

const OFFER_PAGE = /^\/(?:it\/|mt\/)?aeo\/digital-marketing-agency-malta\/?$/;

const COPY = {
  en: {
    label: "Cookie choice",
    text: "Cookies for ads.",
    policy: "Policy",
    accept: "Accept",
    reject: "Reject",
  },
  it: {
    label: "Scelta dei cookie",
    text: "Cookie per gli annunci.",
    policy: "Info",
    accept: "Accetta",
    reject: "Rifiuta",
  },
  mt: {
    label: "L-għażla tal-cookies",
    text: "Cookies għar-reklami.",
    policy: "Policy",
    accept: "Aċċetta",
    reject: "Irrifjuta",
  },
} as const;

function contactChannel(href: string): string | null {
  const h = href.toLowerCase();
  if (h.startsWith("tel:")) return "call";
  if (h.includes("wa.me/") || h.includes("api.whatsapp.com") || h.includes("whatsapp.com/send")) return "whatsapp";
  if (h.includes("ig.me/") || h.includes("instagram.com/direct") || h.includes("instagram.com/oarcdigital")) return "instagram";
  return null;
}

const AD_VISIT_KEY = "oarc_ad_visit";
const META_SOURCES = /^(?:meta|facebook|fb|instagram|ig)$/i;

/** True if this visit started from a Meta ad (fbclid or utm_source=meta/facebook/instagram). */
function isAdVisit(): boolean {
  let remembered = false;
  try {
    remembered = sessionStorage.getItem(AD_VISIT_KEY) === "1";
  } catch {
    // Storage blocked: fall back to the current URL only.
  }
  if (remembered) return true;
  const q = new URLSearchParams(window.location.search);
  const fromAd = q.has("fbclid") || META_SOURCES.test(q.get("utm_source") || "");
  if (fromAd) {
    try {
      sessionStorage.setItem(AD_VISIT_KEY, "1");
    } catch {
      // ignore
    }
  }
  return fromAd;
}

function pageEvents(pathname: string) {
  trackMeta("PageView");
  if (OFFER_PAGE.test(pathname)) trackMeta("ViewContent", { content_name: "500 offer page" });
}

export default function ConsentManager() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  // Where the card sits: px above the bottom edge, and its left/right edges. `aside` hides it
  // for as long as it would sit on a "Get my plan" button.
  const [place, setPlace] = useState<{ bottom: number; left: number; right: number; aside: boolean } | null>(null);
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
    // Owner rule (option 3): only visitors who came from a Meta ad ever see the card.
    // Everyone else gets no card and no tracking (they can still opt in via the footer
    // "Cookie settings"). The ad signal is remembered for the visit, so the card still
    // shows after the visitor clicks to another page and the fbclid/utm is gone.
    if (!isAdVisit()) return;
    // Owner rule: never disturb the first screen. The card appears only after the visitor
    // scrolls, or after 8 seconds, whichever comes first. Nothing is tracked before a
    // choice anyway, so waiting loses no data.
    let shown = false;
    const show = () => {
      if (shown) return;
      shown = true;
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
      // Already chose via the footer "Cookie settings" in the meantime: stay hidden.
      if (!readConsent()) setOpen(true);
    };
    const onScroll = () => {
      if (window.scrollY > 40) show();
    };
    const timer = setTimeout(show, 8000);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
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
      // Enter in the last form also arrives here, as one click on its button.
      if (target.closest("[data-get-my-plan]")) {
        trackMetaCustom("GetMyPlan", { content_name: "500 offer page" });
        return;
      }
      const a = target.closest("a[href]");
      if (!a) return;
      const channel = contactChannel(a.getAttribute("href") || "");
      if (channel) trackMeta("Contact", { content_name: channel });
    };
    const onLead = (e: Event) => {
      if (consent.current !== "granted") return;
      const form = (e as CustomEvent<{ form?: unknown }>).detail?.form;
      trackMeta("Lead", { content_name: typeof form === "string" && form ? form : "form" }, takeLeadId());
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

  // Keep the card clear of anything fixed at the bottom of the screen:
  // - full-width bars (offer page WhatsApp/Call bar): the card sits just above them;
  // - small floating buttons (WhatsApp bubble, ARC chat): the card gets narrower beside
  //   them instead of climbing up into the page (so it never lands on prices or buttons).
  // Re-checked on scroll, resize and once a second while open: some appear late.
  useLayoutEffect(() => {
    if (!open) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const card = cardRef.current;
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const desktop = vw >= 640;
      const seen = new Set<Element>();
      const fixed = new Set<Element>();
      for (let x = 4; x < vw; x += 24) {
        for (let y = vh - 2; y > vh - 220; y -= 18) {
          for (const el of document.elementsFromPoint(x, y)) {
            if ((card && card.contains(el)) || seen.has(el)) continue;
            seen.add(el);
            let n: Element | null = el;
            while (n && n !== document.body) {
              if (getComputedStyle(n).position === "fixed") {
                if (!card || !card.contains(n)) fixed.add(n);
                break;
              }
              n = n.parentElement;
            }
          }
        }
      }
      let barTop = vh;
      const floaters: DOMRect[] = [];
      fixed.forEach((n) => {
        const b = n.getBoundingClientRect();
        // Only small things pinned to the bottom half, not headers or full-screen layers.
        if (b.height <= 0 || b.height >= 200 || b.top <= vh / 2) return;
        if (b.width >= vw * 0.75) barTop = Math.min(barTop, b.top);
        else floaters.push(b);
      });
      const bottom = 8 + (vh - barTop);
      let left = desktop ? 20 : 12;
      let right = desktop ? left + 340 : vw - 12;
      const band = barTop - 8 - 60; // roughly where the card will be
      for (const b of floaters) {
        if (b.bottom < band || b.top > barTop || b.right <= left || b.left >= right) continue;
        if (b.left + b.width / 2 < vw / 2) {
          const l = b.right + 8;
          if ((desktop ? 340 : right - l) >= 240) {
            if (desktop) right = l + 340;
            left = l;
          }
        } else if (b.left - 8 - left >= 240) {
          right = b.left - 8;
        }
      }
      const inset = vw - right;
      // The card's box, with 8px of air, against every "Get my plan" button on screen.
      const cardBottom = vh - bottom + 8;
      const cardTop = vh - bottom - (card?.offsetHeight ?? 0) - 8;
      const aside = Array.from(document.querySelectorAll("[data-get-my-plan]")).some((el) => {
        const b = el.getBoundingClientRect();
        return b.width > 0 && b.top < cardBottom && b.bottom > cardTop && b.left < right + 8 && b.right > left - 8;
      });
      setPlace((p) =>
        p && p.bottom === bottom && p.left === left && p.right === inset && p.aside === aside
          ? p
          : { bottom, left, right: inset, aside },
      );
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
    "h-7 w-[66px] flex-none rounded-full border border-zinc-300 bg-white px-2 text-[12.5px] font-medium text-zinc-900 hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-zinc-900";

  // Small, quiet card: bottom-left, no overlay, no animation. `place` keeps it clear of
  // bottom bars/buttons so it never covers WhatsApp, Call, prices or headlines.
  return (
    <div
      ref={cardRef}
      role="dialog"
      aria-modal="false"
      aria-label={t.label}
      data-testid="cookie-banner"
      lang={locale}
      className="fixed left-3 right-3 z-[10000] rounded-xl border border-zinc-200 bg-white px-3 py-2 text-zinc-700 shadow-[0_4px_16px_rgba(0,0,0,0.08)] sm:left-5 sm:right-auto sm:w-[340px]"
      style={
        place
          ? {
              bottom: `calc(env(safe-area-inset-bottom, 0px) + ${place.bottom}px)`,
              left: place.left,
              right: place.right,
              width: "auto",
              visibility: place.aside ? "hidden" : undefined,
            }
          : { bottom: "calc(env(safe-area-inset-bottom, 0px) + 8px)" }
      }
    >
      {/* Offer page: while a sheet (details form, team drawer) is open, stay off its fields. */}
      <style
        dangerouslySetInnerHTML={{
          __html: "html:has(.veil:not([hidden])) [data-testid=cookie-banner]{display:none}",
        }}
      />
      <div className="flex items-center gap-2">
        <p className="m-0 min-w-0 flex-1 text-[12.5px] leading-tight">
          {t.text}{" "}
          <a href="/legal/cookie-policy" hrefLang="en" className="whitespace-nowrap text-zinc-900 underline underline-offset-2">
            {t.policy}
          </a>
        </p>
        <div className="flex flex-none gap-1.5">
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
