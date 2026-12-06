import Link from "next/link";

/**
 * "The pages Malta business owners read before they call us" — a short,
 * numbered reading list into the main ranking pages. Every link the old
 * glow-card grid had is kept (same hrefs and test ids) so no page loses its
 * homepage link.
 * Design system v3: paper ground, ink type, one black box with yellow text.
 */
type Tile = { label: string; href: string; title: string; blurb: string };

const PAGES: Tile[] = [
  {
    label: "Most searched",
    href: "/aeo/digital-marketing-agency-malta",
    title: "Digital Marketing Agency Malta",
    blurb: "Strategy, creative, ads, SEO and AI under one roof, from our Birkirkara studio.",
  },
  {
    label: "Why OARC",
    href: "/blog/marketing-agency-malta",
    title: "Why OARC Digital",
    blurb: "Malta's first Creative + AI Systems Agency. 32 real brands, proof in every department.",
  },
  {
    label: "AI staff",
    href: "/ai-agents",
    title: "AI Workforce Agents",
    blurb: "Sales, support, bookings and admin. An AI team that works day and night.",
  },
  {
    label: "Social",
    href: "/services/social-media-creative-management",
    title: "Social Media Creative Management",
    blurb: "We plan, film, edit and post, so your feed looks as good as your business.",
  },
  {
    label: "Automation",
    href: "/automation",
    title: "Automation & AI Systems",
    blurb: "Replace the manual work your team hates, wired into the tools you already use.",
  },
  {
    label: "Agents",
    href: "/agent-economy",
    title: "AI Agent Economy Malta",
    blurb: "What AI agents can already do for SEO, creative, Google profile, voice and outreach.",
  },
];

const serif = { fontFamily: "var(--font-instrument-serif), Georgia, serif" };
const sans = { fontFamily: "var(--font-inter-tight), Inter, Arial, sans-serif" };

function testId(href: string) {
  return `link-popular-${href.replace(/[^a-z0-9]+/gi, "-")}`;
}

export default function MostPopularServices() {
  return (
    <section
      aria-labelledby="homepage-popular-title"
      className="bg-[#F7F9F2] px-4 py-20 text-[#0A211F] md:px-10 md:py-28"
      data-testid="section-most-popular-services"
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2
            id="homepage-popular-title"
            className="max-w-3xl text-[clamp(2.3rem,4.8vw,4.2rem)] font-normal leading-[1.02] tracking-[-0.045em]"
            style={sans}
          >
            The pages Malta business owners read
            <br />
            <em className="tracking-[-0.02em]" style={serif}>before they call us.</em>
          </h2>
          <Link
            href="/services"
            data-testid="link-most-popular-all-services"
            className="shrink-0 self-start border-b border-[#0A211F]/30 pb-1 text-sm font-semibold hover:border-[#0A211F] md:self-auto"
          >
            See all services →
          </Link>
        </div>

        <ol className="mt-12 border-t border-[#0A211F]/20 md:mt-16">
          {PAGES.map((page, i) => (
            <li key={page.href} className="border-b border-[#0A211F]/20">
              <Link
                href={page.href}
                data-testid={testId(page.href)}
                className="group grid grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-4 py-6 transition-colors md:grid-cols-[3rem_1.1fr_1fr_auto] md:gap-x-8 md:py-7"
              >
                <span className="text-sm font-semibold tabular-nums text-[#0A211F]/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0A211F]/50">
                    {page.label}
                  </span>
                  <span
                    className="mt-1.5 block text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.08] tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-2"
                    style={sans}
                  >
                    {page.title}
                  </span>
                </span>
                <span className="col-start-2 mt-2 text-[15px] leading-snug text-[#0A211F]/65 md:col-start-auto md:mt-0">
                  {page.blurb}
                </span>
                <span
                  aria-hidden="true"
                  className="col-start-3 row-start-1 grid h-10 w-10 place-items-center self-center rounded-full border border-[#0A211F]/25 transition-colors group-hover:border-transparent group-hover:bg-[#0A211F] group-hover:text-[#F7F9F2] md:col-start-auto md:row-start-auto"
                >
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
