import Link from "next/link";
import Layout from "@/components/layout/Layout";
import FAQSection, { type FAQItem } from "@/components/FAQSection";
import RelatedServices from "@/components/RelatedServices";
import MaltaContextBlock from "@/components/seo/MaltaContextBlock";
import {
  ArrowRight, Brain, Camera, Eye, Heart, Instagram, Layers,
  Play, Rocket, Target, TrendingUp, Users, Video
} from "lucide-react";
import { SiTiktok, SiYoutube, SiX, SiThreads, SiLinkedin, SiMeta } from "react-icons/si";
import s from "./social.module.css";

const socialCreativeManagementFAQs: FAQItem[] = [
  { question: "What is social media creative management at OARC?", answer: "Weekly creative and management for Instagram, Meta, TikTok, and LinkedIn—planning, production, copy, scheduling, and review—measured on leads and bookings, not vanity likes." },
  { question: "Is this only social, or part of a bigger stack?", answer: "Social is one spoke. OARC also runs branding, video, AI agents, Voice AI Worker, and automation so posts that create demand get answered. Not a social-only ceiling." },
  { question: "What platforms do you manage?", answer: "Instagram, Facebook, TikTok, LinkedIn, and others when the audience lives there. We do not push platforms that waste spend for your industry." },
  { question: "How do you measure success?", answer: "Profile visits, enquiries, booked calls/tables, and qualified pipeline—agreed up front. Engagement is a diagnostic, not the finish line." },
  { question: "Do you handle community management?", answer: "Yes when scoped. Brand voice stays consistent, and high-intent messages can hand to AI agents or humans." },
  { question: "Can we approve content before posting?", answer: "Yes. Full approval workflows or trusted retainer cadence—your choice." },
  { question: "Who is OARC Digital?", answer: "OARC Digital is a Birkirkara creative and AI studio at The Brewhouse. Social creative management sits beside brand, video, AI agents, and Voice AI Worker. Phone +356 7971 1799." },
  { question: "Where should owners go if phones or follow-up are the leak?", answer: "Voice AI Worker for missed calls, AI agents for chat/CRM follow-up, Solutions for automation—see /voice-ai-worker, /ai-agents, and /solutions." },
  { question: "How much does social media management cost in Malta with OARC?", answer: "Social media is part of OARC Digital's whole marketing team for €500 a month: strategy, filming, posts and Reels, Meta ads, your website and enquiry follow-up, with no setup fee." },
];

const colorfulGymImg = "/images/optimized/colorful-gym-interior.webp";
const colorfulPerfumeImg = "/images/optimized/colorful-perfume-product.webp";
const colorfulBeautyImg = "/images/optimized/colorful-beauty-products.webp";
const homecraftHeroImg = "/images/optimized/homecraft-hero.webp";
const heroVideo = "/attached_assets/SnapInsta.to_AQMfI7sCSVLU8tLxyZLjxlyaGvnAjtYAkNpyBEIAox0m6TApwOZNnf5Y2rfuYUhoqYXMDubqUVXcJjUk8q57WHMBNJrUR_W4lUx94QM_1764630517873.mp4";
const tiktokVideo = "/attached_assets/55555_1764634237326.mp4";
const aiFingerImg = "/attached_assets/680fadb5aa40ab58ab98c0e5_AI-Experiencie-Agent-1_1764633229625.webp";
const linkedinPortraitImg = "/images/optimized/linkedin-portrait.webp";

const brandLogo1 = "/attached_assets/stock_images/corporate_brand_logo_7fa71d75.jpg";
const brandLogo2 = "/attached_assets/stock_images/corporate_brand_logo_3ecd3c3a.jpg";
const brandLogo3 = "/attached_assets/stock_images/corporate_brand_logo_53ee2baf.jpg";
const brandLogo4 = "/attached_assets/stock_images/corporate_brand_logo_36956200.jpg";
const brandLogo5 = "/attached_assets/stock_images/corporate_brand_logo_fa7a9043.jpg";
const brandLogo6 = "/attached_assets/stock_images/corporate_brand_logo_45511c03.jpg";

const organicSocialImg = "/images/optimized/social-media-creators.webp";
const paidAdsImg = "/attached_assets/stock_images/professional_ad_crea_01a208c3.jpg";
const contentCreationImg = "/images/optimized/video-production-service.webp";
const influencerImg = "/attached_assets/stock_images/social_media_creativ_8b2d8cae.jpg";

