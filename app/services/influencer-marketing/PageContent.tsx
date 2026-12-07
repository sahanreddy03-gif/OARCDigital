"use client";

import { useEffect } from "react";
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { ScrollableCards } from "@/components/ui/scrollable-cards";
import Layout from "@/components/layout/Layout";
import FAQSection, { FAQItem } from "@/components/FAQSection";
import { revenueServicesSEO } from "@/data/seoMetadata";
import { createServiceSchema } from "@/utils/structuredData";
import { Users, TrendingUp, Heart, Zap, Target, BarChart3, ArrowRight, CheckCircle2 } from "lucide-react";
import RelatedServices from "@/components/RelatedServices";
import s from "../immersive-3d-ar/page.module.css";
const heroImage = "/attached_assets/influencer-marketing-optimized.jpg";
const influencerImg1 = "/attached_assets/stock_images/influencer_marketing_e096cc44.jpg";
const influencerImg2 = "/attached_assets/stock_images/influencer_marketing_47b0ede7.jpg";
const influencerImg3 = "/attached_assets/stock_images/influencer_marketing_3b6f7762.jpg";

const influencerFAQs: FAQItem[] = [
  { question: "How do you find the right influencers?", answer: "AI-powered matching analyzes audience overlap, engagement quality, and brand fit. We vet creators manually before any partnership." },
  { question: "What types of influencer campaigns do you run?", answer: "Sponsored posts, ambassador programs, product seeding, affiliate partnerships, and branded content campaigns across all platforms." },
  { question: "What platforms do you cover for influencer marketing?", answer: "Instagram, TikTok, YouTube, LinkedIn, and emerging platforms. We match platform to your target audience demographics." },
  { question: "How do you measure influencer campaign success?", answer: "We track reach, engagement, clicks, conversions, and sales attribution. Full reporting on every campaign with ROI analysis." },
  { question: "What makes OARC's influencer marketing different?", answer: "Data-driven selection combined with relationship management. We build authentic partnerships, not one-off sponsored posts." },
  { question: "Do you handle contract negotiations?", answer: "Yes, we manage all influencer negotiations, contracts, and payments. Full campaign management from outreach to reporting." },
  { question: "What is the investment for influencer marketing?", answer: "Our influencer marketing packages are tailored to your campaign objectives and creator requirements. Contact us for a custom quote." },
  { question: "Can you work with micro-influencers?", answer: "Absolutely. Micro-influencers often deliver higher ROI. We build strategies across nano, micro, mid-tier, and macro creators." }
];

