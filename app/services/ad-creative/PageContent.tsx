"use client";

import { useEffect } from "react";
import Link from 'next/link';
import { Sparkles, Target, Zap, BarChart, ArrowRight, TrendingUp, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollableCards } from "@/components/ui/scrollable-cards";
import Layout from "@/components/layout/Layout";
import FAQSection, { FAQItem } from "@/components/FAQSection";
import { creativeServicesSEO } from "@/data/seoMetadata";
import { createServiceSchema } from "@/utils/structuredData";
import RelatedServices from "@/components/RelatedServices";
import s from "./ads.module.css";
const heroImage = "/attached_assets/creative-ad-campaigns-optimized.jpg";
const adImg1 = "/attached_assets/stock_images/creative_advertising_b13aabf8.jpg";
const adImg2 = "/attached_assets/stock_images/creative_advertising_0f7921d3.jpg";
const adImg3 = "/attached_assets/stock_images/creative_advertising_3d5c5ae1.jpg";

const adCreativeFAQs: FAQItem[] = [
  { question: "What ad formats do you create?", answer: "Static images, carousels, videos, Stories, Reels, and animated ads. Optimized for Meta, Google, TikTok, LinkedIn, and programmatic platforms." },
  { question: "How quickly can you deliver ad creatives?", answer: "Standard turnaround is 3-5 business days for a creative set. Rush delivery available within 24-48 hours for urgent campaigns." },
  { question: "What makes OARC's ad creative different?", answer: "We design for performance, not awards. Every creative is built to convert based on platform best practices and testing data." },
  { question: "Do you offer unlimited creative revisions?", answer: "Our packages include generous revision rounds. Unlimited revision options available in premium tiers for ongoing campaigns." },
  { question: "Can you A/B test different creative versions?", answer: "Yes, we create multiple variants for testing. We analyze performance data and optimize creative based on what converts." },
  { question: "Do you handle copy as well as design?", answer: "Yes, ad copywriting is included. Headlines, body copy, and calls-to-action crafted for each platform and audience." },
  { question: "What is the investment for ad creative?", answer: "Our ad creative packages are tailored to your campaign needs and creative volume. Contact us for a custom quote." },
  { question: "Can you match our brand guidelines?", answer: "Absolutely. We follow your brand guidelines precisely while optimizing for ad performance on each platform." }
];