const pillarCards = [
  {
    id: "organic",
    title: "Organic Social",
    icon: Brain,
    description: "Content engineered for algorithms & audiences",
    cta: "Explore Organic",
    link: "/services/social",
    image: organicSocialImg
  },
  {
    id: "paid",
    title: "Paid Advertising",
    icon: TrendingUp,
    description: "Campaigns built to scale, not just spend",
    cta: "Explore Paid Ads",
    link: "/services/paid-advertising",
    image: paidAdsImg
  },
  {
    id: "content",
    title: "Content Creation",
    icon: Video,
    description: "Production-quality content at social-speed delivery",
    cta: "Explore Content",
    link: "/creative",
    image: contentCreationImg
  },
  {
    id: "influencer",
    title: "Influencer Marketing",
    icon: Users,
    description: "Vetted creators who amplify your message authentically",
    cta: "Explore Influencer",
    link: "/services/influencer-marketing",
    image: influencerImg
  }
];

const platformIcons = [
  { Icon: SiMeta, label: "Meta Ads" },
  { Icon: Instagram, label: "Instagram" },
  { Icon: SiTiktok, label: "TikTok" },
  { Icon: SiYoutube, label: "YouTube" },
  { Icon: SiLinkedin, label: "LinkedIn" },
  { Icon: SiX, label: "X" },
  { Icon: SiThreads, label: "Threads" }
];

const brandLogos = [
  brandLogo1, brandLogo2, brandLogo3, brandLogo4, brandLogo5, brandLogo6
];

const portfolioItems = [
  { image: colorfulGymImg, title: "FitnessPro Social Growth", platform: "Instagram", metrics: { views: "15M", engagement: "18.7%" } },
  { image: colorfulPerfumeImg, title: "Maison Lumière Launch", platform: "TikTok", metrics: { views: "59M", engagement: "12.3%" } },
  { image: colorfulBeautyImg, title: "NaturalCare Community", platform: "YouTube", metrics: { views: "420K", engagement: "24.5%" } },
  { image: homecraftHeroImg, title: "Volta Home E-commerce", platform: "LinkedIn", metrics: { views: "280%", engagement: "ROI" } },
];

const useCases = [
  {
    id: "ecommerce",
    title: "E-commerce Disruptors",
    description: "We've scaled 47+ e-commerce brands to significant monthly revenue growth.",
    points: ["Predictive audience discovery", "Dynamic product creative", "Malta Edge: EU-compliant scaling"]
  },
  {
    id: "dtc",
    title: "DTC Challengers",
    description: "Our OARC Launch Protocol gets brands to profitability in 90 days.",
    points: ["90-day launch framework", "Founder-led content", "Malta Edge: Access to EU markets"]
  },
  {
    id: "saas",
    title: "B2B SaaS",
    description: "Turn complex products into compelling stories. Based on client averages.",
    points: ["LinkedIn thought leadership", "Product demos", "Malta Edge: Multilingual campaigns"]
  },
  {
    id: "lifestyle",
    title: "Premium Lifestyle",
    description: "Aspirational brand narratives that command premium pricing.",
    points: ["Luxury positioning", "Editorial content", "Malta Edge: Mediterranean aesthetics"]
  },
  {
    id: "finance",
    title: "FinTech & iGaming",
    description: "Malta's financial hub demands compliance expertise. We deliver.",
    points: ["Regulatory-compliant creative", "Risk-managed targeting", "Malta Edge: MGA/MFSA expertise"]
  },
  {
    id: "enterprise",
    title: "Global Enterprise",
    description: "Unified brand experiences across 30+ markets worldwide.",
    points: ["Multi-market coordination", "AI localization", "Malta Edge: EU HQ advantage"]
  }
];

