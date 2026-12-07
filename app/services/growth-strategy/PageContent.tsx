"use client";

import { useEffect } from "react";
import Link from 'next/link';
import { Lightbulb, Target, TrendingUp, Rocket, Map, Users, CheckCircle2, BarChart3, ArrowRight, Compass, Zap, LineChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { createServiceSchema } from "@/utils/structuredData";
import FAQSection, { FAQItem } from '@/components/FAQSection';
import RelatedServices from "@/components/RelatedServices";
import Bars from "./Bars";
import s from "./strategy.module.css";

const growthStrategyFAQs: FAQItem[] = [
  { question: "What is growth strategy consulting?", answer: "We help businesses identify growth levers, develop go-to-market plans, and build scalable systems for sustainable revenue growth." },
  { question: "How do you develop a growth strategy?", answer: "Research, analysis, opportunity mapping, and roadmap creation. We identify your highest-leverage growth opportunities and prioritize actions." },
  { question: "What industries do you work with?", answer: "B2B, SaaS, e-commerce, professional services, and startups. Our Malta base gives us strong EU market expertise." },
  { question: "How quickly can we see growth results?", answer: "Quick wins appear within 30-60 days. Sustainable growth systems typically show significant results within 3-6 months." },
  { question: "What makes OARC's growth strategy different?", answer: "We combine strategic thinking with execution capability. We don't just plan—we help you implement and measure results." },
  { question: "Do you offer fractional CMO services?", answer: "Yes, we provide fractional marketing leadership. Get senior strategy expertise without full-time executive costs." },
  { question: "What is the investment for growth strategy?", answer: "Our growth strategy packages are tailored to your business goals and growth stage. Contact us for a custom quote." },
  { question: "How do you measure growth success?", answer: "We track revenue growth, customer acquisition cost, lifetime value, and other key metrics aligned with your goals." }
];

export default function GrowthStrategy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <div className={`${s.page} ${s.sage}`}>
        <div className={`${s.hero} ${s.dark}`}>
          <div className={s.heroIn}>
            {/* BRANDED HERO IMAGE */}
            <div className={s.heroPic} data-testid="section-growth-proof-image">
              <img
                src="/images/optimized/growth-strategy-hero.webp"
                alt="OARC Digital growth strategy Malta — results-driven approach where clients close deals while competitors focus only on content | OARC Digital"
                width={1080}
                height={1080}
                fetchPriority="high"
                data-testid="img-growth-strategy-proof"
              />
            </div>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "ImageObject",
                name: "OARC Digital growth strategy Malta — results-driven approach where clients close deals while competitors focus only on content",
                description: "OARC Digital growth strategy results — while competitors post content, Malta clients build revenue systems that compound month after month.",
                url: "https://oarcdigital.com/images/optimized/growth-strategy-hero.webp",
                width: 1920,
                height: 1920,
                contentUrl: "https://oarcdigital.com/images/optimized/growth-strategy-hero.webp",
              }) }}
            />

            {/* Hero Section */}
            <section>
              <div className={s.pill}>
                <Lightbulb />
                <span>Strategic Growth Partner</span>
              </div>
              <h1 className={s.h1}>
                Strategy that <span className={s.acc}>accelerates growth</span>
              </h1>
              <p className={s.lede}>
                Transform uncertainty into opportunity. Our growth strategists partner with you to validate markets, run experiments, and build roadmaps that turn ambitious visions into market leadership.
              </p>
              <div className={s.ctas}>
                <Link href="/contact">
                  <Button size="lg" className={s.btn} data-testid="button-get-started">
                    Start Strategic Planning
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className={s.btn2} data-testid="button-view-case-studies">
                  View Growth Results
                </Button>
              </div>
            </section>
          </div>
        </div>

        {/* Strategic Focus Areas */}
        <section className={`${s.strip} ${s.tint}`}>
          <div className={s.stripIn}>
            {['Market Entry Strategy', 'Growth Experiments', 'Scaling Roadmaps', 'Go-to-Market', 'Unit Economics', 'Competitive Analysis'].map((type, i) => (
              <div key={i}>{type}</div>
            ))}
          </div>
        </section>

        {/* Case Study */}
        <section className={`${s.sec} ${s.tint}`}>
          <div className={`${s.in} ${s.proof}`}>
            <div className={s.tag}>CASE STUDY</div>
            <h3>
              How we helped a SaaS startup go from $0 to $2M ARR in 18 months
            </h3>
            <div className={s.nums}>
              <div>
                <div className={s.num}>$2M ARR</div>
                <div className={s.what}>From zero revenue in 18 months</div>
              </div>
              <div>
                <div className={s.num}>3 pivots</div>
                <div className={s.what}>Strategic repositioning based on data</div>
              </div>
              <div>
                <div className={s.num}>$5M seed</div>
                <div className={s.what}>Raised from top-tier VCs</div>
              </div>
            </div>
            <p className={s.story}>
              Through rigorous market validation, rapid experimentation, and strategic pivots based on customer data, we helped this B2B SaaS company find product-market fit and scale. We ran 47 growth experiments in 12 months, optimized their go-to-market strategy, and built a repeatable sales process that attracted investor attention.
            </p>
            <div className={s.chips}>
              {['Market Validation', 'Growth Experiments', 'GTM Strategy', 'Investor Prep', 'Sales Process Design'].map((tag, i) => (
                <span key={i}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Strategy Frameworks */}
        <section className={`${s.sec} ${s.dark}`}>
          <div className={s.in}>
            <div className={s.head}>
              <div className={s.tag}>STRATEGY FRAMEWORKS</div>
              <h2 className={s.h2}>
                Proven methodologies. <span className={s.acc}>Real results.</span>
              </h2>
              <p className={s.lead}>
                Strategic frameworks refined across 100+ growth engagements
              </p>
            </div>

            <div className={s.cards}>
              {[
                { 
                  name: "Market Validation Sprint", 
                  desc: "Validate your market opportunity in weeks, not months. Customer interviews, competitive analysis, and demand testing to derisk your next move.",
                  icon: Target,
                  features: ["Customer discovery", "Competitive mapping", "Demand testing", "ICP definition"]
                },
                { 
                  name: "Growth Experiment System", 
                  desc: "Build a culture of rapid experimentation. Hypothesis-driven testing, prioritization frameworks, and learning loops that compound growth.",
                  icon: Rocket,
                  features: ["Experiment design", "ICE prioritization", "Testing protocols", "Learning synthesis"]
                },
                { 
                  name: "Go-to-Market Strategy", 
                  desc: "Launch with confidence. Positioning, messaging, channel strategy, and launch plans that maximize market impact and minimize waste.",
                  icon: Map,
                  features: ["Positioning", "Channel strategy", "Launch planning", "Messaging matrix"]
                },
                { 
                  name: "Scaling Roadmap", 
                  desc: "Plan your path from current state to market leadership. Milestone planning, resource allocation, and strategic sequencing for sustainable growth.",
                  icon: TrendingUp,
                  features: ["Milestone planning", "Resource mapping", "Risk mitigation", "Growth levers"]
                },
                { 
                  name: "Unit Economics Deep Dive", 
                  desc: "Understand the true economics of your business. CAC, LTV, payback periods, and margin analysis to ensure profitable growth.",
                  icon: LineChart,
                  features: ["CAC analysis", "LTV modeling", "Payback optimization", "Margin improvement"]
                },
                { 
                  name: "Strategic Advisory", 
                  desc: "Ongoing strategic partnership. Regular strategy sessions, board prep, investor relations support, and executive coaching.",
                  icon: Users,
                  features: ["Weekly syncs", "Board prep", "Investor support", "Executive coaching"]
                },
              ].map((framework, i) => (
                <div key={i} className={s.card} data-testid={`card-framework-${i}`}>
                  <div className={s.tile}><framework.icon /></div>
                  <h3>{framework.name}</h3>
                  <p>{framework.desc}</p>
                  <div className={s.ticks}>
                    {framework.features.map((feature, j) => (
                      <div key={j}>
                        <CheckCircle2 />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What's Included */}
        <section className={s.sec}>
          <div className={`${s.in} ${s.split}`}>
            <div>
              <h2 className={s.h2}>
                Complete strategy partnership
              </h2>
              <p className={s.lead}>
                From initial assessment to ongoing advisory, we're your strategic growth partner
              </p>
            </div>

            <div className={s.rows}>
              {[
                { name: "Strategic Assessment", desc: "Closely examine your business, market, competition, and opportunities. Identify the highest-impact growth levers." },
                { name: "Growth Roadmap", desc: "Detailed 12-month strategic plan with clear milestones, KPIs, and action items. Know exactly what to do and when." },
                { name: "Experiment Design", desc: "Prioritized experiment backlog with hypotheses, success metrics, and testing protocols. Build a culture of rapid learning." },
                { name: "Weekly Strategy Sessions", desc: "Regular working sessions to review progress, remove blockers, and adapt strategy based on learnings." },
                { name: "Executive Coaching", desc: "1-on-1 support for founders and executives navigating growth challenges. Strategic thinking partner in your corner." },
                { name: "Investor & Board Support", desc: "Pitch deck strategy, board meeting prep, investor intro support. Help you tell your growth story effectively." },
              ].map((item, i) => (
                <div key={i} className={s.row} data-testid={`card-service-${i}`}>
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className={`${s.sec} ${s.dark}`}>
          <div className={s.in}>
            <div className={s.head}>
              <h2 className={s.h2}>
                How we work: <span className={s.acc}>Assess, plan, execute</span>
              </h2>
              <p className={s.lead}>
                A proven approach to strategic growth
              </p>
            </div>

            <div className={s.steps}>
              {[
                { phase: "Discovery", desc: "Deep immersion in your business, market, and goals. Customer interviews, data analysis, competitive research.", duration: "2 weeks" },
                { phase: "Strategy Development", desc: "Synthesize insights into a comprehensive growth strategy. Prioritized initiatives, resource requirements, timeline.", duration: "2 weeks" },
                { phase: "Execution Planning", desc: "Translate strategy into actionable playbooks. Experiment designs, team assignments, success metrics.", duration: "1 week" },
                { phase: "Ongoing Advisory", desc: "Regular strategy sessions, progress reviews, and adaptive planning. Continuous optimization based on results.", duration: "Ongoing" },
              ].map((step, i) => (
                <div key={i} className={s.step} data-testid={`process-step-${i}`}>
                  <div className={s.dot}>
                    <span>{i + 1}</span>
                  </div>
                  <div className={s.stepText}>
                    <div className={s.stepHead}>
                      <h3>{step.phase}</h3>
                      <span className={s.when}>{step.duration}</span>
                    </div>
                    <p>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <div className={s.faq}>
          <FAQSection faqs={growthStrategyFAQs} title="Frequently Asked Questions" subtitle="Everything you need to know about growth strategy" schemaId="faq-growth-strategy" />
        </div>

        {/* CTA */}
        <section className={`${s.end} ${s.dark}`}>
          <div className={s.in}>
            <h2>
              Ready to accelerate your growth?
            </h2>
            <p>
              Let's discuss your growth challenges and explore how strategic partnership can help you reach your goals faster.
            </p>
            <div className={s.ctas}>
              <Link href="/contact">
                <Button size="lg" className={s.btn} data-testid="button-cta-primary">
                  Book Strategy Call
                  <ArrowRight />
                </Button>
              </Link>
            </div>
          </div>
          <Bars />
        </section>

        {/* Related Services */}
        <section className={s.more}>
          <div className={s.in}>
            <h2>Related Services</h2>
            <div className={s.moreGrid}>
              <Link href="/services/ai-consulting">
                <div className={s.moreCard} data-testid="related-service-ai-consulting">
                  <h3>AI Consulting</h3>
                  <p>AI readiness assessment and implementation roadmap for your business.</p>
                </div>
              </Link>
              <Link href="/services/performance-analytics">
                <div className={s.moreCard} data-testid="related-service-analytics">
                  <h3>Performance Analytics</h3>
                  <p>Custom dashboards, ROI tracking, and data-driven insights.</p>
                </div>
              </Link>
              <Link href="/services/customer-acquisition">
                <div className={s.moreCard} data-testid="related-service-acquisition">
                  <h3>Customer Acquisition</h3>
                  <p>Scale your customer base with proven acquisition systems.</p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <div className={s.related}>
          <RelatedServices slug="/services/growth-strategy" />
        </div>
      </div>
    </Layout>
  );
}
