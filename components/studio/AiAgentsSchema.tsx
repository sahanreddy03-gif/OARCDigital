import { NAP } from "@/lib/seo/nap";

/** Structured data for /ai-agents, moved unchanged from the old page. */
export default function AiAgentsSchema() {
  return (
    <>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "AI Workforce Agents Malta",
            "provider": {
              "@type": "Organization",
              "name": "OARC Digital",
              "url": "https://oarcdigital.com"
            },
            "description": "Deploy autonomous AI agents for sales, customer support, bookings, and operations in Malta. AI employees that work 24/7 — qualify leads, answer queries, book appointments, and manage workflows automatically.",
            "serviceType": "AI Business Automation",
            "areaServed": [
              {"@type": "Country", "name": "Malta"},
              {"@type": "Place", "name": "Europe"}
            ],
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "AI Agent Services",
              "itemListElement": [
                {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "AI SDR Agent", "url": "https://oarcdigital.com/services/ai-sdr-agent", "description": "Automated lead qualification, follow-up sequences, and demo booking for Malta businesses."}},
                {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "AI Support Specialist", "url": "https://oarcdigital.com/services/ai-support-specialist", "description": "90% auto-resolution of customer queries with human-like conversations, 24/7."}},
                {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "AI Appointment Booker", "url": "https://oarcdigital.com/services/ai-appointment-booker", "description": "Automated scheduling, reminders, and calendar management for restaurants, clinics, and service businesses."}},
                {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "AI Admin Agent", "url": "https://oarcdigital.com/services/ai-admin-agent", "description": "Inboxes, invoices and calendars handled — back-office workflow automation."}},
                {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "AI Data Analyst", "url": "https://oarcdigital.com/services/ai-data-analyst", "description": "Plain-English answers from your CRM, ads and finance data — daily."}},
                {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "AI Compliance Auditor", "url": "https://oarcdigital.com/services/ai-compliance-auditor", "description": "Continuous policy and regulatory checks for Malta operators (MFSA, MGA, IDPC aware)."}},
                {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "AI Real Estate Agent", "url": "https://oarcdigital.com/services/ai-real-estate-agent", "description": "Lead capture, listing answers and viewing scheduling for Malta property agencies."}}
              ]
            },
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "OARC Digital - AI Agents",
            "description": "Malta's first AI workforce agency. Deploy AI agents for sales, support, bookings & operations.",
            "url": "https://oarcdigital.com/ai-agents",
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
            "geo": {"@type": "GeoCoordinates", "latitude": NAP.geo.lat, "longitude": NAP.geo.lng},
            "areaServed": [{"@type": "Country", "name": "Malta"}, {"@type": "Place", "name": "Europe"}],
            "priceRange": "€€€"
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://oarcdigital.com/"},
              {"@type": "ListItem", "position": 2, "name": "AI Agents", "item": "https://oarcdigital.com/ai-agents"}
            ]
          })}
        </script>
          {/* ItemList JSON-LD — priority Malta locality hubs */}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Priority Malta markets for AI agents",
            "description": "Locality hubs where Malta businesses deploy OARC AI agents and Voice AI Worker.",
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
          {/* ItemList JSON-LD — the 7 OARC AI Agent service pages */}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "OARC Digital — AI Agent Service Pages",
            "description": "The seven specialist AI agent services offered by OARC Digital from Malta.",
            "numberOfItems": 7,
            "itemListOrder": "https://schema.org/ItemListOrderAscending",
            "itemListElement": [
              { slug: "ai-sdr-agent", name: "AI SDR Agent" },
              { slug: "ai-support-specialist", name: "AI Support Specialist" },
              { slug: "ai-appointment-booker", name: "AI Appointment Booker" },
              { slug: "ai-data-analyst", name: "AI Data Analyst" },
              { slug: "ai-admin-agent", name: "AI Admin Agent" },
              { slug: "ai-compliance-auditor", name: "AI Compliance Auditor" },
              { slug: "ai-real-estate-agent", name: "AI Real Estate Agent" },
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