export default function AdCreative() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <div className={`ad-creative ${s.page} ${s.pink}`}>
      {/* Hero Section with Real Image */}
      <section className={s.hero}>
        <div className={s.heroPic}>
          <img 
            src={heroImage}
            alt="Ad creative design"
          />
        </div>
        <div className={s.heroCopy}>
          <h1>
            Performance creative that <span className={s.hi}>actually converts</span>
          </h1>
          <p>
            Unlimited creative iterations, A/B testing frameworks, and platform-optimized formats that lower your CPA and scale profitably. We don't just make ads look good—we make them perform.
          </p>
          <div className={s.actions}>
            <Button size="lg" className={s.btn} data-testid="button-get-started">
              Get Free Creative Audit
            </Button>
            <Button size="lg" variant="outline" className={s.btn2} data-testid="button-view-portfolio">
              View Portfolio
            </Button>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className={s.strip}>
        <div>
          <div className={s.lead}>
            Creating winning ads for fast-growing brands
          </div>
          <div className={s.pills}>
            {['DTC Beauty', 'Mobile Gaming', 'Fintech Apps', 'Health & Wellness', 'EdTech Platforms', 'Subscription Services'].map((type, i) => (
              <div key={i}>{type}</div>
            ))}
          </div>
        </div>
      </section>

      <section className={s.state}>
        <div>
          <div>
            <div className={s.tag}>PERFORMANCE CREATIVE</div>
            <h2>
              Test. <span className={s.hi}>Iterate.</span> Scale.
            </h2>
            <p className={s.p}>
              We deliver 20-50+ ad variations per week, all backed by data and optimized for platform algorithms. Your creative never stops improving.
            </p>
          </div>
        </div>
      </section>

      {/* The Only Creative Subscription - Large Cards */}
      <section className={`${s.sec} ${s.wide}`}>
        <div className={s.head}>
          <div className={s.tag}>AD FORMATS</div>
          <h2>
            Every format. <span className={s.mark}>Every platform.</span> Unlimited iterations.
          </h2>
        </div>

        <div className={s.rail}>
          <ScrollableCards className={s.track}>
            {[
              { name: "Static Display Ads", desc: "High-converting static ads for Facebook, Instagram, TikTok, and Google Display. Test 20+ variants per week to find winners." },
              { name: "Video & Motion Ads", desc: "15s, 30s, 60s video ads engineered for retention. Hooks tested to maximize 3-second watch rate and CTR." },
              { name: "UGC-Style Ads", desc: "Authentic user-generated content that outperforms polished studio ads. Real creators, native feel, better performance." },
              { name: "Dynamic Product Ads", desc: "Automated catalog ads with personalized recommendations. Scale to thousands of SKUs with dynamic templates." },
              { name: "Carousel & Collection Ads", desc: "Multi-product storytelling that increases AOV by 32%. Perfect for showcasing collections and product lines." },
              { name: "Retargeting Creative", desc: "Stage-aware creative that speaks to funnel position. Cart abandonment, browse abandonment, upsells, and loyalty." },
            ].map((item, i) => (
              <div key={i} className={s.slide} data-testid={`card-ad-type-${i}`}>
                <div>
                  <div className={s.pic}>
                    <img src={[adImg1, adImg2, adImg3][i % 3]} alt={item.name} />
                    </div>
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </ScrollableCards>
        </div>
      </section>

      {/* Case Studies */}
      <section className={`${s.sec} ${s.dark}`}>
        <div>
          <div className={s.head}>
            <div className={s.tag}>CASE STUDIES</div>
            <h2>
              Real results from <span className={s.hi}>real campaigns</span>
            </h2>
          </div>

          <div className={s.three}>
            {[
              { 
                industry: "DTC Beauty Brand", 
                challenge: "Scaling past $100K/mo ad spend without CPA increase",
                result: "2.9x ROAS",
                metric1: "32% CPA reduction",
                metric2: "$1.8M revenue in 90 days",
                icon: Sparkles
              },
              { 
                industry: "Mobile Gaming", 
                challenge: "Improving creative performance for user acquisition",
                result: "2.4x CTR",
                metric1: "38% cost per install reduction",
                metric2: "120K+ new installs",
                icon: Target
              },
              { 
                industry: "Fintech App", 
                challenge: "Converting high-intent users with performance creative",
                result: "3.1x ROAS",
                metric1: "24% conversion rate increase",
                metric2: "$540K revenue increase",
                icon: TrendingUp
              },
            ].map((study, i) => (
              <div key={i} className={s.study} data-testid={`case-study-${i}`}>
                <study.icon />
                <div className={s.name}>{study.industry}</div>
                <p>{study.challenge}</p>
                <div className={s.big}>{study.result}</div>
                <div className={s.ticks}>
                  <div>
                    <CheckCircle2 />
                    <span>{study.metric1}</span>
                  </div>
                  <div>
                    <CheckCircle2 />
                    <span>{study.metric2}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testing Framework */}
      <section className={s.sec}>
        <div>
          <div className={s.split}>
            <div>
              <div className={s.tag}>TESTING FRAMEWORK</div>
              <h2>
                We A/B test <span className={s.mark}>everything</span>
              </h2>
              <p className={s.p}>
                Every creative concept goes through rigorous testing. Headlines, visuals, CTAs, formats, colors—we test it all to find what converts best.
              </p>
              <div className={s.ticks}>
                {[
                  "50+ creative variants per campaign minimum",
                  "Platform-specific optimization (Meta, Google, TikTok, LinkedIn)",
                  "Statistical significance testing on all winners",
                  "Continuous iteration based on performance data",
                ].map((item, i) => (
                  <div key={i}>
                    <CheckCircle2 />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={s.tiles}>
              {[
                { label: "Hooks Tested", value: "2,000+" },
                { label: "Concepts/Week", value: "100+" },
                { label: "Avg. Winner Rate", value: "12%" },
                { label: "Testing Speed", value: "72hrs" },
              ].map((stat, i) => (
                <div key={i} className={s.tile}>
                  <div>{stat.value}</div>
                  <div>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who This Service Is For */}
      <section className={`${s.sec} ${s.flush}`}>
        <div>
          <h2>
            Who This Service Is For
          </h2>
          <div className={s.rows}>
            <div className={s.row} data-testid="use-case-dtc">
              <h3>Direct-to-Consumer Brands</h3>
              <p>
                E-commerce brands spending $50K+ monthly on ads need high-volume creative testing to find winning combinations that lower CPA and scale profitably.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>Unlimited creative variants for continuous testing</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Platform-optimized formats (Meta, TikTok, Google)</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Data-driven iteration based on performance</span>
                </li>
              </ul>
            </div>

            <div className={s.row} data-testid="use-case-agencies">
              <h3>Performance Marketing Agencies</h3>
              <p>
                Agencies managing multiple client accounts need scalable creative production to test, iterate, and optimize ads without creative becoming a bottleneck.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>White-label creative services for all clients</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Fast turnaround for campaign launches</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Performance reporting and optimization</span>
                </li>
              </ul>
            </div>

            <div className={s.row} data-testid="use-case-app-businesses">
              <h3>App-Based Businesses</h3>
              <p>
                Mobile apps and SaaS platforms acquiring users through paid ads need creative that reduces cost-per-install and increases trial-to-paid conversion.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>App install campaign creative (iOS & Android)</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>User testimonials and product demos</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Feature highlight videos and carousels</span>
                </li>
              </ul>
            </div>

            <div className={s.row} data-testid="use-case-subscriptions">
              <h3>Subscription Services</h3>
              <p>
                Subscription boxes, meal kits, and membership services need engaging creative that showcases value and drives consistent new subscriber acquisition.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>Unboxing videos and product reveals</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Comparison and value proposition creative</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Social proof and testimonial ads</span>
                </li>
              </ul>
            </div>

            <div className={s.row} data-testid="use-case-b2b-saas">
              <h3>B2B SaaS Companies</h3>
              <p>
                Business software companies need professional, results-focused creative that generates quality leads and showcases ROI to decision-makers.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>LinkedIn and display ad creative</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Case study and ROI-focused messaging</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Demo and trial signup campaigns</span>
                </li>
              </ul>
            </div>

            <div className={s.row} data-testid="use-case-franchise">
              <h3>Franchise & Multi-Location Businesses</h3>
              <p>
                Franchises and chains need scalable creative that maintains brand consistency while allowing local customization for geo-targeted campaigns.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>Template-based creative for local markets</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Brand-compliant customization system</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Performance tracking across locations</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className={`${s.sec} ${s.dark}`}>
        <div>
          <h2>
            Services That Work Great Together
          </h2>
          <div className={s.links}>
            <Link href="/services/paid-advertising">
              <div className={s.link} data-testid="related-service-paid-ads">
                <h3>Paid Advertising</h3>
                <p>
                  Combine high-performance ad creative with expert media buying and campaign management.
                </p>
                <div className={s.go}>
                  Learn More <ArrowRight />
                </div>
              </div>
            </Link>

            <Link href="/services/idea-validation-engine">
              <div className={s.link} data-testid="related-service-rapid-testing">
                <h3>Rapid Idea Testing</h3>
                <p>
                  Test creative concepts quickly before scaling spend with validated winning angles.
                </p>
                <div className={s.go}>
                  Learn More <ArrowRight />
                </div>
              </div>
            </Link>

            <Link href="/services/content-marketing">
              <div className={s.link} data-testid="related-service-content-marketing">
                <h3>AI Copywriting</h3>
                <p>
                  Scale ad copy production 10x with AI-powered writing optimized for conversions.
                </p>
                <div className={s.go}>
                  Learn More <ArrowRight />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection 
        faqs={adCreativeFAQs} 
        title="Frequently Asked Questions" 
        subtitle="Everything you need to know about ad creative services" 
        schemaId="faq-ad-creative" 
      />

      {/* Final CTA */}
      <section className={s.end}>
        <div>
          <h2>
            Ready to scale with <span className={s.hi}>performance creative?</span>
          </h2>
          <p className={s.p}>
            Get unlimited ad creative designed to lower CPA and increase ROAS
          </p>
          <div className={s.actions}>
            <Button size="lg" className={s.btn} data-testid="button-cta-demo">
              Get Free Creative Audit
            </Button>
            <Link href="/contact">
              <Button size="lg" variant="outline" className={s.btn2} data-testid="button-cta-contact">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <div className={s.related}>
        <RelatedServices slug="/services/ad-creative" />
      </div>
    </div>
    </Layout>
  );
}
