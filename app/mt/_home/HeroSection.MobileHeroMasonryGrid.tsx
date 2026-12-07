"use client";

/**
 * MobileHeroMasonryGrid
 *
 * Three-column vertically-scrolling image grid — Superside-style.
 * Rules:
 *  • Zero rotation on every card — flat rectangles only
 *  • Full-bleed images; service label at bottom-left, 14px or more
 *  • RAF-driven, GPU transform only (translateY)
 *  • Columns scroll UP, each at a different pace (parallax rhythm)
 *  • Seamless loop: 6 items doubled → 12 per column
 *  • Fills its wrapper (no edge fades), so it reaches the bottom of the screen
 */

import { useRef, useEffect } from "react";
import Link from "next/link";
import { serviceImages } from "@/lib/assets/serviceImages";

type Item = { src: string; label: string };

// ── Three columns: Creative / Agentic AI / Invention ──
const COL_0: Item[] = [
  { src: serviceImages.socialMedia,  label: "Kreattività għas-social media" },
  { src: serviceImages.adCreative,   label: "Kreattività għar-reklami" },
  { src: serviceImages.concept,      label: "Ħolqien ta' kunċetti" },
  { src: serviceImages.branding,     label: "Brand u identità" },
  { src: serviceImages.video,        label: "Produzzjoni ta' vidjows" },
  { src: serviceImages.motion,       label: "Motion design" },
  { src: serviceImages.webDesign,    label: "Disinn ta' websajts" },
  { src: "/images/optimized/influencer-marketing.webp", label: "Marketing bl-influencers" },
  { src: serviceImages.immersive,    label: "Kontenut u storytelling" },
  { src: serviceImages.aiEnhanced,   label: "Kreattività bl-AI" },
  { src: serviceImages.adCreative,   label: "Marketing ibbażat fuq ir-riżultati" },
];

const COL_1: Item[] = [
  { src: "/hero-cards/ai/digital-workers.jpg",      label: "Ħaddiema diġitali" },
  { src: "/hero-cards/ai/ai-sdr.jpg",               label: "SDR tal-AI" },
  { src: "/hero-cards/ai/ai-bdr.jpg",               label: "BDR tal-AI" },
  { src: "/hero-cards/ai/ai-phone-agent.jpg",       label: "Aġent tal-AI għat-telefon" },
  { src: "/hero-cards/ai/ai-concierge.jpg",         label: "Concierge tal-AI" },
  { src: "/hero-cards/ai/ai-receptionist.jpg",      label: "Receptionist tal-AI" },
  { src: "/hero-cards/ai/omnichannel-ai.jpg",       label: "Aġent tal-AI omnichannel" },
  { src: "/hero-cards/ai/whatsapp-automation.jpg",  label: "Awtomazzjoni ta' WhatsApp" },
  { src: "/hero-cards/ai/custom-ai-solutions.jpg",  label: "Soluzzjonijiet tal-AI imfassla għalik" },
  { src: "/hero-cards/ai/ai-transformation.jpg",    label: "Trasformazzjoni bl-AI" },
  { src: "/hero-cards/ai/ai-training.jpg",          label: "Taħriġ fl-AI" },
];

const COL_2: Item[] = [
  { src: "/hero-cards/invention/business-integration.jpg",    label: "Integrazzjoni tan-negozju" },
  { src: "/hero-cards/invention/strategy.jpg",                label: "Strateġija" },
  { src: "/hero-cards/invention/white-label.jpg",             label: "Soluzzjonijiet white label imfassla għalik" },
  { src: "/hero-cards/invention/operations-new-markets.jpg",  label: "Operazzjonijiet u swieq ġodda" },
  { src: "/hero-cards/invention/customer-experience.jpg",     label: "Esperjenza tal-klijent" },
  { src: "/hero-cards/invention/tech-data.jpg",               label: "Teknoloġija u data" },
  { src: "/hero-cards/invention/commerce.jpg",                label: "Kummerċ" },
  { src: "/hero-cards/invention/custom-mobile-apps.jpg",      label: "Apps tal-mowbajl imfassla għalik" },
  { src: "/hero-cards/invention/seo-google-automation.jpg",   label: "SEO u awtomazzjoni ta' Google" },
  { src: "/hero-cards/invention/borrow-our-brains.jpg",       label: "Issellef moħħna" },
  { src: "/hero-cards/invention/hospitality-360.jpg",         label: "Hospitality 360" },
];

