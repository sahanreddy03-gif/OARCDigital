"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { bookingUrl } from "@/lib/utm";
import w from "./why.module.css";

export type WhyOarcText = {
  /** "Why OARC": the word Digital follows in italics. */
  title: string;
  /** Written so search engines and AI assistants can quote it as it is. */
  intro: ReactNode;
  promises: readonly (readonly [title: string, text: string])[];
  button: string;
  links: readonly (readonly [href: string, label: string])[];
  /** Links go to English pages (Italian and Maltese homepages). */
  english?: boolean;
  /** The moving picture: six services flow into OARC, one answer comes out. */
  services: readonly [string, string, string, string, string, string];
  you: string;
  picture: string;
};

const ROWS = [74, 162, 250, 338, 426, 514];
const LEFT = [60, 26, 8, 8, 26, 60];
const HUB = { x: 430, y: 294, r: 78 };
const at = (i: number) => ({ "--i": i }) as CSSProperties;

/** Homepage "Why OARC Digital": short words on one panel, one moving picture on the other. */
export default function WhyOarc({ text }: { text: WhyOarcText }) {
  const section = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = section.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Hidden only by script, and only while still below the screen, so the words are never lost.
    if (!still && el.getBoundingClientRect().top > window.innerHeight) el.dataset.wait = "";
    svg.current?.pauseAnimations();
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          delete el.dataset.wait;
          svg.current?.unpauseAnimations();
        } else svg.current?.pauseAnimations();
      },
      { threshold: 0.18 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  const widths = text.services.map((s) => Math.round(s.length * 13 + 52));
  const paths = ROWS.map((y, i) => {
    const x = LEFT[i] + widths[i];
    const end = HUB.x - HUB.r + Math.abs(i - 2.5) * 5;
    const to = HUB.y + (i - 2.5) * 19;
    return `M${x} ${y} C${x + 78} ${y} ${end - 92} ${to} ${end} ${to}`;
  });

  return (
    <section ref={section} id="why-oarc" aria-labelledby="homepage-why-title" className={w.why} data-testid="homepage-why-oarc">
      <div className={w.text}>
        <h2 id="homepage-why-title">
          {text.title} <em>Digital</em>
        </h2>
        <p className={w.intro}>{text.intro}</p>
        <ul className={w.rows}>
          {text.promises.map(([title, line], i) => (
            <li key={title} style={at(i)}>
              <h3>
                <svg viewBox="0 0 34 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path pathLength={1} d="M1 8H32" />
                  <path pathLength={1} d="M25 1.5 32 8l-7 6.5" />
                </svg>
                {title}
              </h3>
              <p>{line}</p>
            </li>
          ))}
        </ul>
        <div className={w.foot}>
          <a className={w.btn} href={bookingUrl("home-why-oarc")} target="_blank" rel="noopener noreferrer">
            {text.button}
          </a>
          {text.links.map(([href, label]) => (
            <Link key={href} href={href} hrefLang={text.english ? "en" : undefined}>
              {label}
            </Link>
          ))}
        </div>
      </div>

      <div className={w.art}>
        <svg ref={svg} viewBox="-44 0 768 588" role="img" aria-label={text.picture}>
          {paths.map((d, i) => (
            <path key={d} id={`why-line-${i}`} className={w.line} style={at(i)} pathLength={1} d={d} />
          ))}
          <path className={w.line} style={at(9)} pathLength={1} d={`M${HUB.x + HUB.r} ${HUB.y}H566`} />
          <path className={w.line} style={at(12)} pathLength={1} strokeLinecap="round" strokeLinejoin="round" d={`M553 ${HUB.y - 12} 566 ${HUB.y} 553 ${HUB.y + 12}`} />
          <g className={w.dots}>
            {paths.map((d, i) => (
              // Invisible until the browser starts the movement, or it would sit in the corner of the picture.
              <circle key={d} className={w.dot} r="6.5" opacity="0">
                <set attributeName="opacity" to="1" begin="0s" />
                <animateMotion dur="2.8s" begin={`${-i * 0.47}s`} repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines=".5 0 .4 1" path={d} />
              </circle>
            ))}
          </g>
          {text.services.map((name, i) => (
            <g key={name} className={w.pill} style={at(i)}>
              <rect x={LEFT[i]} y={ROWS[i] - 30} width={widths[i]} height="60" rx="30" />
              <text x={LEFT[i] + widths[i] / 2} y={ROWS[i] + 9} textAnchor="middle">
                {name}
              </text>
            </g>
          ))}
          <g className={w.disc}>
            <circle className={w.ring} style={{ fill: "none" }} cx={HUB.x} cy={HUB.y} r={HUB.r} />
            <circle cx={HUB.x} cy={HUB.y} r={HUB.r} />
            <text x={HUB.x} y={HUB.y + 13}>OARC</text>
          </g>
          <g className={w.you}>
            <rect x="572" y={HUB.y - 36} width="100" height="72" rx="36" />
            <text x="622" y={HUB.y + 9}>{text.you}</text>
          </g>
        </svg>
      </div>
    </section>
  );
}
