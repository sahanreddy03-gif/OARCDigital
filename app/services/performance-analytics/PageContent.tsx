"use client";

import { useEffect } from "react";
import Link from 'next/link';
import { LineChart, BarChart3, PieChart, TrendingUp, Target, Eye, CheckCircle2, ArrowRight, Database, Zap, Clock, DollarSign, Users, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { createServiceSchema } from "@/utils/structuredData";
import FAQSection, { FAQItem } from "@/components/FAQSection";
import RelatedServices from "@/components/RelatedServices";
import Bars from "../growth-strategy/Bars";
import s from "../growth-strategy/strategy.module.css";

const analyticsFAQs: FAQItem[] = [
  { question: "What is performance analytics?", answer: "Data-driven analysis of your marketing and business performance. We track, measure, and optimize every touchpoint for maximum ROI." },
  { question: "What platforms do you track?", answer: "Google Analytics, Meta Ads, Google Ads, CRM data, and custom integrations. Unified dashboards showing your complete picture." },
  { question: "How do you handle attribution?", answer: "Multi-touch attribution modeling shows true conversion paths. We track the full customer journey across all channels." },
  { question: "What makes OARC's analytics different?", answer: "Actionable insights, not just data. We translate numbers into recommendations that directly improve your results." },
  { question: "Do you provide real-time reporting?", answer: "Yes, live dashboards accessible 24/7. Automated alerts for significant changes and regular strategic reviews." },
  { question: "Can you help with data privacy compliance?", answer: "Absolutely. GDPR-compliant tracking setup, cookie consent, and privacy-first analytics configurations." },
  { question: "What is the investment for analytics services?", answer: "Our analytics packages are tailored to your reporting needs and optimization goals. Contact us for a custom quote." },
  { question: "Do you help implement tracking?", answer: "Yes, complete implementation including pixel setup, event tracking, UTM strategies, and conversion tracking." }
];

export default function PerformanceAnalytics() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout navTheme="light">
      <div className={`${s.page} ${s.sky}`}>
        {/* Hero Section */}
        <section className={`${s.hero} ${s.tint}`}>
          <div className={s.heroIn}>
            <div>
              <div className={s.pill}>
                <LineChart />
                <span>Data-Driven Growth</span>
              </div>
              <h1 className={s.h1}>
                Performance analytics — <span className={s.acc}>insights that drive decisions</span>
              </h1>
              <p className={s.lede}>
                Stop guessing, start knowing. Custom analytics dashboards, attribution modeling, and performance reporting that transform raw data into actionable growth strategies.
              </p>
              <p className={s.lede}>
                Dashboards and reports are built by the Performance marketing team at our <Link href="/" className={s.link} data-testid="link-home-context">marketing agency in Malta</Link>.
              </p>
              <div className={s.ctas}>
                <Link href="/contact">
                  <Button size="lg" className={s.btn} data-testid="button-get-started">
                    Get Custom Dashboard
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className={s.btn2} data-testid="button-view-case-studies">
                  See Analytics in Action
                </Button>
              </div>
            </div>
          </div>
          <Bars />
        </section>

        {/* Analytics Capabilities */}
        <section className={`${s.strip} ${s.dark}`}>
          <div className={s.stripIn}>
            {['Custom Dashboards', 'ROI Tracking', 'Attribution Modeling', 'Cohort Analysis', 'Predictive Analytics', 'Real-time Reporting'].map((type, i) => (
              <div key={i}>{type}</div>
            ))}
          </div>
        </section>

        {/* Case Study */}
        <section className={`${s.sec} ${s.dark}`}>
          <div className={`${s.in} ${s.proof}`}>
            <div className={s.tag}>CASE STUDY</div>
            <h3>
              How we saved $340K in wasted ad spend with proper attribution
            </h3>
            <div className={s.nums}>
              <div>
                <div className={s.num}>$340K saved</div>
                <div className={s.what}>Reallocated from underperforming channels</div>
              </div>
              <div>
                <div className={s.num}>3.2x ROAS</div>
                <div className={s.what}>Up from 1.4x with better attribution</div>
              </div>
              <div>
                <div className={s.num}>Real-time</div>
                <div className={s.what}>Dashboard updates every 15 minutes</div>
              </div>
            </div>
            <p className={s.story}>
              This e-commerce brand was making decisions based on last-click attribution, missing the full picture of their customer journey. We implemented multi-touch attribution, built custom dashboards, and discovered that 40% of their ad budget was going to channels that weren't actually driving conversions. Reallocating spend based on true ROI transformed their marketing efficiency.
            </p>
            <div className={s.chips}>
              {['Multi-touch Attribution', 'Custom Dashboards', 'Channel Analysis', 'Budget Optimization', 'Real-time Tracking'].map((tag, i) => (
                <span key={i}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Analytics Solutions */}
        <section className={s.sec}>
          <div className={s.in}>
            <div className={s.head}>
              <div className={s.tag}>ANALYTICS SOLUTIONS</div>
              <h2 className={s.h2}>
                Data clarity. <span className={`${s.acc} ${s.box}`}>Growth velocity.</span>
              </h2>
              <p className={s.lead}>
                From raw data to actionable insights that grow revenue
              </p>
            </div>

            <div className={s.cards}>
              {[
                { 
                  name: "Custom Dashboard Development", 
                  desc: "Beautiful, intuitive dashboards tailored to your KPIs. Real-time data visualization that keeps your entire team aligned on what matters.",
                  icon: BarChart3,
                  features: ["Real-time updates", "Custom KPIs", "Team access", "Mobile-friendly"]
                },
                { 
                  name: "Multi-touch Attribution", 
                  desc: "Understand the true customer journey. See which touchpoints actually drive conversions and allocate budget accordingly.",
                  icon: Layers,
                  features: ["Journey mapping", "Channel weighting", "Conversion paths", "Budget recommendations"]
                },
                { 
                  name: "ROI & Revenue Tracking", 
                  desc: "Know exactly what each marketing dollar returns. Track ROI by channel, campaign, and creative with complete accuracy.",
                  icon: DollarSign,
                  features: ["Channel ROI", "Campaign tracking", "Creative performance", "Revenue attribution"]
                },
                { 
                  name: "Cohort & Retention Analysis", 
                  desc: "Understand customer behavior over time. Track cohorts, identify churn risks, and optimize for lifetime value.",
                  icon: Users,
                  features: ["Cohort tracking", "Churn prediction", "LTV analysis", "Retention metrics"]
                },
                { 
                  name: "Predictive Analytics", 
                  desc: "See around corners. Machine learning models that predict customer behavior, revenue trends, and growth opportunities.",
                  icon: TrendingUp,
                  features: ["Revenue forecasting", "Churn prediction", "Trend analysis", "Opportunity scoring"]
                },
                { 
                  name: "Executive Reporting", 
                  desc: "Boardroom-ready reports that tell the story. Automated reporting that keeps stakeholders informed without manual work.",
                  icon: Eye,
                  features: ["Automated reports", "Executive summaries", "Trend narratives", "Stakeholder views"]
                },
              ].map((solution, i) => (
                <div key={i} className={s.card} data-testid={`card-solution-${i}`}>
                  <div className={s.tile}><solution.icon /></div>
                  <h3>{solution.name}</h3>
                  <p>{solution.desc}</p>
                  <div className={s.ticks}>
                    {solution.features.map((feature, j) => (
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

        {/* What We Track */}
        <section className={s.sec}>
          <div className={`${s.in} ${s.split}`}>
            <div>
              <h2 className={s.h2}>
                Complete analytics stack
              </h2>
              <p className={s.lead}>
                Every metric that matters, tracked and visualized
              </p>
            </div>

            <div className={s.rows}>
              {[
                { name: "Marketing Performance", desc: "ROAS, CAC, CPL, CPC, CTR, and conversion rates across all channels and campaigns in real-time." },
                { name: "Revenue Analytics", desc: "MRR, ARR, revenue by source, product performance, and revenue forecasting with trend analysis." },
                { name: "Customer Metrics", desc: "LTV, churn rate, retention curves, NPS, and customer health scores for proactive engagement." },
                { name: "Funnel Analytics", desc: "Stage-by-stage conversion rates, drop-off analysis, and funnel optimization recommendations." },
                { name: "Attribution & Journey", desc: "Multi-touch attribution, customer journey visualization, and channel contribution analysis." },
                { name: "Competitive Intelligence", desc: "Market share tracking, competitive benchmarking, and industry trend analysis." },
              ].map((item, i) => (
                <div key={i} className={s.row} data-testid={`card-track-${i}`}>
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className={`${s.sec} ${s.tint}`}>
          <div className={s.in}>
            <div className={s.head}>
              <h2 className={s.h2}>
                Tools we integrate with
              </h2>
              <p className={s.lead}>
                We connect to your existing stack and unify your data
              </p>
            </div>

            <div className={s.tools}>
              {[
                'Google Analytics', 'Meta Ads', 'Google Ads', 'HubSpot',
                'Salesforce', 'Stripe', 'Shopify', 'Mixpanel',
                'Segment', 'BigQuery', 'Tableau', 'Looker',
                'Amplitude', 'Klaviyo', 'Mailchimp', 'Custom APIs'
              ].map((tool, i) => (
                <div key={i} className={s.tool} data-testid={`tool-${i}`}>
                  <span>{tool}</span>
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
                How we work: <span className={s.acc}>Audit, build, optimize</span>
              </h2>
              <p className={s.lead}>
                From data chaos to clarity in weeks
              </p>
            </div>

            <div className={s.steps}>
              {[
                { phase: "Data Audit", desc: "Review your current tracking, identify gaps, and map all data sources. Ensure accuracy before building.", duration: "1 week" },
                { phase: "Architecture Design", desc: "Design your analytics infrastructure. Data models, dashboard layouts, KPI definitions, and integration plan.", duration: "1 week" },
                { phase: "Implementation", desc: "Build your custom dashboards, set up tracking, and integrate all data sources into a unified view.", duration: "2-3 weeks" },
                { phase: "Training & Optimization", desc: "Train your team, establish reporting cadences, and continuously optimize based on usage patterns.", duration: "Ongoing" },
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
          <FAQSection
            faqs={analyticsFAQs}
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about performance analytics"
            schemaId="faq-analytics"
          />
        </div>

        {/* CTA */}
        <section className={`${s.end} ${s.tint}`}>
          <div className={s.in}>
            <h2>
              Ready to see your data clearly?
            </h2>
            <p>
              Let's build the analytics infrastructure that powers your growth decisions.
            </p>
            <div className={s.ctas}>
              <Link href="/contact">
                <Button size="lg" className={s.btn} data-testid="button-cta-primary">
                  Get Custom Dashboard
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
              <Link href="/services/growth-strategy">
                <div className={s.moreCard} data-testid="related-service-strategy">
                  <h3>Growth Strategy</h3>
                  <p>Strategic planning and growth roadmaps for ambitious businesses.</p>
                </div>
              </Link>
              <Link href="/services/ai-consulting">
                <div className={s.moreCard} data-testid="related-service-ai">
                  <h3>AI Consulting</h3>
                  <p>AI readiness assessment and implementation roadmap.</p>
                </div>
              </Link>
              <Link href="/services/funnel-automation">
                <div className={s.moreCard} data-testid="related-service-funnel">
                  <h3>Conversion Optimization</h3>
                  <p>A/B testing and funnel analysis to improve conversion rates.</p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <div className={s.related}>
          <RelatedServices slug="/services/performance-analytics" />
        </div>
      </div>
    </Layout>
  );
}
