import { NAP } from "@/lib/seo/nap";
import { ORG_SAMEAS } from "@/lib/schema";

/** Structured data for /creative, moved unchanged from the old page. */
export default function CreativeSchema() {
  return (
    <>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "OARC Digital - Creative Agency",
          "description": "Malta's first AI-native creative agency — social media management, brand strategy, web design, video production, and paid advertising campaigns built for revenue outcomes.",
          "url": "https://oarcdigital.com/creative",
          "telephone": NAP.phoneE164,
          "email": NAP.email,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": NAP.streetAddress,
            "addressLocality": NAP.addressLocality,
            "addressRegion": NAP.addressRegion,
            "postalCode": NAP.postalCode,
            "addressCountry": NAP.addressCountry
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": NAP.geo.lat,
            "longitude": NAP.geo.lng
          },
          "areaServed": [
            {"@type": "Country", "name": "Malta"},
            {"@type": "Place", "name": "Europe"}
          ],
          "priceRange": "€€€",
          "openingHours": "Mo-Fr 09:00-18:00",
          "sameAs": ORG_SAMEAS
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Creative & Brand Services Malta",
          "provider": {
            "@type": "LocalBusiness",
            "name": "OARC Digital",
            "url": "https://oarcdigital.com",
            "telephone": NAP.phoneE164,
            "email": NAP.email,
            "address": {
              "@type": "PostalAddress",
              "streetAddress": NAP.streetAddress,
              "addressLocality": NAP.addressLocality,
              "addressRegion": NAP.addressRegion,
              "postalCode": NAP.postalCode,
              "addressCountry": NAP.addressCountry
            }
          },
          "areaServed": {"@type": "Country", "name": "Malta"},
          "serviceType": "Creative Agency Services",
          "description": "Full-service creative agency in Malta offering social media management, brand strategy & identity design, web design & development, video production, graphic design, and paid advertising campaigns (Google Ads, Meta Ads).",
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Creative Services",
            "itemListElement": [
              {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Social Media Management", "description": "Content calendars, daily posting, community management, and analytics for Malta businesses."}},
              {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Brand Strategy & Identity", "description": "Logo design, brand guidelines, positioning, and visual identity systems."}},
              {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Web Design & Development", "description": "Conversion-optimized responsive websites built for performance and SEO."}},
              {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Video Production", "description": "Professional video production, editing, motion graphics, and social media video content."}},
              {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Paid Advertising", "description": "Google Ads, Meta Ads, LinkedIn Ads campaign management and optimization."}},
              {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Graphic Design", "description": "Print design, packaging, marketing collateral, and digital graphics."}}
            ]
          },
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://oarcdigital.com/"},
            {"@type": "ListItem", "position": 2, "name": "Creative Services", "item": "https://oarcdigital.com/creative"}
          ]
        })}</script>
          {/* ItemList JSON-LD — priority Malta locality hubs */}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Priority Malta markets for creative",
            "description": "Locality hubs where Malta brands deploy OARC creative systems.",
            "numberOfItems": 8,
            "itemListOrder": "https://schema.org/ItemListOrderAscending",
            "itemListElement": [
              ["valletta", "Valletta"],
              ["sliema", "Sliema"],
              ["st-julians", "St Julian's"],
              ["mosta", "Mosta"],
              ["birkirkara", "Birkirkara"],
              ["qormi", "Qormi"],
              ["hamrun", "Hamrun"],
              ["naxxar", "Naxxar"],
            ].map(([slug, name], i) => ({
              "@type": "ListItem",
              "position": i + 1,
              "url": `https://oarcdigital.com/malta/${slug}`,
              "name": `${name} digital services`,
            })),
          }) }} />
          {/* ItemList JSON-LD — the 12 creative spokes for AI-discovery */}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "OARC Digital — Creative Service Pages",
            "description": "Creative spokes — design, content, video, web and paid disciplines offered by OARC Digital from Malta.",
            "numberOfItems": 12,
            "itemListOrder": "https://schema.org/ItemListOrderAscending",
            "itemListElement": [
              { slug: "social-media-creative-management", name: "Social Media Creative Management" },
              { slug: "branding", name: "Branding" },
              { slug: "video-production", name: "Video Production" },
              { slug: "web-design", name: "Web Design" },
              { slug: "paid-advertising", name: "Paid Advertising" },
              { slug: "content-marketing", name: "Content Marketing" },
              { slug: "email-marketing", name: "Email Marketing" },
              { slug: "motion-design", name: "Motion Design" },
              { slug: "ad-creative", name: "Ad Creative" },
              { slug: "design-systems", name: "Design Systems" },
              { slug: "presentation-pitch", name: "Presentation & Pitch" },
              { slug: "immersive-3d-ar", name: "Immersive 3D & AR" },
            ].map((s, i) => ({
              "@type": "ListItem",
              "position": i + 1,
              "url": `https://oarcdigital.com/services/${s.slug}`,
              "name": s.name,
            })),
          }) }} />
    </>
  );
}
