"use client";

import { useEffect, useState, useRef } from "react";
import Link from 'next/link';
import { Play, Pause, ArrowRight, Volume2, VolumeX, Eye, Share2, TrendingUp, Youtube, Instagram, Monitor, Linkedin } from "lucide-react";
import Layout from "@/components/layout/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import FAQSection, { FAQItem } from "@/components/FAQSection";
import RelatedServices from "@/components/RelatedServices";

const showreelVideo = "/attached_assets/55555_1764634237326.mp4";
const videoImg1 = "/attached_assets/stock_images/professional_video_p_57625a3b.jpg";
const videoImg2 = "/attached_assets/stock_images/professional_video_p_4775d034.jpg";
const videoImg3 = "/attached_assets/stock_images/professional_video_p_5547a3ec.jpg";
const behindScenesImg1 = "/attached_assets/stock_images/behind_the_scenes_vi_512df08f.jpg";
const behindScenesImg2 = "/attached_assets/stock_images/behind_the_scenes_vi_80403517.jpg";
const creativeTeamImg = "/attached_assets/stock_images/creative_team_workin_79883382.jpg";

import MaltaContextBlock from "@/components/seo/MaltaContextBlock";
import s from "./video.module.css";
const videoProductionFAQs: FAQItem[] = [
  { question: "What types of videos does OARC Digital produce?", answer: "Brand films, social-cut packs, product demos, testimonials, explainers, and paid social ads—from short-form Reels to longer brand pieces. Concept to delivery stays in-house in Birkirkara." },
  { question: "How long does video production take?", answer: "Simple social ads often ship in 1–2 weeks. Typical brand or campaign packs take 3–6 weeks. Larger productions are scoped per engagement." },
  { question: "What makes OARC video different from a freelancers-only setup?", answer: "One team owns concept, scripting, shoot, edit, and distribution strategy—and can connect video into Creative retainers, AI agents, and Voice AI Worker so demand the film creates gets answered." },
  { question: "Do you use AI in video production?", answer: "Yes for speed in post and variants—human direction always leads so the work does not look like generic AI sludge. We do not claim fake percentage speed-ups." },
  { question: "Do you handle distribution and paid video?", answer: "Yes. Organic posting plus paid on Meta, TikTok, and YouTube when the brief needs it—creative and media share the same hypothesis." },
  { question: "Can you work with existing brand guidelines?", answer: "Yes. We follow your system precisely and can extend video-specific standards when branding is thin." },
  { question: "Who is OARC Digital?", answer: "OARC Digital is a Birkirkara creative and AI studio at The Brewhouse—video sits beside branding, social creative, AI agents, and automation. Phone +356 7971 1799." },
  { question: "Where should I go next after video?", answer: "Creative for always-on assets, Branding if identity is unclear, or AI agents / Voice AI Worker if enquiries and calls are the leak." },
  { question: "How much does video production cost in Malta with OARC?", answer: "Regular filming for social is included in OARC Digital's whole marketing team for €500 a month, with no setup fee. Larger one-off brand films are quoted as a fixed scope after a consultation call." },
];

