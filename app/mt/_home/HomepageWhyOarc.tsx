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
    title: "Tim wieħed, kollox",
    text: "Brand, kontenut, social media, reklami, websajt u staff tal-AI taħt saqaf wieħed. Pjan wieħed, persuna waħda li ċċemplilha.",
  },
  {
    title: "Kollox jibqa' tiegħek",
    text: "Il-kontijiet tar-reklami, il-filmati, il-paġni u d-data jibqgħu f'ismek. Dejjem.",
  },
  {
    title: "Garanzija ta' flusek lura",
    text: "Naqblu fuq il-miri qabel nibdew. Jekk ma nilħquhomx, tieħu flusek lura.",
  },
  {
    title: "Lokali, mill-2023",
    text: `${NAP.streetAddressShort}, ${NAP.addressLocality}. Ejja ltaqa' man-nies li jagħmlu x-xogħol.`,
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
            Għaliex OARC Digital
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-[#0E0E0E]/70">
              {"OARC Digital hija aġenzija tal-marketing f'"}{NAP.addressLocality}{", Malta, imwaqqfa fl-2023. Tim wieħed jieħu ħsieb il-brand, il-kontenut, is-social media, ir-reklami, il-websajt u l-istaff tal-AI tiegħek. Hekk ma jkollokx għalfejn timmaniġġja ħames fornituri."}
          </p>
          <a
            href={bookingUrl("home-why-oarc")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-[52px] items-center rounded-full bg-[#0E0E0E] px-7 text-base font-semibold text-white transition-opacity hover:opacity-85"
          >
            {"Ibbukkja telefonata ta' 20 minuta"}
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
                Għaliex OARC, fid-dettall
              </Link>
              <Link href="/about" hrefLang="en" className="underline decoration-[#0E0E0E]/25 underline-offset-4 hover:decoration-[#0E0E0E]">
                {"Iltaqa' mat-tim"}
              </Link>
              <Link href="/tools" hrefLang="en" className="underline decoration-[#0E0E0E]/25 underline-offset-4 hover:decoration-[#0E0E0E]">
                {"Għodod b'xejn għan-negozju"}
              </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
