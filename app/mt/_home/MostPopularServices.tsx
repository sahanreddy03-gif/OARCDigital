import Link from "next/link";
import s from "@/components/homeLower.module.css";

/**
 * "The pages Malta business owners read before they call us" — a short
 * reading list into the main ranking pages. Every link the old
 * glow-card grid had is kept (same hrefs and test ids) so no page loses its
 * homepage link.
 * Design system v3: paper ground, ink type, one black box with yellow text.
 *
 * Maltese copy: `href` stays the ENGLISH path (it also builds the test id, which
 * must match the English page). `twin: true` marks a page that has a Maltese
 * twin, so its link goes to `/mt` + href; every other link keeps the English
 * address and gets hrefLang="en".
 */
type Tile = { href: string; title: string; blurb: string; twin?: boolean };

const PAGES: Tile[] = [
  {
    href: "/aeo/digital-marketing-agency-malta",
    title: "Aġenzija tal-marketing diġitali f'Malta",
    blurb: "Strateġija, kreattività, reklami, SEO u AI taħt saqaf wieħed, mill-istudjo tagħna f'Birkirkara.",
    twin: true,
  },
  {
    href: "/blog/marketing-agency-malta",
    title: "Għaliex OARC Digital",
    blurb: "L-ewwel aġenzija Creative + AI Systems f'Malta. 32 brand reali, riżultati f'kull dipartiment.",
  },
  {
    href: "/ai-agents",
    title: "Tim ta' aġenti tal-AI",
    blurb: "Bejgħ, appoġġ, prenotazzjonijiet u amministrazzjoni. Tim tal-AI li jaħdem lejl u nhar.",
  },
  {
    href: "/services/social-media-creative-management",
    title: "Kreattività u ġestjoni tas-social media",
    blurb: "Nippjanaw, niffilmjaw, neditjaw u nippowstjaw, biex il-feed tiegħek jidher tajjeb daqs in-negozju tiegħek.",
  },
  {
    href: "/automation",
    title: "Awtomazzjoni u sistemi tal-AI",
    blurb: "Ibdel ix-xogħol manwali li t-tim tiegħek jobgħod b'awtomazzjoni mqabbda mal-għodod li diġà tuża.",
  },
  {
    href: "/agent-economy",
    title: "L-ekonomija tal-aġenti tal-AI f'Malta",
    blurb: "X'jistgħu jagħmlu diġà l-aġenti tal-AI għall-SEO, il-kreattività, il-profil ta' Google, il-vuċi u l-outreach.",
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
            {"Il-paġni li s-sidien tan-negozji f'Malta jaqraw"}
            <br />
            <em>qabel ma jċemplulna.</em>
          </h2>
          <Link
            href="/services"
            hrefLang="en"
            data-testid="link-most-popular-all-services"
            className={s.all}
          >
            Ara s-servizzi kollha →
          </Link>
        </div>

        <ol>
          {PAGES.map((page) => (
            <li key={page.href}>
              <Link
                href={page.twin ? `/mt${page.href}` : page.href}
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
