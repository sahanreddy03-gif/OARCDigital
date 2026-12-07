import Link from "next/link";
import n from "@/components/home/needs.module.css";

/**
 * "What do you need?" — 16 plain cards (Ship sits inside Custom software), replacing the
 * Shift Happens headline and the 16-card department rail on the homepage.
 * Every department page keeps its internal link from the homepage.
 */
const NEEDS = [
  {
    title: "Ikseb aktar klijenti",
    text: "Marketing diġitali għan-negozji f'Malta: reklami, SEO u kontenut.",
    href: "/services/growth",
    image: "/attached_assets/generated_images/oarc-growth-card-v2.jpg",
  },
  {
    title: "AI mibnija għall-industrija tiegħek",
    text: "Sistema waħda tal-AI għat-tip ta' negozju tiegħek: lukandi, kliniċi, ditti legali, każinojiet u aktar.",
    href: "/mt/ai",
    image: "/attached_assets/generated_images/oarc-dept-ship.jpg",
  },
  {
    title: "Ibni brand li n-nies iħallsu aktar għalih",
    text: "Aġenzija tal-branding: logo, identità u strateġija tal-brand.",
    href: "/services/brand",
    image: "/attached_assets/generated_images/oarc-dept-brand.jpg",
  },
  {
    title: "Qabbad impjegat tal-AI",
    text: "Staff tal-AI għall-bejgħ, l-appoġġ u l-bookings. Jaħdem 24/7.",
    href: "/services/ai-staff",
    image: "/attached_assets/generated_images/oarc-dept-ai-staff.jpg",
  },
  {
    title: "Biegħ aktar",
    text: "Sistemi tal-bejgħ u follow-up li jibdlu l-leads fi klijenti.",
    href: "/services/sales",
    image: "/attached_assets/generated_images/oarc-dept-sales.jpg",
  },
  {
    title: "Wieġeb kull talba f'sekondi",
    text: "Receptionist tal-AI għal WhatsApp, telefonati, DMs u email.",
    href: "/voice-ai-worker",
    image: "/attached_assets/generated_images/oarc-dept-enquiries.jpg",
  },
  {
    title: "Idher bħall-akbar brand fis-suq tiegħek",
    text: "Aġenzija kreattiva: reklami, vidjows, disinn u websajts.",
    href: "/services/creative",
    image: "/attached_assets/generated_images/oarc-dept-creative.jpg",
  },
  {
    title: "Ħalli n-negozju tiegħek jaħdem waħdu",
    text: "Awtomazzjoni tan-negozju li tgħaqqad l-għodod kollha tiegħek.",
    href: "/services/automation",
    image: "/attached_assets/generated_images/oarc-dept-automation.jpg",
  },
  {
    title: "Irbaħ fuq is-social media",
    text: "Ġestjoni tas-social media: nippjanaw, niffilmjaw, neditjaw u nippowstjaw.",
    href: "/services/social",
    image: "/attached_assets/generated_images/oarc-dept-social.jpg",
  },
  {
    title: "Kun af x'qed jaħdem tassew",
    text: "Rapporti tal-marketing li jgħidulek x'għandek tagħmel wara.",
    href: "/services/clarity",
    image: "/attached_assets/generated_images/oarc-dept-clarity.jpg",
  },
  {
    title: "Mexxi r-ristorant tiegħek b'sistema waħda",
    text: "H360: menus bil-QR, skrin għall-kċina, ħlasijiet, lealtà.",
    href: "/mt/h360",
    image: "/attached_assets/generated_images/oarc-dept-products.jpg",
  },
  {
    title: "Software mibni apposta għalik",
    text: "Apps u sistemi mibnija fi ftit ġimgħat. Il-kodiċi huwa tiegħek.",
    href: "/services/transformation",
    image: "/attached_assets/generated_images/oarc-dept-transformation.jpg",
  },
  {
    title: "Reklami li jħallsu għalihom infushom",
    text: "Reklami fuq Google, Meta u TikTok, immaniġġjati f'Malta.",
    href: "/services/media",
    image: "/attached_assets/generated_images/oarc-dept-media.jpg",
  },
  {
    title: "Iffranka 10+ sigħat kull ġimgħa",
    text: "Nieħdu ħsieb aħna x-xogħol amministrattiv ripetittiv.",
    href: "/services/operations",
    image: "/attached_assets/generated_images/oarc-dept-operations.jpg",
  },
  {
    title: "Għaliex OARC, u mhux aġenzija oħra",
    text: "Nibnu sistemi li jaħdmu, mhux rapporti.",
    href: "/why-oarc",
    image: "/attached_assets/generated_images/oarc-dept-compare.jpg",
  },
  {
    title: "Sir famuż f'Malta",
    text: "PR, stampa, creators u reviews ta' 5 stilel fuq Google.",
    href: "/services/reputation",
    image: "/attached_assets/generated_images/oarc-dept-reputation.jpg",
  },
] as const;

export default function HomepageNeedsSection() {
  return (
    <section
      id="departments"
      aria-labelledby="homepage-needs-title"
      className="bg-[#F7F9F2] px-4 py-16 text-[#0E0E0E] md:px-10 md:py-24"
      data-testid="homepage-needs"
    >
      <div className="mx-auto max-w-[1180px]">
        <h2
          id="homepage-needs-title"
          className="text-[clamp(2.4rem,5vw,3.9rem)] font-semibold leading-none tracking-[-0.045em]"
        >
          {"X'għandek"}{" "}
          <em className="font-normal tracking-[-0.02em]" style={{ fontFamily: "var(--font-instrument-serif), Georgia, serif" }}>
            bżonn?
          </em>
        </h2>

        <div className={n.grid}>
          {NEEDS.map((need) => (
            <Link
              key={need.title}
              href={need.href}
              hrefLang={need.href.startsWith("/mt/") ? undefined : "en"}
              className={n.card}
            >
              <span className={n.pic}>
                <img src={need.image} alt="" aria-hidden="true" loading="lazy" decoding="async" />
              </span>
              <span className={n.body}>
                <h3>{need.title}</h3>
                <p>{need.text}</p>
                <span aria-hidden="true" className={n.go}>
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
