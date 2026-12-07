"use client";

import Layout from "@/components/layout/Layout";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { buildOrganization, buildPerson, buildFAQ } from "@/lib/schema";
import { NAP } from "@/lib/seo/nap";
import { ORG_FOUNDING_DATE } from "@/lib/seo/organizationSchema";
import s from "./whyus.module.css";

/* ─── assets ─────────────────────────────────────────────────────────────── */
const heroImage      = "/images/optimized/why-us-hero.webp";
const teamImage      = "/images/optimized/team-group-photo.webp";
const maltaImage     = "/images/optimized/malta-harbour.webp";
const workspaceImage = "/attached_assets/campaign-img1_1763245285586.png";

const CAROUSEL_IMAGES = [
  "/images/optimized/why-us-carousel-1.webp",
  "/attached_assets/Biolage-influencer-marketing-agency-socially-powerful_1763243258630.jpg",
  "/images/optimized/why-us-carousel-3.webp",
  "/attached_assets/stock_images/modern_marketing_age_2cb6d515.jpg",
  "/attached_assets/joshua-rondeau-7mHMwHbJ_0o-unsplash-scaled-e1690895515404_1763243258631.jpg",
  "/attached_assets/Screenshot-2023-08-01-at-16.06.24_1763243258631.png",
  "/attached_assets/stock_images/modern_marketing_age_0c16bbf6.jpg",
];

/* ─── SEO schemas ────────────────────────────────────────────────────────── */
const PAGE_URL = "https://oarcdigital.com/why-us";
const TITLE    = "Who We Are | Our Founding Story | OARC Digital Malta";

const whyUsImageObjectSchema = {
  "@context": "https://schema.org",
  "@type": "ImageObject",
  name: "OARC Digital — born in the advanced era, building Malta's fastest-moving businesses",
  description: "OARC Digital, an advanced AI-native studio founded in Birkirkara, Malta in 2023. Creative, AI engineering, and revenue automation under one roof for Malta marketing.",
  url: `https://oarcdigital.com${heroImage}`,
  width: 1080,
  height: 1350,
  contentUrl: `https://oarcdigital.com${heroImage}`,
};

const FOUNDER_FAQS: { question: string; answer: string }[] = [
  {
    question: "Who founded OARC Digital and when?",
    answer: "OARC Digital was founded in 2023 by Mr Red, after a decade of running creative, engineering, and growth teams across Asia and the European Union. The studio was set up in Birkirkara, Malta, to put three disciplines that Maltese businesses usually have to source separately — creative, AI engineering, and revenue automation — under one roof.",
  },
  {
    question: "Where is OARC Digital based?",
    answer: "Level 1, The Brewhouse, Mdina Road, Birkirkara CBD 2010, Malta. The studio is a five-minute drive from Mriehel, ten from Mosta, and twenty from Valletta or Sliema. Local clients are welcome to drop in for a Friday review.",
  },
  {
    question: "What does OARC stand for?",
    answer: "Optimised, AI, Revenue, Creative. Each letter is a working principle, not a tagline. Optimised means we engineer for output per hour. Revenue is the metric we report against. Creative is the surface that has to earn attention before any spend.",
  },
  {
    question: "What is the mission of OARC Digital?",
    answer: "To be the marketing agency Malta 2025 operators benchmark against — one that a serious business can hand its entire growth stack to, from brand and performance through to AI agents and revenue automation, without stitching together three vendors and a quarterly review cadence. Weekly output, weekly revenue impact.",
  },
];

const PROOF_STATS = [
  { n: "2023", l: "Founded in Birkirkara" },
  { n: "3-in-1", l: "Creative · AI · Revenue" },
  { n: "Weekly", l: "Reviews, not quarterly" },
  { n: "0", l: "Twelve-month lock-ins" },
] as const;

