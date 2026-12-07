"use client";

// The English /creative page (app/creative/PageContent.tsx) section for section, for the
// Italian and the Maltese page: same design, pictures, order, motion and test ids. All words
// come from `t`. When the English page changes, change this file and the two copy.ts files.

import { Fragment, useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { m } from "framer-motion";
import {
  ArrowRight, Check, ChevronDown, Clock, Crosshair, Crown, Eye, Globe, Mail, Monitor, Newspaper,
  Radio, Signpost, Smartphone, Tv, Users, X, type LucideIcon,
} from "lucide-react";
import {
  SiAirbnb, SiAmazon, SiApplepodcasts, SiAppstore, SiBluesky, SiDiscord, SiEtsy, SiFacebook, SiFigma, SiGoogle, SiGoogleads, SiGooglemaps,
  SiGoogleplay, SiHubspot, SiInstagram, SiKick, SiLinkedin, SiMailchimp, SiMedium, SiMessenger, SiMeta, SiNotion, SiPinterest, SiQuora, SiReddit,
  SiShopify, SiSlack, SiSnapchat, SiSpotify, SiSubstack, SiTelegram, SiThreads, SiTiktok, SiTripadvisor, SiTrustpilot, SiTwitch, SiUbereats,
  SiViber, SiVimeo, SiWhatsapp, SiX, SiYoutube, SiYoutubeshorts, SiZapier,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { serviceImages } from "@/assets/serviceImages";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import s from "@/components/studio/studio.module.css";
import { NAP } from "@/lib/seo/nap";
import { hasTwins, localeHref, type Locale } from "@/lib/i18n/twins";
import { EXPLORE, HELP, MORE, PLACES } from "./links";
import type { CreativeCopy } from "./types";

const INK = "#0A211F";
const SKY = "#C0E2FF";
const PAPER = "#F7F9F2";

const helpImages: string[] = [
  serviceImages.socialMedia, serviceImages.branding, serviceImages.video, "/images/services/paid-advertising-banner.webp",
  serviceImages.webDesign, "/images/optimized/social-media-creators.webp", serviceImages.productDesign, serviceImages.aiEnhanced,
  serviceImages.adCreative, serviceImages.concept, serviceImages.designSystems, serviceImages.presentation, serviceImages.aiConsulting,
];

const carouselImages: string[] = [
  serviceImages.adCreative, serviceImages.socialMedia, serviceImages.video, serviceImages.motion,
  serviceImages.aiEnhanced, serviceImages.immersive, serviceImages.branding, serviceImages.webDesign,
];

const pillarIcons: LucideIcon[] = [Crosshair, Eye, Crown, Users];

const tools: [string, IconType][] = [
  ["Figma", SiFigma], ["Slack", SiSlack], ["Notion", SiNotion], ["Meta", SiMeta], ["Google", SiGoogle],
  ["Shopify", SiShopify], ["HubSpot", SiHubspot], ["Mailchimp", SiMailchimp], ["Zapier", SiZapier],
];

const channelRows: [string, IconType | LucideIcon][][] = [
  [["Instagram", SiInstagram], ["TikTok", SiTiktok], ["Facebook", SiFacebook], ["YouTube", SiYoutube], ["LinkedIn", SiLinkedin], ["X", SiX], ["Threads", SiThreads], ["Snapchat", SiSnapchat], ["Pinterest", SiPinterest], ["YouTube Shorts", SiYoutubeshorts], ["Reddit", SiReddit], ["Bluesky", SiBluesky], ["Twitch", SiTwitch], ["Kick", SiKick], ["Discord", SiDiscord], ["Vimeo", SiVimeo]],
  [["Google Search", SiGoogle], ["Google Ads", SiGoogleads], ["Meta Ads", SiMeta], ["Google Maps", SiGooglemaps], ["WhatsApp", SiWhatsapp], ["Messenger", SiMessenger], ["Telegram", SiTelegram], ["Viber", SiViber], ["Email & CRM", Mail], ["Mailchimp", SiMailchimp], ["SMS", Smartphone], ["Spotify", SiSpotify], ["Apple Podcasts", SiApplepodcasts], ["Substack", SiSubstack], ["Medium", SiMedium], ["Quora", SiQuora]],
  [["Websites", Globe], ["Shopify", SiShopify], ["Amazon", SiAmazon], ["Etsy", SiEtsy], ["App Store", SiAppstore], ["Google Play", SiGoogleplay], ["Tripadvisor", SiTripadvisor], ["Trustpilot", SiTrustpilot], ["Airbnb", SiAirbnb], ["Uber Eats", SiUbereats], ["TV", Tv], ["Radio", Radio], ["Billboards", Signpost], ["Print", Newspaper], ["Screens in store", Monitor]],
];

// In-house team, creative agencies, freelancers, self-service tools.
const versusChecks = [
  [false, false, false, true, false],
  [false, false, false, false, false],
  [false, true, false, true, true],
  [true, false, false, true, true],
];

const rise = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };
const riseLess = { ...rise, initial: { opacity: 0, y: 20 } };

/** A title that keeps its own line breaks, and keeps a Maltese article on its word ("l-oħra"). */
function Lines({ of }: { of: string[] }) {
  return (
    <>
      {of.map((line, i) => (
        <span key={line}>
          {i > 0 && <><br />{" "}</>}
          {line.split(" ").map((word, w) => (
            <Fragment key={w}>
              {w > 0 && " "}
              {word.includes("-") && word.length < 13 ? <span className="whitespace-nowrap">{word}</span> : word}
            </Fragment>
          ))}
        </span>
      ))}
    </>
  );
}

export default function CreativeTwin({ locale, t }: { locale: Locale; t: CreativeCopy }) {
  // A page that exists in this language opens in it; any other opens in English.
  const to = (path: string) => (hasTwins(path) ? { href: localeHref(locale, path) } : { href: path, hrefLang: "en" });

  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  const services = t.carousel.map((title, i) => ({ title, image: carouselImages[i] }));
  const leftColumn = [...services.slice(0, 4), ...services.slice(0, 4)];
  const rightColumn = [...services.slice(4), ...services.slice(4)];

  // Phone: the two picture columns move by themselves, one down and one up.
  useEffect(() => {
    const left = leftColRef.current;
    const right = rightColRef.current;
    if (isDesktop || !left || !right) return;

    let frame = 0;
    let started = false;
    const start = () => {
      const leftHeight = left.scrollHeight / 2;
      const rightHeight = right.scrollHeight / 2;
      if (started || !leftHeight || !rightHeight) return;
      started = true;
      let pos = 0;
      const step = () => {
        pos += 1.2;
        left.style.transform = `translateY(${(pos % leftHeight) - leftHeight}px)`;
        right.style.transform = `translateY(-${pos % rightHeight}px)`;
        frame = requestAnimationFrame(step);
      };
      step();
    };

    const first = requestAnimationFrame(start);
    const observer = new ResizeObserver(start);
    observer.observe(left);
    observer.observe(right);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(first);
      cancelAnimationFrame(frame);
      left.style.transform = "";
      right.style.transform = "";
    };
  }, [isDesktop]);

  const phoneCard = (service: { title: string; image: string }, key: string): ReactNode => (
    <Link key={key} {...to("/services")}>
      <div className="group relative rounded-xl overflow-hidden shadow-lg cursor-pointer" style={{ aspectRatio: "3/3.5" }}>
        <img src={service.image} alt={service.title} className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <p className="text-white font-medium text-sm">{service.title}</p>
        </div>
      </div>
    </Link>
  );

  const textLinks = (items: [path: string, name: string][]) =>
    items.map(([path, name], i) => (
      <span key={path}>
        {i > 0 && " · "}
        <Link {...to(path)} className="underline-offset-2 hover:underline">{name}</Link>
      </span>
    ));

  return (
    <div className="bg-[#F0FFF4]">
      {/* ========== HERO ========== */}
      <section className="relative h-[78vh] md:h-[82vh] lg:h-[87vh] overflow-hidden bg-black">
        <div className="absolute inset-0 z-0 bg-black">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover object-[center_40%] md:object-[center_35%] lg:object-center md:saturate-[0.85] md:hue-rotate-[-5deg]"
            style={{ willChange: "transform", backfaceVisibility: "hidden", transform: "translateZ(0)" }}
            data-testid="video-hero-background"
          >
            <source src="/media/2026-01-07_01_1767825976557.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 h-full flex items-center justify-center pt-16 pb-20">
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-center px-6"
          >
            <h1
              className="text-white font-black uppercase tracking-tight mb-8"
              style={{ fontSize: "clamp(3.2rem, 8.6vw, 9rem)", letterSpacing: "-0.025em", lineHeight: "1" }}
              data-testid="text-hero-headline"
              data-speakable
            >
              <Lines of={t.h1} />
            </h1>
          </m.div>
        </div>

        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <m.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="text-white/60">
            <ChevronDown className="w-6 h-6" />
          </m.div>
        </m.div>
      </section>

      <div className={`${s.page} ${s.super}`}>
        {/* ========== MOVING LINE ========== */}
        <section className="relative overflow-hidden" style={{ backgroundColor: SKY }}>
          <div className="py-4 md:py-5">
            <m.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ x: { repeat: Infinity, repeatType: "loop", duration: 20, ease: "linear" } }}
              className="flex whitespace-nowrap"
            >
              {[...Array(10)].map((_, i) => (
                <span
                  key={i}
                  className="text-[#0A211F] font-bold uppercase text-sm md:text-base tracking-wider mx-8"
                  style={{ letterSpacing: "0.1em" }}
                >
                  {t.marquee}
                </span>
              ))}
            </m.div>
          </div>
        </section>

        {/* ========== CAMPAIGNS ========== */}
        <section className="py-20 md:py-32 relative overflow-hidden" style={{ backgroundColor: PAPER, fontFamily: "var(--font-inter-tight), Inter, Arial, sans-serif" }}>
          <div className="container mx-auto px-6 lg:px-12">
            <m.div {...rise} className="text-center mb-16">
              <h2
                className="font-normal uppercase mb-6"
                style={{ fontFamily: "inherit", fontSize: "clamp(2.5rem, 6vw, 5.25rem)", lineHeight: "0.95", letterSpacing: "-0.035em", color: INK }}
              >
                <Lines of={t.campaign.h2} />
              </h2>
              <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8" style={{ color: INK }} data-speakable>
                {t.campaign.lead}
              </p>
              <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8" style={{ color: INK }}>
                {t.campaign.home[0]}
                <Link {...to("/")} className="font-medium underline underline-offset-4 hover:text-orange-600" data-testid="link-home-context">
                  {t.campaign.home[1]}
                </Link>
                {t.campaign.home[2]}
              </p>
              <Link {...to("/contact")}>
                <m.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 rounded-full text-base font-medium transition-all"
                  style={{ backgroundColor: INK, color: "#FFFFFF" }}
                  data-testid="button-get-social-demo"
                >
                  {t.campaign.button}
                </m.button>
              </Link>
            </m.div>

            {/* Computer: one row that scrolls by itself */}
            <div className="hidden lg:block relative left-1/2 w-screen -translate-x-1/2 overflow-hidden">
              <m.div
                className="flex gap-4"
                animate={{ x: [0, -2688] }}
                transition={{ x: { repeat: Infinity, repeatType: "loop", duration: 40, ease: "linear" } }}
              >
                {[0, 1, 2].flatMap((set) =>
                  services.map((service, index) => (
                    <Link key={`${set}-${index}`} {...to("/services")}>
                      <div className="group flex-shrink-0 w-[280px] lg:w-[320px] relative rounded-2xl overflow-hidden cursor-pointer" style={{ aspectRatio: "3/3.5" }}>
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4">
                          <p className="text-white font-medium text-lg md:text-xl">{service.title}</p>
                        </div>
                      </div>
                    </Link>
                  )),
                )}
              </m.div>
            </div>
            {/* Phone: two columns */}
            <div className="lg:hidden relative w-full h-[500px] overflow-hidden">
              <div className="flex gap-3 h-full">
                <div className="flex-1 overflow-hidden relative">
                  <div ref={leftColRef} className="flex flex-col gap-3" style={{ cursor: "grab" }}>
                    {leftColumn.map((service, i) => phoneCard(service, `left-${i}`))}
                  </div>
                </div>
                <div className="flex-1 overflow-hidden relative">
                  <div ref={rightColRef} className="flex flex-col gap-3" style={{ cursor: "grab" }}>
                    {rightColumn.map((service, i) => phoneCard(service, `right-${i}`))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========== TOOL LOGOS ========== */}
        <section className="py-6 overflow-hidden" style={{ backgroundColor: INK }}>
          <div className="relative">
            <m.div
              className="flex items-center gap-16"
              animate={{ x: [0, -1200] }}
              transition={{ x: { repeat: Infinity, repeatType: "loop", duration: 25, ease: "linear" } }}
            >
              {[0, 1, 2].flatMap((set) =>
                tools.map(([name, Icon]) => (
                  <div key={`${set}-${name}`} className="flex-shrink-0 flex items-center gap-2">
                    <Icon className="w-6 h-6 text-white opacity-80" />
                    <span className="text-white font-semibold text-sm opacity-80 whitespace-nowrap">{name}</span>
                  </div>
                )),
              )}
            </m.div>
          </div>
        </section>

        {/* ========== HOW WE CAN HELP YOU ========== */}
        <section className={s.section}>
          <div className={s.wrap}>
            <div className={s.pair}>
              <h2 className={s.h2}>{t.help.h2}</h2>
              <div>
                <p className={s.lead}>{t.help.lead}</p>
                <Link {...to("/contact")} className={s.btn} data-testid="button-learn-more-help">{t.help.button}</Link>
              </div>
            </div>
            <div className={s.help}>
              {t.help.cards.map(([title, text], i) => (
                <Link key={title} {...to(HELP[i].path)} className={s.helpCard} data-testid={HELP[i].testId ?? `card-help-service-${i}`}>
                  <span className={s.helpArt}>
                    <img src={helpImages[i]} alt={title} loading="lazy" style={HELP[i].path === "/services/seo-services" ? { objectPosition: "right" } : undefined} />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </Link>
              ))}
            </div>
            <div className={s.more}>
              {MORE.map((slug, i) => (
                <Link key={slug} {...to(`/services/${slug}`)} data-testid={`link-creative-spoke-${slug}`}>
                  {t.help.more[i]}<span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ========== OARC VS ALTERNATIVES ========== */}
        <section className="py-20 md:py-32 overflow-hidden" style={{ backgroundColor: INK }}>
          <div className="container mx-auto px-6 lg:px-12">
            <m.div {...rise} className="text-center mb-16">
              <h2 className={`${s.h2} text-white`}><Lines of={t.versus.h2} /></h2>
            </m.div>

            <m.div {...riseLess} className="max-w-5xl mx-auto">
              <div>
                <div className="grid grid-cols-[1.7fr_repeat(5,minmax(0,1fr))] gap-1 px-4 md:gap-2 mb-3">
                  <div className="col-span-1"></div>
                  {t.versus.columns.map((header) => (
                    <div key={header} className="mx-auto self-end text-left text-[13px] font-medium [writing-mode:vertical-rl] rotate-180 md:rotate-0 md:text-center md:text-sm md:[writing-mode:horizontal-tb]" style={{ color: "rgba(255,255,255,0.7)" }}>
                      {header}
                    </div>
                  ))}
                </div>

                <m.div
                  className="grid grid-cols-[1.7fr_repeat(5,minmax(0,1fr))] gap-1 md:gap-2 items-center rounded-xl py-5 px-4 mb-3"
                  style={{ backgroundColor: SKY }}
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="font-medium text-sm md:text-base" style={{ color: INK }}>OARC Digital</div>
                  {t.versus.columns.map((header) => (
                    <div key={header} className="flex justify-center">
                      <Check className="w-5 h-5 md:w-6 md:h-6" style={{ color: INK }} />
                    </div>
                  ))}
                </m.div>

                {t.versus.rows.map((name, row) => (
                  <div
                    key={name}
                    className="grid grid-cols-[1.7fr_repeat(5,minmax(0,1fr))] gap-1 md:gap-2 items-center py-4 px-4 border-b"
                    style={{ borderColor: "rgba(255,255,255,0.1)" }}
                  >
                    <div className="text-sm md:text-base" style={{ color: "rgba(255,255,255,0.8)" }}>{name}</div>
                    {versusChecks[row].map((checked, i) => (
                      <div key={i} className="flex justify-center">
                        {checked ? (
                          <Check className="w-5 h-5 md:w-6 md:h-6" style={{ color: "rgba(255,255,255,0.6)" }} />
                        ) : (
                          <X className="w-5 h-5 md:w-6 md:h-6" style={{ color: "rgba(255,255,255,0.3)" }} />
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </m.div>
          </div>
        </section>

        {/* ========== SAME DELIVERABLES ========== */}
        <section className="py-16 md:py-20" style={{ backgroundColor: PAPER }}>
          <div className="container mx-auto px-6 lg:px-12">
            <m.div {...rise} className="text-center mb-12">
              <h2 className={`${s.h2} mb-4`}>{t.value.h2}</h2>
              <p style={{ color: "#4A5568" }} className="text-lg">{t.value.lead}</p>
            </m.div>

            <m.div {...riseLess} className="max-w-4xl mx-auto">
              <div className="rounded-2xl overflow-hidden bg-white " style={{ border: "1px solid #E2E8F0" }}>
                <div className="grid grid-cols-2">
                  <div className="p-5 font-medium text-center text-sm md:text-base" style={{ backgroundColor: "#F1F5F9", color: "#64748B", borderRight: "1px solid #E2E8F0" }}>
                    {t.value.traditional}
                  </div>
                  <div className="p-5 font-medium text-center text-sm md:text-base" style={{ background: SKY, color: INK }}>
                    OARC Digital
                  </div>
                </div>
                {t.value.rows.map(([traditional, oarc], index) => (
                  <m.div
                    key={traditional}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="grid grid-cols-2"
                    style={{ borderTop: "1px solid #E2E8F0" }}
                  >
                    <div className="p-4 md:p-5 text-sm" style={{ color: "#64748B", borderRight: "1px solid #E2E8F0" }}>{traditional}</div>
                    <div className="p-4 md:p-5 text-sm font-medium flex items-center" style={{ color: INK, backgroundColor: "#FFFFFF" }}>
                      <Check className="w-4 h-4 mr-3 flex-shrink-0" style={{ color: INK }} />
                      {oarc}
                    </div>
                  </m.div>
                ))}
              </div>
            </m.div>
          </div>
        </section>

        {/* ========== 4 PILLARS ========== */}
        <section className="py-20 md:py-24" style={{ backgroundColor: "#FFAFED" }}>
          <div className="container mx-auto px-6 lg:px-12">
            <m.div {...rise} className="text-center mb-12">
              <h2 className={s.h2}>{t.pillars.h2}</h2>
            </m.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {t.pillars.cards.map((pillar, index) => {
                const Icon = pillarIcons[index];
                return (
                  <m.div key={pillar.title} {...rise} transition={{ delay: index * 0.1 }} whileHover={{ y: -5, scale: 1.02 }} className="group">
                    <div className="h-full rounded-2xl bg-white p-6">
                      <Icon className="mb-5 h-7 w-7" aria-hidden="true" />
                      <h3 className="mb-3 text-2xl font-medium leading-tight tracking-tight">{pillar.title}</h3>
                      <p className="mb-5 text-base leading-relaxed">{pillar.text}</p>
                      <div className="border-t border-black/15 pt-4">
                        <span className="block text-4xl tracking-tight">{pillar.stat}</span>
                        <span className="text-sm">{pillar.label}</span>
                      </div>
                    </div>
                  </m.div>
                );
              })}
            </div>

            <div className="text-center">
              <Link {...to("/contact")}>
                <m.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 rounded-full text-lg font-semibold transition-all"
                  style={{ backgroundColor: INK, color: "#FFFFFF" }}
                  data-testid="button-book-intro-call"
                >
                  {t.pillars.button}
                </m.button>
              </Link>
            </div>
          </div>
        </section>

        {/* ========== CHANNELS ========== */}
        <section className={`${s.section} ${s.sage}`}>
          <div className={`${s.wrap} ${s.pair}`}>
            <h2 className={s.h2}><Lines of={[t.channels.h2]} /></h2>
            <div><p className={s.lead}>{t.channels.lead}</p></div>
          </div>
          <div className={s.rows}>
            {channelRows.map((row, i) => {
              const chips = row.map(([name, Icon]) => (
                <span className={s.chip} key={name}><Icon aria-hidden="true" />{t.channels.names[name] ?? name}</span>
              ));
              return (
                <div className={s.row} key={i}>
                  <div className={`${s.track} ${s.rev}`} style={{ animationDuration: `${80 + i * 14}s` }}>
                    {chips}
                    <div className={s.twin} aria-hidden="true">{chips}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ========== WHATSAPP ========== */}
        <section className="bg-[#C0E2FF] py-14">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
              <div>
                <h3 className="text-3xl md:text-5xl font-normal tracking-tight text-[#0A211F]">{t.whatsapp.h3}</h3>
              </div>
              <a
                href={`https://wa.me/${NAP.whatsappAgentNumber}?text=${encodeURIComponent(t.whatsapp.message)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#0A211F] text-white px-8 py-4 rounded-full font-medium transition-opacity hover:opacity-85"
                data-testid="button-whatsapp-cta"
              >
                <SiWhatsapp className="w-6 h-6" />
                {t.whatsapp.button}
              </a>
            </div>
          </div>
        </section>

        {/* ========== CLIENT QUOTES (the light look of components/ApprovedQuotes.tsx) ========== */}
        <section aria-label={t.quotes.h2} className="bg-[#F2EFE9] py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <h2 className="mb-8 text-3xl font-medium tracking-tight text-zinc-950 md:text-4xl">{t.quotes.h2}</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {t.quotes.items.map((item) => (
                <figure key={item.quote} className="rounded-2xl border border-zinc-300 bg-white p-6">
                  <blockquote className="text-lg leading-relaxed text-zinc-950">“{item.quote}”</blockquote>
                  <figcaption className="mt-4 text-sm text-zinc-600">{item.credit}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ========== FAQ ========== */}
        <section className={s.section}>
          <div className={`${s.wrap} ${s.faq}`}>
            <h2 className={s.h2}>{t.faq.h2}</h2>
            <div>{t.faq.items.map((x) => (<details key={x.question}><summary>{x.question}</summary><p>{x.answer}</p></details>))}</div>
          </div>
        </section>

        {/* ========== WHO WE ARE + LINKS ========== */}
        <section className="py-12 md:py-16 " data-testid="creative-entity-block">
          <div className="container mx-auto px-6 max-w-3xl text-center">
            <p className="text-base md:text-lg leading-relaxed" data-speakable>{t.entity}</p>
            <p className="mt-6 text-sm " data-testid="creative-money-links">
              {t.explore.label} {textLinks(EXPLORE.map((path, i) => [path, t.explore.links[i]]))}
            </p>
            <p className="mt-3 text-sm " data-testid="creative-malta-location-links">
              {t.markets.label} {textLinks(PLACES.map((slug, i) => [`/malta/${slug}`, t.markets.names[i]]))}
            </p>
          </div>
        </section>

        {/* ========== FINAL CTA ========== */}
        <section className="py-24 md:py-32" style={{ backgroundColor: INK }}>
          <div className="container mx-auto px-6 text-center">
            <m.div {...rise}>
              <h2 className="font-normal mb-12" style={{ fontSize: "clamp(2.5rem, 8vw, 5rem)", lineHeight: "1", color: "white", letterSpacing: "-0.035em" }}>
                {t.end.h2[0]}
                <br />
                <span style={{ color: SKY }}>{t.end.h2[1]}</span>
                <br />
                {t.end.h2[2]}
              </h2>

              <div className="space-y-3 mb-12 max-w-lg mx-auto">
                <p style={{ color: "rgba(255,255,255,0.6)" }} className="text-base md:text-lg">{t.end.lead}</p>
              </div>

              <Link {...to("/contact")}>
                <m.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white text-[#0A211F] px-10 py-4 rounded-full text-lg font-medium inline-flex items-center gap-3 mb-10"
                  data-testid="button-final-cta"
                >
                  {t.end.button} <ArrowRight className="w-5 h-5" />
                </m.button>
              </Link>

              <p style={{ color: "rgba(255,255,255,0.5)" }} className="text-sm mb-6">
                {t.end.audit[0]}<span style={{ color: SKY }} className="font-semibold">{t.end.audit[1]}</span>{t.end.audit[2]}
              </p>

              <div className="inline-flex items-center gap-2 text-sm px-5 py-3 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.5)" }}>
                <Clock className="w-4 h-4" />
                <span><strong style={{ color: "rgba(255,255,255,0.8)" }}>{t.end.notice[0]}</strong> {t.end.notice[1]}</span>
              </div>
            </m.div>
          </div>
        </section>
      </div>
    </div>
  );
}
