// Every word of the Italian / Maltese /creative page. The two copies are
// app/it/creative/copy.ts and app/mt/creative/copy.ts; the page itself is CreativeTwin.tsx.
export type CreativeCopy = {
  title: string;
  description: string;
  serviceName: string;
  serviceType: string;
  h1: string[];
  marquee: string;
  campaign: { h2: string[]; lead: string; home: [string, string, string]; button: string };
  /** The eight moving picture cards, in the English order. */
  carousel: string[];
  help: { h2: string; lead: string; button: string; cards: [title: string, text: string][]; more: string[] };
  versus: { h2: string[]; columns: string[]; rows: string[] };
  value: { h2: string; lead: string; traditional: string; rows: [traditional: string, oarc: string][] };
  pillars: { h2: string; cards: { title: string; text: string; stat: string; label: string }[]; button: string };
  channels: { h2: string; lead: string; names: Record<string, string> };
  whatsapp: { h3: string; button: string; message: string };
  quotes: { h2: string; items: { quote: string; credit: string }[] };
  faq: { h2: string; items: { question: string; answer: string }[] };
  entity: string;
  explore: { label: string; links: string[] };
  markets: { label: string; names: string[] };
  end: { h2: [string, string, string]; lead: string; button: string; audit: [string, string, string]; notice: [string, string] };
  schema: {
    catalog: string;
    offers: [name: string, description: string][];
    spokes: string;
    spokesText: string;
    places: string;
    placesText: string;
  };
};
