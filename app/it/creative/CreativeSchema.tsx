// Structured data of the Italian / Maltese /creative page: the shared LocaleSchema plus the
// three lists the English page also sends (services on offer, creative pages, Malta places).
import LocaleSchema from "@/components/i18n/LocaleSchema";
import { SITE, localeUrl, type Locale } from "@/lib/i18n/twins";
import { HELP, MORE, PLACES } from "./links";
import type { CreativeCopy } from "./types";

const PATH = "/creative";

function itemList(name: string, description: string, items: [path: string, label: string][]) {
  return {
    "@type": "ItemList",
    name,
    description,
    numberOfItems: items.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: items.map(([path, label], i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}${path}`, name: label })),
  };
}

export default function CreativeSchema({ locale, t }: { locale: Locale; t: CreativeCopy }) {
  const url = localeUrl(locale, PATH);
  // The same 12 pages as the English list: the first five cards, then the small links without "social".
  const spokes: [string, string][] = [
    ...HELP.slice(0, 5).map((h, i): [string, string] => [h.path, t.help.cards[i][0]]),
    ...MORE.slice(0, 7).map((slug, i): [string, string] => [`/services/${slug}`, t.help.more[i]]),
  ];
  const places = PLACES.map((slug, i): [string, string] => [`/malta/${slug}`, t.markets.names[i]]);

  const extra = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["[data-speakable]"] },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: t.schema.catalog,
          itemListElement: t.schema.offers.map(([name, description]) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name, description },
          })),
        },
      },
      itemList(t.schema.places, t.schema.placesText, places),
      itemList(t.schema.spokes, t.schema.spokesText, spokes),
    ],
  };

  return (
    <>
      <LocaleSchema
        locale={locale}
        path={PATH}
        title={t.title}
        description={t.description}
        serviceName={t.serviceName}
        serviceType={t.serviceType}
        faqs={t.faq.items}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(extra) }} />
    </>
  );
}
