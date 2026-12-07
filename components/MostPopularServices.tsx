import Link from "next/link";
import s from "@/components/homeLower.module.css";

/**
 * "The pages Malta business owners read before they call us" — a short
 * reading list into the main ranking pages. Every link the old
 * glow-card grid had is kept (same hrefs and test ids) so no page loses its
 * homepage link.
 * Design system v3: paper ground, ink type, one black box with yellow text.
 */
type Tile = { href: string; title: string; blurb: string };

const PAGES: Tile[] = [
  {
    href: "/aeo/digital-marketing-agency-malta",
    title: "Digital Marketing Agency Malta",
    blurb: "Strategy, creative, ads, SEO and AI under one roof, from our Birkirkara studio.",
  },
  {
    href: "/blog/marketing-agency-malta",
    title: "Why OARC Digital",
    blurb: "Malta's first Creative + AI Systems Agency. 32 real brands, proof in every department.",
  },
  {
    href: "/ai-agents",
    title: "AI Workforce Agents",
    blurb: "Sales, support, bookings and admin. An AI team that works day and night.",
  },
  {
    href: "/services/social-media-creative-management",
    title: "Social Media Creative Management",
    blurb: "We plan, film, edit and post, so your feed looks as good as your business.",
  },
  {
    href: "/automation",
    title: "Automation & AI Systems",
    blurb: "Replace the manual work your team hates, wired into the tools you already use.",
  },
  {
    href: "/agent-economy",
    title: "AI Agent Economy Malta",
    blurb: "What AI agents can already do for SEO, creative, Google profile, voice and outreach.",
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
            The pages Malta business owners read
            <br />
            <em>before they call us.</em>
          </h2>
          <Link
            href="/services"
            data-testid="link-most-popular-all-services"
            className={s.all}
          >
            See all services →
          </Link>
        </div>

        <ol>
          {PAGES.map((page) => (
            <li key={page.href}>
              <Link
                href={page.href}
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
