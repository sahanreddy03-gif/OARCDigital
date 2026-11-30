import type { Metadata } from "next";
import LocalePage from "@/components/i18n/LocalePage";
import LocaleSchema from "@/components/i18n/LocaleSchema";
import AiSystemPageLocale from "@/components/ai-systems/i18n/AiSystemPageLocale";
import c from "@/lib/ai-systems/i18n/mt/supermarkets";
import { LOCALE_INFO, localeUrl, mtOnlyLanguages } from "@/lib/i18n/twins";
import { ogImageEntry, ogImageUrl } from "@/lib/seo/ogImageUrl";

// English + Maltese only (listed in MT_ONLY in lib/i18n/twins.ts): there is no Italian twin,
// so the language tags come from mtOnlyLanguages, not localeAlternates.
const LOCALE = "mt" as const;
const PATH = "/ai/supermarkets";
const URL = localeUrl(LOCALE, PATH);
const og = { title: c.metaTitle.replace(" | OARC Digital", ""), subtitle: c.hub.body, eyebrow: "Sistemi tal-AI" };

export const metadata: Metadata = {
  title: c.metaTitle,
  description: c.metaDescription,
  alternates: { canonical: URL, languages: mtOnlyLanguages(PATH) },
  openGraph: { images: ogImageEntry(og), title: c.metaTitle, description: c.metaDescription, url: URL, type: "website", locale: LOCALE_INFO[LOCALE].og },
  twitter: { images: [ogImageUrl(og)], card: "summary_large_image", title: c.metaTitle, description: c.metaDescription },
};

export default function Page() {
  return (
    <LocalePage locale={LOCALE} path={PATH} navTheme="dark">
      <LocaleSchema
        locale={LOCALE}
        path={PATH}
        title={c.metaTitle}
        description={c.schemaDescription}
        serviceName="Sistema tal-AI għas-supermarkits u l-ħwienet il-kbar f'Malta"
        serviceType={c.serviceType}
        faqs={c.faq.map((f) => ({ question: f.q, answer: f.a }))}
        crumbs={[["Sistemi tal-AI", "/ai"]]}
      />
      <AiSystemPageLocale c={c} locale={LOCALE} />
    </LocalePage>
  );
}
