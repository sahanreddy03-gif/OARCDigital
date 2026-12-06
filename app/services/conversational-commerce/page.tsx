import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/seo/shareImage";
import OarcEditorialServicePage from "@/components/services/OarcEditorialServicePage";
import { editorialServices } from "../editorial-services";
import RouteSchema from "@/components/RouteSchema";
import { getHreflangAlternates, SpeakableJsonLd } from "@/lib/seo/discoveryTags";
const service = editorialServices["conversational-commerce"];
export const metadata: Metadata = { title: "Conversational Commerce | Chat That Sells | OARC", description: "Conversational commerce experiences—chat and messaging that answer, recommend, and move to booking or checkout without losing the shopper.", alternates: getHreflangAlternates("/services/conversational-commerce"), openGraph: { title: service.title, description: service.intro, url: "https://oarcdigital.com/services/conversational-commerce", images: [SHARE_IMAGE] }, twitter: { card: "summary_large_image", title: service.title, description: service.intro, images: [SHARE_IMAGE.url] } };
export default function Page() { return <><SpeakableJsonLd path="/services/conversational-commerce" /><RouteSchema type="service" path="/services/conversational-commerce" title={service.title} description={service.intro} features={service.capabilities.map(x => ({ name: x.title, description: x.copy }))} faqs={service.faqs.map(x => ({ question: x.q, answer: x.a }))} includeLocalBusiness={false} audience={["Retailers", "Ecommerce teams", "Merchants"]} /><OarcEditorialServicePage service={service} /></>; }