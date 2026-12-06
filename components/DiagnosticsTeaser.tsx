import Link from "next/link";
import { verticals } from "@/data/diagnosticsData";
import { NAP } from "@/lib/seo/nap";

/**
 * Homepage entry to /diagnostics. Each industry chip opens the diagnostic with
 * that industry already selected (/diagnostics?industry=<id>). The full report
 * is unlocked with an email, which reaches the OARC team via /api/leads.
 * Design system v3: cobalt ground = "the fix"; paper type; one yellow phrase.
 * No fake "live" numbers and no JavaScript animation.
 */
const STEPS = [
  { n: "1", title: "Pick your industry", text: "Restaurant, clinic, shop, property, legal and more." },
  { n: "2", title: "See where money leaks", text: "Missed calls, no-shows, slow follow-ups, quiet reviews." },
  { n: "3", title: "Get the fix", text: "Unlock the full report by email, or talk to us straight away." },
] as const;

const serif = { fontFamily: "var(--font-instrument-serif), Georgia, serif" };
const sans = { fontFamily: "var(--font-inter-tight), Inter, Arial, sans-serif" };

export default function DiagnosticsTeaser() {
  return (
    <section
      aria-labelledby="homepage-diagnostic-title"
      className="bg-[#C0E2FF] px-4 py-20 text-[#0A211F] md:px-10 md:py-28"
      data-testid="homepage-diagnostic"
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-8 md:grid-cols-[1.1fr_.9fr] md:items-end">
          <h2
            id="homepage-diagnostic-title"
            className="text-[clamp(2.6rem,5.4vw,4.8rem)] font-normal leading-[1] tracking-[-0.045em]"
            style={sans}
          >
            Run a free
            <br />
            <em className="tracking-[-0.02em]" style={serif}>60-second business diagnostic.</em>
          </h2>
          <p className="max-w-md text-base leading-relaxed text-[#0A211F]/80 md:text-lg">
            Find out where your business is losing customers and money, based on what we see across Malta
            businesses like yours. Free, and no call needed.
          </p>
        </div>

        <ol className="mt-12 grid gap-3 md:mt-16 md:grid-cols-3">
          {STEPS.map((step) => (
            <li
              key={step.n}
              className="rounded-2xl bg-[#F7F9F2] p-6"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#0A211F] text-sm font-bold text-[#F7F9F2]">
                {step.n}
              </span>
              <h3 className="mt-5 text-[24px] font-medium leading-[1.1] tracking-[-0.025em]" style={sans}>
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-snug text-[#0A211F]/75">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 md:mt-14">
          <p className="text-lg font-semibold">Start with your industry:</p>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {verticals.map((v) => (
              <li key={v.id}>
                <Link
                  href={`/diagnostics?industry=${v.id}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-[#0A211F]/25 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-[#0A211F] hover:text-[#F7F9F2]"
                >
                  <span aria-hidden="true">{v.icon}</span>
                  {v.name}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            href="/diagnostics"
            data-testid="button-diagnostics-cta"
            className="inline-flex items-center rounded-full bg-[#0A211F] px-6 py-3.5 text-[15px] font-semibold text-[#F7F9F2] transition-opacity hover:opacity-90"
          >
            Start the free diagnostic →
          </Link>
          <a
            href={`https://wa.me/${NAP.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-[#0A211F]/35 pb-1 text-sm font-semibold hover:border-[#0A211F]"
          >
            Or ask us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
