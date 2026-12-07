import Link from "next/link";
import s from "@/components/homeLower.module.css";
import { verticals } from "./DiagnosticsTeaser.verticals";
import { NAP } from "@/lib/seo/nap";

/**
 * Homepage entry to /diagnostics. Each industry chip opens the diagnostic with
 * that industry already selected (/diagnostics?industry=<id>). The full report
 * is unlocked with an email, which reaches the OARC team via /api/leads.
 * Design system v3: cobalt ground = "the fix"; paper type; one yellow phrase.
 * No fake "live" numbers and no JavaScript animation.
 * Italian copy: the diagnostics tool itself is in English, so its links keep
 * the English address with hrefLang="en".
 */
const STEPS = [
  { n: "1", title: "Scegli il tuo settore", text: "Ristorante, clinica, negozio, immobiliare, legale e altro." },
  { n: "2", title: "Scopri dove perdi soldi", text: "Chiamate perse, clienti che non si presentano, follow-up lenti, recensioni ferme." },
  { n: "3", title: "Ricevi la soluzione", text: "Sblocca il report completo via email, oppure parla subito con noi." },
] as const;

export default function DiagnosticsTeaser() {
  return (
    <section
      aria-labelledby="homepage-diagnostic-title"
      className={`${s.diag} bg-[#C0E2FF] px-4 py-20 text-[#0A211F] md:px-10 md:py-28`}
      data-testid="homepage-diagnostic"
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-8 md:grid-cols-[1.1fr_.9fr] md:items-end">
          <h2 id="homepage-diagnostic-title">
            Fai gratis
            <br />
            <em>la diagnosi aziendale in 60 secondi.</em>
          </h2>
          <p className={s.lead}>
            Scopri dove la tua attività perde clienti e soldi, in base a quello che vediamo nelle attività di Malta
            simili alla tua. Gratis, e senza bisogno di chiamate.
          </p>
        </div>

        <ol className="mt-12 grid gap-3 md:mt-16 md:grid-cols-3">
          {STEPS.map((step) => (
            <li
              key={step.n}
              className={s.step}
            >
              <span className={s.num}>
                {step.n}
              </span>
              <h3>
                {step.title}
              </h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 md:mt-14">
          <p className={s.start}>Parti dal tuo settore:</p>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {verticals.map((v) => (
              <li key={v.id}>
                <Link
                  href={`/diagnostics?industry=${v.id}`}
                  hrefLang="en"
                  className={s.chip}
                >
                  <span aria-hidden="true">{v.icon}</span>
                  {v.name}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            href="/diagnostics"
            hrefLang="en"
            data-testid="button-diagnostics-cta"
            className={s.cta}
          >
            Inizia la diagnosi gratuita →
          </Link>
          <a
            href={`https://wa.me/${NAP.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className={s.wa}
          >
            Oppure scrivici su WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
