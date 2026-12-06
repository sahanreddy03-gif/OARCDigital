import Link from "next/link";

/**
 * AI staff + custom AI builds, one section. Replaces HireAIEmployeesSection +
 * LetsTalkRevenueSection on the homepage (endless glow/particle loops and
 * 2–3 MB avatar PNGs made scrolling stutter).
 * Superside-style colours: sand ground, paper cards, ink Tom card, sky box.
 * Reveal-on-scroll is pure CSS
 * (animation-timeline: view()), skipped where unsupported or reduced motion.
 */
const AI_STAFF = [
  { title: "Sales rep", text: "Tom calls back every lead and books the meeting.", href: "/services/ai-sdr-agent" },
  { title: "Customer support", text: "Tom answers calls, chat and WhatsApp, day and night.", href: "/services/ai-support-specialist" },
  { title: "Appointment booker", text: "Fills your calendar and sends reminders.", href: "/services/ai-appointment-booker" },
  { title: "Admin assistant", text: "Handles forms, emails and data entry.", href: "/services/ai-admin-agent" },
  { title: "Data analyst", text: "Turns your numbers into a weekly report.", href: "/services/ai-data-analyst" },
  { title: "Content strategist", text: "Plans and drafts posts and emails.", href: "/services/content-marketing" },
  { title: "Compliance checker", text: "Checks documents against your rules.", href: "/services/ai-compliance-auditor" },
  { title: "Business development", text: "Finds and qualifies new prospects.", href: "/services/lead-generation" },
] as const;

const CUSTOM = [
  { label: "Custom AI agents", href: "/services/custom-ai-agents" },
  { label: "Custom AI solutions", href: "/services/custom-software-development" },
  { label: "Mobile apps", href: "/services/mobile-apps-development" },
  { label: "Web apps", href: "/services/web-apps-development" },
  { label: "SaaS products", href: "/services/saas-development" },
  { label: "MVP in weeks", href: "/services/mvp-development" },
  { label: "E-commerce", href: "/services/ecommerce-development" },
  { label: "Shopify", href: "/services/shopify-development" },
  { label: "WordPress", href: "/services/wordpress-development" },
  { label: "API & integrations", href: "/services/api-integration" },
  { label: "Marketing automation", href: "/services/marketing-automation-suite" },
  { label: "Databases", href: "/services/database-design" },
  { label: "DevOps & hosting", href: "/services/devops-services" },
  { label: "AI consulting", href: "/services/ai-consulting" },
] as const;

const serif = { fontFamily: "var(--font-instrument-serif), Georgia, serif" };
const sans = { fontFamily: "var(--font-inter-tight), Inter, Arial, sans-serif" };

const CARD =
  "rounded-2xl bg-[#F7F9F2] transition-[transform,background] duration-300 ease-out hover:-translate-y-1 hover:bg-white";

// Heights of the voice bars on the Tom card (a drawn sound wave, not data).
const WAVE = [34, 58, 44, 82, 62, 100, 70, 46, 88, 54, 76, 38, 64, 96, 52, 72, 40, 84, 58, 30] as const;

