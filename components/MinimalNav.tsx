"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import menu from "./menu.module.css";

/* ─────────────────────────────────────────────────────────────────────────
   MinimalNav — one static corner mark; panel opens on demand only.
   Zero idle cost: no scroll listeners, no framer-motion, no idle animation.
   Panel mounts only when open.
   ───────────────────────────────────────────────────────────────────────── */

/* The menu, in the owner's order: short and simple. */
const PRIMARY = [
  { href: "/",          label: "Home" },
  { href: "/services",  label: "Services" },
  { href: "/creative",  label: "Creative" },
  { href: "/ai",        label: "AI by Industry" },
  { href: "/ai-agents", label: "AI Agents" },
  { href: "/contact",   label: "Contact" },
];

const SECONDARY = [
  { href: "/why-us",    label: "Why Us" },
  { href: "/why-oarc",  label: "Why OARC" },
  { href: "/about",     label: "About" },
  { href: "/h360",      label: "H360" },
  { href: "/tools",     label: "Tools" },
];

const menuTestId = (label: string) => `link-menu-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

export default function MinimalNav({
  theme = "dark",
  showMobileTrigger = false,
  showLogo = true,
}: {
  theme?: "dark" | "light";
  showMobileTrigger?: boolean;
  /** Top-left OARC logo linking home. Off only on pages that draw their own logo. */
  showLogo?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); return; }
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last  = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (e.shiftKey) {
          if (active === first || !panelRef.current.contains(active)) { e.preventDefault(); last.focus(); }
        } else if (active === last || !panelRef.current.contains(active)) {
          e.preventDefault(); first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    /* The menu is the active modal: background utilities must not sit above it. */
    document.documentElement.dataset.oarcMenuOpen = "true";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      delete document.documentElement.dataset.oarcMenuOpen;
      triggerRef.current?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);
  const isLight = theme === "light";

  return (
    <>
      {/* ── Logo — top-left, links home, scrolls away with page like the trigger.
            Same phone rule as the trigger: pages that hide the trigger on phones
            (e.g. /lp) leave no room at the top, so the logo is hidden there too. ── */}
      {showLogo && (
        <div
          className={`absolute top-0 left-0 z-50 ${showMobileTrigger ? "block" : "hidden md:block"}`}
          style={{
            paddingTop: "max(16px, env(safe-area-inset-top))",
            paddingLeft: "max(18px, env(safe-area-inset-left))",
          }}
        >
          <Link
            href="/"
            aria-label="OARC Digital home"
            data-testid="link-header-logo"
            className={`flex h-10 items-center gap-2 ${isLight ? "text-zinc-900" : "text-white"}`}
          >
            <img
              src="/oarc-logo-mark.webp"
              alt=""
              aria-hidden="true"
              width={28}
              height={28}
              decoding="async"
              className="h-7 w-7"
            />
            <span className="flex flex-col leading-none" style={{ fontFamily: "var(--font-heatrobox, sans-serif)" }}>
              <span className="text-[15px] tracking-[0.2em]">OARC</span>
              <span className={`mt-[3px] text-[6px] tracking-[0.42em] ${isLight ? "text-zinc-500" : "text-white/55"}`}>
                DIGITAL
              </span>
            </span>
          </Link>
        </div>
      )}

      {/* ── Trigger — static corner mark, scrolls away with page ── */}
      <div
        className={`absolute top-0 right-0 z-50 ${showMobileTrigger ? "block" : "hidden md:block"}`}
        style={{
          paddingTop: "max(16px, env(safe-area-inset-top))",
          paddingRight: "max(18px, env(safe-area-inset-right))",
        }}
      >
        <button
          ref={triggerRef}
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="oarc-menu-panel"
          aria-label="Open navigation menu"
          data-testid="button-menu-mark"
          style={showMobileTrigger ? { width: 94 } : undefined}
          className={`group relative flex h-10 items-center justify-center rounded-full transition-all duration-300 ${
            showMobileTrigger ? `w-[68px] gap-1.5 border border-current/30 px-2.5 backdrop-blur-sm ${isLight ? "" : "bg-black/20"}` : "w-10"
          } ${
            isLight
              ? `${showMobileTrigger ? "bg-white/80 text-zinc-900" : "text-zinc-600/50"} hover:text-zinc-900 hover:bg-black/5`
              : `${showMobileTrigger ? "text-white" : "text-white/35"} hover:text-white hover:bg-white/8`
          }`}
        >
          {showMobileTrigger && (
            <span style={{ font: "600 12px/1 var(--font-inter-tight), Inter, Arial, sans-serif", letterSpacing: ".06em" }}>MENU</span>
          )}
          <span aria-hidden className="flex flex-col items-end gap-[6px]">
            <span className="block h-px w-[18px] bg-current transition-all duration-300 group-hover:w-5" />
            <span className="block h-px w-[12px] bg-current transition-all duration-300 group-hover:w-5" />
          </span>
        </button>
      </div>

      {/* ── Panel — mounts only when open ── */}
      {open && (
        <div
          id="oarc-menu-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-[10000]"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 oarc-mn-fade"
            style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(4px)" }}
            onMouseDown={close}
          />

          {/* Sheet */}
          <div ref={panelRef} className={`${menu.sheet} oarc-mn-slide`}>
            <div className={menu.top}>
              <Link href="/" onClick={close} aria-label="OARC Digital home" className={menu.logo}>
                OARC Digital
              </Link>
              <button onClick={close} aria-label="Close menu" data-testid="button-menu-close" className={menu.close}>
                <X size={26} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Primary" className={menu.main}>
              <ul>
                {PRIMARY.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={close} data-testid={menuTestId(l.label)}>
                      {l.label}
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Secondary" className={menu.more}>
              {SECONDARY.map((l) => (
                <Link key={l.href} href={l.href} onClick={close} data-testid={menuTestId(l.label)}>
                  {l.label}
                </Link>
              ))}
            </nav>

            <Link href="/contact" onClick={close} data-testid="button-menu-contact" className={menu.start}>
              Start a project
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>

          {/* Transitions */}
          <style>{`
            .oarc-mn-fade{animation:oarcMnFade .18s ease-out both}
            .oarc-mn-slide{animation:oarcMnSlide .3s cubic-bezier(.22,1,.36,1) both}
            @keyframes oarcMnFade{from{opacity:0}to{opacity:1}}
            @keyframes oarcMnSlide{from{transform:translateX(32px);opacity:0}to{transform:translateX(0);opacity:1}}
            html[data-oarc-menu-open="true"] [data-testid="link-mobile-whatsapp"],
            html[data-oarc-menu-open="true"] [data-testid="link-call-float"],
            html[data-oarc-menu-open="true"] [data-testid="button-open-chat"],
            html[data-oarc-menu-open="true"] [data-testid="arc-chat-window"]{
              display:none !important;
            }
            @media(prefers-reduced-motion:reduce){
              .oarc-mn-fade,.oarc-mn-slide{animation:none}
            }
          `}</style>
        </div>
      )}
    </>
  );
}
