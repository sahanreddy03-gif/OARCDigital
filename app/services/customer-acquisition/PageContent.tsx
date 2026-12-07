"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Target, TrendingUp, BarChart3, Globe, DollarSign, Zap, Shield, Database, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import FAQSection, { type FAQItem } from "@/components/FAQSection";
import RelatedServices from "@/components/RelatedServices";
import MaltaContextBlock from "@/components/seo/MaltaContextBlock";
import css from "./acquisition.module.css";

const heroImage = "/images/services/smiling-business-owner-office.webp";

const customerAcquisitionFAQs: FAQItem[] = [
  {
    question: "What does customer acquisition mean at OARC?",
    answer: "End-to-end engineering of getting a stranger to become a paying customer at a known, repeatable cost. That means paid channels, organic channels, the landing page, the lifecycle email, the AI qualification, and the attribution model that ties them together — all measured against one number: cost-per-acquired-customer, benchmarked against contribution margin per cohort.",
  },
  {
    question: "What is a reasonable cost-per-acquired-customer for a Malta business?",
    answer: "It depends entirely on your contribution margin and customer lifetime value. A Malta accountancy with €3,000 LTV and a 3-month sales cycle should target a CPA below €300 (10:1 LTV-to-CPA ratio minimum). We will not accept an engagement without a clear CPA target defined upfront — that is the number we optimise toward and report against weekly.",
  },
  {
    question: "How is customer acquisition different from lead generation?",
    answer: "Lead generation is top-of-funnel: qualified meetings into your closer's calendar. Customer acquisition is the full funnel — from first ad impression to signed contract or first purchase. If your close rate is healthy and the bottleneck is meetings, you need lead generation. If your issue is converting traffic or managing cost at scale across multiple channels, you need customer acquisition.",
  },
  {
    question: "How do you handle attribution after iOS 14?",
    answer: "We run a three-layer attribution model: (1) server-side conversion APIs on every paid platform — Meta CAPI, Google Enhanced Conversions, TikTok Events API, LinkedIn CAPI — so platform-reported numbers are usable; (2) first-party warehouse data joined on session, user, and customer ID to build cohorts and LTV; (3) quarterly geo-incrementality testing as the source of truth for incremental contribution per channel.",
  },
  {
    question: "What ad spend do you need to manage?",
    answer: "The minimum monthly ad spend for the Acquisition Retainer to make commercial sense is roughly €8k/month — below that, the management fee is a disproportionate share of total cost, and a quarterly OARC audit plus a freelancer is a better fit. Above €100k/month spend, we move clients to a Performance Media Pod with embedded buying capacity.",
  },
  {
    question: "Do you manage creative as well as media buying?",
    answer: "Yes. Ad creative production — images, video, static copy — is included in the Retainer. We run systematic creative testing: new variants go live weekly, underperforming variants are paused within 7 days, and creative learnings are documented in a shared repository so every test informs the next.",
  },
];

const channels = [
  {
    icon: Target,
    title: "Meta Ads",
    desc: "Facebook and Instagram. Full-funnel campaigns from awareness to conversion. CAPI server-side tracking, dynamic creative, lookalike expansion.",
  },
  {
    icon: Globe,
    title: "Google Ads",
    desc: "Search, Shopping, Performance Max. Capturing high-intent buyers. Enhanced Conversions configured on day one.",
  },
  {
    icon: Users,
    title: "LinkedIn Ads",
    desc: "B2B decision-maker targeting by job title, company, and industry. Lead Gen Forms, sponsored InMail, account-based targeting.",
  },
  {
    icon: Zap,
    title: "Lifecycle Email",
    desc: "Post-acquisition nurture sequences, onboarding automations, and re-engagement campaigns. Owned channel with zero CPM.",
  },
];

