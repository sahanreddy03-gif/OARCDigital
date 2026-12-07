"use client";

import { useEffect } from "react";
import Link from 'next/link';
import { TrendingUp, Target, Zap, BarChart, ArrowRight, DollarSign, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollableCards } from "@/components/ui/scrollable-cards";
import Layout from "@/components/layout/Layout";
import { revenueServicesSEO } from "@/data/seoMetadata";
import FAQSection, { type FAQItem } from "@/components/FAQSection";
import RelatedServices from "@/components/RelatedServices";
import s from "../ad-creative/ads.module.css";
const heroImage = "/images/services/paid-advertising-banner.webp";

import MaltaContextBlock from "@/components/seo/MaltaContextBlock";
import ApprovedQuotes from "@/components/ApprovedQuotes";
import { paidQuotes } from "@/lib/reviews/approvedQuotes";
const paidAdsFAQs: FAQItem[] = [
  { question: "What advertising platforms do you manage?", answer: "Google Ads, Meta (Facebook/Instagram), LinkedIn, TikTok, YouTube, and programmatic display. We optimize across platforms for maximum ROI." },
  { question: "How quickly can paid ads generate leads?", answer: "Campaigns can be live within 48 hours. Initial results appear within days, with optimization improving performance over 2-4 weeks." },
  { question: "What makes OARC's paid advertising different?", answer: "AI-powered optimization runs 24/7, adjusting bids and targeting automatically. Human strategists guide direction while machines handle execution." },
  { question: "What's a typical advertising budget to start?", answer: "We work with clients across a range of budgets and tailor our approach to maximize ROI. Contact us to discuss your goals." },
  { question: "How do you measure advertising success?", answer: "We track cost per lead, cost per acquisition, ROAS, and revenue attribution. Transparent reporting shows exactly where every euro goes." },
  { question: "Do you create the ad creatives?", answer: "Yes, ad creative production is included. We design high-converting images, videos, and copy optimized for each platform." },
  { question: "What is your management fee structure?", answer: "Our management fees are tailored to your campaign scope and objectives. Performance-based pricing available for qualified campaigns. Contact us for a custom quote." },
  { question: "Can you help with tracking and attribution?", answer: "Yes, we set up comprehensive tracking including pixels, conversions, and UTM parameters. Full attribution modeling available." }
];

