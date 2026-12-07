import Link from "next/link";
import a from "@/components/home/aistaff.module.css";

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
  {
    title: "Rappreżentant tal-bejgħ",
    text: "Tom iċempel lura lil kull klijent potenzjali u jibbukkja l-laqgħa.",
    href: "/services/ai-sdr-agent",
  },
  {
    title: "Appoġġ għall-klijenti",
    text: "Tom iwieġeb telefonati, chat u WhatsApp, lejl u nhar.",
    href: "/services/ai-support-specialist",
  },
  {
    title: "Ibbukkjar tal-appuntamenti",
    text: "Jimla l-kalendarju tiegħek u jibgħat ir-reminders.",
    href: "/services/ai-appointment-booker",
  },
  {
    title: "Assistent amministrattiv",
    text: "Jieħu ħsieb il-formoli, l-emails u d-data entry.",
    href: "/services/ai-admin-agent",
  },
  {
    title: "Analista tad-data",
    text: "Ibiddel in-numri tiegħek f'rapport ta' kull ġimgħa.",
    href: "/services/ai-data-analyst",
  },
  {
    title: "Strateġista tal-kontenut",
    text: "Jippjana u jabbozza posts u emails.",
    href: "/services/content-marketing",
  },
  {
    title: "Kontroll tal-konformità",
    text: "Jiċċekkja d-dokumenti skont ir-regoli tiegħek.",
    href: "/services/ai-compliance-auditor",
  },
  {
    title: "Żvilupp tan-negozju",
    text: "Isib u jikkwalifika klijenti potenzjali ġodda.",
    href: "/services/lead-generation",
  },
] as const;

const CUSTOM = [
  { label: "Aġenti tal-AI personalizzati", href: "/services/custom-ai-agents" },
  {
    label: "Soluzzjonijiet tal-AI personalizzati",
    href: "/services/custom-software-development",
  },
  { label: "Apps għall-mowbajl", href: "/services/mobile-apps-development" },
  { label: "Apps għall-web", href: "/services/web-apps-development" },
  { label: "Prodotti SaaS", href: "/services/saas-development" },
  { label: "MVP fi ftit ġimgħat", href: "/services/mvp-development" },
  { label: "E-commerce", href: "/services/ecommerce-development" },
  { label: "Shopify", href: "/services/shopify-development" },
  { label: "WordPress", href: "/services/wordpress-development" },
  { label: "API u integrazzjonijiet", href: "/services/api-integration" },
  {
    label: "Awtomazzjoni tal-marketing",
    href: "/services/marketing-automation-suite",
  },
  { label: "Databases", href: "/services/database-design" },
  { label: "DevOps u hosting", href: "/services/devops-services" },
  { label: "Konsulenza dwar l-AI", href: "/services/ai-consulting" },
] as const;

// Heights of the voice bars on the Tom card (a drawn sound wave, not data).
const WAVE = [
  34, 58, 44, 82, 62, 100, 70, 46, 88, 54, 76, 38, 64, 96, 52, 72, 40, 84, 58,
  30,
] as const;

export default function HomepageAIStaff() {
  return (
    <section
      aria-labelledby="homepage-ai-staff-title"
      className={a.ai}
      data-testid="homepage-ai-staff"
    >
      <div className={a.wrap}>
        <div className={a.top}>
          <h2 id="homepage-ai-staff-title">
            Staff tal-AI li
            <br />
            <em>qatt ma jieqaf.</em>
          </h2>
          <p>
            {
              "Impjegati tal-AI lesti għall-bejgħ, l-appoġġ, il-bookings u l-amministrazzjoni. Imħarrġin fuq in-negozju tiegħek u ċċekkjati mit-tim tagħna f'Malta."
            }
          </p>
        </div>

        {/* Featured: Tom */}
        <Link
          href="/voice-ai-worker"
          hrefLang="en"
          className={`${a.rise} ${a.tom}`}
        >
          <span className={a.tomText}>
            <span className={a.live}>
              <i aria-hidden="true" /> {"Diġà jaħdem f'negozji f'Malta"}
            </span>
            <span className={a.name}>
              {"Iltaqa' ma' Tom, il-Voice AI Worker tiegħek."}
            </span>
            <span className={a.about}>
              Iwieġeb kull telefonata, ibigħ, jgħin lill-klijenti u
              jibbukkjahom. Bl-Ingliż, bil-Malti u bit-Taljan.
            </span>
          </span>
          <span className={a.wave} aria-hidden="true">
            {WAVE.map((h, i) => (
              <span
                key={i}
                style={{
                  height: `${h}%`,
                  animationDelay: `${-(i % 7) * 0.23}s`,
                }}
              />
            ))}
          </span>
          <span className={a.hear}>{"Isma' lil Tom iwieġeb →"}</span>
        </Link>

        <ul className={a.staff}>
          {AI_STAFF.map((item) => (
            <li key={item.title} className={a.rise}>
              <Link href={item.href} hrefLang="en">
                <span className={a.job}>
                  {item.title}
                  <span aria-hidden="true" className={a.go}>
                    →
                  </span>
                </span>
                <span className={a.does}>{item.text}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className={`${a.rise} ${a.custom}`}>
          <div>
            <h3>Trid xi ħaġa apposta għalik?</h3>
            <p>
              Apps, għodod tal-AI, websajts u sistemi, iddisinjati u mibnija
              mit-tim tagħna skont kif diġà taħdem int.
            </p>
          </div>
          <ul>
            {CUSTOM.map((item) => (
              <li key={item.href}>
                <Link href={item.href} hrefLang="en">
                  {item.label}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={a.foot}>
          <Link href="/ai-agents" hrefLang="en" className={a.all}>
            {"Iltaqa' mal-istaff kollu tal-AI →"}
          </Link>
          <Link href="/mt/ai" data-testid="link-home-ai-industry">
            Sistemi tal-AI skont l-industrija: proprjetà, ditti legali
          </Link>
          <Link href="/agent-economy" hrefLang="en">
            {"X'inhi l-ekonomija tal-aġenti?"}
          </Link>
        </div>
      </div>
    </section>
  );
}
