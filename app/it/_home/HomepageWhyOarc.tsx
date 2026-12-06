import Link from "next/link";
import { NAP } from "@/lib/seo/nap";
import { bookingUrl } from "@/lib/utm";

/**
 * "Why OARC Digital": the question on the left, four plain promises on the
 * right. One font, black on white. The opening sentence is written so search
 * engines and AI assistants can quote it as it is.
 */
const PROMISES = [
  {
    title: "Un solo team, tutto",
    text: "Brand, contenuti, social media, pubblicità, sito web e staff AI sotto lo stesso tetto. Un solo piano, una sola persona da chiamare.",
  },
  {
    title: "Resta tutto tuo",
    text: "I tuoi account pubblicitari, i video, le pagine e i dati restano a tuo nome. Sempre.",
  },
  {
    title: "Soddisfatti o rimborsati",
    text: "Concordiamo gli obiettivi prima di iniziare. Se non li raggiungiamo, ti restituiamo i soldi.",
  },
  {
    title: "A Malta, dal 2023",
    text: `${NAP.streetAddressShort}, ${NAP.addressLocality}. Vieni a conoscere le persone che fanno il lavoro.`,
  },
] as const;

export default function HomepageWhyOarc() {
  return (
    <section
      id="why-oarc"
      aria-labelledby="homepage-why-title"
      className="bg-white px-5 py-16 text-[#0E0E0E] md:px-10 md:py-28"
      style={{ fontFamily: "var(--font-inter-tight), Inter, Arial, sans-serif" }}
      data-testid="homepage-why-oarc"
    >
      <div className="mx-auto grid max-w-[1180px] gap-10 md:grid-cols-2 md:gap-20">
        <div>
          <h2
            id="homepage-why-title"
            className="text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-none tracking-[-0.035em]"
            style={{ fontFamily: "inherit" }}
          >
            Perché OARC Digital
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-[#0E0E0E]/70">
              OARC Digital è un&apos;agenzia di marketing a {NAP.addressLocality}, Malta, fondata nel 2023. Un solo team
              segue brand, contenuti, social media, pubblicità, sito web e staff AI, così non devi gestire cinque fornitori.
          </p>
          <a
            href={bookingUrl("home-why-oarc")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-[52px] items-center rounded-full bg-[#0E0E0E] px-7 text-base font-semibold text-white transition-opacity hover:opacity-85"
          >
            Prenota una chiamata di 20 minuti
          </a>
        </div>

        <div>
          <ul>
            {PROMISES.map((item) => (
              <li key={item.title} className="border-t border-[#0E0E0E]/15 py-6">
                <h3 className="text-2xl font-medium tracking-[-0.02em]" style={{ fontFamily: "inherit" }}>
                  {item.title}
                </h3>
                <p className="mt-1.5 text-base leading-relaxed text-[#0E0E0E]/70">{item.text}</p>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-x-6 gap-y-3 border-t border-[#0E0E0E]/15 pt-6 text-[15px]">
              <Link href="/why-oarc" hrefLang="en" className="underline decoration-[#0E0E0E]/25 underline-offset-4 hover:decoration-[#0E0E0E]">
                Perché OARC, in dettaglio
              </Link>
              <Link href="/about" hrefLang="en" className="underline decoration-[#0E0E0E]/25 underline-offset-4 hover:decoration-[#0E0E0E]">
                Conosci il team
              </Link>
              <Link href="/tools" hrefLang="en" className="underline decoration-[#0E0E0E]/25 underline-offset-4 hover:decoration-[#0E0E0E]">
                Strumenti gratuiti per la tua attività
              </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
