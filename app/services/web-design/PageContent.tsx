"use client";

import { useEffect, useState } from "react";
import Link from 'next/link';
import { ArrowRight, Gauge, MousePointer2, TrendingUp, Timer, Users, Zap, ArrowUpRight, BarChart3, Target, Eye, ShoppingCart } from "lucide-react";
import Layout from "@/components/layout/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import FAQSection, { FAQItem } from "@/components/FAQSection";
import RelatedServices from "@/components/RelatedServices";

const heroImage = "/attached_assets/website-design-optimized.jpg";
const webImg1 = "/attached_assets/stock_images/modern_web_design_ux_d23df466.jpg";
const webImg2 = "/attached_assets/stock_images/modern_web_design_ux_62274473.jpg";
const webImg3 = "/attached_assets/stock_images/modern_web_design_ux_699e8c91.jpg";
const webImg4 = "/attached_assets/stock_images/modern_website_desig_4ba94acf.jpg";
const webAppImg = "/attached_assets/stock_images/modern_web_design_we_927d8700.jpg";

import MaltaContextBlock from "@/components/seo/MaltaContextBlock";
import s from "./webdesign.module.css";
export default function WebDesign() {
  const [activeMetric, setActiveMetric] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveMetric((prev) => (prev + 1) % 4);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const liveMetrics = [
    { label: "Page Speed", value: "0.8s", target: "<1.5s", status: "good" },
    { label: "Bounce Rate", value: "28%", target: "<35%", status: "good" },
    { label: "Conversion", value: "4.2%", target: ">3%", status: "good" },
    { label: "Mobile Score", value: "98", target: ">90", status: "good" },
  ];

  const webDesignFAQs: FAQItem[] = [
    { question: "What's included in web design services?", answer: "Strategy, wireframes, visual design, development, mobile optimization, and launch. Complete end-to-end website creation with ongoing support options." },
    { question: "How long does it take to build a website?", answer: "Simple websites take 3-4 weeks. Complex sites with custom functionality typically require 6-10 weeks from concept to launch." },
    { question: "What makes OARC's web design different?", answer: "We design for conversion, not just aesthetics. Every element is optimized to turn visitors into leads using data-driven design principles." },
    { question: "Do you build websites on WordPress?", answer: "We build on WordPress, Webflow, Shopify, and custom React applications. We recommend the platform that best suits your needs and goals." },
    { question: "Is the website mobile-friendly?", answer: "Absolutely. All our websites are fully responsive and optimized for mobile, tablet, and desktop. Mobile-first design is our standard approach." },
    { question: "Do you handle website hosting and maintenance?", answer: "Yes, we offer managed hosting and maintenance packages. Security updates, backups, and performance monitoring are all included." },
    { question: "What is the investment for web design?", answer: "Our web design packages are tailored to your project scope and business goals. Contact us for a custom quote." },
    { question: "Do you offer SEO with web design?", answer: "Yes, all websites include on-page SEO optimization. We also offer comprehensive SEO services as an add-on for ongoing visibility." }
  ];

  return (
    <Layout>
      <div className={s.page}>
      {/* HERO: Performance Dashboard Style */}
      <section className={s.hero}>
        <div className={s.heroPic}>
          <img 
            src={heroImage}
            alt="Web design"
            fetchPriority="high"
          />
        </div>
        
        <div className={s.heroIn}>
          <div className={s.heroGrid}>
            <div className={s.heroCopy}>
              <p className={s.kick}>Web Design & Development</p>
              <h1 className={s.h1} data-testid="heading-web-design" data-speakable>
                Web design Malta — websites that <em>actually convert</em>
              </h1>
              <p className={s.lede} data-speakable>
                Not just pretty. Profitable. Every pixel optimized for performance, every interaction designed to convert.
              </p>
              <p className={s.lede}>
                Websites are designed and built by the Web team at our <Link href="/" data-testid="link-home-context">digital agency in Malta</Link>.
              </p>
              
              <Link href="/contact" className={s.go}>
                <button
                  className={s.btn}
                  data-testid="button-get-audit"
                >
                  Get a Free UX Audit
                  <div className={s.arrow}>
                    <ArrowRight />
                  </div>
                </button>
              </Link>
            </div>

            {/* Live metrics dashboard */}
            <div className={s.dash}>
              <div className={s.dashTop}>
                <span>Live site performance</span>
                <span className={s.okay}>
                  <span className={s.dot}></span>
                  All systems healthy
                </span>
              </div>

              <div className={s.tiles}>
                {liveMetrics.map((metric, i) => (
                  <div 
                    key={i}
                    className={`${s.tile} ${activeMetric === i ? s.tileOn : ''}`}
                    data-testid={`metric-${i}`}
                  >
                    <div>{metric.label}</div>
                    <div className={s.tileNum}>{metric.value}</div>
                    <div>Target: {metric.target}</div>
                  </div>
                ))}
              </div>

              <div className={s.light}>
                <div className={s.lightRow}>
                  <span>Lighthouse Score</span>
                  <span className={s.lightNum}>99/100</span>
                </div>
                <div className={s.bar}>
                  <div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Case Study Spotlight with Before/After */}
      <ScrollReveal className={s.still}>
        <section className={s.sec}>
          <div className={s.wrap}>
            <div className={s.head}>
              <h2 className={s.h2}>Real results, <em>not mockups</em></h2>
              <p className={s.lead}>Actual performance improvements from recent projects</p>
            </div>

            {/* Featured case study */}
            <div className={s.case}>
              <div className={s.casePic}>
                <img src={webImg1} alt="SaaS website redesign" />
                <div className={s.flag}>
                  SaaS Redesign
                </div>
              </div>
              
              <div>
                <h3 className={s.caseTitle}>Fintech SaaS Platform</h3>
                <p className={s.caseText}>
                  Complete redesign of signup flow and pricing page. The old site had a 1.2% conversion rate with slow load times. We rebuilt it from scratch with conversion in mind.
                </p>
                
                <div className={s.stats}>
                  {[
                    { before: "1.2%", after: "4.8%", label: "Conversion Rate", change: "+300%" },
                    { before: "4.2s", after: "0.9s", label: "Load Time", change: "-78%" },
                    { before: "68%", after: "32%", label: "Bounce Rate", change: "-53%" },
                  ].map((stat, i) => (
                    <div key={i} className={s.stat} data-testid={`case-stat-${i}`}>
                      <div className={s.change}>{stat.change}</div>
                      <div className={s.was}>{stat.before}</div>
                      <div className={s.now}>{stat.after}</div>
                      <div className={s.what}>{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* More case thumbnails */}
            <div className={s.shots}>
              {[
                { img: webImg2, title: "E-commerce", metric: "+127% revenue" },
                { img: webImg3, title: "Lead Gen Site", metric: "+89% leads" },
                { img: webImg4, title: "SaaS Landing", metric: "+156% signups" },
                { img: webAppImg, title: "B2B Platform", metric: "+67% demos" },
              ].map((project, i) => (
                <div 
                  key={i}
                  className={s.shot}
                  data-testid={`project-${i}`}
                >
                  <img 
                    src={project.img}
                    alt={project.title}
                  />
                  <div className={s.shotText}>
                    <span className={s.shotNum}>{project.metric}</span>
                    <h4>{project.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* SECTION 3: Conversion Framework */}
      <ScrollReveal className={s.still}>
        <section className={`${s.sec} ${s.dark}`}>
          <div className={s.wrap}>
            <div className={s.head}>
              <h2 className={s.h2}>
                Our conversion framework
              </h2>
              <p className={s.lead}>
                Every website we build follows a proven methodology for turning visitors into customers.
              </p>
            </div>

            <div className={s.steps}>
              {[
                { 
                  icon: Eye, 
                  step: "Capture", 
                  title: "Above-the-fold impact",
                  desc: "Hook visitors in 3 seconds with clear value props, strong visuals, and obvious next steps.",
                  tactics: ["Hero messaging", "Social proof", "Clear CTA"]
                },
                { 
                  icon: MousePointer2, 
                  step: "Guide", 
                  title: "Intuitive user journeys",
                  desc: "Remove friction and lead visitors toward conversion with smart UX patterns.",
                  tactics: ["Progressive disclosure", "Sticky nav", "F-pattern layout"]
                },
                { 
                  icon: Target, 
                  step: "Convert", 
                  title: "Optimized conversion points",
                  desc: "Forms, CTAs, and checkout flows designed to maximize completion rates.",
                  tactics: ["Multi-step forms", "Urgency triggers", "Trust signals"]
                },
              ].map((phase, i) => (
                <div 
                  key={i}
                  className={s.step}
                  data-testid={`framework-${i}`}
                >
                  <div className={s.stepTop}>
                    <div className={s.stepIcon}>
                      <phase.icon />
                    </div>
                    <span className={s.stepName}>{phase.step}</span>
                  </div>
                  <h3>{phase.title}</h3>
                  <p>{phase.desc}</p>
                  <div className={s.chips}>
                    {phase.tactics.map((tactic, j) => (
                      <span key={j} className={s.chip}>
                        {tactic}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* SECTION 4: What We Build */}
      <ScrollReveal className={s.still}>
        <section className={s.sec}>
          <div className={s.wrap}>
            <h2 className={`${s.h2} ${s.solo}`}>
              Sites built for <em>specific goals</em>
            </h2>

            <div className={s.types}>
              {[
                { icon: TrendingUp, title: "SaaS Websites", desc: "Product pages, pricing, demo flows optimized for trial signups." },
                { icon: ShoppingCart, title: "E-commerce", desc: "Product pages, cart, checkout flows that reduce abandonment." },
                { icon: Target, title: "Lead Generation", desc: "Landing pages and forms designed for maximum lead capture." },
                { icon: BarChart3, title: "B2B Platforms", desc: "Professional sites that establish credibility and generate demos." },
                { icon: Zap, title: "Landing Pages", desc: "Single-purpose pages for campaigns, launches, and promotions." },
                { icon: Users, title: "Corporate Sites", desc: "Brand-forward sites that communicate company values and attract talent." },
              ].map((type, i) => (
                <div 
                  key={i}
                  className={s.type}
                  data-testid={`site-type-${i}`}
                >
                  <type.icon />
                  <h3>{type.title}</h3>
                  <p>{type.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* SECTION 5: Tech & Performance */}
      <section className={s.proof}>
        <div className={s.wrap}>
          <div className={s.proofGrid}>
            {[
              { value: "99/100", label: "Lighthouse Score" },
              { value: "<1s", label: "First Paint" },
              { value: "Mobile-First", label: "All Responsive" },
              { value: "A/B Ready", label: "Built for Testing" },
            ].map((stat, i) => (
              <div key={i} className={s.proofItem} data-testid={`perf-stat-${i}`}>
                <div className={s.proofNum}>{stat.value}</div>
                <div className={s.proofLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <div className={`${s.wrap} ${s.malta}`}>
          <MaltaContextBlock slug="web-design" />
      </div>

      <div className={s.faq}>
      <FAQSection 
        faqs={webDesignFAQs} 
        title="Frequently Asked Questions" 
        subtitle="Everything you need to know about our web design services" 
        schemaId="faq-web-design"
        emitJsonLd={false} 
      />
      </div>

      {/* Further Reading */}
      <section className={s.read}>
        <div className={s.wrap}>
          <h2>Further Reading</h2>
          <div className={s.reads}>
            {[
              { href: "/blog/web-design-malta", label: "Web Design in Malta: What It Costs and What You Actually Need", cat: "Guide" },
              { href: "/blog/paid-advertising-malta", label: "Facebook and Google Ads in Malta: What Paid Advertising Actually Costs", cat: "Paid Media" },
            ].map((a, i) => (
              <Link key={i} href={a.href}>
                <div className={s.readCard}>
                  <span className={s.cat}>{a.cat}</span>
                  <p>{a.label}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className={s.related}>
      <RelatedServices slug="/services/web-design" />
      </div>


      {/* FINAL CTA */}
      <section className={s.end}>
        <div className={s.wrap}>
          <h2>
            Want a site that <em>works harder?</em>
          </h2>
          <p>
            Get a free UX audit and see where your current site is losing conversions.
          </p>
          <Link href="/contact" className={s.go}>
            <button
              className={s.btn}
              data-testid="button-cta-audit"
            >
              Get Free UX Audit
              <div className={s.arrow}>
                <ArrowRight />
              </div>
            </button>
          </Link>
        </div>
      </section>
      </div>
    </Layout>
  );
}