export default function HomepageAIStaff() {
  return (
    <section
      aria-labelledby="homepage-ai-staff-title"
      className="oarc-ai bg-[#EEE2CA] px-4 py-20 text-[#0A211F] md:px-10 md:py-28"
      data-testid="homepage-ai-staff"
    >
      <style>{`
        @supports (animation-timeline: view()) {
          @media (prefers-reduced-motion: no-preference) {
            .oarc-ai .oarc-reveal { animation: oarc-rise linear both; animation-timeline: view(); animation-range: entry 0% entry 60%; }
          }
        }
        .oarc-wave > span { width: 5px; border-radius: 9px; background: #C0E2FF; transform: scaleY(.4); }
        @media (prefers-reduced-motion: no-preference) {
          .oarc-wave > span { animation: oarc-talk 1.5s ease-in-out infinite alternate; }
        }
        @keyframes oarc-talk { 0% { transform: scaleY(.22); } 45% { transform: scaleY(.9); } 70% { transform: scaleY(.4); } 100% { transform: scaleY(1); } }
        @keyframes oarc-rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
      `}</style>
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-8 md:grid-cols-[1.15fr_.85fr] md:items-end">
          <h2
            id="homepage-ai-staff-title"
            className="text-[clamp(2.8rem,6vw,5.4rem)] font-normal leading-[.98] tracking-[-0.045em]"
            style={sans}
          >
            AI staff that
            <br />
            <em className="tracking-[-0.02em]" style={serif}>never clock out.</em>
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-[#0A211F]/80 md:text-lg">
            Ready-made AI employees for sales, support, bookings and admin. Trained on your business, checked by
            our team in Malta.
          </p>
        </div>

        {/* Featured: Tom */}
        <Link
          href="/voice-ai-worker"
          className="oarc-reveal group mt-12 flex flex-col gap-6 rounded-2xl bg-[#0A211F] p-7 text-[#F7F9F2] md:mt-14 md:flex-row md:items-center md:justify-between md:p-10"
        >
          <span>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F7F9F2]/70">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFAFED]" aria-hidden="true" /> Live in Malta businesses
            </span>
            <span className="mt-3 block text-[clamp(2rem,4vw,3.2rem)] leading-[1.02] tracking-[-0.035em]" style={sans}>
              Meet Tom, your Voice AI Worker.
            </span>
            <span className="mt-3 block max-w-xl text-base text-[#F7F9F2]/75">
              Answers every call, sells, supports customers and books them in. In English, Maltese and Italian.
            </span>
          </span>
          <span className="oarc-wave hidden h-24 flex-1 items-center justify-center gap-[5px] lg:flex" aria-hidden="true">
            {WAVE.map((h, i) => (
              <span key={i} style={{ height: `${h}%`, animationDelay: `${-(i % 7) * 0.23}s` }} />
            ))}
          </span>
          <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#FFAFED] px-6 py-3.5 text-[15px] font-semibold text-[#0A211F] transition-transform group-hover:translate-x-1 md:self-center">
            Hear Tom answer →
          </span>
        </Link>

        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {AI_STAFF.map((item) => (
            <li key={item.title} className="oarc-reveal">
              <Link href={item.href} className={`group flex h-full flex-col p-5 ${CARD}`}>
                <span className="flex items-start justify-between gap-3">
                  <span className="text-[21px] font-medium leading-[1.1] tracking-[-0.02em]" style={sans}>
                    {item.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#0A211F]/25 text-sm transition-colors group-hover:border-transparent group-hover:bg-[#0A211F] group-hover:text-[#F7F9F2]"
                  >
                    →
                  </span>
                </span>
                <span className="mt-3 text-[15px] leading-snug text-[#0A211F]/75">{item.text}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="oarc-reveal mt-4 rounded-2xl bg-[#C0E2FF] p-7 md:p-12">
          <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]">
            <div>
              <h3 className="text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.02] tracking-[-0.04em]" style={sans}>
                Need something custom?
              </h3>
              <p className="mt-3 max-w-sm text-base text-[#0A211F]/80">
                Apps, AI tools, websites and systems, designed and built by our team around how you already work.
              </p>
            </div>
            <ul className="flex flex-wrap content-start gap-2.5">
              {CUSTOM.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 rounded-full bg-[#F7F9F2] px-4 py-2.5 text-sm font-medium transition-colors hover:bg-[#0A211F] hover:text-[#F7F9F2]"
                  >
                    {item.label}
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            href="/ai-agents"
            className="inline-flex items-center rounded-full bg-[#0A211F] px-6 py-3.5 text-[15px] font-semibold text-[#F7F9F2] transition-opacity hover:opacity-90"
          >
            Meet all the AI staff →
          </Link>
          <Link href="/ai" className="border-b border-[#0A211F]/35 pb-1 text-sm font-semibold hover:border-[#0A211F]" data-testid="link-home-ai-industry">
            AI systems by industry: real estate, law firms
          </Link>
          <Link href="/agent-economy" className="border-b border-[#0A211F]/35 pb-1 text-sm font-semibold hover:border-[#0A211F]">
            What is the agent economy?
          </Link>
        </div>
      </div>
    </section>
  );
}
