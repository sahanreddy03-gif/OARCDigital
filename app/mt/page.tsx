import type { Metadata } from "next";
import LocalePage from "@/components/i18n/LocalePage";
import LocaleSchema from "@/components/i18n/LocaleSchema";
import { SHARE_IMAGE } from "@/lib/seo/shareImage";
import { HERO_CUSTOMERS_VIDEO } from "@/lib/media/heroCustomersVideo";
import { LOCALE_INFO, localeAlternates, localeUrl } from "@/lib/i18n/twins";
import { DESCRIPTION, TITLE, faqs } from "./_home/meta";

// The Maltese home is the English home (app/page.tsx) section for section, in the same
// order. Each section is a translated copy of the English component of the same name; the
// English components are not touched. When the English home changes, change this too.
import HeroSection from "./_home/HeroSection";
import HomepageNeedsSection from "./_home/HomepageNeedsSection";
import TrustedBrandsSection from "./_home/TrustedBrandsSection";
import AICreativeSection from "./_home/AICreativeSection";
import Section5 from "./_home/Section5";
import HomepageWhyOarc from "./_home/HomepageWhyOarc";
import HomepageAIStaff from "./_home/HomepageAIStaff";
import HomepageOurWork from "./_home/HomepageOurWork";
import BlogPreviewSection from "./_home/BlogPreviewSection";
import DiagnosticsTeaser from "./_home/DiagnosticsTeaser";
import MoneyBackGuaranteeSection from "./_home/MoneyBackGuaranteeSection";
import NeedHelpCTA from "./_home/NeedHelpCTA";
import MostPopularServices from "./_home/MostPopularServices";
import FAQ from "./_home/FAQ";

const LOCALE = "mt" as const;
const PATH = "/"; // the ENGLISH path
const URL = localeUrl(LOCALE, PATH);

const POSTER = {
  url: SHARE_IMAGE.url,
  width: SHARE_IMAGE.width,
  height: SHARE_IMAGE.height,
  alt: "OARC Digital, aġenzija tal-marketing f'Malta mibnija fuq l-AI",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: localeAlternates(LOCALE, PATH),
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: "website",
    locale: LOCALE_INFO[LOCALE].og,
    images: [POSTER],
    videos: [
      {
        url: HERO_CUSTOMERS_VIDEO.absoluteMp4,
        width: HERO_CUSTOMERS_VIDEO.width,
        height: HERO_CUSTOMERS_VIDEO.height,
        type: "video/mp4",
      },
    ],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [POSTER.url] },
};

const HOME_COLOURS = {
  "--paper": "#F7F9F2",
  "--ink": "#0A211F",
  "--background": "77 37% 96%",
  "--primary": "175 53% 8%",
} as React.CSSProperties;

export default function Page() {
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
    <LocalePage locale={LOCALE} path={PATH} showNavLogo={false}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(heroVideoJsonLd) }} />
      <LocaleSchema locale={LOCALE} path={PATH} title={TITLE} description={DESCRIPTION} faqs={faqs} />
      {/* Same structure as app/page.tsx. overflow-x is intentionally NOT set here: an
          overflow:hidden ancestor breaks position:sticky descendants in iOS Safari. */}
      <div>
        <HeroSection />
        {/* Homepage colours (Superside-style): paper ground, ink words. */}
        <div style={HOME_COLOURS}>

        <div style={{ background: "#F7F9F2" }}>
          <div id="homepage-floating-controls-trigger" aria-hidden="true" className="h-px w-full" />
          <HomepageNeedsSection />
        </div>

        <TrustedBrandsSection />
        <AICreativeSection />
        <HomepageAIStaff />

        <Section5 />
        <HomepageOurWork />
        <HomepageWhyOarc />
        <BlogPreviewSection />
        <DiagnosticsTeaser />
        <MoneyBackGuaranteeSection />
        <NeedHelpCTA />
        <MostPopularServices />
        <FAQ />
        </div>
      </div>
    </LocalePage>
  );
}