export default function PaidAdvertising() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <div className={`${s.page} ${s.sky}`}>
      {/* Hero Section with Real Image */}
      <section className={s.hero}>
        <div className={s.heroPic}>
          <img 
            src={heroImage}
            alt="Paid advertising strategy"
            fetchPriority="high"
          />
        </div>
        <div className={s.heroCopy}>
          <h1 data-speakable>
            Paid advertising Malta — <span className={s.hi}>scale what actually converts</span>
          </h1>
          <p data-speakable>
            We manage over $50M in annual ad spend across Google, Meta, LinkedIn, and TikTok. Our campaigns don't just drive clicks—they drive profitable growth at scale.
          </p>
          <div className={s.actions}>
            <Button size="lg" className={s.btn} data-testid="button-get-started">
              Get Free Ad Audit
            </Button>
            <Button size="lg" variant="outline" className={s.btn2} data-testid="button-view-case-studies">
              View Case Studies
            </Button>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className={s.strip}>
        <div>
          <div className={s.lead}>
            Powering growth for ambitious brands
          </div>
          <div className={s.pills}>
            {['Fintech', 'DTC Brands', 'SaaS Platforms', 'Health & Wellness', 'EdTech', 'Consumer Apps'].map((type, i) => (
              <div key={i}>{type}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Metrics - REDUCED SIZE */}
      <section className={`${s.sec} ${s.tight}`}>
        <div>
          <div className={`${s.head} ${s.pair}`}>
            <div className={s.tag}>PROVEN RESULTS</div>
            <h2>
              Performance that speaks for itself
            </h2>
            <p className={s.p}>
              Our data-driven approach consistently delivers results across industries and budgets
            </p>
            <p className={s.p}>
              Paid ads are run by the Performance marketing team at our <Link href="/" data-testid="link-home-context">marketing agency in Malta</Link>.
            </p>
          </div>

          <div className={s.stats}>
            {[
              { value: "3.2x", label: "Avg. ROAS improvement" },
              { value: "47%", label: "Avg. CPA reduction" },
              { value: "$50M+", label: "Ad spend managed" },
              { value: "89%", label: "Client retention" },
            ].map((stat, i) => (
              <div key={i} className={s.stat} data-testid={`metric-${i}`}>
                <div>{stat.value}</div>
                <div>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Spotlight */}
      <section className={`${s.sec} ${s.flush}`}>
        <div>
          <div className={s.panel}>
            <div>
              <div className={s.tag}>CASE STUDY</div>
              <h3>
                How we scaled a DTC beauty brand from $20k to $200k monthly revenue
              </h3>
              <div className={s.nums}>
                <div>
                  <div>4.8x ROAS</div>
                  <div>Up from 1.9x baseline</div>
                </div>
                <div>
                  <div>-52% CPA</div>
                  <div>From $48 to $23 per acquisition</div>
                </div>
                <div>
                  <div>10x Scale</div>
                  <div>In 6 months</div>
                </div>
              </div>
              <p>
                Through strategic audience segmentation, creative refresh cycles, and conversion rate optimization, we transformed their Meta and Google campaigns into a predictable growth engine. The brand went from struggling with profitability to becoming a category leader in their niche.
              </p>
              <div className={s.pills}>
                {['Meta Ads', 'Google Shopping', 'Dynamic Retargeting', 'UGC Creative', 'Landing Page CRO'].map((tag, i) => (
                  <span key={i}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platforms We Master */}
      <section className={`${s.sec} ${s.wide} ${s.flush}`}>
        <div className={s.head}>
          <div className={s.tag}>MULTI-PLATFORM EXPERTISE</div>
          <h2>
            Every platform. <span className={s.mark}>Every audience.</span>
          </h2>
          <p className={s.p}>
            Platform-specific strategies that leverage each channel's unique strengths
          </p>
        </div>

        <div className={s.rail}>
          <ScrollableCards className={s.track}>
            {[
              { 
                name: "Google Ads", 
                desc: "Search, Shopping, Display, Performance Max. We capture high-intent buyers at every stage of their journey. Advanced bidding strategies and granular audience targeting.",
                icon: Target,
                features: ["Search campaigns", "Shopping feed optimization", "Display remarketing", "Performance Max"]
              },
              { 
                name: "Meta Ads", 
                desc: "Facebook & Instagram mastery. From awareness to conversion, we build full-funnel campaigns that scale. Custom audiences, dynamic product ads, and creative testing.",
                icon: TrendingUp,
                features: ["Custom & lookalike audiences", "Dynamic product ads", "A/B creative testing", "Conversion API setup"]
              },
              { 
                name: "LinkedIn Ads", 
                desc: "B2B decision-maker targeting at scale. Sponsored Content, InMail, and Lead Gen Forms that convert. Precision targeting by job title, company, and industry.",
                icon: BarChart,
                features: ["Lead Gen Forms", "Sponsored InMail", "Account-based targeting", "Thought leadership content"]
              },
              { 
                name: "TikTok Ads", 
                desc: "Capture Gen Z and millennials with thumb-stopping creative. Spark Ads, TopView, In-Feed ads. Trend-responsive content that drives conversions.",
                icon: Zap,
                features: ["Spark Ads", "In-Feed videos", "Hashtag challenges", "Creator partnerships"]
              },
              { 
                name: "YouTube Ads", 
                desc: "Video storytelling that drives action. Pre-roll, mid-roll, bumpers, and Discovery ads. Audience intent targeting and sequential messaging.",
                icon: Target,
                features: ["TrueView ads", "Bumper ads", "Video action campaigns", "YouTube Shopping"]
              },
              { 
                name: "Programmatic", 
                desc: "Premium inventory across the open web. Retargeting, contextual targeting, and brand-safe placements. Real-time bidding and attribution.",
                icon: DollarSign,
                features: ["Display retargeting", "Native advertising", "Connected TV", "Audio ads"]
              },
            ].map((platform, i) => (
              <div key={i} className={s.slide} data-testid={`card-platform-${i}`}>
                <div className={s.platform}>
                  <div className={s.ico}>
                    <platform.icon />
                  </div>
                  <div>
                    <h3>{platform.name}</h3>
                    <p>{platform.desc}</p>
                    <div className={s.ticks}>
                      {platform.features.map((feature, j) => (
                        <div key={j}>
                          <CheckCircle2 />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </ScrollableCards>
        </div>
      </section>

      {/* What's Included */}
      <section className={`${s.sec} ${s.tint}`}>
        <div>
          <div className={`${s.head} ${s.pair}`}>
            <h2>
              Full-service management
            </h2>
            <p className={s.p}>
              Everything you need to scale profitably—no hidden costs, no surprises
            </p>
          </div>

          <div className={s.cards}>
            {[
              { name: "Campaign Strategy", desc: "Audience research, competitor analysis, funnel mapping, and budget allocation. We build strategic foundations that set you up for success from day one." },
              { name: "Account Architecture", desc: "Clean, scalable campaign structure. Proper tracking setup, UTM parameters, and conversion events configured correctly from the start." },
              { name: "Creative Testing", desc: "Continuous A/B testing of ad copy, headlines, visuals, and CTAs. We iterate weekly to find winning combinations that drive performance." },
              { name: "Bid Optimization", desc: "Smart bidding strategies, manual adjustments, dayparting, and device targeting. We maximize ROI while hitting your target CPA or ROAS." },
              { name: "Audience Engineering", desc: "Custom audiences, lookalikes, retargeting sequences, and exclusions. Precision targeting that reaches the right people at the right time." },
              { name: "Performance Reporting", desc: "Weekly dashboards and monthly strategy calls. Full transparency into spend, conversions, attribution, and recommendations." },
            ].map((item, i) => (
              <div key={i} className={s.card} data-testid={`card-service-${i}`}>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who This Service Is For */}
      <section className={s.sec}>
        <div>
          <div className={`${s.head} ${s.pair}`}>
            <div className={s.tag}>WHO WE SERVE</div>
            <h2>
              Built for <span className={s.mark}>ambitious brands</span>
            </h2>
            <p className={s.p}>
              From startups to Fortune 500, we scale paid advertising for companies ready to grow profitably
            </p>
          </div>

          <div className={s.lines}>
            {[
              { 
                title: "DTC & E-commerce Brands",
                desc: "Scale profitably with Meta, Google Shopping, and TikTok campaigns optimized for ROAS. From product launches to seasonal peaks, we drive predictable growth.",
                points: ["Shopping feed optimization", "Dynamic retargeting", "Creative testing", "Conversion tracking"]
              },
              { 
                title: "B2B SaaS Companies",
                desc: "Generate qualified leads and pipeline through LinkedIn, Google Search, and programmatic. We understand SaaS metrics and optimize for demo bookings and MRR growth.",
                points: ["Lead gen campaigns", "Account-based targeting", "Free trial funnels", "Attribution modeling"]
              },
              { 
                title: "Fintech & Financial Services",
                desc: "Navigate compliance while driving customer acquisition through compliant ad strategies across Meta, Google, and LinkedIn.",
                points: ["Compliant messaging", "Trust-building creative", "Fraud prevention", "High-intent targeting"]
              },
              { 
                title: "Health & Wellness",
                desc: "Drive qualified patient or customer acquisition with campaigns that respect industry regulations and build trust.",
                points: ["HIPAA-compliant tracking", "Educational content", "Local targeting", "Reputation management"]
              },
              { 
                title: "Consumer Apps",
                desc: "Scale user acquisition profitably with app install campaigns, ASO, and in-app conversion optimization across all major platforms.",
                points: ["App install campaigns", "Event optimization", "Cohort analysis", "Retention targeting"]
              },
              { 
                title: "Professional Services",
                desc: "Generate high-quality leads for law firms, consultancies, and agencies through search intent targeting and thought leadership content.",
                points: ["Local service ads", "Retargeting sequences", "Case study promotion", "Professional targeting"]
              }
            ].map((useCase, i) => (
              <div key={i} className={s.line} data-testid={`use-case-${i}`}>
                <h3>{useCase.title}</h3>
                <p>{useCase.desc}</p>
                <div className={s.ticks}>
                  {useCase.points.map((point, j) => (
                    <div key={j}>
                      <CheckCircle2 />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className={`${s.sec} ${s.dark}`}>
        <div className={s.flow}>
          <div className={s.head}>
            <h2>
              How we work: <span className={s.hi}>Launch, test, scale</span>
            </h2>
            <p className={s.p}>
              A proven 4-step framework for profitable growth
            </p>
          </div>

          <div className={s.steps}>
            {[
              { step: "01", title: "Discovery & Audit", desc: "We start by analyzing your current performance, customer data, and competitive landscape. If you're already running ads, we audit your account and identify immediate wins. We define clear KPIs and success metrics from day one." },
              { step: "02", title: "Strategy & Launch", desc: "We build campaign architecture, create initial ad variations, and set up proper tracking. Most clients launch within 7-10 days with foundational campaigns driving traffic." },
              { step: "03", title: "Test & Iterate", desc: "Weekly A/B tests on ad creative, audiences, bidding strategies, and landing pages. We kill losers fast and double down on winners. This is where the magic happens—performance compounds through iteration." },
              { step: "04", title: "Scale & Optimize", desc: "As campaigns prove profitable, we increase budgets strategically. We expand to new platforms, test new audience segments, and refine targeting. Continuous optimization maintains efficiency as you scale." },
            ].map((item, i) => (
              <div key={i} className={s.step} data-testid={`step-${i}`}>
                <div>{item.step}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className={`${s.sec} ${s.dark} ${s.flush}`}>
        <div>
          <div className={`${s.head} ${s.pair}`}>
            <div className={s.tag}>COMPLETE SOLUTION</div>
            <h2>
              Maximize <span className={s.hi}>campaign performance</span>
            </h2>
            <p className={s.p}>
              Combine paid advertising with these services for end-to-end growth
            </p>
          </div>

          <div className={s.links}>
            <Link href="/services/social-media-creative-management">
              <div className={s.link} data-testid="related-service-creative-pillar">
                <div className={s.linkTop}>
                  <h3>Social Media Creative</h3>
                  <ArrowRight />
                </div>
                <p>
                  Thumb-stopping creative that converts. We'll design and test ad variations that drive your ROAS higher.
                </p>
                <div className={s.go}>Explore Creative Services →</div>
              </div>
            </Link>

            <Link href="/services/web-design">
              <div className={s.link} data-testid="related-service-web">
                <div className={s.linkTop}>
                  <h3>Web Design & CRO</h3>
                  <ArrowRight />
                </div>
                <p>
                  High-converting landing pages optimized for paid traffic. Turn clicks into customers with strategic design.
                </p>
                <div className={s.go}>View Web Design →</div>
              </div>
            </Link>

            <Link href="/services/revenue-automation">
              <div className={s.link} data-testid="related-service-automation">
                <div className={s.linkTop}>
                  <h3>Revenue Automation</h3>
                  <ArrowRight />
                </div>
                <p>
                  Automate lead nurturing and follow-up to maximize the value of every click from your paid campaigns.
                </p>
                <div className={s.go}>Explore Automation →</div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <div className={s.malta}>
        <MaltaContextBlock slug="paid-advertising" />
      </div>

      <FAQSection 
        faqs={paidAdsFAQs} 
        title="Frequently Asked Questions" 
        subtitle="Everything you need to know about paid advertising" 
        schemaId="faq-paid-advertising"
        emitJsonLd={false} 
      />

      {/* Further Reading */}
      <section className={s.read}>
        <div>
          <h2>Further Reading</h2>
          <div className={s.reads}>
            {[
              { href: "/blog/ai-marketing-malta", label: "AI Marketing in Malta: What's Actually Useful for Your Business Right Now", cat: "AI" },
              { href: "/blog/social-media-management-cost-malta", label: "How Much Does Social Media Management Cost in Malta?", cat: "Pricing" },
            ].map((a, i) => (
              <Link key={i} href={a.href}>
                <div>
                  <span>{a.cat}</span>
                  <p>{a.label}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className={s.versus}>
        <div>
          <h2>Paid Ads vs SEO vs Content — what makes paid different</h2>
          <p>
            Paid advertising is the only channel that delivers qualified pipeline in 48 hours. <strong>SEO</strong> builds organic rankings over 6–12 months and creates an asset that pays back for years — but requires patience that is not always available. <strong>Content marketing</strong> builds topical authority and feeds AI search citations — it operates on a 3–9 month horizon. Paid is the lever when you need pipeline now, or when you need to test a new market, product, or message before investing in the slower channels.
          </p>
          <p>
            The OARC model: paid advertising funds growth while SEO and content are ramping. At month 6–9 the organic channels start contributing and the paid budget is redirected toward expansion audiences and remarketing rather than pure cold acquisition. This is how Malta SMEs get CAC improvement without stopping the pipeline tap during the ramp period.
          </p>
          <div className={s.more}>
            <Link href="/services/seo-services">
              SEO Services — the long-term organic alternative <ArrowRight />
            </Link>
            <Link href="/services/content-marketing">
              Content Marketing — feed the funnel with authority content <ArrowRight />
            </Link>
          </div>
        </div>
      </div>


      <section className={s.feed} data-testid="paid-ads-agents-depth-inlinks">
        <div>
          <p data-speakable>
            Paid media fills the top of funnel; AI agents, solutions, and automation catch and convert the leads so spend is not wasted on unanswered enquiries.
          </p>
          <p>
            <Link href="/ai-agents">AI agents</Link>
            {" · "}
            <Link href="/solutions">Solutions</Link>
            {" · "}
            <Link href="/services/automation">Automation</Link>
          </p>
        </div>
      </section>

      <div className={s.related}>
        <RelatedServices slug="/services/paid-advertising" />
      </div>

      <div className={s.quotes}>
        <ApprovedQuotes quotes={paidQuotes} tone="dark" />
      </div>

      {/* CTA */}
      <section className={s.end}>
        <div>
          <h2>
            Ready to scale profitably?
          </h2>
          <p className={s.p}>
            Get a free ad account audit. We'll identify quick wins and show you exactly how we'd improve your campaigns.
          </p>
          <div className={s.actions}>
            <Button size="lg" className={s.btn} data-testid="button-cta-primary">
              Get Free Ad Audit
            </Button>
            <Button size="lg" variant="outline" className={s.btn2} data-testid="button-cta-secondary">
              Talk to Our Team
            </Button>
          </div>
        </div>
      </section>
      </div>
    </Layout>
  );
}
