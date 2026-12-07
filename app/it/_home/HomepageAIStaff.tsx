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
    title: "Commerciale",
    text: "Tom richiama ogni contatto e fissa l'incontro.",
    href: "/services/ai-sdr-agent",
  },
  {
    title: "Assistenza clienti",
    text: "Tom risponde a chiamate, chat e WhatsApp, giorno e notte.",
    href: "/services/ai-support-specialist",
  },
  {
    title: "Addetto agli appuntamenti",
    text: "Ti riempie l'agenda e manda i promemoria.",
    href: "/services/ai-appointment-booker",
  },
  {
    title: "Assistente amministrativo",
    text: "Gestisce moduli, email e inserimento dati.",
    href: "/services/ai-admin-agent",
  },
  {
    title: "Analista dati",
    text: "Trasforma i tuoi numeri in un report settimanale.",
    href: "/services/ai-data-analyst",
  },
  {
    title: "Stratega dei contenuti",
    text: "Pianifica e scrive le bozze di post ed email.",
    href: "/services/content-marketing",
  },
  {
    title: "Controllo conformità",
    text: "Controlla i documenti in base alle tue regole.",
    href: "/services/ai-compliance-auditor",
  },
  {
    title: "Sviluppo commerciale",
    text: "Trova e qualifica nuovi potenziali clienti.",
    href: "/services/lead-generation",
  },
] as const;

const CUSTOM = [
  { label: "Agenti AI su misura", href: "/services/custom-ai-agents" },
  {
    label: "Soluzioni AI su misura",
    href: "/services/custom-software-development",
  },
  { label: "App mobile", href: "/services/mobile-apps-development" },
  { label: "Web app", href: "/services/web-apps-development" },
  { label: "Prodotti SaaS", href: "/services/saas-development" },
  { label: "MVP in poche settimane", href: "/services/mvp-development" },
  { label: "E-commerce", href: "/services/ecommerce-development" },
  { label: "Shopify", href: "/services/shopify-development" },
  { label: "WordPress", href: "/services/wordpress-development" },
  { label: "API e integrazioni", href: "/services/api-integration" },
  {
    label: "Automazione del marketing",
    href: "/services/marketing-automation-suite",
  },
  { label: "Database", href: "/services/database-design" },
  { label: "DevOps e hosting", href: "/services/devops-services" },
  { label: "Consulenza AI", href: "/services/ai-consulting" },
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
            Staff AI che
            <br />
            <em>non stacca mai.</em>
          </h2>
          <p>
            Dipendenti AI pronti all&apos;uso per vendite, assistenza,
            prenotazioni e amministrazione. Formati sulla tua attività,
            controllati dal nostro team a Malta.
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
              <i aria-hidden="true" /> Già attivo nelle aziende di Malta
            </span>
            <span className={a.name}>Ecco Tom, il tuo Voice AI Worker.</span>
            <span className={a.about}>
              Risponde a ogni chiamata, vende, assiste i clienti e prende le
              prenotazioni. In inglese, maltese e italiano.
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
          <span className={a.hear}>Senti come risponde Tom →</span>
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
            <h3>Ti serve qualcosa su misura?</h3>
            <p>
              App, strumenti AI, siti web e sistemi, progettati e realizzati dal
              nostro team intorno al tuo modo di lavorare.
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
            Scopri tutto lo staff AI →
          </Link>
          <Link href="/it/ai" data-testid="link-home-ai-industry">
            Sistemi AI per settore: immobiliare, studi legali
          </Link>
          <Link href="/agent-economy" hrefLang="en">
            Che cos&apos;è l&apos;agent economy?
          </Link>
        </div>
      </div>
    </section>
  );
}