export default function VideoProduction() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [activeReel, setActiveReel] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const reelCategories = [
    { name: "Explainers", count: 47 },
    { name: "Social Ads", count: 120 },
    { name: "Brand Films", count: 23 },
    { name: "Testimonials", count: 65 },
  ];

  return (
    <Layout>
      <div className={s.page}>
      {/* HERO: words on ink, the showreel upright beside them */}
      <section className={s.hero}>
        <div className={s.heroIn}>
          <p className={s.label}>Our Showreel</p>
          <h1 className={s.h1} data-testid="heading-video" data-speakable>
            Video production Malta — films and Reels that <em>make people act</em>
          </h1>

          <div className={s.side}>
            <div className={s.reel}>
              <video
                ref={videoRef}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                data-testid="video-showreel"
              >
                <source src={showreelVideo} type="video/mp4" />
              </video>
            </div>
          </div>

          {/* Video controls */}
          <div className={s.controls}>
            <button
              onClick={togglePlay}
              data-testid="button-play-toggle"
              className={s.round}
            >
              {isPlaying ? <Pause /> : <Play />}
            </button>
            <button
              onClick={toggleMute}
              data-testid="button-mute-toggle"
              className={`${s.round} ${s.quiet}`}
            >
              {isMuted ? <VolumeX /> : <Volume2 />}
            </button>
            <span>Sound {isMuted ? 'off' : 'on'}</span>
          </div>

          {/* Reel categories */}
          <div className={s.cats}>
            {reelCategories.map((cat, i) => (
              <button
                key={i}
                onClick={() => setActiveReel(i)}
                data-testid={`button-reel-${i}`}
                className={activeReel === i ? `${s.cat} ${s.catOn}` : s.cat}
              >
                {cat.name} <span>{cat.count}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: Work Gallery */}
      <ScrollReveal className={s.show}>
        <section className={s.sec}>
          <div className={s.in}>
            <div className={s.headRow}>
              <div>
                <h2 className={s.h2}>Recent Work</h2>
                <p>Hover to preview</p>
              </div>
              <Link href="/our-work">
                <span className={s.all} data-testid="link-view-all-work">
                  View all work <ArrowRight />
                </span>
              </Link>
            </div>

            <div className={s.work}>
              {[
                { img: videoImg1, title: "Tech Startup Explainer", type: "Explainer", duration: "2:30" },
                { img: videoImg2, title: "Meta Ad Campaign", type: "Social", duration: "0:30" },
                { img: videoImg3, title: "Founder Story", type: "Brand Film", duration: "4:15" },
                { img: behindScenesImg1, title: "Customer Testimonial", type: "Testimonial", duration: "1:45" },
                { img: behindScenesImg2, title: "Product Launch", type: "Commercial", duration: "1:00" },
                { img: creativeTeamImg, title: "Company Culture", type: "Brand Film", duration: "3:20" },
              ].map((item, i) => (
                <div
                  key={i}
                  className={s.clip}
                  data-testid={`work-item-${i}`}
                >
                  <div className={s.pic}>
                    <img
                      src={item.img}
                      alt={item.title}
                    />
                    <div className={s.play}>
                      <Play />
                    </div>
                  </div>
                  <div className={s.meta}>
                    <span>{item.type}</span>
                    <span>{item.duration}</span>
                  </div>
                  <h3>{item.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* SECTION 3: Behind The Scenes - Production Story */}
      <ScrollReveal className={s.show}>
        <section className={`${s.sec} ${s.tint}`}>
          <div className={s.in}>
            <div className={s.bts}>
              <div>
                <p className={s.label}>Behind the scenes</p>
                <h2 className={s.h2}>
                  How we make it happen
                </h2>
                <p className={s.lead} data-speakable>
                  We're a small team that moves fast. No bloated agency overhead. Just talented people who love making great video.
                </p>
                <p className={s.lead}>
                  Every video is planned, shot and edited by the Film team at our <Link href="/" className={s.inline} data-testid="link-home-context">marketing agency in Malta</Link>.
                </p>

                <div className={s.steps}>
                  {[
                    { label: "Pre-production", detail: "Script, storyboard, casting, locations" },
                    { label: "Production", detail: "Cinema cameras, lighting, professional audio" },
                    { label: "Post-production", detail: "Edit, color grade, sound design, motion graphics" },
                  ].map((phase, i) => (
                    <div key={i} className={s.step}>
                      <div className={s.no}>
                        <span>{i + 1}</span>
                      </div>
                      <div>
                        <h3>{phase.label}</h3>
                        <p>{phase.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* BTS images */}
              <div className={s.collage}>
                <div className={s.shot}><img src={behindScenesImg1} alt="Behind the scenes" /></div>
                <div className={s.shot}><img src={behindScenesImg2} alt="Production" /></div>
                <div className={s.shot}><img src={creativeTeamImg} alt="Creative team" /></div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* SECTION 4: Distribution - Where Your Video Goes */}
      <ScrollReveal className={s.show}>
        <section className={`${s.sec} ${s.dark}`}>
          <div className={s.in}>
            <div className={s.split}>
              <h2 className={s.h2}>
                Made for distribution
              </h2>
              <p className={s.lead}>
                Every video is optimized and formatted for the platforms where your audience actually watches.
              </p>
            </div>

            <div className={s.four}>
              {[
                { icon: Youtube, platform: "YouTube", formats: "16:9, Shorts" },
                { icon: Instagram, platform: "Instagram", formats: "Reels, Feed, Stories" },
                { icon: Monitor, platform: "Website", formats: "Hero, Landing, Product" },
                { icon: Linkedin, platform: "LinkedIn", formats: "Feed, Ads" },
              ].map((item, i) => (
                <div
                  key={i}
                  className={s.spot}
                  data-testid={`platform-${i}`}
                >
                  <item.icon />
                  <h3>{item.platform}</h3>
                  <p>{item.formats}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* SECTION 6: Paired Services */}
      <ScrollReveal className={s.show}>
        <section className={s.sec}>
          <div className={s.in}>
            <div className={s.split}>
              <h2 className={s.h2}>
                Pair video with these powerful services
              </h2>
              <p className={s.lead}>
                Great video content deserves great distribution. Maximize ROI by combining video production with our complementary services.
              </p>
            </div>

            <div className={s.rows}>
              {[
                { title: "Web Design", desc: "Embed your video content in high-converting landing pages and product showcases that turn viewers into customers.", link: "/services/web-design" },
                { title: "Social Media Creative", desc: "Repurpose your video content into scroll-stopping social assets optimized for Instagram, TikTok, LinkedIn, and Facebook.", link: "/services/social-media-creative-management" },
                { title: "Paid Advertising", desc: "Run your video ads with strategic targeting across Meta, YouTube, and TikTok to maximize reach and conversions.", link: "/services/paid-advertising" },
              ].map((service, i) => (
                <Link key={i} href={service.link}>
                  <div
                    className={s.row}
                    data-testid={`paired-service-${i}`}
                  >
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.desc}</p>
                    </div>
                    <ArrowRight />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <div className={s.local}>
      <MaltaContextBlock slug="video-production" />

      <section data-testid="video-entity-block">
        <p className={s.who} data-speakable>
          OARC Digital is a Birkirkara video production partner for Malta owners who need film and short-form that sell—connected to branding, creative management, AI agents, and Voice AI Worker.
        </p>
        <p className={s.links} data-testid="video-money-links">
          Explore: <Link href="/">Home</Link> · <Link href="/creative">Creative</Link> · <Link href="/ai-agents">AI agents</Link> · <Link href="/solutions">Solutions</Link> · <Link href="/services/branding">Branding</Link> · <Link href="/voice-ai-worker">Voice AI Worker</Link>
        </p>
      </section>
      </div>

      <div className={s.faq}>
      <FAQSection faqs={videoProductionFAQs} title="Frequently Asked Questions" subtitle="Everything you need to know about our video production services" schemaId="faq-video-production"
        emitJsonLd={false} />
      </div>

      <div className={s.related}>
      <RelatedServices slug="/services/video-production" />
      </div>


      {/* FINAL CTA */}
      {/* Further Reading */}
      <section className={s.read}>
          <h2>Further Reading</h2>
          <div className={s.books}>
            {[
              { href: "/blog/video-production-malta", label: "Video Production in Malta: Costs, Formats, and What Actually Converts", cat: "Guide" },
              { href: "/blog/tiktok-for-malta-businesses", label: "TikTok for Malta Businesses: The No-Nonsense Guide for 2026", cat: "Social Media" },
            ].map((a, i) => (
              <Link key={i} href={a.href}>
                <div className={s.book}>
                  <span>{a.cat}</span>
                  <p>{a.label}</p>
                </div>
              </Link>
            ))}
          </div>
      </section>

      <section className={s.end}>
        <div className={s.in}>
          <h2>
            Let's make <em>something great.</em>
          </h2>
          <p>
            Tell us about your project and we'll share ideas over a quick call.
          </p>
          <Link href="/contact">
            <button
              className={s.start}
              data-testid="button-cta-contact"
            >
              Start a Project
              <div>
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
