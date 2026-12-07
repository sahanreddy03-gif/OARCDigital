// Meta Pixel ("OARC Digital – Pixel"). Loaded ONLY after the visitor clicks Accept
// (see components/consent/ConsentManager.tsx). Never add a second pixel ID here.
//
// Every event carries an eventID. A Lead uses the one its server copy was sent with
// (lib/meta-capi.ts), so Meta matches the two and counts them once.

export const META_PIXEL_ID = "1572612910849083";
export const LEAD_ID_COOKIE = "oarc_lead_id";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Fbq;
  loaded: boolean;
  version: string;
  disablePushState?: boolean;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

export function newEventId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

/** Meta's standard base code, written out so nothing runs until it is called. */
export function loadMetaPixel() {
  if (window.fbq) {
    // Loaded earlier in this visit, then the visitor rejected and accepted again.
    window.fbq("consent", "grant");
    return;
  }
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  // We send PageView ourselves on every route change (with an eventID). Without this,
  // fbevents.js also auto-tracks history changes and its own PageView (no eventID) wins.
  fbq.disablePushState = true;
  window.fbq = fbq;
  if (!window._fbq) window._fbq = fbq;

  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);

  fbq("init", META_PIXEL_ID);
}

/** Stop sending for the rest of this visit when the visitor changes Accept to Reject. */
export function revokeMetaPixel() {
  window.fbq?.("consent", "revoke");
}

// trackSingle (not "track"): sends only to our pixel, and fbevents.js otherwise drops a
// second plain "track PageView" after a client-side route change (measured locally).
export function trackMeta(event: string, params: Record<string, unknown> = {}, eventID = newEventId()) {
  if (!window.fbq) return;
  window.fbq("trackSingle", META_PIXEL_ID, event, params, { eventID });
}

/** Our own event names (GetMyPlan): same rules as trackMeta. */
export function trackMetaCustom(event: string, params: Record<string, unknown> = {}, eventID = newEventId()) {
  if (!window.fbq) return;
  window.fbq("trackSingleCustom", META_PIXEL_ID, event, params, { eventID });
}

/** The id the server gave this Lead, used once. None when the server did not send it. */
export function takeLeadId(): string | undefined {
  const id = document.cookie.match(/(?:^|;\s*)oarc_lead_id=([\w-]+)/)?.[1];
  if (id) document.cookie = `${LEAD_ID_COOKIE}=; Max-Age=0; Path=/`;
  return id;
}
