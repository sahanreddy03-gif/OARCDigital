import type { Metadata } from "next";
import LocaleSchema from "@/components/i18n/LocaleSchema";
import { LOCALE_INFO, localeAlternates, localeUrl } from "@/lib/i18n/twins";
import { SHARE_IMAGE } from "@/lib/seo/shareImage";
import AgentsTwin from "@/app/it/ai-agents/AgentsTwin";
import { text } from "./text";

// Maltese twin of /ai-agents. PATH is the ENGLISH path.
const LOCALE = "mt" as const;
const PATH = "/ai-agents";
const TITLE = "Aġenti tal-AI għan-Negozji f'Malta | OARC Digital";
const DESCRIPTION =
  "Aġenti tal-AI għan-negozji f'Malta: bejgħ, appoġġ, bookings u operat, 24 siegħa kuljum, imqabbda mas-CRM tiegħek. L-istaff tal-AI ta' OARC Digital.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: localeAlternates(LOCALE, PATH),
  openGraph: { title: TITLE, description: DESCRIPTION, url: localeUrl(LOCALE, PATH), type: "website", locale: LOCALE_INFO[LOCALE].og, images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE.url] },
};

export default function AiAgentsPageMt() {
  return (
    <>
      <LocaleSchema
        locale={LOCALE}
        path={PATH}
        title={TITLE}
        description={DESCRIPTION}
        serviceName="Aġenti tal-AI għan-negozji f'Malta"
        serviceType="Awtomazzjoni tan-negozju bl-AI"
        faqs={text.faq.items}
      />
      <AgentsTwin locale={LOCALE} t={text} />
    </>
  );
}
