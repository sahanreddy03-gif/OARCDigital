import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/seo/shareImage";
import PageContent from "./PageContent";
import ApprovedQuotes from "@/components/ApprovedQuotes";
import { creativeQuotes } from "@/lib/reviews/approvedQuotes";
import RouteSchema from "@/components/RouteSchema";
import { PILLAR_SCHEMAS } from "@/lib/seo/pillarSchemaConfig";
import { getHreflangAlternates, SpeakableJsonLd } from "@/lib/seo/discoveryTags";

const pillarMeta = PILLAR_SCHEMAS["/creative"];

export const metadata: Metadata = {
  title: pillarMeta.title,
  description: pillarMeta.description,
  keywords: "creative agency Malta, social media agency Malta, branding agency Malta, web design Malta, video production Malta, marketing agency Malta, brand strategy Malta, social media management Malta, content creation Malta, graphic design Malta, paid advertising Malta, Google Ads Malta, Meta Ads Malta, Instagram marketing Malta, digital marketing Malta, social media Malta",
  alternates: getHreflangAlternates("/creative"),
  openGraph: {
    title: pillarMeta.title,
    description: pillarMeta.description,
    url: "https://oarcdigital.com/creative",
    type: "website",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: pillarMeta.title,
    description: pillarMeta.description,
    images: [SHARE_IMAGE.url],
  },
};

export default function Page() {
  const pillar = PILLAR_SCHEMAS["/creative"];
  return (
    <>
      <SpeakableJsonLd path="/creative" />
      <RouteSchema
        type="pillar"
        path="/creative"
        title={pillar.title}
        description={pillar.description}
        faqs={pillar.faqs}
      />
      <PageContent />
      <ApprovedQuotes quotes={creativeQuotes} />
    </>
  );
}
