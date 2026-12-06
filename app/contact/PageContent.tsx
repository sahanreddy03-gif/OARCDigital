import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import ContactCard from "@/components/contact/ContactCard";
import s from "@/components/contact/contact-page.module.css";
import LanguageSwitch from "@/components/i18n/LanguageSwitch";
import Layout from "@/components/layout/Layout";
import { buildContactShellGraph } from "@/lib/schema/shellSchemas";
import { NAP } from "@/lib/seo/nap";
import { bookingUrl, whatsappUrl } from "@/lib/utm";

const SERVICES = [
  { href: "/services/seo-services", label: "SEO Services" },
  { href: "/services/social-media-creative-management", label: "Social Media Creative" },
  { href: "/services/ai-consulting", label: "AI Consulting" },
];

/** WhatsApp and Call, always on screen. */
function FixedContact() {
  return (
    <div className={s.fixed} data-testid="contact-fixed">
      <a className={s.fixedWhatsapp} href={whatsappUrl("/contact")} target="_blank" rel="noopener noreferrer">
        <SiWhatsapp size={20} aria-hidden="true" /> WhatsApp
      </a>
      <a className={s.fixedCall} href={`tel:${NAP.phoneE164}`} aria-label={`Call ${NAP.phoneDisplay}`}>
        <Phone size={19} aria-hidden="true" /> Call
      </a>
    </div>
  );
}

export default function PageContent() {
  return (
    <Layout navTheme="light">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildContactShellGraph()) }}
      />
      <div className={s.page}>
        <section className={s.hero}>
          <div className={s.wrap}>
            <h1 className={s.h1}>Talk to our experts</h1>
            <p className={s.lead}>Leave your email. Our team in Malta will take it from there.</p>
            <div id="contact-form">
              <ContactCard />
            </div>
          </div>
          <div className={s.picture}>
            <Image
              src="/images/contact/hello.webp"
              alt="A woman in an orange suit laughing with her ear against a giant pink telephone"
              fill
              priority
              unoptimized
            />
          </div>
        </section>

        <section className={s.section}>
          <div className={`${s.wrap} ${s.visit}`}>
            <div data-testid="office-malta">
              <h2 className={s.h2}>Visit the studio</h2>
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
                <a href={bookingUrl("/contact")} target="_blank" rel="noopener noreferrer">
                  Book a 20-minute call
                </a>
              </p>
            </div>
            <iframe
              className={s.map}
              title="OARC Digital, Birkirkara CBD studio location"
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
            <h2 className={s.h2}>Not sure where to start?</h2>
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
      <LanguageSwitch current="en" path="/contact" />
    </Layout>
  );
}
