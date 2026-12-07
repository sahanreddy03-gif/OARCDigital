import type { Metadata } from "next";
// One page for both translations; only the words differ.
import CreativeSchema from "@/app/it/creative/CreativeSchema";
import CreativeTwin from "@/app/it/creative/CreativeTwin";
import LocalePage from "@/components/i18n/LocalePage";
import { SHARE_IMAGE } from "@/lib/seo/shareImage";
import { LOCALE_INFO, localeAlternates, localeUrl } from "@/lib/i18n/twins";
import t from "./copy";

const LOCALE = "mt" as const;
const PATH = "/creative"; // the ENGLISH path

export const metadata: Metadata = {
  title: t.title,
  description: t.description,
  alternates: localeAlternates(LOCALE, PATH),
  openGraph: {
    title: t.title,
    description: t.description,
    url: localeUrl(LOCALE, PATH),
    type: "website",
    locale: LOCALE_INFO[LOCALE].og,
    images: [SHARE_IMAGE],
  },
  twitter: { card: "summary_large_image", title: t.title, description: t.description, images: [SHARE_IMAGE.url] },
};

export default function Page() {
  return (
    <LocalePage locale={LOCALE} path={PATH}>
      <CreativeSchema locale={LOCALE} t={t} />
      <CreativeTwin locale={LOCALE} t={t} />
    </LocalePage>
  );
}