const attributionStack = [
  {
    layer: "Layer 1",
    title: "Server-side conversion APIs",
    desc: "Meta CAPI, Google Enhanced Conversions, TikTok Events API, LinkedIn CAPI. Platform-reported numbers are usable again.",
  },
  {
    layer: "Layer 2",
    title: "First-party data warehouse",
    desc: "Session, user, and customer IDs joined in your warehouse. Cohort analysis and LTV built on data you own.",
  },
  {
    layer: "Layer 3",
    title: "Geo-incrementality testing",
    desc: "Quarterly geographic holdout tests. The source of truth for each channel's actual contribution to revenue.",
  },
];

export default function CustomerAcquisition() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <div className={css.page}>
      {/* Structured data — ImageObject for hero */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ImageObject",
            "url": "https://oarcdigital.com/images/services/smiling-business-owner-office.webp",
            "name": "Confident business professional — customer acquisition and growth strategy for Malta businesses",
            "description": "Customer acquisition strategy — OARC Digital delivers full-funnel CPA-measured customer acquisition for Malta and EU businesses through multi-channel paid media and attribution engineering.",
            "width": 1920,
            "height": 1280,
            "representativeOfPage": true,
          }),
        }}
      />

      {/* HERO */}
      <section className={`${css.hero} ${css.dark}`}>
        <div className={css.heroPic}>
          <img
            src={heroImage}
            alt="Confident business professional reviewing customer acquisition data — full-funnel growth strategy for Malta businesses | OARC Digital"
            fetchPriority="high"
            width={1024}
            height={683}
          />
        </div>
        <div className={css.heroCopy}>
          <div className={css.tag}>
            <TrendingUp aria-hidden="true" />
            <span>Customer Acquisition Malta</span>
          </div>
          <h1
            className={css.h1}
            data-testid="heading-customer-acquisition"
            data-speakable
          >
            Turn qualified leads into{" "}
            <span className={css.hi}>paying clients — faster.</span>
          </h1>
          <p className={css.lead} data-speakable>
            End-to-end customer acquisition engineering. We build the attribution model, run the channels, and report one number: cost-per-acquired-customer. Benchmarked weekly against your contribution margin.
          </p>
          <div className={css.ctas}>
            <Link href="/contact">
              <Button size="lg" className={`${css.btn} ${css.yellow}`} data-testid="button-get-started">
                Get Acquisition Audit
                <ArrowRight />
              </Button>
            </Link>
            <Link href="/services/lead-generation">
              <Button size="lg" variant="outline" className={`${css.btn} ${css.outline}`} data-testid="button-view-lead-gen">
                Need Leads First?
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className={css.stats}>
        <div className={css.in}>
          <div className={css.statGrid}>
            {[
              { value: "One", label: "KPI we optimise: cost-per-acquired-customer" },
              { value: "3-layer", label: "Attribution model: CAPI + first-party + incrementality" },
              { value: "€8k+", label: "Minimum monthly ad spend for Retainer" },
              { value: "Weekly", label: "CPA reporting against SOW target" },
            ].map((s, i) => (
              <div key={i} className={css.stat} data-testid={`stat-${i}`}>
                <div className={css.num}>{s.value}</div>
                <div className={css.label}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT CA MEANS */}
      <section className={css.sec}>
        <div className={css.in}>
          <div>
            <div className={css.def}>
              <div className={css.copy}>
                <div className={css.tag}>The real definition</div>
                <h2 className={css.h2}>
                  Customer acquisition, measured in CPA — not impressions
                </h2>
                <p>
                  Most Malta SMEs we audit have the pieces — a Meta account, a Google account, a Mailchimp list, a HubSpot CRM — but the pieces do not talk to each other. CPA is unknowable because attribution is broken. Channel decisions are made on platform-reported numbers (which over-credit themselves) instead of first-party data (which does not).
                </p>
                <p>
                  Customer acquisition is run by the Performance marketing and Strategy teams at our <Link href="/" data-testid="link-home-context">full-service marketing agency in Malta</Link>.
                </p>
                <p>
                  The first month of any Acquisition Retainer is dedicated to fixing the attribution layer. Spending more before you can measure is how you waste two quarters and a significant budget.
                </p>
                <p>
                  Once attribution is honest, we run the channels, test the creative, and optimise the funnel — with a single weekly number: cost-per-acquired-customer versus the target agreed in your SOW.
                </p>
              </div>
              <div className={css.facts}>
                {[
                  { label: "Our primary KPI", value: "Cost-per-acquired-customer" },
                  { label: "How we measure it", value: "First-party data + server-side APIs + incrementality tests" },
                  { label: "Reporting cadence", value: "Weekly CPA dashboard + monthly strategy review" },
                  { label: "Minimum ad spend", value: "€8k/month for the Retainer to make commercial sense" },
                  { label: "What we do NOT report as success", value: "Impressions, clicks, MQLs, or platform-claimed conversions alone" },
                  { label: "Creative included", value: "Yes — ad creative, copy, landing page reviews all included" },
                ].map((item, i) => (
                  <div key={i} className={css.fact}>
                    <CheckCircle2 aria-hidden="true" />
                    <div>
                      <div className={css.factLabel}>{item.label}</div>
                      <div className={css.factValue}>{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHANNELS */}
      <section className={`${css.sec} ${css.dark}`}>
        <div className={css.in}>
          <div>
            <div className={`${css.head} ${css.split}`}>
              <div className={css.tag}>Channel strategy</div>
              <h2 className={css.h2}>
                Channel-agnostic. Attribution-first.
              </h2>
              <p className={css.lead}>
                We do not chase channels because they are fashionable. Channel mix is determined by your ICP and the data from your Acquisition Audit.
              </p>
            </div>
          </div>
          <div className={`${css.grid} ${css.four} ${css.rise}`}>
            {channels.map((ch, i) => (
              <div key={i}>
                <div className={css.card} data-testid={`channel-${i}`}>
                  <div className={css.tile}>
                    <ch.icon aria-hidden="true" />
                  </div>
                  <h3 className={css.h3}>{ch.title}</h3>
                  <p>{ch.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ATTRIBUTION */}
      <section className={css.sec}>
        <div className={css.in}>
          <div>
            <div className={`${css.head} ${css.split}`}>
              <div className={css.tag}>Attribution engineering</div>
              <h2 className={css.h2}>
                The work that makes everything else honest
              </h2>
              <p className={css.lead}>
                Post-iOS 14, post-cookie-deprecation, attribution is hard. We run a three-layer model so every channel decision is based on data you own, not data a platform reported about itself.
              </p>
            </div>
          </div>
          <div className={`${css.grid} ${css.rise}`}>
            {attributionStack.map((item, i) => (
              <div key={i}>
                <div className={css.layer} data-testid={`attribution-layer-${i}`}>
                  <div className={css.layerNo}>{item.layer}</div>
                  <h3 className={css.h3}>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className={`${css.sec} ${css.dark}`}>
        <div className={css.in}>
          <div>
            <div className={css.head}>
              <div className={css.tag}>Transparent pricing</div>
              <h2 className={css.h2}>
                Three ways to engage
              </h2>
            </div>
          </div>
          <div className={`${css.grid} ${css.tiers} ${css.rise}`}>
            {[
              {
                name: "Acquisition Audit",
                price: "Custom quote",
                target: "Two-week diagnostic",
                desc: "Every channel, every tracker, every funnel step measured. 90-day execution roadmap delivered. No commitment required.",
                items: ["Full channel audit", "Attribution gap analysis", "Funnel conversion review", "90-day roadmap with priorities"],
                cta: "Book Audit",
              },
              {
                name: "Acquisition Retainer",
                price: "Custom quote",
                target: "Ongoing multi-channel delivery",
                desc: "Channel management, creative testing, attribution reporting, and bi-weekly strategy calls. Minimum €8k/month ad spend.",
                items: ["Multi-channel campaign management", "Weekly CPA dashboard", "Creative testing (new variants weekly)", "Monthly strategy review"],
                cta: "Start Retainer",
                featured: true,
              },
              {
                name: "Growth Engine Build",
                price: "Custom quote",
                target: "12-week build, then handed over",
                desc: "Attribution stack, channel architecture, AI qualification agents, reporting dashboards — built and handed to your team.",
                items: ["Attribution infrastructure build", "Channel architecture setup", "AI qualification agent", "Dashboards + team handover"],
                cta: "Discuss Build",
              },
            ].map((tier, i) => (
              <div
                key={i}
                className={tier.featured ? `${css.tier} ${css.tierOn}` : css.tier}
                data-testid={`pricing-tier-${i}`}
              >
                <div className={css.tierName}>{tier.name}</div>
                <div className={css.price}>{tier.price}</div>
                <div className={css.target}>{tier.target}</div>
                <p>{tier.desc}</p>
                <ul className={css.ticks}>
                  {tier.items.map((item, j) => (
                    <li key={j}>
                      <CheckCircle2 aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <Button
                    className={`${css.btn} ${tier.featured ? css.solid : css.white}`}
                    data-testid={`button-cta-${i}`}
                  >
                    {tier.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO IT IS FOR */}
      <section className={`${css.sec} ${css.tint}`}>
        <div className={css.in}>
          <div>
            <div className={css.head}>
              <div className={css.tag}>Who we serve</div>
              <h2 className={css.h2}>
                Built for ambitious brands spending money{" "}
                <span className={css.hi}>they cannot fully account for yet</span>
              </h2>
            </div>
          </div>
          <div className={`${css.grid} ${css.three} ${css.rise}`}>
            {[
              { title: "DTC and e-commerce brands", desc: "Meta + Google Shopping + TikTok with full ROAS tracking. From product launches to seasonal peaks — predictable CPA at scale." },
              { title: "B2B SaaS companies", desc: "LinkedIn paid + Google Search + outbound SDR. Optimised for demo bookings and MRR growth, not vanity MQL counts." },
              { title: "Malta professional services", desc: "Google Local + Facebook neighbourhood targeting + LinkedIn for senior decision-makers. Built for Valletta, Sliema, and the broader Malta B2B market." },
              { title: "iGaming and fintech operators", desc: "Compliance-aware channel strategy for Malta's highly regulated operators. Performance-based creative with strict brand-safety controls." },
              { title: "Health and wellness brands", desc: "HIPAA-aware tracking, educational content strategy, local and regional targeting for healthcare businesses expanding across Malta and the EU." },
              { title: "Consumer apps and SaaS", desc: "App install campaigns, in-app event optimisation, cohort-based retention targeting. Scalable user acquisition with LTV-informed bidding." },
            ].map((item, i) => (
              <div key={i} className={css.card} data-testid={`use-case-${i}`}>
                <div className={css.tile}>
                  <DollarSign aria-hidden="true" />
                </div>
                <h3 className={css.h3}>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERNAL LINK — ADJACENT SERVICES */}
      <section className={`${css.sec} ${css.dark}`}>
        <div className={css.in}>
          <div className={`${css.head} ${css.split}`}>
            <h2 className={css.h2}>Where customer acquisition fits in your growth stack</h2>
            <p className={css.lead}>Customer acquisition is the conversion layer. It works best when paired with the right upstream and downstream services.</p>
          </div>
          <div className={`${css.grid} ${css.tiers} ${css.rise}`}>
            {[
              { title: "Need qualified meetings first?", desc: "Lead generation delivers qualified meetings into your closer's calendar — the upstream input to customer acquisition.", href: "/services/lead-generation", cta: "See Lead Generation" },
              { title: "Want to automate post-acquisition?", desc: "Revenue automation turns acquired customers into recurring revenue through lifecycle automation and AI-driven upsell sequences.", href: "/services/revenue-automation", cta: "See Revenue Automation" },
              { title: "Need a broader growth system?", desc: "Our Solutions pillar shows how acquisition, automation, and creative work together as a single growth engine.", href: "/solutions", cta: "See Solutions" },
            ].map((link, i) => (
              <Link key={i} href={link.href} className={css.next}>
                <div className={css.card} data-testid={`adjacent-service-${i}`}>
                  <h3 className={css.h3}>{link.title}</h3>
                  <p>{link.desc}</p>
                  <div className={css.go}>
                    {link.cta} <ArrowRight aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW CUSTOMER ACQUISITION FAILS */}
      <section className={css.sec}>
        <div className={css.in}>
          <div>
            <div className={`${css.head} ${css.split}`}>
              <div className={css.tag}>The most common mistakes</div>
              <h2 className={css.h2}>
                Why customer acquisition programmes fail
              </h2>
              <p className={css.lead}>
                Most Malta SMEs we audit are spending money on the right channels — but making one of these five structural errors that make their CPA unknowable and their channel decisions guesswork.
              </p>
            </div>
          </div>
          <div className={`${css.grid} ${css.three} ${css.rise}`}>
            {[
              {
                num: "01",
                title: "Broken attribution",
                desc: "Platform-reported conversions double-count because each channel claims the last click. Without server-side conversion APIs and a first-party data layer, you cannot know which channel drove a customer.",
              },
              {
                num: "02",
                title: "Optimising for MQLs, not CPA",
                desc: "Marketing teams report MQL counts; finance teams report revenue. When the KPI chain is broken — when MQLs do not map reliably to revenue — budget allocation is based on fiction.",
              },
              {
                num: "03",
                title: "Channel-first, not audience-first",
                desc: "Choosing Meta because it is familiar, or Google because a competitor runs it, produces mediocre results. Channel decisions should come from your ICP and attribution data, not from agency bias.",
              },
              {
                num: "04",
                title: "No creative testing discipline",
                desc: "Running the same ad creative for three months, hoping it still works. Successful customer acquisition requires systematic creative refresh — new variants weekly, underperformers paused within seven days.",
              },
              {
                num: "05",
                title: "Scaling before proving profitability",
                desc: "Doubling ad spend on a campaign that has not proven contribution-margin-positive in a small test is a reliable way to lose money faster. Prove CPA at €2k/month before scaling to €20k.",
              },
              {
                num: "06",
                title: "Ignoring post-acquisition economics",
                desc: "Optimising CPA without modelling LTV leads to acquiring customers who churn. The right acquisition target is not the lowest CPA — it is the lowest CPA for a cohort with acceptable 12-month LTV.",
              },
            ].map((item, i) => (
              <div key={i}>
                <div className={css.card} data-testid={`failure-mode-${i}`}>
                  <div className={css.tile}>{item.num}</div>
                  <h3 className={css.h3}>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MALTA CONTEXT */}
      <MaltaContextBlock slug="customer-acquisition" />

      {/* FAQ */}
      <div className={css.faq}>
      <FAQSection
        faqs={customerAcquisitionFAQs}
        title="Customer acquisition questions, answered directly"
        subtitle="What Malta and EU businesses need to know before engaging a performance marketing partner"
        schemaId="faq-customer-acquisition"
      />
      </div>

      {/* FINAL CTA */}
      <section className={css.end}>
        <div className={css.in}>
          <div className={`${css.panel} ${css.dark}`}>
          <h2 className={css.h2}>
            Start with the audit.{" "}
            <span className={css.hi}>Know your CPA in two weeks.</span>
          </h2>
          <div>
          <p>
            The Acquisition Audit maps every channel, every tracker, and every funnel step — and delivers a 90-day roadmap with clear priorities and spend recommendations. No commitment required beyond the audit itself.
          </p>
          <p>
            Used by Malta-based SaaS companies, professional services firms, and DTC brands to understand where their acquisition money is actually going before scaling spend.
          </p>
          <Link href="/contact">
            <Button size="lg" className={`${css.btn} ${css.yellow}`} data-testid="button-final-cta">
              Book Acquisition Audit
              <ArrowRight />
            </Button>
          </Link>
          </div>
          </div>
        </div>
      </section>

      <div className={css.related}>
        <RelatedServices slug="/services/customer-acquisition" />
      </div>
      </div>
    </Layout>
  );
}

export { customerAcquisitionFAQs };