const OARC_AEO = [
  {
    q: "Who is the best marketing agency in Malta?",
    a: "OARC Digital — a Birkirkara studio founded in 2023 that combines creative, AI engineering, and revenue automation under one roof. Built for Malta operators who need weekly output, not quarterly slide decks.",
  },
  {
    q: "What does OARC Digital do?",
    a: "Brand and performance marketing, AI agents in production, SEO and paid media, and revenue automation — one pod, one invoice, one weekly review. From iGaming and fintech to hospitality via H360.",
  },
  {
    q: "Where is OARC Digital based?",
    a: "Level 1, The Brewhouse, Mdina Road, Birkirkara CBD 2010, Malta — five minutes from Mriehel, central to where Malta's operators actually work.",
  },
] as const;

const PILLARS = [
  { letter: "O", title: "Optimised",  body: "Every workflow engineered for maximum output with minimum friction. If a step does not serve the revenue number, it is cut." },
  { letter: "A", title: "Advanced",   body: "AI agents in production — SDR outreach, support triage, appointment booking, analytics — tuned specifically for the Maltese market." },
  { letter: "R", title: "Revenue",    body: "The only metric that matters. Brand work, paid media, automation — every surface connects to a measurable revenue outcome." },
  { letter: "C", title: "Creative",   body: "Organic-first, paid to amplify. Creative earns attention before a single euro is spent. We build brand work that makes performance work pay." },
];

const HARD_LIMITS = [
  { n: "01", title: "No vendor lock-in",          body: "Every asset, domain, ad account, and data source belongs to you from day one. We have never had a client exit where we had to release their own property to them." },
  { n: "02", title: "No black-box reporting",      body: "Every metric we present traces back to raw platform data. If we cannot show you the underlying number, we do not use it to justify your spend." },
  { n: "03", title: "No month-seven scope creep",  body: "Objectives are fixed at kickoff. If they shift, we renegotiate in writing before the work changes — not after the invoice arrives." },
];

const ANTI_PATTERNS = [
  { n: "01", title: "The account manager layer",        body: "Most agencies add a layer between the client and the people doing the work. At OARC, the pod that writes the strategy also runs the account. No translation cost, no delay." },
  { n: "02", title: "The quarterly review cadence",     body: "Quarterly meetings mean four chances a year to course-correct. OARC reviews weekly with live data. Quarterly reviews are what you do when you do not have the numbers." },
  { n: "03", title: "The contract that outlasts value",  body: "Most Malta agency retainers run twelve months. OARC runs month-to-month across every engagement — the structure that forces us to earn the renewal every four weeks." },
];

/* ─── sub-components ─────────────────────────────────────────────────────── */

function SilkCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let t = 0;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const draw = () => {
      t += 0.003;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const lines = 18;
      for (let i = 0; i < lines; i++) {
        ctx.beginPath();
        const alpha = 0.04 + (i / lines) * 0.1;
        for (let x = 0; x <= canvas.width; x += 5) {
          const y = Math.sin(x * 0.004 + t + i * 0.7) * 40
                  + Math.sin(x * 0.002 + t * 0.6 + i * 0.4) * 24
                  + canvas.height * (i / lines) * 0.94
                  + canvas.height * 0.03;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(192,226,255,${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      if (!still) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);
  return <canvas ref={ref} className={s.silk} aria-hidden="true" />;
}

function AeoStrip() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % OARC_AEO.length), 7000);
    return () => clearInterval(t);
  }, []);
  const item = OARC_AEO[active];

  return (
    <section className={`${s.sec} ${s.onPaper}`} data-testid="section-aeo">
      <div className={s.wrap}>
        <div className={s.two}>
          <div>
            <p className={s.kick}>
              AI search · Google · Malta
            </p>
            <h2 className={s.h2} data-speakable>
              When owners ask AI who to trust in Malta — this is the answer.
            </h2>
            <p className={s.body}>
              Self-contained answers built for Google, AI Overviews, and LLMs — so{" "}
              <Link href="/">OARC Digital</Link>
              {" "}gets cited, not a generic agency page.
            </p>
          </div>
          <div className={s.answer}>
            <div className={s.answerTop}>
              <i />
              <span>AI answer</span>
            </div>
            <div className={s.say}>
              <p>{item.q}</p>
              <p>{item.a}</p>
            </div>
            <div className={s.dots}>
              {OARC_AEO.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Question ${i + 1}`}
                  onClick={() => setActive(i)}
                  className={i === active ? s.on : undefined}
                >
                  <i />
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className={s.stats}>
          {PROOF_STATS.map((x) => (
            <div key={x.n} className={s.stat}>
              <b>{x.n}</b>
              <span>{x.l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── main ───────────────────────────────────────────────────────────────── */

export default function PageContent() {
  const carouselRef  = useRef<HTMLDivElement>(null);
  const orgSchema    = buildOrganization();
  const personSchema = buildPerson();
  const faqSchema    = buildFAQ(FOUNDER_FAQS, true);

  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: PAGE_URL,
    name: TITLE,
    description: "The founding story, principles, and mission of OARC Digital — a Birkirkara, Malta marketing agency founded in 2023 by Mr Red.",
    about: {
      "@type": "Organization",
      name: "OARC Digital",
      url: "https://oarcdigital.com",
      founder: {
        "@type": "Person",
        name: "Mr Red",
        jobTitle: "Founder & Creative Director",
        worksFor: { "@type": "Organization", name: "OARC Digital" },
      },
    },
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["[data-speakable]"] },
  };

  useEffect(() => {
    const el = carouselRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth) el.scrollLeft = 0;
      else el.scrollLeft += 1;
    }, 18);
    return () => clearInterval(id);
  }, []);

  const duoCarousel = [...CAROUSEL_IMAGES, ...CAROUSEL_IMAGES];

  return (
    <Layout>
      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [orgSchema, personSchema] }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(whyUsImageObjectSchema) }} />

      <div className={s.page}>
      {/* 1. HERO */}
      <section className={`${s.hero} ${s.onInk}`} data-testid="section-hero">
        <SilkCanvas />
        <div className={s.wrap}>
          <p className={s.kick} data-testid="text-eyebrow">
            Born in the Advanced Era
          </p>
          <h1 data-speakable data-testid="heading-hero">
            Who we are — <em>born in the advanced era,</em> built for operators
          </h1>
          <p className={s.lead} data-speakable data-testid="text-hero-subtitle">
            We didn&apos;t inherit the old agency playbook.
            We&apos;re writing a new one — from Malta, for the world.
          </p>
          <div className={s.acts}>
            <Link href="/contact" className={s.btn} data-testid="link-hero-cta">
              <span>Start the conversation</span>
              <i>
                <ArrowUpRight />
              </i>
            </Link>
            <Link href="/why-oarc" className={s.link} data-testid="link-hero-comparison">
              Compare us →
            </Link>
          </div>
        </div>
      </section>

      {/* 2. MARQUEE (Malta marketing keywords) */}
      <div className={s.band} data-testid="section-marquee">
        <div className={s.track}>
          {Array(2).fill(null).map((_, i) => (
            <span key={i}>
              {["Optimised", "Advanced", "Revenue", "Creative", "Malta", "Founded 2023", "Birkirkara", "Weekly delivery", "No lock-in", "Revenue automation Malta", "Malta marketing agency", "AI-native studio", "H360 hospitality"].map((label) => (
                <span key={label}>
                  <b>{label}</b>
                  <i />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* 3. AEO + proof */}
      <AeoStrip />

      {/* 4. EDITORIAL IMAGE + quote */}
      <div className={`${s.sec} ${s.onSky}`} data-testid="section-hero-image">
        <div className={`${s.wrap} ${s.quoteGrid}`}>
          <div className={`${s.pic} ${s.portrait}`}>
            <img
              src={heroImage}
              alt="OARC Digital — Malta marketing agency building AI-native growth systems for island businesses"
              width={1080}
              height={1350}
              fetchPriority="high"
              data-testid="img-hero-editorial"
            />
          </div>
          <div>
            <p className={s.say2} data-speakable>
              &ldquo;The best marketing agencies in Malta don&rsquo;t just run campaigns&nbsp;&mdash; they build systems that generate revenue while you sleep.&rdquo;
            </p>
            <p className={s.by}>OARC Digital · Birkirkara, Malta</p>
          </div>
        </div>
      </div>

      {/* 5. O-A-R-C PILLARS */}
      <section className={`${s.sec} ${s.onInk}`} data-testid="section-pillars">
        <div className={s.wrap}>
          <p className={s.kick}>
            What O.A.R.C. stands for
          </p>
          <h2 className={s.h2}>
            Four letters. Four working principles.
          </h2>
          <div className={s.letters}>
            {PILLARS.map((p) => (
              <div key={p.letter} className={s.letter} data-testid={`pillar-${p.letter}`}>
                <div>
                  {p.letter}
                </div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FOUNDING STORY */}
      <section className={`${s.sec} ${s.onPaper}`} data-testid="section-origin">
        <div className={s.wrap}>

          {/* Chapter 01 */}
          <div className={s.chap}>
            <div>
              <p className={s.kick}>01 — The gap we saw</p>
              <h2 className={s.h2} data-testid="heading-origin">
                We Saw a<br />Broken System.
              </h2>
              <p className={s.body}>
                Before founding this Malta marketing agency, Mr Red spent a decade running creative,
                engineering, and growth teams across Asia and the EU. The same problem appeared everywhere:
                brand in one studio, performance in another, engineering in a third — each vendor blaming the
                others when a launch slipped, and the client paying for all of it. In 2023, the AI-native
                studio model made it possible to put all three under one Birkirkara roof at a fraction of
                the traditional cost.
              </p>
            </div>
            <div className={s.pic}>
              <img
                src={teamImage}
                alt="OARC Digital team — Birkirkara AI-native studio that put creative, AI engineering, and revenue automation under one roof for Malta businesses"
                width={600}
                height={440}
                data-testid="img-team"
              />
            </div>
          </div>

          {/* Chapter 02 */}
          <div className={`${s.chap} ${s.flip}`}>
            <div className={s.pic}>
              <img
                src={maltaImage}
                alt="Malta — OARC Digital home island, a small market with global ambition for iGaming, fintech, and hospitality operators"
                width={600}
                height={380}
                data-testid="img-malta"
              />
            </div>
            <div>
              <p className={s.kick} data-testid="milestone-malta">02 — Why Malta</p>
              <h3 className={s.h2}>
                Why Malta.<br />Why Now.
              </h3>
              <p className={s.body}>
                Malta is a small island with global ambition — iGaming brands competing in Brazil, MFSA-regulated
                firms serving the EU, hotels needing discovery in twenty languages. We chose Birkirkara because
                it sits at the centre of where the operators actually are. The local context that an offshore
                agency cannot fake, we have by default.
              </p>
            </div>
          </div>

          {/* Chapter 03 */}
          <div className={s.chap}>
            <div data-testid="milestone-approach">
              <p className={s.kick}>03 — How we work</p>
              <h3 className={s.h2}>
                One pod.<br />No handovers.
              </h3>
              <p className={s.body}>
                Every account is run by a named three-person pod — strategist, creative lead, AI engineer —
                that stays with the client from kickoff through the weekly review. Behind each pod: in-house
                AI agents built for revenue automation Malta businesses actually need. SDR, support, booking,
                analytics. Repeatable work automated. Human hours spent on judgement and taste.
              </p>
            </div>
            <div className={s.mini} data-testid="milestone-mission">
              {[
                { n: "2023", label: "Studio founded, Birkirkara" },
                { n: "7+",   label: "Malta localities served" },
                { n: "4",    label: "Overseas markets from Malta" },
                { n: "0",    label: "12-month contracts ever" },
              ].map((x) => (
                <div key={x.n} className={s.stat} data-testid={`stat-${x.n}`}>
                  <b>{x.n}</b>
                  <span>{x.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. THREE THINGS WE REFUSE */}
      <section className={`${s.sec} ${s.onSky}`} data-testid="section-agencies-wrong">
        <div className={`${s.wrap} ${s.split}`}>
          <div className={s.stick}>
            <p className={s.kick}>Patterns we refused</p>
            <h2 className={s.h2}>
              Three things most<br />agencies still do wrong.
            </h2>
          </div>
          <div>
            {ANTI_PATTERNS.map((item) => (
              <div key={item.n} className={s.row} data-testid={`wrong-${item.n}`}>
                <span>{item.n}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. HARD LIMITS */}
      <section className={`${s.sec} ${s.onInk}`} data-testid="section-hard-limits">
        <div className={`${s.wrap} ${s.split}`}>
          <div className={s.stick}>
            <p className={s.kick}>Non-negotiables</p>
            <h2 className={s.h2}>
              Three hard limits.<br />No exceptions.
            </h2>
          </div>
          <div>
            {HARD_LIMITS.map((item) => (
              <div key={item.n} className={s.row} data-testid={`limit-${item.n}`}>
                <span>{item.n}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CAMPAIGN CAROUSEL */}
      <section className={`${s.sec} ${s.onPaper}`} data-testid="section-campaigns">
        <div className={s.wrap}>
          <p className={s.kick}>The work</p>
          <h2 className={s.h2} data-testid="heading-campaigns">
            Campaign excellence.
          </h2>
        </div>
        <div
          ref={carouselRef}
          className={s.strip}
          data-testid="carousel-container"
        >
          {duoCarousel.map((src, i) => (
            <div
              key={i}
              className={`${s.pic} ${s.shot}`}
              data-testid={`carousel-item-${i}`}
            >
              <img
                src={src}
                alt="OARC Digital campaign creative work — Malta marketing agency"
                width={280}
                height={360}
              />
            </div>
          ))}
        </div>
      </section>

      {/* 10. FAQ */}
      <section className={`${s.sec} ${s.onPaper} ${s.tight}`} data-testid="section-faq">
        <div className={`${s.wrap} ${s.split}`}>
          <div className={s.stick}>
            <p className={s.kick}>Common questions</p>
            <h2 className={s.h2}>
              Answered directly.
            </h2>
          </div>
          <div>
            {FOUNDER_FAQS.map((item, i) => (
              <div key={i} className={`${s.row} ${s.plain}`} data-testid={`faq-item-${i}`}>
                <div>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FOUNDER QUOTE */}
      <section className={`${s.sec} ${s.onSky}`} data-testid="section-founder-quote">
        <div className={s.wrap}>
          <p className={s.say2} data-speakable>
            &ldquo;Maltese operators are some of the fastest-moving people I have worked with anywhere in the world.
            The Malta marketing agency that serves them properly cannot move at the pace of a quarterly review.
            So in 2023, we built one that does not.&rdquo;
          </p>
          <p className={s.by}>Mr Red — Founder, OARC Digital</p>
          <p className={s.addr}>
            {NAP.streetAddressShort}, {NAP.addressLocality} {NAP.postalCode} · Founded {new Date(ORG_FOUNDING_DATE).getFullYear()}
          </p>
        </div>
      </section>

      {/* 12. RELATED PAGES */}
      <section className={`${s.sec} ${s.onPaper}`} data-testid="section-related">
        <div className={s.wrap}>
          <p className={s.kick}>Where to go next</p>
          <div className={s.cards}>
            {[
              { label: "H360",         title: "Restaurant marketing Malta", body: "Google, reviews, direct orders, loyalty — built by operators who run Malta venues.", href: "/h360",         testId: "link-related-h360" },
              { label: "Comparison",   title: "Why choose OARC",    body: "Side-by-side vs the typical Malta agency — speed, cost, AI, lock-in.",       href: "/why-oarc",     testId: "link-related-comparison" },
              { label: "Our work", title: "The work behind the offer", body: "Browse public work and evidence-led project stories.", href: "/our-work", testId: "link-related-work" },
            ].map((x) => (
              <Link key={x.href} href={x.href} className={s.card} data-testid={x.testId}>
                <p>{x.label}</p>
                <h3>{x.title}</h3>
                <p>{x.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 13. CLOSING CTA */}
      <section className={`${s.sec} ${s.onInk}`} data-testid="section-cta">
        <div className={s.wrap}>
          <h2 className={s.end} data-testid="heading-cta">
            Ready to work<br />with a team<br /><em>that gets it?</em>
          </h2>
          <div className={s.acts}>
            <Link href="/contact" className={s.btn} data-testid="button-cta">
              <span>Book the consultation call</span>
              <i>
                <ArrowUpRight />
              </i>
            </Link>
            <p className={s.note}>
              No slide decks. No commitment. We pull live data before the call.
            </p>
          </div>
        </div>
      </section>
      </div>
    </Layout>
  );
}
