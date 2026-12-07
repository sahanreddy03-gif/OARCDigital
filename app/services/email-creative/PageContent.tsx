"use client";

import { useEffect } from "react";
import Link from 'next/link';
import { Mail, TrendingUp, Zap, Users, BarChart, Eye, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { creativeServicesSEO } from "@/data/seoMetadata";
import { createServiceSchema } from "@/utils/structuredData";
import FAQSection, { FAQItem } from "@/components/FAQSection";
import RelatedServices from "@/components/RelatedServices";
import s from "./emailcreative.module.css";
const heroImage = "/attached_assets/13_1763083221536.avif";

const emailCreativeFAQs: FAQItem[] = [
  { question: "What email design services do you offer?", answer: "Custom templates, campaign designs, automation sequences, newsletters, and transactional emails. Beautiful emails that convert." },
  { question: "What email platforms do you work with?", answer: "Mailchimp, Klaviyo, HubSpot, ActiveCampaign, and custom HTML. We design for any major email platform." },
  { question: "How long does email design take?", answer: "Individual emails take 2-3 days. Template systems and full sequences typically require 1-2 weeks." },
  { question: "What makes OARC's email creative different?", answer: "Mobile-first design with conversion optimization. Every email is tested across devices and clients." },
  { question: "Do you write email copy too?", answer: "Yes, copywriting is included. Subject lines, body copy, and CTAs crafted for maximum open and click rates." },
  { question: "Can you handle our email automation?", answer: "Absolutely. We design complete automated sequences—welcome series, cart abandonment, re-engagement campaigns." },
  { question: "What is the investment for email creative?", answer: "Our email creative packages are tailored to your campaign needs and volume requirements. Contact us for a custom quote." },
  { question: "Do you provide A/B testing?", answer: "Yes, we design test variants and analyze results. Continuous optimization improves performance over time." }
];

export default function EmailCreative() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <div className={s.page}>
      {/* Hero Section with Real Image */}
      <section className={s.hero}>
        <div className={s.heroPic}>
          <img 
            src={heroImage}
            alt="Email marketing on laptop"
          />
          <div className={s.heroFade}></div>
        </div>
        <div className={s.heroCopy}>
          <h1 className={s.h1}>
            Emails that <span className={s.hot}>actually get clicked</span>
          </h1>
          <p className={s.lede}>
            Email design that drives opens, clicks, and revenue. Mobile-responsive templates tested across every major email client. Strategic layouts engineered for maximum conversions.
          </p>
          <div className={s.actions}>
            <Button size="lg" className={s.btn} data-testid="button-get-started">
              Design My Emails
            </Button>
            <Button size="lg" variant="outline" className={s.ghost} data-testid="button-view-templates">
              View Templates
            </Button>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className={s.kindsSec}>
        <div className={s.wrap}>
          <div className={s.kindsTitle}>
            Designing emails for revenue-driven brands
          </div>
          <div className={s.kinds}>
            {['DTC E-commerce', 'SaaS Companies', 'Media Publishers', 'B2B Services', 'Online Education', 'Subscription Brands'].map((type, i) => (
              <div key={i} className={s.kind}>{type}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Metrics - REDUCED SIZE */}
      <section className={s.sec}>
        <div className={s.wrap}>
          <div className={`${s.head} ${s.mid}`}>
            <div className={s.tag}>PROVEN PERFORMANCE</div>
            <h2 className={s.h2}>
              Beautiful design. <span className={`${s.hot} ${s.marker}`}>Better results.</span>
            </h2>
            <p className={s.lead}>
              Great email design isn't just pretty—it's strategic. We optimize every element for opens, clicks, and conversions.
            </p>
          </div>

          <div className={s.nums}>
            {[
              { value: "52%", label: "Avg. open rate improvement" },
              { value: "3.8x", label: "Higher CTR vs baseline" },
              { value: "8,200+", label: "Campaigns designed yearly" },
              { value: "100%", label: "Cross-client tested" },
            ].map((stat, i) => (
              <div key={i} className={s.numCard} data-testid={`metric-${i}`}>
                <div className={s.num}>{stat.value}</div>
                <div className={s.numLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section className={`${s.sec} ${s.dark}`}>
        <div className={s.wrap}>
          <div className={s.tag}>CLIENT SPOTLIGHT</div>
          <h2 className={`${s.h2} ${s.spotTitle}`}>
            How email redesigns drove <span className={s.hot}>$480K in recovered revenue</span>
          </h2>
          
          <div className={s.spot}>
            <div>
              <h3>The Challenge</h3>
              <p className={s.spotText}>
                An e-commerce fashion brand had terrible email performance—18% open rates, 0.9% click rates, and abandoned cart emails that nobody read. Their email revenue had flatlined despite a growing subscriber list. They needed a complete creative overhaul.
              </p>
              
              <h3>Our Approach</h3>
              <ul className={s.ticks}>
                {[
                  'Redesigned entire email template system (welcome, campaign, cart, browse)',
                  'Created mobile-first layouts optimized for quick scanning',
                  'Developed urgency-driven abandoned cart sequence (3 emails)',
                  'Built product recommendation module with dynamic personalization'
                ].map((item, i) => (
                  <li key={i}>
                    <CheckCircle2 />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={s.panel}>
              <h3>Results After 90 Days</h3>
              <div>
                {[
                  { metric: '41%', label: 'New average open rate' },
                  { metric: '4.7%', label: 'Click-through rate (5.2x increase)' },
                  { metric: '$480K', label: 'Recovered cart revenue (vs $142K before)' },
                  { metric: '38%', label: 'Email-attributed revenue share' }
                ].map((result, i) => (
                  <div key={i} className={s.row}>
                    <span>{result.label}</span>
                    <span className={s.rowNum}>{result.metric}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Email Services */}
      <section className={s.sec}>
        <div className={`${s.wrap} ${s.head}`}>
          <div className={s.tag}>EMAIL DESIGN SERVICES</div>
          <h2 className={s.h2}>
            Every campaign. <span className={`${s.hot} ${s.marker}`}>Every inbox.</span>
          </h2>
        </div>

        <div className={s.rail}>
            {[
              { 
                name: "Campaign Emails", 
                desc: "High-converting promotional emails for product launches, sales, and seasonal campaigns.",
                features: ['Product launches', 'Flash sales', 'A/B test variants', 'Mobile-optimized'],
                icon: Zap 
              },
              { 
                name: "Newsletter Design", 
                desc: "Content-rich newsletter templates that keep subscribers engaged week after week.",
                features: ['Weekly/monthly layouts', 'Easy-to-scan sections', 'Consistent branding', 'Drag-and-drop friendly'],
                icon: Mail 
              },
              { 
                name: "Welcome Flows", 
                desc: "Multi-email onboarding sequences that turn new subscribers into engaged customers.",
                features: ['Welcome series', 'Product education', 'Feature tours', 'Timed drip sequences'],
                icon: Users 
              },
              { 
                name: "Transactional Emails", 
                desc: "Functional emails that maintain brand consistency and include strategic upsell opportunities.",
                features: ['Order confirmations', 'Shipping updates', 'Password resets', 'Subtle upsells'],
                icon: BarChart 
              },
              { 
                name: "Abandoned Cart Recovery", 
                desc: "Strategic reminder sequences that recover lost sales without being annoying.",
                features: ['1hr/24hr/3day sequence', 'Product images', 'Urgency triggers', 'Discount strategies'],
                icon: TrendingUp 
              },
              { 
                name: "Template Systems", 
                desc: "Complete modular template libraries for in-house teams to build campaigns quickly.",
                features: ['Reusable components', 'Brand guidelines', 'Mailchimp/Klaviyo ready', 'Design documentation'],
                icon: Eye 
              },
            ].map((service, i) => (
              <div key={i} className={s.service} data-testid={`card-service-${i}`}>
                <div>
                  <div className={s.art}>
                    <service.icon />
                  </div>
                  <div className={s.serviceBody}>
                    <h3>{service.name}</h3>
                    <p>{service.desc}</p>
                    <div className={s.feats}>
                      {service.features.map((feature, idx) => (
                        <div key={idx} className={s.feat}>
                          <CheckCircle2 />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Who This Service Is For */}
      <section className={`${s.sec} ${s.tint}`}>
        <div className={s.wrap}>
          <h2 className={`${s.h2} ${s.head} ${s.mid}`}>
            Who This Service Is For
          </h2>
          <div className={s.whoGrid}>
            <div className={s.who} data-testid="use-case-ecommerce">
              <h3>E-commerce Brands</h3>
              <p>
                Online retailers sending hundreds of emails monthly need beautiful, conversion-focused templates that work flawlessly across all devices.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>Product showcase emails optimized for mobile shopping</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Abandoned cart sequences that recover revenue</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Promotional campaign templates for launches and sales</span>
                </li>
              </ul>
            </div>

            <div className={s.who} data-testid="use-case-saas">
              <h3>SaaS Companies</h3>
              <p>
                Software companies need email designs that nurture free trials, onboard users, and reduce churn with educational content.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>Multi-step onboarding sequences</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Feature announcement and product update emails</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Trial expiration and upgrade reminder campaigns</span>
                </li>
              </ul>
            </div>

            <div className={s.who} data-testid="use-case-publishers">
              <h3>Media & Publishing</h3>
              <p>
                Publishers and content creators need newsletter designs that maximize readership, engagement, and subscriber retention.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>Scannable newsletter layouts with clear hierarchy</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Digest-style templates for curated content</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Subscription upsell and renewal campaigns</span>
                </li>
              </ul>
            </div>

            <div className={s.who} data-testid="use-case-b2b-services">
              <h3>B2B Services</h3>
              <p>
                Professional services firms need polished email designs that build credibility and nurture long B2B sales cycles.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>Thought leadership newsletters</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Case study and white paper promotion emails</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Event invitation and webinar registration templates</span>
                </li>
              </ul>
            </div>

            <div className={s.who} data-testid="use-case-course-creators">
              <h3>Course Creators & Educators</h3>
              <p>
                Online educators need email designs that sell courses, deliver lessons, and keep students engaged throughout their learning journey.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>Course launch and sales funnel emails</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Lesson delivery and drip content templates</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Student engagement and completion reminders</span>
                </li>
              </ul>
            </div>

            <div className={s.who} data-testid="use-case-subscriptions">
              <h3>Subscription Boxes & Memberships</h3>
              <p>
                Subscription businesses need emails that reduce churn, encourage referrals, and maximize customer lifetime value.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>Monthly box reveal and unboxing emails</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Renewal reminders and win-back campaigns</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Referral program promotion templates</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className={`${s.sec} ${s.dark}`}>
        <div className={s.wrap}>
          <h2 className={`${s.h2} ${s.head} ${s.mid}`}>
            Services That Work Great Together
          </h2>
          <div className={s.pairs}>
            <Link href="/services/content-marketing">
              <div className={s.pair} data-testid="related-service-content-marketing">
                <h3>AI Copywriting</h3>
                <p>
                  Beautiful emails need compelling copy—scale your email content with AI-powered writing that converts.
                </p>
                <div className={s.learn}>
                  Learn More <ArrowRight />
                </div>
              </div>
            </Link>

            <Link href="/services/funnel-automation">
              <div className={s.pair} data-testid="related-service-funnel-automation">
                <h3>Funnel Automation</h3>
                <p>
                  Automate your email sequences and nurture leads on autopilot with intelligent marketing automation.
                </p>
                <div className={s.learn}>
                  Learn More <ArrowRight />
                </div>
              </div>
            </Link>

            <Link href="/services">
              <div className={s.pair} data-testid="related-service-content-marketing">
                <h3>Digital Marketing Services</h3>
                <p>
                  Integrate email with a full-funnel marketing strategy for maximum customer acquisition and retention.
                </p>
                <div className={s.learn}>
                  Learn More <ArrowRight />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <div className={s.faq}>
      <FAQSection 
        faqs={emailCreativeFAQs} 
        title="Frequently Asked Questions" 
        subtitle="Everything you need to know about email creative" 
        schemaId="faq-email-creative"
      />
      </div>

      {/* Final CTA */}
      <section className={`${s.end} ${s.dark}`}>
        <div className={s.endIn}>
          <h2>
            Ready to boost email performance?
          </h2>
          <p>
            Let's design emails that get opened, clicked, and drive real revenue for your business.
          </p>
          <div className={s.actions}>
            <Button size="lg" className={s.btn} data-testid="button-cta-primary">
              Get Started
              <ArrowRight />
            </Button>
            <Button size="lg" variant="outline" className={s.ghost} data-testid="button-cta-secondary">
              See Templates
            </Button>
          </div>
        </div>
      </section>

      <div className={s.related}>
      <RelatedServices slug="/services/email-creative" />
      </div>
      </div>
    </Layout>
  );
}
