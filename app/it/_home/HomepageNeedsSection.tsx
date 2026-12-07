import Link from "next/link";
import n from "@/components/home/needs.module.css";

/**
 * "What do you need?" — 16 plain cards (Ship sits inside Custom software), replacing the
 * Shift Happens headline and the 16-card department rail on the homepage.
 * Every department page keeps its internal link from the homepage.
 *
 * Italian copy. Links: `/ai` and `/h360` have an Italian twin (`/it/...`); every other
 * card goes to a page that exists only in English and carries hrefLang="en".
 */
const NEEDS = [
  {
    title: "Trova più clienti",
    text: "Marketing digitale per le attività di Malta: pubblicità, SEO e contenuti.",
    href: "/services/growth",
    image: "/attached_assets/generated_images/oarc-growth-card-v2.jpg",
  },
  {
    title: "AI costruita per il tuo settore",
    text: "Un sistema AI per il tuo tipo di attività: hotel, cliniche, studi legali, casinò e altro.",
    href: "/it/ai",
    image: "/attached_assets/generated_images/oarc-dept-ship.jpg",
  },
  {
    title: "Crea un brand per cui la gente paga di più",
    text: "Agenzia di branding: logo, identità e strategia di brand.",
    href: "/services/brand",
    image: "/attached_assets/generated_images/oarc-dept-brand.jpg",
  },
  {
    title: "Assumi un dipendente AI",
    text: "Staff AI per vendite, assistenza e prenotazioni. Lavora 24/7.",
    href: "/services/ai-staff",
    image: "/attached_assets/generated_images/oarc-dept-ai-staff.jpg",
  },
  {
    title: "Chiudi più vendite",
    text: "Sistemi di vendita e follow-up che trasformano i contatti in clienti.",
    href: "/services/sales",
    image: "/attached_assets/generated_images/oarc-dept-sales.jpg",
  },
  {
    title: "Rispondi a ogni richiesta in pochi secondi",
    text: "Receptionist AI per WhatsApp, chiamate, DM ed email.",
    href: "/voice-ai-worker",
    image: "/attached_assets/generated_images/oarc-dept-enquiries.jpg",
  },
  {
    title: "Presentati come il brand più grande del tuo mercato",
    text: "Agenzia creativa: pubblicità, video, design e siti web.",
    href: "/services/creative",
    image: "/attached_assets/generated_images/oarc-dept-creative.jpg",
  },
  {
    title: "Lascia che la tua attività funzioni da sola",
    text: "Automazione aziendale che collega tutti i tuoi strumenti.",
    href: "/services/automation",
    image: "/attached_assets/generated_images/oarc-dept-automation.jpg",
  },
  {
    title: "Vinci sui social media",
    text: "Gestione dei social media: pianifichiamo, giriamo, montiamo e pubblichiamo.",
    href: "/services/social",
    image: "/attached_assets/generated_images/oarc-dept-social.jpg",
  },
  {
    title: "Scopri cosa funziona davvero",
    text: "Report di marketing che ti dicono cosa fare dopo.",
    href: "/services/clarity",
    image: "/attached_assets/generated_images/oarc-dept-clarity.jpg",
  },
  {
    title: "Gestisci il tuo ristorante con un solo sistema",
    text: "H360: menu QR, schermo in cucina, pagamenti, fidelizzazione.",
    href: "/it/h360",
    image: "/attached_assets/generated_images/oarc-dept-products.jpg",
  },
  {
    title: "Software su misura, fatto per te",
    text: "App e sistemi realizzati in poche settimane. Il codice è tuo.",
    href: "/services/transformation",
    image: "/attached_assets/generated_images/oarc-dept-transformation.jpg",
  },
  {
    title: "Pubblicità che si ripaga da sola",
    text: "Annunci su Google, Meta e TikTok, gestiti a Malta.",
    href: "/services/media",
    image: "/attached_assets/generated_images/oarc-dept-media.jpg",
  },
  {
    title: "Recupera 10+ ore ogni settimana",
    text: "Al lavoro amministrativo ripetitivo pensiamo noi.",
    href: "/services/operations",
    image: "/attached_assets/generated_images/oarc-dept-operations.jpg",
  },
  {
    title: "Perché OARC e non un'altra agenzia",
    text: "Costruiamo sistemi che funzionano, non report.",
    href: "/why-oarc",
    image: "/attached_assets/generated_images/oarc-dept-compare.jpg",
  },
  {
    title: "Fatti un nome a Malta",
    text: "PR, stampa, creator e recensioni Google a 5 stelle.",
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
          Di cosa hai{" "}
          <em className="font-normal tracking-[-0.02em]" style={{ fontFamily: "var(--font-instrument-serif), Georgia, serif" }}>
            bisogno?
          </em>
        </h2>

        <div className={n.grid}>
          {NEEDS.map((need) => (
            <Link
              key={need.title}
              href={need.href}
              hrefLang={need.href.startsWith("/it/") ? undefined : "en"}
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
