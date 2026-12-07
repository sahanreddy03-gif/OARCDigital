// Contact page - OARC Digital - Maltese twin of app/contact/PageContent.tsx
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
import t from "@/app/it/contact/twin.module.css";
import ContactCard from "./ContactCard";

const WHATSAPP_URL = whatsappUrl("/mt/contact", "Hello OARC. Nixtieq inkun naf aktar dwar is-servizzi tagħkom.");

// Maltese version of buildContactShellGraph() (lib/schema/shellSchemas.ts).
// The ContactPage node is in Maltese and points at this page. The LocalBusiness node is
// the same one the English page emits (same @id, address, phone and geo), untouched.
// The breadcrumb and the company reference come from LocaleSchema in page.tsx.
const CONTACT_URL = localeUrl("mt", "/contact");
const CONTACT_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${CONTACT_URL}#webpage`,
      url: CONTACT_URL,
      name: "Ikkuntattja lil OARC Digital — Birkirkara, Malta",
      description: `Ikkuntattja lill-istudjo ta' OARC Digital f'${NAP.addressLocality}, Malta: telefon, WhatsApp, email u l-formola għall-proġett tiegħek.`,
      isPartOf: { "@id": `${SITE}/#website` },
      inLanguage: "mt",
      mainEntity: {
        "@type": "LocalBusiness",
        "@id": `${SITE}/#localbusiness`,
      },
    },
    buildLocalBusiness(),
  ],
};

const SERVICES = [
  { href: "/mt", label: "Paġna ewlenija" },
  { href: "/mt/creative", label: "Kreattività" },
  { href: "/mt/ai-agents", label: "Staff tal-AI" },
];

/** WhatsApp and Call, always on screen. */
function FixedContact() {
  return (
    <div className={s.fixed} data-testid="contact-fixed">
      <a className={s.fixedWhatsapp} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
        <SiWhatsapp size={20} aria-hidden="true" /> WhatsApp
      </a>
      <a className={s.fixedCall} href={`tel:${NAP.phoneE164}`} aria-label={`Ċempel fuq ${NAP.phoneDisplay}`}>
        <Phone size={19} aria-hidden="true" /> Ċempel
      </a>
    </div>
  );
}

export default function PageContent() {
  return (
    <LocalePage locale="mt" path="/contact" navTheme="light">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTACT_GRAPH) }}
      />
      <div className={`${s.page} ${t.root}`}>
        <section className={s.hero}>
          <div className={s.wrap}>
            <h1 className={s.h1}>
              Kellem <span className={t.keep}>lill-esperti</span> tagħna
            </h1>
            <p className={s.lead}>{"Ħalli l-email tiegħek. It-tim tagħna f'Malta jieħu ħsieb il-bqija."}</p>
            <div id="contact-form">
              <ContactCard />
            </div>
          </div>
          <div className={s.picture}>
            <Image
              src="/images/contact/hello.webp"
              alt="Mara liebsa suit oranġjo tidħak b'widnitha ma' telefon roża enormi"
              fill
              priority
              unoptimized
            />
          </div>
        </section>

        <section className={s.section}>
          <div className={`${s.wrap} ${s.visit}`}>
            <div data-testid="office-malta">
              <h2 className={s.h2}>
                Żur <span className={t.keep}>l-istudjo</span>
              </h2>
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
                <a href={bookingUrl("/mt/contact")} target="_blank" rel="noopener noreferrer">
                  Ibbukkja telefonata ta' konsulenza
                </a>
              </p>
            </div>
            <iframe
              className={s.map}
              title="OARC Digital, fejn jinsab l-istudjo f'Birkirkara CBD"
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
            <h2 className={s.h2}>Ma tafx minn fejn tibda?</h2>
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
