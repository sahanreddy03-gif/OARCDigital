import Link from "next/link";

/**
 * AI staff + custom AI builds, one section. Replaces HireAIEmployeesSection +
 * LetsTalkRevenueSection on the homepage (endless glow/particle loops and
 * 2–3 MB avatar PNGs made scrolling stutter).
 * Design system v3 (Notion): ink ground, paper words, ONE yellow (#F9FF84)
 * italic phrase; cobalt (#0035AD) = "AI, systems, the fix".
 * "Glass" is drawn with gradients and an inner highlight, not backdrop-blur,
 * so it costs nothing while scrolling. Reveal-on-scroll is pure CSS
 * (animation-timeline: view()), skipped where unsupported or reduced motion.
 */
const AI_STAFF = [
  { title: "Rappreżentant tal-bejgħ", text: "Tom iċempel lura lil kull klijent potenzjali u jibbukkja l-laqgħa.", href: "/services/ai-sdr-agent" },
  { title: "Appoġġ għall-klijenti", text: "Tom iwieġeb telefonati, chat u WhatsApp, lejl u nhar.", href: "/services/ai-support-specialist" },
  { title: "Ibbukkjar tal-appuntamenti", text: "Jimla l-kalendarju tiegħek u jibgħat ir-reminders.", href: "/services/ai-appointment-booker" },
  { title: "Assistent amministrattiv", text: "Jieħu ħsieb il-formoli, l-emails u d-data entry.", href: "/services/ai-admin-agent" },
  { title: "Analista tad-data", text: "Ibiddel in-numri tiegħek f'rapport ta' kull ġimgħa.", href: "/services/ai-data-analyst" },
  { title: "Strateġista tal-kontenut", text: "Jippjana u jabbozza posts u emails.", href: "/services/content-marketing" },
  { title: "Kontroll tal-konformità", text: "Jiċċekkja d-dokumenti skont ir-regoli tiegħek.", href: "/services/ai-compliance-auditor" },
  { title: "Żvilupp tan-negozju", text: "Isib u jikkwalifika klijenti potenzjali ġodda.", href: "/services/lead-generation" },
] as const;

const CUSTOM = [
  { label: "Aġenti tal-AI personalizzati", href: "/services/custom-ai-agents" },
  { label: "Soluzzjonijiet tal-AI personalizzati", href: "/services/custom-software-development" },
  { label: "Apps għall-mowbajl", href: "/services/mobile-apps-development" },
  { label: "Apps għall-web", href: "/services/web-apps-development" },
  { label: "Prodotti SaaS", href: "/services/saas-development" },
  { label: "MVP fi ftit ġimgħat", href: "/services/mvp-development" },
  { label: "E-commerce", href: "/services/ecommerce-development" },
  { label: "Shopify", href: "/services/shopify-development" },
  { label: "WordPress", href: "/services/wordpress-development" },
  { label: "API u integrazzjonijiet", href: "/services/api-integration" },
  { label: "Awtomazzjoni tal-marketing", href: "/services/marketing-automation-suite" },
  { label: "Databases", href: "/services/database-design" },
  { label: "DevOps u hosting", href: "/services/devops-services" },
  { label: "Konsulenza dwar l-AI", href: "/services/ai-consulting" },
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
            Staff tal-AI li
            <br />
            <em className="tracking-[-0.02em]" style={serif}>qatt ma jieqaf.</em>
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-[#0A211F]/80 md:text-lg">
            {"Impjegati tal-AI lesti għall-bejgħ, l-appoġġ, il-bookings u l-amministrazzjoni. Imħarrġin fuq in-negozju tiegħek u ċċekkjati mit-tim tagħna f'Malta."}
          </p>
        </div>

        {/* Featured: Tom */}
        <Link
          href="/voice-ai-worker"
          hrefLang="en"
          className="oarc-reveal group mt-12 flex flex-col gap-6 rounded-2xl bg-[#0A211F] p-7 text-[#F7F9F2] md:mt-14 md:flex-row md:items-center md:justify-between md:p-10"
        >
          <span>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F7F9F2]/70">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFAFED]" aria-hidden="true" /> {"Diġà jaħdem f'negozji f'Malta"}
            </span>
            <span className="mt-3 block text-[clamp(2rem,4vw,3.2rem)] leading-[1.02] tracking-[-0.035em]" style={sans}>
              {"Iltaqa' ma' Tom, il-Voice AI Worker tiegħek."}
            </span>
            <span className="mt-3 block max-w-xl text-base text-[#F7F9F2]/75">
              Iwieġeb kull telefonata, ibigħ, jgħin lill-klijenti u jibbukkjahom. Bl-Ingliż, bil-Malti u bit-Taljan.
            </span>
          </span>
          <span className="oarc-wave hidden h-24 flex-1 items-center justify-center gap-[5px] lg:flex" aria-hidden="true">
            {WAVE.map((h, i) => (
              <span key={i} style={{ height: `${h}%`, animationDelay: `${-(i % 7) * 0.23}s` }} />
            ))}
          </span>
          <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#FFAFED] px-6 py-3.5 text-[15px] font-semibold text-[#0A211F] transition-transform group-hover:translate-x-1 md:self-center">
            {"Isma' lil Tom iwieġeb →"}
          </span>
        </Link>

        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {AI_STAFF.map((item) => (
            <li key={item.title} className="oarc-reveal">
              <Link href={item.href} hrefLang="en" className={`group flex h-full flex-col p-5 ${CARD}`}>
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
                Trid xi ħaġa apposta għalik?
              </h3>
              <p className="mt-3 max-w-sm text-base text-[#0A211F]/80">
                Apps, għodod tal-AI, websajts u sistemi, iddisinjati u mibnija mit-tim tagħna skont kif diġà taħdem int.
              </p>
            </div>
            <ul className="flex flex-wrap content-start gap-2.5">
              {CUSTOM.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    hrefLang="en"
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
            hrefLang="en"
            className="inline-flex items-center rounded-full bg-[#0A211F] px-6 py-3.5 text-[15px] font-semibold text-[#F7F9F2] transition-opacity hover:opacity-90"
          >
            {"Iltaqa' mal-istaff kollu tal-AI →"}
          </Link>
          <Link href="/mt/ai" className="border-b border-[#0A211F]/35 pb-1 text-sm font-semibold hover:border-[#0A211F]" data-testid="link-home-ai-industry">
            Sistemi tal-AI skont l-industrija: proprjetà, ditti legali
          </Link>
          <Link href="/agent-economy" hrefLang="en" className="border-b border-[#0A211F]/35 pb-1 text-sm font-semibold hover:border-[#0A211F]">
            {"X'inhi l-ekonomija tal-aġenti?"}
          </Link>
        </div>
      </div>
    </section>
  );
}