export default function InfluencerMarketing() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <div className={`${s.page} ${s.peach}`}>
      {/* Hero Section with Real Image */}
      <section className={`${s.hero} ${s.centered}`}>
        <div className={s.heroPic}>
          <img 
            src={heroImage}
            alt="Influencer content creation"
            className="w-full h-full object-cover"
          />
          <div className={s.fade}></div>
        </div>
        <div className={s.heroCopy}>
          <h1 className={s.h1}>
            Influencer campaigns that <span className={`${s.em} ${s.hi}`}>actually convert</span>
          </h1>
          <p className={s.lede}>
            We find the perfect creators, negotiate the deals, manage the campaigns, and prove the ROI. Full-service influencer marketing from micro to mega.
          </p>
          <div className={s.ctas}>
            <Button size="lg" className={`${s.btn} no-default-hover-elevate no-default-active-elevate`} data-testid="button-get-started">
              Launch Your Campaign
            </Button>
            <Button size="lg" variant="outline" className={`${s.btn2} no-default-hover-elevate no-default-active-elevate`} data-testid="button-view-case-studies">
              View Case Studies
            </Button>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className={s.strip}>
        <div>
          <div className={s.cap}>
            Powering growth for leading brands
          </div>
          <div className={s.names}>
            {['Beauty & Skincare Brands', 'Fashion E-commerce', 'Gaming Companies', 'Health & Wellness Apps', 'Food Delivery Services', 'Travel Booking Platforms'].map((type, i) => (
              <div key={i}>{type}</div>
            ))}
          </div>
        </div>
      </section>

      <section className={s.services}>
        <div className={s.head}>
          <div className={s.tag}>FULL-SERVICE INFLUENCER CAMPAIGNS</div>
          <h2 className={s.h2}>
            Every step. <span className={s.em}>Every platform.</span>
          </h2>
        </div>

        <div className={s.carousel}>
          <ScrollableCards className={s.track}>
            {[
              { name: "Influencer Discovery & Vetting", desc: "Find creators who align with your brand values and audience. Vet for engagement quality, audience authenticity, and brand safety.", icon: Users },
              { name: "Campaign Strategy & Planning", desc: "Define goals, KPIs, messaging, content guidelines. Build campaigns that ladder up to your marketing objectives.", icon: Target },
              { name: "Negotiation & Contracting", desc: "Negotiate rates, deliverables, usage rights, exclusivity. Handle contracts, payments, and legal compliance.", icon: TrendingUp },
              { name: "Content Creation & Approval", desc: "Brief creators, review content pre-publish, request revisions. Ensure brand messaging while preserving creator authenticity.", icon: Heart },
              { name: "Campaign Management & Optimization", desc: "Coordinate multi-creator campaigns, monitor performance in real-time, optimize budgets toward top performers.", icon: Zap },
              { name: "Reporting & ROI Measurement", desc: "Track impressions, engagement, conversions, earned media value. Prove the business impact of influencer investments.", icon: BarChart3 },
            ].map((service, i) => (
              <div 
                key={i} 
                className={`${s.slide} ${s.card2}`}
                data-testid={`service-${i}`}
              >
                <service.icon />
                <h3>{service.name}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </ScrollableCards>
        </div>
      </section>

      {/* Case Studies */}
      <section className={`${s.sec} ${s.dark}`}>
        <div>
          <div className={`${s.head} ${s.center}`}>
            <div className={s.tag}>SUCCESS STORIES</div>
            <h2 className={s.h2}>
              Creator partnerships that deliver
            </h2>
          </div>

          <div className={s.stories}>
            {[
              {
                title: "Beauty Brand Drives 450% ROI with Micro-Influencer Strategy",
                industry: "Beauty & Skincare",
                challenge: "Needed authentic product endorsements to drive DTC sales",
                solution: "Partnered with 85 micro-influencers in beauty niche for authentic product reviews and tutorials across Instagram and TikTok",
                results: [
                  "450% ROI on influencer campaign investment",
                  "12.8% average engagement rate on content",
                  "2.3M total impressions across platforms",
                  "$340K in attributed revenue from creator links"
                ]
              },
              {
                title: "Fashion E-commerce Scales to $2M in Revenue",
                industry: "Fashion E-commerce",
                challenge: "Breaking into competitive fashion market with limited brand awareness",
                solution: "Multi-tier influencer strategy combining nano, micro, and mid-tier creators with exclusive discount codes and affiliate tracking",
                results: [
                  "$2.1M in attributed influencer revenue",
                  "127% increase in Instagram followers",
                  "18% average conversion rate from creator links",
                  "250+ pieces of user-generated content"
                ]
              },
              {
                title: "Gaming Company Achieves 8M Impressions via Twitch",
                industry: "Gaming / Esports",
                challenge: "Launch new mobile game to highly engaged gaming audience",
                solution: "Sponsored live streams with 40 Twitch creators, coordinated launch day event, provided early access and exclusive in-game items",
                results: [
                  "8.2M impressions across Twitch and YouTube",
                  "450K game downloads in first month",
                  "62% of downloads attributed to influencer codes",
                  "Top 10 in App Store games category"
                ]
              },
              {
                title: "Wellness App Grows User Base by 380%",
                industry: "Health & Wellness",
                challenge: "Acquire health-conscious users in crowded wellness app market",
                solution: "Partnered with fitness, nutrition, and mindfulness creators for authentic app demonstrations and 30-day challenge campaigns",
                results: [
                  "380% increase in monthly active users",
                  "52% reduction in cost per install vs paid ads",
                  "4.2/5 star average app rating from new users",
                  "35% of influencer-acquired users still active at 90 days"
                ]
              },
            ].map((study, i) => (
              <div key={i} className={s.story} data-testid={`case-study-${i}`}>
                <div className={s.tag}>{study.industry}</div>
                <h3>{study.title}</h3>
                
                <div>
                  <div className={s.lab}>Challenge</div>
                  <p>{study.challenge}</p>
                </div>

                <div>
                  <div className={s.lab}>Solution</div>
                  <p>{study.solution}</p>
                </div>

                <div className={s.out}>
                  <div className={s.lab}>Results</div>
                  <ul>
                    {study.results.map((result, j) => (
                      <li key={j}>
                        <CheckCircle2 />
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className={s.sec}>
        <div>
          <div className={`${s.head} ${s.center}`}>
            <div className={s.tag}>OUR PROCESS</div>
            <h2 className={s.h2}>
              From discovery to reporting
            </h2>
          </div>

          <div className={s.steps3}>
            {[
              {
                step: "01",
                title: "Creator Discovery & Vetting",
                description: "Find creators who authentically align with your brand. Vet for engagement quality, audience demographics, and brand safety to ensure perfect partnerships."
              },
              {
                step: "02",
                title: "Campaign Execution",
                description: "Negotiate terms, brief creators, manage content approval, coordinate launches. Handle all logistics so you can focus on strategy and results."
              },
              {
                step: "03",
                title: "Performance Tracking & ROI",
                description: "Track impressions, engagement, conversions, and earned media value. Prove business impact with comprehensive analytics and reporting."
              },
            ].map((item, i) => (
              <div key={i} className={s.step3} data-testid={`step-${i}`}>
                <div className={s.num3}>
                  {item.step}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who This Service Is For */}
      <section className={`${s.sec} ${s.tint}`}>
        <div>
          <div className={`${s.head} ${s.center}`}>
            <div className={s.tag}>WHO THIS IS FOR</div>
            <h2 className={s.h2}>
              Perfect for <span className={s.em}>brands ready to scale</span>
            </h2>
          </div>

          <div className={s.grid3}>
            <div className={s.tile} data-testid="use-case-ecommerce">
              <h3>E-commerce Brands</h3>
              <p>
                Launch products with creator partnerships. Drive awareness, build social proof, and generate sales through authentic influencer content.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>Product launch campaigns</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Unboxing & review content</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Affiliate & discount code campaigns</span>
                </li>
              </ul>
            </div>

            <div className={s.tile} data-testid="use-case-dtc">
              <h3>DTC Brands</h3>
              <p>
                Build brand awareness and social credibility through creator partnerships. Overcome the cold start problem with authentic endorsements.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>Brand awareness campaigns</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Trust & credibility building</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Founder-story collaborations</span>
                </li>
              </ul>
            </div>

            <div className={s.tile} data-testid="use-case-beauty">
              <h3>Beauty & Personal Care</h3>
              <p>
                Drive product trials and build loyal communities through beauty creator partnerships. Tutorials, reviews, and before-after content.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>Tutorial & how-to content</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Before/after transformations</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Product comparison & reviews</span>
                </li>
              </ul>
            </div>

            <div className={s.tile} data-testid="use-case-saas">
              <h3>SaaS & Tech Products</h3>
              <p>
                Educate prospects through tech influencer partnerships. Build trust with product demos, use-case content, and expert endorsements.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>Product demo & walkthrough content</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Use-case & solution campaigns</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Expert & thought leader partnerships</span>
                </li>
              </ul>
            </div>

            <div className={s.tile} data-testid="use-case-wellness">
              <h3>Health & Wellness</h3>
              <p>
                Build trust through authentic wellness creator partnerships. Share transformation stories and build credible health-focused communities.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>Transformation story campaigns</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Wellness routine content</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Expert endorsement partnerships</span>
                </li>
              </ul>
            </div>

            <div className={s.tile} data-testid="use-case-lifestyle">
              <h3>Lifestyle & Home</h3>
              <p>
                Showcase products in real-life settings through lifestyle creator partnerships. Drive aspirational content and shopping behavior.
              </p>
              <ul className={s.ticks}>
                <li>
                  <CheckCircle2 />
                  <span>Lifestyle integration content</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Home tour & styling features</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Seasonal & trend campaigns</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className={`${s.sec} ${s.dark}`}>
        <div>
          <div className={`${s.head} ${s.center}`}>
            <div className={s.tag}>MAXIMIZE IMPACT</div>
            <h2 className={s.h2}>
              Amplify with <span className={`${s.em} ${s.hi}`}>related services</span>
            </h2>
            <p className={s.p}>
              Influencer marketing works best when combined with paid amplification and creative production.
            </p>
          </div>

          <div className={s.links3}>
            <Link href="/services/paid-advertising">
              <div className={s.linkCard} data-testid="related-service-paid">
                <div className={s.linkTop}>
                  <h3>Paid Advertising</h3>
                  <ArrowRight />
                </div>
                <p>
                  Amplify your influencer content with paid media. Turn organic creator content into high-performing ads.
                </p>
              </div>
            </Link>

            <Link href="/services/social-media-creative-management">
              <div className={s.linkCard} data-testid="related-service-creative-pillar">
                <div className={s.linkTop}>
                  <h3>Social Creative Production</h3>
                  <ArrowRight />
                </div>
                <p>
                  Professional content creation to complement influencer campaigns. UGC-style creative that converts.
                </p>
              </div>
            </Link>

            <Link href="/services/social-media-creative-management">
              <div className={s.linkCard} data-testid="related-service-management">
                <div className={s.linkTop}>
                  <h3>Social Media Management</h3>
                  <ArrowRight />
                </div>
                <p>
                  Maximize influencer ROI with daily community management. Keep the conversation going beyond campaigns.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <div className={s.faq}>
      <FAQSection 
        faqs={influencerFAQs} 
        title="Frequently Asked Questions" 
        subtitle="Everything you need to know about influencer marketing" 
        schemaId="faq-influencer-marketing" 
      />
      </div>

      {/* CTA Section */}
      <section className={s.end}>
        <div>
          <h2>
            Ready to launch your influencer campaign?
          </h2>
          <p>
            We'll find the creators, negotiate the deals, and prove the ROI. Let's talk.
          </p>
          <Button size="lg" className={`${s.btn} no-default-hover-elevate no-default-active-elevate`} data-testid="button-cta">
            Start Your Campaign
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      <div className={s.related}>
        <RelatedServices slug="/services/influencer-marketing" />
      </div>
      </div>
    </Layout>
  );
}
