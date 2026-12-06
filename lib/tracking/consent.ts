// Cookie consent: one first-party cookie remembers the visitor's choice.
//
// "granted" = Accept (ads + analytics tags may set cookies, the Meta Pixel loads).
// "denied"  = Reject (Google tags stay in cookieless consent mode, no Meta Pixel).
// No cookie = no choice yet: the banner shows and nothing from Meta loads.
//
// The same cookie name is read by the inline Google consent snippet in app/layout.tsx
// (inside the Partytown worker), so keep CONSENT_COOKIE in sync with it.

export const CONSENT_COOKIE = "oarc_consent";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // ask again after ~6 months

export type ConsentChoice = "granted" | "denied";

export function readConsent(): ConsentChoice | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(/(?:^|;\s*)oarc_consent=(granted|denied)/);
  return m ? (m[1] as ConsentChoice) : null;
}

export function writeConsent(choice: ConsentChoice) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${choice}; Max-Age=${MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secure}`;
}

type Gtag = (...args: unknown[]) => void;

/** Google Consent Mode v2 update. On the live site window.gtag is Partytown's forwarder. */
export function updateGoogleConsent(choice: ConsentChoice) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag !== "function") return;
  gtag("consent", "update", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
}
