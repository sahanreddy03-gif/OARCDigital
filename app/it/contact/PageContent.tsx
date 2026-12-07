// Contact page - OARC Digital - Italian twin of app/contact/PageContent.tsx
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import s from "@/components/contact/contact-page.module.css";
import LocalePage from "@/components/i18n/LocalePage";
import { SITE, localeUrl } from "@/lib/i18n/twins";
import { buildLocalBusiness } from "@/lib/schema";
import { NAP } from "@/lib/seo/nap";
import { bookingUrl, whatsappUrl } from "@/lib/utm";
import ContactCard from "./ContactCard";
import t from "./twin.module.css";

const WHATSAPP_URL = whatsappUrl("/it/contact", "Ciao, vorrei informazioni sui vostri servizi");

// Italian version of buildContactShellGraph() (lib/schema/shellSchemas.ts).
// The ContactPage node is in Italian and points at this page. The LocalBusiness node is
// the same one the English page emits (same @id, address, phone and geo), untouched.
// The breadcrumb and the company reference come from LocaleSchema in page.tsx.
const CONTACT_URL = localeUrl("it", "/contact");
const CONTACT_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${CONTACT_URL}#webpage`,
      url: CONTACT_URL,
      name: "Contatta OARC Digital — Birkirkara, Malta",
      description: `Contatta lo studio OARC Digital a ${NAP.addressLocality}, Malta: telefono, WhatsApp, email e modulo per il tuo progetto.`,
      isPartOf: { "@id": `${SITE}/#website` },
      inLanguage: "it",
      mainEntity: {
        "@type": "LocalBusiness",
        "@id": `${SITE}/#localbusiness`,
      },
    },
    buildLocalBusiness(),
  ],
};

const SERVICES = [
  { href: "/it", label: "Homepage" },
  { href: "/it/creative", label: "Creatività" },
  { href: "/it/ai-agents", label: "Staff AI" },
];

/** WhatsApp and Call, always on screen. */
function FixedContact() {
  return (
    <div className={s.fixed} data-testid="contact-fixed">
      <a className={s.fixedWhatsapp} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
        <SiWhatsapp size={20} aria-hidden="true" /> WhatsApp
      </a>
      <a className={s.fixedCall} href={`tel:${NAP.phoneE164}`} aria-label={`Chiama il ${NAP.phoneDisplay}`}>
        <Phone size={19} aria-hidden="true" /> Chiama
      </a>
    </div>
  );
}

export default function PageContent() {
  return (
    <LocalePage locale="it" path="/contact" navTheme="light">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTACT_GRAPH) }}
      />
      <div className={`${s.page} ${t.root}`}>
        <section className={s.hero}>
          <div className={s.wrap}>
            <h1 className={s.h1}>
              Parla con <span className={t.keep}>i nostri</span> esperti
            </h1>
            <p className={s.lead}>Lascia la tua email. Al resto pensa il nostro team a Malta.</p>
            <div id="contact-form">
              <ContactCard />
            </div>
          </div>
          <div className={s.picture}>
            <Image
              src="/images/contact/hello.webp"
              alt="Una donna in completo arancione ride con l'orecchio appoggiato a un enorme telefono rosa"
              fill
              priority
              unoptimized
            />
          </div>
        </section>

        <section className={s.section}>
          <div className={`${s.wrap} ${s.visit}`}>
            <div data-testid="office-malta">
              <h2 className={s.h2}>Vieni a trovarci in studio</h2>
              <address>
                Level 1, The Brewhouse,
                <br />
                Zone 2, Central Business District,
                <br />
                Mdina Road, {NAP.addressLocality} {NAP.postalCode}, Malta
              </address>
              <p className={s.more}>
                <a href={`mailto:${NAP.email}`}>{NAP.email}</a>
                <a href={`tel:${NAP.phoneE164}`}>{NAP.phoneDisplay}</a>
                <a href={bookingUrl("/it/contact")} target="_blank" rel="noopener noreferrer">
                  Prenota una chiamata di consulenza
                </a>
              </p>
            </div>
            <iframe
              className={s.map}
              title="OARC Digital, posizione dello studio a Birkirkara CBD"
              src={`https://www.google.com/maps?q=${NAP.geo.lat},${NAP.geo.lng}&z=15&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              data-testid="contact-map-embed"
            />
          </div>
        </section>

        <section className={s.section} data-testid="section-services">
          <div className={s.wrap}>
            <h2 className={s.h2}>Non sai da dove iniziare?</h2>
            <div className={s.links}>
              {SERVICES.map((service) => (
                <Link className={s.link} href={service.href} key={service.href}>
                  {service.label} <ArrowRight size={22} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
      <FixedContact />
    </LocalePage>
  );
}
