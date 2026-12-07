import type { Metadata } from "next";
import LocaleSchema from "@/components/i18n/LocaleSchema";
import { LOCALE_INFO, localeAlternates, localeUrl } from "@/lib/i18n/twins";
import { SHARE_IMAGE } from "@/lib/seo/shareImage";
import AgentsTwin from "./AgentsTwin";
import { text } from "./text";

// Italian twin of /ai-agents. PATH is the ENGLISH path.
const LOCALE = "it" as const;
const PATH = "/ai-agents";
const TITLE = "Agenti AI per Aziende a Malta | OARC Digital";
const DESCRIPTION =
  "Agenti AI per aziende a Malta: vendite, assistenza, prenotazioni e operazioni, 24 ore su 24, collegati al tuo CRM. Lo staff AI di OARC Digital.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: localeAlternates(LOCALE, PATH),
  openGraph: { title: TITLE, description: DESCRIPTION, url: localeUrl(LOCALE, PATH), type: "website", locale: LOCALE_INFO[LOCALE].og, images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE.url] },
};

export default function AiAgentsPageIt() {
  return (
    <>
      <LocaleSchema
        locale={LOCALE}
        path={PATH}
        title={TITLE}
        description={DESCRIPTION}
        serviceName="Agenti AI per aziende a Malta"
        serviceType="Automazione aziendale con l'AI"
        faqs={text.faq.items}
      />
      <AgentsTwin locale={LOCALE} t={text} />
    </>
  );
}
