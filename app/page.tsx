import type { Metadata } from "next";
import { PILLAR_SCHEMAS } from "@/lib/seo/pillarSchemaConfig";
import { getHreflangAlternates, SpeakableJsonLd } from "@/lib/seo/discoveryTags";
import { SHARE_IMAGE } from "@/lib/seo/shareImage";
import { HERO_CUSTOMERS_VIDEO } from "@/lib/media/heroCustomersVideo";

const pillarMeta = PILLAR_SCHEMAS["/"];
const HOMEPAGE_OG_TITLE =
  "Growth Invention Company | Creative, Marketing, Tech & AI Solutions | OARC, Malta's No.1";
const HOMEPAGE_OG_DESCRIPTION =
  "OARC creates new opportunities for customer growth, then brings together the right mix of marketing, technology, and AI to make them real.";

const HERO_VIDEO_OG = {
  title: HERO_CUSTOMERS_VIDEO.name,
  description: HERO_CUSTOMERS_VIDEO.description,
  poster: HERO_CUSTOMERS_VIDEO.absolutePosterJpg,
  width: HERO_CUSTOMERS_VIDEO.width,
  height: HERO_CUSTOMERS_VIDEO.height,
} as const;

export const metadata: Metadata = {
  title: pillarMeta.title,
  description: pillarMeta.description,
  alternates: getHreflangAlternates("/"),
  openGraph: {
    title: HOMEPAGE_OG_TITLE,
    description: HOMEPAGE_OG_DESCRIPTION,
    url: "https://oarcdigital.com/",
    type: "website",
    images: [
      {
        url: SHARE_IMAGE.url,
        width: SHARE_IMAGE.width,
        height: SHARE_IMAGE.height,
        alt: "OARC Digital, an AI-native marketing agency in Malta",
      },
    ],
    videos: [
      {
        url: HERO_CUSTOMERS_VIDEO.absoluteMp4,
        width: HERO_VIDEO_OG.width,
        height: HERO_VIDEO_OG.height,
        type: "video/mp4",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOMEPAGE_OG_TITLE,
    description: HOMEPAGE_OG_DESCRIPTION,
    images: [SHARE_IMAGE.url],
  },
};

import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/HeroSection";
import MostPopularServices from "@/components/MostPopularServices";
import DiagnosticsTeaser from "@/components/DiagnosticsTeaser";
import HomepageNeedsSection from "@/components/HomepageNeedsSection";
import TrustedBrandsSection from "@/components/TrustedBrandsSection";
import AICreativeSection from "@/components/AICreativeSection";
import Section5 from "@/components/Section5";
import HomepageWhyOarc from "@/components/HomepageWhyOarc";
import HomepageAIStaff from "@/components/HomepageAIStaff";
import HomepageOurWork from "@/components/HomepageOurWork";
import MoneyBackGuaranteeSection from "@/components/MoneyBackGuaranteeSection";
import BlogPreviewSection from "@/components/BlogPreviewSection";
import NeedHelpCTA from "@/components/NeedHelpCTA";
import FAQ from "@/components/FAQ";
import RouteSchema from "@/components/RouteSchema";
import LanguageSwitch from "@/components/i18n/LanguageSwitch";

const HOME_COLOURS = {
  "--paper": "#F7F9F2",
  "--ink": "#0A211F",
  "--background": "77 37% 96%",
  "--primary": "175 53% 8%",
} as React.CSSProperties;

export default function Page() {
  const pillar = pillarMeta;
  const heroVideoJsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: HERO_CUSTOMERS_VIDEO.name,
    description: HERO_CUSTOMERS_VIDEO.description,
    thumbnailUrl: [HERO_CUSTOMERS_VIDEO.absolutePosterJpg],
    uploadDate: HERO_CUSTOMERS_VIDEO.uploadDate,
    duration: HERO_CUSTOMERS_VIDEO.durationIso,
    contentUrl: HERO_CUSTOMERS_VIDEO.absoluteMp4,
  };

  return (
    <Layout showNavLogo={false}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(heroVideoJsonLd) }}
      />
      <SpeakableJsonLd path="/" />
      <RouteSchema
        type="pillar"
        path="/"
        title={pillar.title}
        description={pillar.description}
        faqs={pillar.faqs}
      />
      {/* overflow-x intentionally NOT set here — any overflow:hidden ancestor
          silently breaks position:sticky descendants in iOS Safari, causing a
          blank white page. Each section manages its own overflow internally. */}
      <div>
        <HeroSection />
        {/* Homepage colours (Superside-style): paper ground, ink words. */}
        <div style={HOME_COLOURS}>

        {/* What do you need? — five plain choices (replaced Shift Happens + 16 departments) */}
        <div style={{ background: "#F7F9F2" }}>
          <div
            id="homepage-floating-controls-trigger"
            aria-hidden="true"
            className="h-px w-full"
          />
          <HomepageNeedsSection />
        </div>

        {/* Stat ticker strip — original position, old logo strip style */}
        <TrustedBrandsSection />

        {/* Every type of creative work */}
        <AICreativeSection />


        {/* AI Services Pillars - Dark Premium Zone */}
        <HomepageAIStaff />

        {/* Our Difference */}
        <Section5 />



        {/* One authoritative work record */}
        <HomepageOurWork />

        {/* Why OARC Digital — answer-first facts (replaced the AI-only comparison table) */}
        <HomepageWhyOarc />


        {/* Blog preview */}
        <BlogPreviewSection />

        {/* Business Diagnostics Teaser */}
        <DiagnosticsTeaser />

        {/* Final CTAs */}
        <MoneyBackGuaranteeSection />
        <NeedHelpCTA />
        {/* Top-30 internal-link funnel */}
        <MostPopularServices />
        <FAQ />
        </div>
      </div>
      <LanguageSwitch current="en" path="/" />
    </Layout>
  );
}
