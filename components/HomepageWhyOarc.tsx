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
    title: "One team, everything",
    text: "Brand, content, social, ads, website and AI staff under one roof. One plan, one person to call.",
  },
  {
    title: "You keep everything",
    text: "Your ad accounts, footage, pages and data stay in your name. Always.",
  },
  {
    title: "Money-back guarantee",
    text: "We agree targets before we start. If we miss them, you get your money back.",
  },
  {
    title: "Local, since 2023",
    text: `${NAP.streetAddressShort}, ${NAP.addressLocality}. Come in and meet the people doing the work.`,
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
            Why OARC Digital
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-[#0E0E0E]/70">
              OARC Digital is a marketing agency in {NAP.addressLocality}, Malta, founded in 2023. One team handles
              your brand, content, social media, ads, website and AI staff, so you are not managing five suppliers.
          </p>
          <a
            href={bookingUrl("home-why-oarc")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-[52px] items-center rounded-full bg-[#0E0E0E] px-7 text-base font-semibold text-white transition-opacity hover:opacity-85"
          >
            Book a 20-minute call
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
              <Link href="/why-oarc" className="underline decoration-[#0E0E0E]/25 underline-offset-4 hover:decoration-[#0E0E0E]">
                Why OARC in detail
              </Link>
              <Link href="/about" className="underline decoration-[#0E0E0E]/25 underline-offset-4 hover:decoration-[#0E0E0E]">
                Meet the team
              </Link>
              <Link href="/tools" className="underline decoration-[#0E0E0E]/25 underline-offset-4 hover:decoration-[#0E0E0E]">
                Free business tools
              </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