// Scroll speeds in px per 1/60 s (px/s = speed × 60), the same on 60 Hz and 120 Hz phones
// Different speeds create a natural parallax between columns.
const SPEEDS = [1.0, 0.85, 0.92] as const;
const GAP_PX = 4; // gap between cards within a column
const COL_GAP = 3; // gap between columns

function Card({ src, label }: Item) {
  return (
    <Link
      href="/services"
      hrefLang="en"
      className="relative block flex-shrink-0 overflow-hidden"
      style={{ borderRadius: 6, aspectRatio: "3 / 4" }}
      draggable={false}
      tabIndex={-1}
    >
      <img
        src={src}
        alt={label}
        className="w-full h-full object-cover"
        loading="lazy"
        decoding="async"
        draggable={false}
      />
      {/* Dark gradient for legibility — NOT a decorative gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.66) 30%, rgba(0,0,0,0.08) 62%, transparent 100%)",
        }}
      />
      <span
        className="absolute bottom-2 left-2 text-white font-bold leading-tight"
        style={{ right: 8, overflowWrap: "anywhere", fontSize: "clamp(14px, 3.6vw, 17px)", textShadow: "0 1px 4px rgba(0,0,0,0.9)" }}
      >
        {label}
      </span>
    </Link>
  );
}

export default function MobileHeroMasonryGrid() {
  const col0Ref = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);
  const rafRef  = useRef<number>(0);

  // Looped card sets — 6 originals + 6 duplicates = seamless infinite loop
  const looped0 = [...COL_0, ...COL_0];
  const looped1 = [...COL_1, ...COL_1];
  const looped2 = [...COL_2, ...COL_2];

  useEffect(() => {
    const refs = [col0Ref.current, col1Ref.current, col2Ref.current];
    if (refs.some(r => !r)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pos    = [0, 0, 0];
    const halfH  = [0, 0, 0];
    let started  = false;
    let last     = 0;

    const readHeights = () => {
      refs.forEach((el, i) => {
        if (el) halfH[i] = (el.scrollHeight + GAP_PX) / 2;
      });
      return halfH.every(h => h > 0);
    };

    const frame = (now: number) => {
      const step = last ? Math.min(now - last, 50) * 0.06 : 0;
      last = now;
      refs.forEach((el, i) => {
        if (!el || halfH[i] <= 0) return;
        pos[i] = (pos[i] + SPEEDS[i] * step) % halfH[i];
        // Translate upward — content scrolls UP, new cards appear from bottom
        el.style.transform = `translateY(-${pos[i]}px)`;
      });
      rafRef.current = requestAnimationFrame(frame);
    };

    const start = () => {
      if (started) return;
      if (!readHeights()) return;
      started = true;
      rafRef.current = requestAnimationFrame(frame);
    };

    requestAnimationFrame(start);

    const ro = new ResizeObserver(() => {
      readHeights();
      if (!started) start();
    });
    refs.forEach(el => { if (el) ro.observe(el); });

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  return (
    <div
      className="absolute inset-0 overflow-hidden select-none"
      style={{ display: "flex", gap: COL_GAP }}
      data-testid="hero-mobile-masonry-grid"
    >
      {/* ── Column 0 ── */}
      <div className="relative flex-1 overflow-hidden">
        <div
          ref={col0Ref}
          className="absolute top-0 left-0 right-0 flex flex-col"
          style={{ gap: GAP_PX, willChange: "transform" }}
        >
          {looped0.map((item, i) => <Card key={i} {...item} />)}
        </div>
      </div>

      {/* ── Column 1 ── */}
      <div className="relative flex-1 overflow-hidden">
        <div
          ref={col1Ref}
          className="absolute top-0 left-0 right-0 flex flex-col"
          style={{ gap: GAP_PX, willChange: "transform" }}
        >
          {looped1.map((item, i) => <Card key={i} {...item} />)}
        </div>
      </div>

      {/* ── Column 2 ── */}
      <div className="relative flex-1 overflow-hidden">
        <div
          ref={col2Ref}
          className="absolute top-0 left-0 right-0 flex flex-col"
          style={{ gap: GAP_PX, willChange: "transform" }}
        >
          {looped2.map((item, i) => <Card key={i} {...item} />)}
        </div>
      </div>
    </div>
  );
}
