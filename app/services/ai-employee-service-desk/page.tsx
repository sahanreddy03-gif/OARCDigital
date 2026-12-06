import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/seo/shareImage";
import OarcEditorialServicePage from "@/components/services/OarcEditorialServicePage";
import { editorialServices } from "../editorial-services";
import RouteSchema from "@/components/RouteSchema";
import { getHreflangAlternates, SpeakableJsonLd } from "@/lib/seo/discoveryTags";
const service = editorialServices["ai-employee-service-desk"];
export const metadata: Metadata = { title: "AI Concierge Malta | Useful Next Step | OARC", description: "An AI concierge/service desk that greets, routes, and gives every person a useful next step across industries.", alternates: getHreflangAlternates("/services/ai-employee-service-desk"), openGraph: { title: service.title, description: service.intro, url: "https://oarcdigital.com/services/ai-employee-service-desk", images: [SHARE_IMAGE] }, twitter: { card: "summary_large_image", title: service.title, description: service.intro, images: [SHARE_IMAGE.url] } };
export default function Page() { return <><SpeakableJsonLd path="/services/ai-employee-service-desk" /><RouteSchema type="service" path="/services/ai-employee-service-desk" title={service.title} description={service.intro} features={service.capabilities.map(x => ({ name: x.title, description: x.copy }))} faqs={service.faqs.map(x => ({ question: x.q, answer: x.a }))} includeLocalBusiness={false} audience={["Customers", "Employees", "Patients", "Guests", "Service teams"]} /><OarcEditorialServicePage service={service} /></>; }