/* The spinning target, drawn in the page's colours. Decoration only. */
function SpinningTarget() {
  const line = { fill: "none", stroke: "var(--ink)", strokeWidth: 5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const bubble = "M-13-24h26a12 12 0 0 1 12 12v16a12 12 0 0 1-12 12h-6l-7 10-7-10h-6a12 12 0 0 1-12-12v-16a12 12 0 0 1 12-12z";
  const shape = { stroke: "var(--ink)", strokeWidth: 5, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 300 300" aria-hidden="true">
      <circle className={s.core} cx="150" cy="150" r="31" fill="var(--pink)" {...shape} />
      <circle cx="150" cy="150" r="9" fill="var(--ink)" />
      <path d="M150 94v16M150 190v16M94 150h16M190 150h16" {...line} />
      <g className={s.orbit}>
        {/* Heart */}
        <g transform="translate(150 42)"><g className={s.level}><g transform="scale(1.2)">
          <path d={bubble} fill="var(--pink)" {...shape} />
          <path d="M0 8C-6 4-12-1-12-7.5a6.3 6.3 0 0 1 12-2.5 6.3 6.3 0 0 1 12 2.5C12-1 6 4 0 8z" fill="var(--ink)" />
        </g></g></g>
        {/* Share */}
        <g transform="translate(252 122)"><g className={s.level}><g transform="scale(1.1)">
          <path d={bubble} fill="var(--paper)" {...shape} />
          <path d="M-12 8v-5a8 8 0 0 1 8-8h14M4-12l7 7-7 7" {...line} />
        </g></g></g>
        {/* Wink */}
        <g transform="translate(218 234)"><g className={s.level}><g transform="scale(1.2)">
          <circle r="23" fill="var(--hi)" {...shape} />
          <circle cx="-8" cy="-5" r="3.6" fill="var(--ink)" />
          <path d="M4-6l8 3M-10 7q10 9 20 0" {...line} strokeWidth={4} />
        </g></g></g>
        {/* Typing */}
        <g transform="translate(82 236)"><g className={s.level}><g transform="scale(1.1)">
          <path d={bubble} fill="var(--ink)" {...shape} />
          <circle cx="-12" cy="-4" r="4" fill="var(--paper)" /><circle cy="-4" r="4" fill="var(--paper)" /><circle cx="12" cy="-4" r="4" fill="var(--paper)" />
        </g></g></g>
        {/* Hashtag */}
        <g transform="translate(48 122)"><g className={s.level}><g transform="scale(1.1)">
          <path d={bubble} fill="var(--hi)" {...shape} />
          <path d="M-5-15l-4 22M8-15l-4 22M-13-8h26M-15 0h26" {...line} strokeWidth={4} />
        </g></g></g>
        <circle cx="226" cy="62" r="11" fill="var(--ink)" />
        <circle cx="76" cy="58" r="9" fill="var(--pink)" {...shape} />
        <circle cx="150" cy="268" r="8" fill="var(--hi)" {...shape} />
        <circle cx="280" cy="182" r="5" fill="var(--ink)" />
      </g>
    </svg>
  );
}

export default function SocialMediaCreativeManagement() {
  return (
    <Layout navTheme="light">
      <div className={s.page}>
        {/* HERO */}
        <section className={s.hero}>
          <div className={`${s.wrap} ${s.heroGrid}`}>
            <div>
              {/* Spoken Malta H1 — pack Gate 4 */}
              <h1 className={s.h1} data-speakable>
                <span>Social media management Malta —</span>
                <span>
                  <span className={s.say}>creative that</span> <span className={s.say}>books customers</span>
                </span>
              </h1>
              <p className={s.kind}>Social Media Management</p>
              <p className={s.lead} data-speakable>
                We combine organic content, paid campaigns, production, and influencer partnerships into one integrated system that drives revenue—not just reach.
              </p>
              <div className={s.btns}>
                <Link href="/contact" className={s.btn} data-testid="button-hero-cta">
                  Start Creating
                  <span className={s.dot} aria-hidden="true"><ArrowRight /></span>
                </Link>
                <Link href="#portfolio" className={s.line} data-testid="button-view-work">
                  <Play aria-hidden="true" />
                  View Work
                </Link>
              </div>
            </div>

            {/* GALLERY */}
            <div className={s.wall}>
              <div className={`${s.tile} ${s.pic} ${s.ig}`}>
                <img
                  src={aiFingerImg}
                  alt="AI-powered Instagram content creation - finger touching digital interface for social media marketing automation"
                  loading="eager"
                />
                <span className={s.react} aria-hidden="true"><Heart /></span>
                <div className={s.cap}>
                  <span>IG POST</span>
                  <span>2.4M</span>
                </div>
              </div>

              <div
                className={`${s.tile} ${s.pic} ${s.vid}`}
                aria-label="Video marketing campaign showcase - 8.7M+ views social media video content"
              >
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  src={heroVideo}
                  title="High-engagement social media video campaign for brand awareness and conversions"
                />
                <span className={`${s.react} ${s.plus}`} aria-hidden="true" />
                <div className={s.cap}>
                  <span>VIDEO</span>
                  <span>8.7M+</span>
                </div>
              </div>

              <div
                className={`${s.tile} ${s.pic} ${s.tok}`}
                aria-label="Viral TikTok content creation - 5.2M views short-form video marketing"
              >
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  src={tiktokVideo}
                  title="TikTok viral marketing video - trending content for Gen Z audience engagement"
                />
                <span className={`${s.react} ${s.type}`} aria-hidden="true"><b /><b /><b /></span>
                <div className={s.cap}>
                  <span>TIKTOK</span>
                  <span>5.2M</span>
                </div>
              </div>

              <div className={`${s.tile} ${s.roas}`}>
                <TrendingUp aria-hidden="true" />
                <div className={s.cap}>
                  <span>AD ROAS</span>
                  <span>4.7x</span>
                </div>
              </div>

              <div className={`${s.tile} ${s.reel}`}>
                <Camera aria-hidden="true" />
                <div className={s.cap}>
                  <span>REELS</span>
                  <span>890K</span>
                </div>
              </div>

              <div className={`${s.tile} ${s.pic} ${s.face}`}>
                <img
                  src={linkedinPortraitImg}
                  alt="Professional LinkedIn thought leadership portrait - executive business headshot for B2B marketing"
                  loading="eager"
                />
                <div className={s.cap}>
                  <span>LINKEDIN</span>
                  <span>B2B</span>
                </div>
              </div>

              <div className={`${s.tile} ${s.aim}`} aria-hidden="true">
                <SpinningTarget />
              </div>
            </div>
          </div>
        </section>

        {/* FOUR PILLARS */}
        <section className={`${s.sec} ${s.ink}`}>
          <div className={s.wrap}>
            <div className={s.head}>
              <div>
                <span className={s.tag}>
                  <Layers aria-hidden="true" />
                  Our Services
                </span>
                <h2 className={s.h2}>
                  Four Pillars of
                </h2>
                <h2 className={`${s.h2i} ${s.yellow}`}>
                  Creative Growth
                </h2>
              </div>
              <div>
                <p className={s.lead}>
                  Strategic services built to grow your brand and drive measurable results
                </p>
                <p className={s.lead}>
                  Social media is run by the Social media team at our <Link href="/" data-testid="link-home-context">marketing agency in Malta</Link>.
                </p>
              </div>
            </div>

            <div className={s.pillars}>
              {pillarCards.map((card) => (
                <div key={card.id} className={s.pillar} data-testid={`card-pillar-${card.id}`}>
                  <div className={s.pillarPic}>
                    <img src={card.image} alt={`${card.title} - premium marketing service`} loading="eager" />
                  </div>
                  <div className={s.pillarText}>
                    <card.icon aria-hidden="true" />
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                    <Link href={card.link} className={s.go} data-testid={`button-cta-${card.id}`}>
                      {card.cta}
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PORTFOLIO SHOWCASE */}
        <section id="portfolio" className={s.sec}>
          <div className={`${s.wrap} ${s.work}`}>
            <div className={s.head}>
              <div>
                <span className={s.tag}>
                  <Camera aria-hidden="true" />
                  Our Work
                </span>
                <h2 className={s.h2}>
                  See What We <br/>
                  <span className={s.serif}>
                    Create
                  </span>
                </h2>
              </div>
              <p className={s.lead}>
                Real campaigns. Real results. Content engineered to outperform.
              </p>
            </div>

            <div className={s.jobs}>
              {portfolioItems.map((item) => (
                <div key={item.title} className={s.job}>
                  <div className={s.jobPic}>
                    <img src={item.image} alt={item.title} />
                    <span className={s.play} aria-hidden="true"><Play /></span>
                  </div>
                  <div className={s.jobText}>
                    <span className={s.where}>{item.platform}</span>
                    <p>{item.title}</p>
                    <div className={s.nums}>
                      <span><Eye aria-hidden="true" /> {item.metrics.views}</span>
                      <span><Heart aria-hidden="true" /> {item.metrics.engagement}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/our-work" className={`${s.btn} ${s.all}`} data-testid="button-view-all-work">
              View All Projects
              <span className={s.dot} aria-hidden="true"><ArrowRight /></span>
            </Link>
          </div>
        </section>

        {/* PLATFORM MASTERY */}
        <section className={`${s.sec} ${s.pink}`}>
          <div className={s.wrap}>
            <div className={s.head}>
              <h2 className={s.h2}>
                Platform Mastery
              </h2>
              <p className={s.lead}>
                Direct API integrations and certified partnerships
              </p>
            </div>
            <div className={s.icons}>
              {platformIcons.map((platform, idx) => (
                <div key={platform.label} className={s.icon} data-testid={`icon-platform-${idx}`} title={platform.label}>
                  <platform.Icon aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INDUSTRIES */}
        <section className={`${s.sec} ${s.ink}`}>
          <div className={s.wrap}>
            <div className={s.head}>
              <div>
                <span className={s.tag}>
                  <Target aria-hidden="true" />
                  Industries We Transform
                </span>
                <h2 className={s.h2}>
                  Built for <span className={`${s.serif} ${s.yellow}`}>Category Leaders</span>
                </h2>
              </div>
            </div>
            <div className={s.fields}>
              {useCases.map((useCase) => (
                <div key={useCase.id} className={s.field} data-testid={`use-case-${useCase.id}`}>
                  <div className={s.bar} />
                  <h3>{useCase.title}</h3>
                  <p>
                    {useCase.description}
                  </p>
                  <ul>
                    {useCase.points.map((point) => (
                      <li key={point}>
                        <i aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TRUSTED BRANDS */}
        <section className={s.brands}>
          <div className={s.wrap}>
            <p>
              Trusted by brands scaling from startup to enterprise
            </p>
            <div className={s.logos}>
              {brandLogos.map((logo, i) => (
                <div key={logo} className={s.logo} data-testid={`brand-${i + 1}`}>
                  <img src={logo} alt={`Brand ${i + 1}`} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className={s.malta}>
          <MaltaContextBlock slug="social-media-creative-management" />
        </div>

        <section className={s.entity} data-testid="social-entity-block">
          <div className={s.wrap}>
            <p data-speakable>
              OARC Digital is a Birkirkara social creative management partner for Malta brands that need weekly content measured on bookings—backed by branding, video, AI agents, and Voice AI Worker when demand needs answering.
            </p>
            <p data-testid="social-money-links">
              Explore: <Link href="/">Home</Link> · <Link href="/creative">Creative</Link> · <Link href="/ai-agents">AI agents</Link> · <Link href="/solutions">Solutions</Link> · <Link href="/voice-ai-worker">Voice AI Worker</Link> · <Link href="/services/branding">Branding</Link>
            </p>
          </div>
        </section>

        {/* FAQ */}
        <FAQSection
          faqs={socialCreativeManagementFAQs}
          title="Social Media Creative Management FAQ"
          subtitle="Common questions about our comprehensive social media services"
          schemaId="faq-social-creative-management"
          emitJsonLd={false}
        />

        <div className={s.related}>
          <RelatedServices slug="/services/social-media-creative-management" />
        </div>

        {/* FINAL CTA */}
        <section className={`${s.sec} ${s.pink}`}>
          <div className={`${s.wrap} ${s.final}`}>
            <div>
              <span className={s.tag}>
                <Rocket aria-hidden="true" />
                Ready to Scale?
              </span>
              <h2 className={s.finalTitle}>
                Let's Create
                <span><span className={s.say}>Something Amazing</span></span>
              </h2>
              <p className={s.lead}>
                Book a strategy call with our Malta-based team. We'll show you exactly how OARC can accelerate your creative and revenue.
              </p>
            </div>

            {/* Further Reading */}
            <section className={s.reading}>
              <h2>Further Reading</h2>
              <div>
                {[
                  { href: "/blog/instagram-marketing-malta", label: "Instagram Marketing in Malta: How to Actually Get Results in 2026", cat: "Creative" },
                  { href: "/blog/tiktok-for-malta-businesses", label: "TikTok for Malta Businesses: The No-Nonsense Guide for 2026", cat: "Creative" },
                  { href: "/blog/social-media-management-cost-malta", label: "How Much Does Social Media Management Cost in Malta?", cat: "Pricing" },
                ].map((a) => (
                  <Link key={a.href} href={a.href}>
                    <span>{a.cat}</span>
                    <p>{a.label}</p>
                  </Link>
                ))}
              </div>
            </section>

            <Link href="/contact" className={s.btn} data-testid="button-final-cta">
              Book Strategy Call
              <span className={s.dot} aria-hidden="true"><ArrowRight /></span>
            </Link>
          </div>
        </section>
      </div>
    </Layout>
  );
}
