import Link from "next/link";
import { ArrowRight, CalendarDays, Mail, Phone } from "lucide-react";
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

function DirectLinks({ testId }: { testId: string }) {
  return (
    <div data-testid={testId}>
      <a className={s.directRow} href={whatsappUrl("/contact")} target="_blank" rel="noopener noreferrer">
        <SiWhatsapp size={19} aria-hidden="true" /> WhatsApp <span>Chat now</span>
      </a>
      <a className={s.directRow} href={`tel:${NAP.phoneE164}`}>
        <Phone size={19} aria-hidden="true" /> Call <span>{NAP.phoneDisplay}</span>
      </a>
      <a className={s.directRow} href={`mailto:${NAP.email}`}>
        <Mail size={19} aria-hidden="true" /> Email <span>{NAP.email}</span>
      </a>
      <a className={s.directRow} href={bookingUrl("/contact")} target="_blank" rel="noopener noreferrer">
        <CalendarDays size={19} aria-hidden="true" /> Book a call <span>20 minutes</span>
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
          <div className={`${s.wrap} ${s.heroGrid}`}>
            <div>
              <h1 className={s.h1}>
                Let’s build something <span className={s.serif}>extraordinary</span>
              </h1>
              <p className={s.lead}>Tell us what you need. Our team in Malta will take it from there.</p>
              <div className={s.direct}>
                <DirectLinks testId="contact-direct" />
              </div>
            </div>
            <div id="contact-form">
              <ContactCard />
              <div className={s.mobileDirect}>
                <DirectLinks testId="contact-direct-mobile" />
              </div>
            </div>
          </div>
        </section>

        <section className={s.section}>
          <div className={`${s.wrap} ${s.visit}`}>
            <div data-testid="office-malta">
              <h2 className={s.h2}>
                Visit <span className={s.serif}>the studio</span>
              </h2>
              <address>
                Level 1, The Brewhouse,
                <br />
                Zone 2, Central Business District,
                <br />
                Mdina Road, {NAP.addressLocality} {NAP.postalCode}, Malta
              </address>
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
            <h2 className={s.h2}>
              Not sure <span className={s.serif}>where to start?</span>
            </h2>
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
      <LanguageSwitch current="en" path="/contact" />
    </Layout>
  );
}
