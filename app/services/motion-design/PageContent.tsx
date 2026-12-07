"use client";

import { useEffect, useRef } from "react";
import Link from 'next/link';
import { Film, Zap, Play, Sparkles, Move, Layers, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollableCards } from "@/components/ui/scrollable-cards";
import Layout from "@/components/layout/Layout";
import { creativeServicesSEO } from "@/data/seoMetadata";
import { createServiceSchema } from "@/utils/structuredData";
import FAQSection, { type FAQItem } from "@/components/FAQSection";
import RelatedServices from "@/components/RelatedServices";
import s from "./motion.module.css";
import { HERO_CUSTOMERS_VIDEO } from "@/lib/media/heroCustomersVideo";
const motionImg1 = "/attached_assets/stock_images/motion_graphics_anim_30522a7b.jpg";
const motionImg2 = "/attached_assets/stock_images/motion_graphics_anim_efb22394.jpg";
const motionImg3 = "/attached_assets/stock_images/motion_graphics_anim_aae15d3e.jpg";

const motionDesignFAQs: FAQItem[] = [
  { question: "What types of motion design do you create?", answer: "Logo animations, explainer videos, social media motion graphics, UI animations, and full animated commercials. From subtle to spectacular." },
  { question: "How long does motion design take?", answer: "Simple animations take 1-2 weeks. Complex explainer videos and commercials typically require 4-8 weeks from concept to delivery." },
  { question: "What makes OARC's motion design different?", answer: "We design motion that tells stories, not just moves. Every animation serves a purpose—engagement, clarity, or emotional connection." },
  { question: "What file formats do you deliver?", answer: "MP4, MOV, GIF, and Lottie files for web. Platform-specific exports optimized for Instagram, TikTok, YouTube, and LinkedIn." },
  { question: "Do you handle audio and music?", answer: "Yes, we source licensed music and create sound design. Voiceover production and audio mixing included for video projects." },
  { question: "Can you animate our existing brand assets?", answer: "Absolutely. We bring static logos, icons, and graphics to life while maintaining brand consistency and guidelines." },
  { question: "What is the investment for motion design?", answer: "Our motion design packages are tailored to your project scope and creative needs. Contact us for a custom quote." },
  { question: "Do you offer motion design packages?", answer: "Yes, we offer monthly content packages for consistent social media animation needs. Retainer clients get priority and discounts." }
];

