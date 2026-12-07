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
 */
const STEPS = [
  { n: "1", title: "Agħżel l-industrija tiegħek", text: "Ristorant, klinika, ħanut, proprjetà, legali u aktar." },
  { n: "2", title: "Ara fejn qed jintilfu l-flus", text: "Telefonati mitlufa, klijenti li ma jiġux, follow-ups li jdumu, ftit reviews." },
  { n: "3", title: "Ikseb is-soluzzjoni", text: "Iftaħ ir-rapport sħiħ bl-email, jew kellimna mill-ewwel." },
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
            {"Agħmel dijanjożi b'xejn"}
            <br />
            <em>{"tan-negozju tiegħek f'60 sekonda."}</em>
          </h2>
          <p className={s.lead}>
            {"Skopri fejn in-negozju tiegħek qed jitlef klijenti u flus, skont dak li naraw f'negozji f'Malta bħal tiegħek. B'xejn, u bla ebda telefonata."}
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
          <p className={s.start}>Ibda mill-industrija tiegħek:</p>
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
            {"Ibda d-dijanjożi b'xejn →"}
          </Link>
          <a
            href={`https://wa.me/${NAP.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className={s.wa}
          >
            Jew staqsina fuq WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
