import Link from "next/link";
import s from "@/components/homeLower.module.css";

/**
 * "The pages Malta business owners read before they call us" — a short
 * reading list into the main ranking pages. Every link the old
 * glow-card grid had is kept (same hrefs and test ids) so no page loses its
 * homepage link.
 * Design system v3: paper ground, ink type, one black box with yellow text.
 *
 * Italian copy. `href` is always the ENGLISH address (it also builds the test
 * id, which must match the English page). `twin: true` means the page has an
 * Italian twin, so the link goes to `/it` + href; every other link keeps the
 * English address and gets hrefLang="en".
 */
type Tile = { href: string; twin: boolean; title: string; blurb: string };

const PAGES: Tile[] = [
  {
    href: "/aeo/digital-marketing-agency-malta",
    twin: true,
    title: "Agenzia di marketing digitale a Malta",
    blurb: "Strategia, creatività, annunci, SEO e AI sotto lo stesso tetto, dal nostro studio di Birkirkara.",
  },
  {
    href: "/blog/marketing-agency-malta",
    twin: false,
    title: "Perché OARC Digital",
    blurb: "La prima agenzia Creative + AI Systems di Malta. 32 marchi reali, risultati in ogni reparto.",
  },
  {
    href: "/ai-agents",
    twin: false,
    title: "Forza lavoro di agenti AI",
    blurb: "Vendite, assistenza, prenotazioni e amministrazione. Un team AI che lavora giorno e notte.",
  },
  {
    href: "/services/social-media-creative-management",
    twin: false,
    title: "Gestione creativa dei social media",
    blurb: "Pianifichiamo, giriamo, montiamo e pubblichiamo, così il tuo feed è bello quanto la tua attività.",
  },
  {
    href: "/automation",
    twin: false,
    title: "Automazione e sistemi AI",
    blurb: "Sostituisci il lavoro manuale che il tuo team odia, collegato agli strumenti che usi già.",
  },
  {
    href: "/agent-economy",
    twin: false,
    title: "Economia degli agenti AI a Malta",
    blurb: "Cosa sanno già fare gli agenti AI per SEO, creatività, profilo Google, voce e ricerca di nuovi clienti.",
  },
];

function testId(href: string) {
  return `link-popular-${href.replace(/[^a-z0-9]+/gi, "-")}`;
}

export default function MostPopularServices() {
  return (
    <section
      aria-labelledby="homepage-popular-title"
      className={`${s.pop} bg-[#F7F9F2] px-4 py-20 text-[#0A211F] md:px-10 md:py-28`}
      data-testid="section-most-popular-services"
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="homepage-popular-title">
            Le pagine che gli imprenditori di Malta leggono
            <br />
            <em>prima di chiamarci.</em>
          </h2>
          <Link
            href="/services"
            hrefLang="en"
            data-testid="link-most-popular-all-services"
            className={s.all}
          >
            Vedi tutti i servizi →
          </Link>
        </div>

        <ol>
          {PAGES.map((page) => (
            <li key={page.href}>
              <Link
                href={page.twin ? `/it${page.href}` : page.href}
                hrefLang={page.twin ? undefined : "en"}
                data-testid={testId(page.href)}
                className={s.row}
              >
                <span className={s.title}>{page.title}</span>
                <span className={s.blurb}>{page.blurb}</span>
                <span aria-hidden="true" className={s.go}>
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
