"use client";

// /about — minimal, footer-style founder bio. Two purposes:
//   1. Person schema entity anchor (E-E-A-T signal for AI answer engines).
//   2. A discoverable About surface for prospects who type "[agency] about"
//      or "[agency] founder" — the page exists so that query has a real
//      destination instead of a 404.
// Founder visibility is intentionally low per Mr Reddy's preference: no
// hero photo of him, no homepage promotion, no quotes carved across other
// pages. Prose uses "Reddy" or "Mr Reddy"; the schema name is the full
// "Red" form so the LinkedIn entity resolves.

import Link from "next/link";
import Layout from "@/components/layout/Layout";
import { buildPerson, buildOrganization } from "@/lib/schema";
import { NAP } from "@/lib/seo/nap";
import s from "./about.module.css";

export default function PageContent() {
  const personSchema = buildPerson();
  const orgSchema = buildOrganization();

  return (
    <Layout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [personSchema, orgSchema],
          }),
        }}
      />

      <section className={s.hero}>
        <div className={s.wrap}>
          <p className={s.kick} data-testid="text-about-eyebrow">
            About OARC Digital
          </p>
          <h1
            data-speakable
            data-testid="text-about-h1"
          >
            <span>One studio. </span><em>Three disciplines. </em><span>Built in Birkirkara.</span>
          </h1>
          <div className={s.intro}>
          <p className={s.lead} data-speakable>
            OARC Digital was set up in Malta to do something most agencies
            don&apos;t: put creative, AI engineering, and growth automation under
            one roof. Most Malta brands stitch a brand designer, a Facebook
            ads freelancer, and a CRM consultant from three different cities.
            That stitching is where the work breaks.
          </p>
          <div className={s.small}>
          <p>
            Founded in 2023, we are a full <Link href="/" data-testid="link-home-context">marketing agency in Malta</Link>, working from {NAP.addressLocality}.
          </p>
          <p>
            We work out of Level 1 of The Brewhouse in {NAP.addressLocality}
            &nbsp;CBD — a five-minute walk from Mriehel, ten from Mosta — so
            local clients can drop in for a Friday review instead of another
            video call.
          </p>
          </div>
          </div>
        </div>
      </section>

      <section className={s.work}>
        <div className={`${s.wrap} ${s.split}`}>
          <h2 data-testid="text-about-principles-h2">
            How we work
          </h2>
          <ul className={s.list}>
            <li>
              <span>No template clones.</span>{" "}
              Every page, every brand, every automation is built from scratch
              for the client&apos;s actual market. We&apos;d rather ship a smaller
              campaign that works than a glossy one that doesn&apos;t.
            </li>
            <li>
              <span>AI is a tool, not a tagline.</span>{" "}
              Our AI agents handle real workloads (SDR outreach, support
              triage, appointment booking) inside HubSpot, Twilio, Cal.com.
              They&apos;re not chatbots in a marketing brochure.
            </li>
            <li>
              <span>We turn down work that doesn&apos;t fit.</span>{" "}
              E-commerce stores under €100K/year revenue, single-event campaigns,
              clients who want to brief monthly and never review weekly — the
              economics don&apos;t work for either side. We say so up front.
            </li>
            <li>
              <span>Local first.</span>{" "}
              Birkirkara, Sliema, Valletta, St Julians, Mosta, Gzira, Mellieha,
              Paola — we know the streets, the regulators (MGA, MFSA, MTA, MBR),
              and the seasonal rhythm of the island&apos;s sectors.
            </li>
          </ul>
        </div>
      </section>

      <section className={s.founder}>
        <div className={`${s.wrap} ${s.split}`}>
          <h2 data-testid="text-about-founder-h2">
            Founder
          </h2>
          <div>
          <p className={s.bio}>
            Mr Reddy founded OARC Digital after a decade running creative,
            engineering, and growth teams across Asia and the EU. The thesis
            was simple: a Malta-based studio that does all three properly
            instead of one or another.
          </p>
          <p className={s.linkedin}>
            <Link
              href="https://www.linkedin.com/in/sahanoarcdigital"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-founder-linkedin"
            >
              LinkedIn →
            </Link>
          </p>
          </div>
        </div>
      </section>

      <section className={s.services} data-testid="section-services">
        <div className={s.wrap}>
          <h2>Services we deliver</h2>
          <div className={s.cards}>
            <Link href="/services/seo-services" className={s.card} data-testid="link-about-seo">
              <div>Organic</div>
              <h3>SEO Services</h3>
              <p>Search visibility that compounds every month.</p>
            </Link>
            <Link href="/services/branding" className={s.card} data-testid="link-about-branding">
              <div>Identity</div>
              <h3>Branding & Identity</h3>
              <p>Brand systems that position you as the clear choice.</p>
            </Link>
            <Link href="/services/ai-consulting" className={s.card} data-testid="link-about-ai-consulting">
              <div>AI</div>
              <h3>AI Consulting</h3>
              <p>AI implementation designed around your business model.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className={s.visit}>
        <div className={s.wrap}>
          <p>Visit the studio or get in touch:</p>
          <address>
            Level 1, The Brewhouse,<br />
            Zone 2, Central Business District,<br />
            Mdina Road, {NAP.addressLocality} {NAP.postalCode}, Malta
          </address>
          <div className={s.reach}>
            <a
              href={`tel:${NAP.phoneE164}`}
              data-testid="link-about-phone"
            >
              {NAP.phoneDisplay}
            </a>
            <span>·</span>
            <a
              href={`mailto:${NAP.email}`}
              data-testid="link-about-email"
            >
              {NAP.email}
            </a>
            <span>·</span>
            <Link
              href="/contact"
              data-testid="link-about-contact"
            >
              Contact page
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
