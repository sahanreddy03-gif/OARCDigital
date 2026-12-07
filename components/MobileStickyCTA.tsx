"use client";

import { usePathname } from "next/navigation";
import { SiWhatsapp } from "react-icons/si";
import { whatsappUrl } from "@/lib/utm";

/**
 * The round WhatsApp button, bottom left on every page.
 * Plain CSS on purpose: this sits outside <Providers> in app/layout.tsx, where
 * framer-motion's `m` has no features loaded, so a fade-in never ran and the
 * button stayed invisible.
 */
export default function MobileStickyCTA() {
  const pathname = usePathname() ?? "/";
  // The same page in Italian or Maltese follows the same rules.
  const page = pathname.replace(/^\/(it|mt)(?=\/|$)/, "");
  // The offer page and the Contact page draw their own WhatsApp buttons, and /pdf pages are for printing.
  if (page.startsWith("/aeo/digital-marketing-agency-malta") || page === "/contact" || page.startsWith("/pdf")) return null;
  // These pages keep a bar along the bottom, so the button sits above it.
  const aboveBar = page.startsWith("/h360") || page.startsWith("/ai/");
  // Pricing shows its own "Chat with us" button on bigger screens.
  const phonesOnly = page === "/pricing";

  return (
    <a
      href={whatsappUrl(pathname)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      data-testid="link-mobile-whatsapp"
      data-lifted={page.startsWith("/ai/") || undefined}
      className={`fixed ${aboveBar ? "bottom-28" : "bottom-6"} left-6 z-[9997] flex ${phonesOnly ? "sm:hidden " : ""}h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-emerald-600 shadow-2xl transition-transform hover:scale-105`}
    >
      <SiWhatsapp className="h-7 w-7 text-white" aria-hidden="true" />
    </a>
  );
}