export default function MotionDesign() {
  const film = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Our own film plays while it is on screen; the still shows until then, and always with reduced motion.
  useEffect(() => {
    const video = film.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.muted = true;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.15 },
    );
    seen.observe(video);
    return () => seen.disconnect();
  }, []);

  return (
    <Layout>
      <div className={s.page}>
      {/* Hero Section with Real Image */}
      <section className={s.hero}>
        <div className={s.heroIn}>
          <h1 className={s.h1}>
            Motion design Malta — animation that <em>moves people to act</em>
          </h1>
          <div className={s.intro}>
            <p className={s.lede}>
              Motion graphics that command attention and drive engagement. From logo reveals to complex explainer videos—we make your brand impossible to ignore in a scroll-obsessed world.
            </p>
            <div className={s.btns}>
              <Link href="/contact">
                <Button size="lg" className={s.btn} data-testid="button-get-started">
                  Animate Your Brand
                </Button>
              </Link>
            </div>
          </div>
          <div className={s.stage}>
            <div className={s.frame}>
              <img 
                src={HERO_CUSTOMERS_VIDEO.posterJpg}
                alt="Motion graphics and animation"
              />
              <video ref={film} poster={HERO_CUSTOMERS_VIDEO.posterJpg} muted loop playsInline preload="none" disablePictureInPicture tabIndex={-1} aria-hidden="true">
                <source media="(max-width: 767px)" src={HERO_CUSTOMERS_VIDEO.mobileMp4} type="video/mp4" />
                <source src={HERO_CUSTOMERS_VIDEO.mp4} type="video/mp4" />
              </video>
            </div>
            <div className={s.timeline} aria-hidden="true"><i /><i /><i /><b /></div>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className={s.strip}>
        <div className={s.in}>
          <div className={s.stripLabel}>
            Creating motion for ambitious brands
          </div>
          <div className={s.names}>
            {['SaaS Platforms', 'Streaming Services', 'Mobile Apps', 'B2B Tech Companies', 'Digital Agencies', 'Fintech Startups'].map((type, i) => (
              <div key={i}>{type}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Metrics - REDUCED SIZE */}
      <section className={s.sec}>
        <div className={s.in}>
          <div className={s.head}>
            <div>
              <div className={s.kick}>PROVEN ENGAGEMENT</div>
              <h2 className={s.h2}>
                Static is dead. <span className={`${s.em} ${s.mark}`}>Motion wins.</span>
              </h2>
            </div>
            <div>
              <p>
                Motion graphics capture attention, explain complex ideas simply, and boost engagement across every channel.
              </p>
              <p>
                Motion work is made by the Creative and Film teams at our <Link href="/" className={s.inline} data-testid="link-home-context">marketing agency in Malta</Link>.
              </p>
            </div>
          </div>

          <div className={s.stats}>
            {[
              { value: "4,100+", label: "Motion projects delivered" },
              { value: "3.2x", label: "Engagement lift vs static" },
              { value: "7 days", label: "30s animation turnaround" },
              { value: "94%", label: "Year-over-year retention" },
            ].map((stat, i) => (
              <div key={i} className={s.stat} data-testid={`metric-${i}`}>
                <div className={s.num}>{stat.value}</div>
                <div className={s.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section className={`${s.sec} ${s.dark}`}>
        <div className={s.in}>
          <div className={s.kick}>CLIENT SPOTLIGHT</div>
          <h2 className={s.h2}>
            How animated explainers boosted <span className={s.em}>a SaaS platform's conversions</span>
          </h2>
          
          <div className={s.case}>
            <div>
              <h3>The Challenge</h3>
              <p>
                A B2B project management platform had a complex feature set that confused prospects. Their homepage bounce rate was 68%, and demo request rates were stagnant. They needed to simplify their value proposition and make their platform feel approachable.
              </p>
              
              <h3>Our Approach</h3>
              <ul className={s.ticks}>
                {[
                  'Created 90s animated explainer for homepage hero',
                  'Designed feature-specific micro-animations (15-30s each)',
                  'Developed social media cut-downs for LinkedIn/Twitter',
                  'Built kinetic typography ads for retargeting campaigns'
                ].map((item, i) => (
                  <li key={i}>
                    <CheckCircle2 />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={s.results}>
              <h3>Results After 60 Days</h3>
              <div>
                {[
                  { metric: '-43%', label: 'Homepage bounce rate reduction' },
                  { metric: '+218%', label: 'Demo request conversion lift' },
                  { metric: '+156%', label: 'Social media engagement increase' },
                  { metric: '5.7x', label: 'ROI on motion design investment' }
                ].map((result, i) => (
                  <div key={i} className={s.res}>
                    <span>{result.label}</span>
                    <span>{result.metric}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Motion Services */}
      <section className={s.sec}>
        <div className={`${s.in} ${s.railHead}`}>
          <div className={s.kick}>MOTION DESIGN SERVICES</div>
          <h2 className={s.h2}>
            Every style. <span className={`${s.em} ${s.mark}`}>Every platform.</span>
          </h2>
        </div>

        <div className={s.rail}>
          <ScrollableCards>
            {[
              { 
                name: "Logo Animations", 
                desc: "Transform your static logo into a memorable brand moment. Perfect for video intros, app launches, and social stingers.",
                features: ['Intro sequences', 'YouTube outros', 'App splash screens', 'Social stingers'],
                icon: Sparkles 
              },
              { 
                name: "Explainer Videos", 
                desc: "Simplify complex products and services with engaging animated stories that educate and convert.",
                features: ['SaaS product demos', 'How-it-works videos', 'Script to render', '60-90s optimal length'],
                icon: Play 
              },
              { 
                name: "Kinetic Typography", 
                desc: "Make text dance. Lyric videos, quote animations, and announcement videos that stop thumbs mid-scroll.",
                features: ['Lyric videos', 'Quote animations', 'Announcement videos', 'Music sync'],
                icon: Move 
              },
              { 
                name: "Social Motion Graphics", 
                desc: "Platform-optimized animations designed to capture attention in crowded feeds and drive engagement.",
                features: ['Instagram Reels', 'TikTok videos', 'LinkedIn posts', 'GIFs & stickers'],
                icon: Zap 
              },
              { 
                name: "Data Visualization", 
                desc: "Transform boring statistics into compelling animated stories. Make data memorable and shareable.",
                features: ['Animated charts', 'Number counters', 'Progress bars', 'Timeline animations'],
                icon: Layers 
              },
              { 
                name: "Title Sequences", 
                desc: "Broadcast-quality opening sequences for videos, podcasts, webinars, and events.",
                features: ['Video intros', 'Podcast openers', 'Webinar titles', 'Customizable templates'],
                icon: Film 
              },
            ].map((service, i) => (
              <div key={i} className={s.card} data-testid={`card-service-${i}`}>
                <div className={s.cardIn}>
                  <div className={s.cardPic}>
                    <img src={[motionImg1, motionImg2, motionImg3][i % 3]} alt={service.name} />
                  </div>
                  <div className={s.cardText}>
                    <h3>{service.name}</h3>
                    <p>{service.desc}</p>
                    <div>
                      {service.features.map((feature, idx) => (
                        <div key={idx} className={s.tick}>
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

      {/* Who This Service Is For */}
      <section className={`${s.sec} ${s.tint}`}>
        <div className={s.in}>
          <h2 className={`${s.h2} ${s.railHead}`}>
            Who This Service Is For
          </h2>
          <div className={s.jobs}>
            <div className={s.job} data-testid="use-case-saas-startups">
              <h3>SaaS & Tech Startups</h3>
              <p>
                Explain complex products simply with animated explainers that boost conversion rates and reduce support queries.
              </p>
              <ul>
                <li>
                  <CheckCircle2 />
                  <span>Product explainer videos for landing pages</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Feature highlight animations for updates</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Onboarding tutorial animations</span>
                </li>
              </ul>
            </div>

            <div className={s.job} data-testid="use-case-social-brands">
              <h3>Social Media Brands</h3>
              <p>
                Stand out in crowded feeds with eye-catching motion graphics that stop scrolls and drive engagement.
              </p>
              <ul>
                <li>
                  <CheckCircle2 />
                  <span>Instagram Reels and TikTok animations</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Animated quotes and text graphics</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>GIFs and stickers for Stories</span>
                </li>
              </ul>
            </div>

            <div className={s.job} data-testid="use-case-content-creators">
              <h3>Content Creators & YouTubers</h3>
              <p>
                Professional motion graphics elevate your content quality and build recognizable brand identity across all videos.
              </p>
              <ul>
                <li>
                  <CheckCircle2 />
                  <span>Channel intro and outro sequences</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Animated lower thirds and titles</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Subscribe and like button animations</span>
                </li>
              </ul>
            </div>

            <div className={s.job} data-testid="use-case-agencies">
              <h3>Agencies & Design Studios</h3>
              <p>
                Add motion design capabilities to your service offering without hiring full-time animators or learning complex software.
              </p>
              <ul>
                <li>
                  <CheckCircle2 />
                  <span>White-label motion design services</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Fast turnaround for client projects</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Scalable production capacity</span>
                </li>
              </ul>
            </div>

            <div className={s.job} data-testid="use-case-elearning">
              <h3>E-learning & Education</h3>
              <p>
                Make complex subjects engaging and memorable with animated educational content that boosts comprehension and retention.
              </p>
              <ul>
                <li>
                  <CheckCircle2 />
                  <span>Animated lesson explainers</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Data visualization and infographic animations</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Interactive learning modules</span>
                </li>
              </ul>
            </div>

            <div className={s.job} data-testid="use-case-corporate">
              <h3>Corporate & Enterprise</h3>
              <p>
                Professional motion graphics for internal communications, training, and investor presentations that command attention.
              </p>
              <ul>
                <li>
                  <CheckCircle2 />
                  <span>Executive presentation animations</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Training and onboarding videos</span>
                </li>
                <li>
                  <CheckCircle2 />
                  <span>Brand guideline video assets</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className={`${s.sec} ${s.dark}`}>
        <div className={s.in}>
          <h2 className={`${s.h2} ${s.railHead}`}>
            Services That Work Great Together
          </h2>
          <div className={s.pals}>
            <Link href="/services/illustration">
              <div className={s.pal} data-testid="related-service-illustration">
                <h3>Illustration Services</h3>
                <p>
                  Combine custom illustrations with motion design for truly unique animated content that stands out.
                </p>
                <div>
                  Learn More <ArrowRight />
                </div>
              </div>
            </Link>

            <Link href="/services/social-media-creative-management">
              <div className={s.pal} data-testid="related-service-social-creative">
                <h3>Social Media Creative</h3>
                <p>
                  Pair motion graphics with strategic social content for maximum engagement and platform growth.
                </p>
                <div>
                  Learn More <ArrowRight />
                </div>
              </div>
            </Link>

            <Link href="/services/branding">
              <div className={s.pal} data-testid="related-service-branding">
                <h3>Branding Services</h3>
                <p>
                  Bring your brand identity to life with animated logos and motion-first brand guidelines.
                </p>
                <div>
                  Learn More <ArrowRight />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <div className={s.faq}>
      <FAQSection 
        faqs={motionDesignFAQs} 
        title="Frequently Asked Questions" 
        subtitle="Everything you need to know about motion design" 
        schemaId="faq-motion-design" 
      />
      </div>

      {/* Final CTA */}
      <section className={s.end}>
        <div className={s.in}>
          <h2>
            Ready to add <em>motion</em> to your brand?
          </h2>
          <p>
            Let's create motion graphics that captivate audiences, explain ideas, and elevate your content.
          </p>
          <div className={s.btns}>
            <Button size="lg" className={`${s.btn} ${s.inkBtn} no-default-hover-elevate`} data-testid="button-cta-primary">
              Get Started
              <ArrowRight />
            </Button>
            <Button size="lg" variant="outline" className={`${s.btn} ${s.lineBtn} no-default-hover-elevate`} data-testid="button-cta-secondary">
              See Pricing
            </Button>
          </div>
        </div>
      </section>

      <div className={s.related}>
      <RelatedServices slug="/services/motion-design" />
      </div>
      </div>
    </Layout>
  );
}
