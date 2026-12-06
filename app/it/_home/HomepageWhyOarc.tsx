import Link from "next/link";
import { NAP } from "@/lib/seo/nap";
import { bookingUrl } from "@/lib/utm";

/**
 * "Why OARC Digital": the question on the left, four plain promises on the
 * right. One font, dark ink on sky blue. The opening sentence is written so search
 * engines and AI assistants can quote it as it is.
 */
const PROMISES = [
  "Un solo team, tutto",
  "Resta tutto tuo",
  "Soddisfatti o rimborsati",
  "A Malta, dal 2023",
] as const;

export default function HomepageWhyOarc() {
  return (
    <section
      id="why-oarc"
      aria-labelledby="homepage-why-title"
      className="bg-[#C0E2FF] px-5 py-14 text-[#0A211F] md:px-10 md:py-20"
      style={{ fontFamily: "var(--font-inter-tight), Inter, Arial, sans-serif" }}
      data-testid="homepage-why-oarc"
    >
      <div className="mx-auto grid max-w-[1180px] gap-10 md:grid-cols-2 md:items-center md:gap-20">
        <div>
          <h2
            id="homepage-why-title"
            className="text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-none tracking-[-0.035em]"
            style={{ fontFamily: "inherit" }}
          >
            Perché OARC Digital
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-[#0A211F]/70">
              OARC Digital è un&apos;agenzia di marketing a {NAP.addressLocality}, Malta, fondata nel 2023. Un solo team
              segue brand, contenuti, social media, pubblicità, sito web e staff AI, così non devi gestire cinque fornitori.
          </p>
          <a
            href={bookingUrl("home-why-oarc")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-[52px] items-center rounded-full bg-[#0A211F] px-7 text-base font-semibold text-white transition-opacity hover:opacity-85"
          >
            Prenota una chiamata di 20 minuti
          </a>
        </div>

        <div>
          <ul>
            {PROMISES.map((title) => (
              <li key={title} className="border-t border-[#0A211F]/25 py-5">
                <h3 className="text-2xl font-medium tracking-[-0.02em]" style={{ fontFamily: "inherit" }}>
                  {title}
                </h3>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-x-6 gap-y-3 border-t border-[#0A211F]/15 pt-6 text-[15px]">
              <Link href="/why-oarc" hrefLang="en" className="underline decoration-[#0A211F]/25 underline-offset-4 hover:decoration-[#0A211F]">
                Perché OARC, in dettaglio
              </Link>
              <Link href="/about" hrefLang="en" className="underline decoration-[#0A211F]/25 underline-offset-4 hover:decoration-[#0A211F]">
                Conosci il team
              </Link>
              <Link href="/tools" hrefLang="en" className="underline decoration-[#0A211F]/25 underline-offset-4 hover:decoration-[#0A211F]">
                Strumenti gratuiti per la tua attività
              </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
