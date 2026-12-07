import Link from "next/link";
import { SiWhatsapp } from "react-icons/si";
import MinimalNav from "@/components/MinimalNav";
import HtmlLang from "@/components/i18n/HtmlLang";
import LangFooter from "@/components/i18n/LangFooter";
import MalteseFonts from "@/components/i18n/MalteseFonts";
import s from "@/components/studio/studio.module.css";
import a from "@/components/studio/ai.module.css";
import { hasTwins, isMtOnly, localeHref, type Locale } from "@/lib/i18n/twins";
import { AI_AGENTS_HERO_POSTER, AI_AGENTS_HERO_VIDEO } from "@/lib/media/aiAgentsHeroVideo";
import { NAP } from "@/lib/seo/nap";
import { bookingUrl } from "@/lib/utm";
import PickerTwin from "./PickerTwin";
import ShowcaseTwin from "./ShowcaseTwin";
import type { AgentsText } from "./types";

// Frame of /it/ai-agents and /mt/ai-agents. Same sections, order, pictures and styles as the
// English app/ai-agents/PageContent.tsx; the words come from text.ts of each language.
// When the English page changes, change this and both text files.

const PATH = "/ai-agents"; // the ENGLISH path

// The AI agents pages have their own WhatsApp line.
const wa = (text: string) => `https://wa.me/${NAP.whatsappAgentNumber}?text=${encodeURIComponent(text)}`;

// Picture and address of each AI employee; names and lines are in text.ts, in this order.
const TEAM = [
  ["atlas", "/ai-agents/sales"], ["nova", "/ai-agents/support"], ["aria", "/ai-agents/bookings"], ["vault", "/ai-agents/finance"],
  ["echo", "/ai-agents/followup"], ["harmony", "/ai-agents/customer-support"], ["maverick", "/ai-agents/business-dev"], ["cipher", "/ai-agents/analytics"],
  ["luna", "/ai-agents/marketing"], ["orion", "/ai-agents/operations"], ["summit", "/ai-agents/sales-manager"], ["quill", "/ai-agents/content"],
  ["pulse", "/ai-agents/email"], ["sage", "/ai-agents/hr"],
] as const;
const ALSO = ["/ai-agents/seo", "/services/ai-appointment-booker", "/services/ai-compliance-auditor", "/services/ai-real-estate-agent", "/services/ai-staff"];
const SHIFT = ["00:12", "03:10", "08:00", "09:12", "14:20", "22:40"];
const PHONE = [
  ["/services/ai-restaurant-voice-host", "HOST"], ["/services/ai-voice-receptionist", "FRONT"], ["/services/ai-voice-csr", "LINE"],
  ["/services/ai-voice-dispatcher", "ROUTE"], ["/services/ai-voice-sales", "CLOSE"], ["/services/ai-voice-follow-up", "RETURN"],
] as const;
const CUSTOM = [
  "custom-ai-agents", "custom-software-development", "mobile-apps-development", "web-apps-development", "saas-development", "mvp-development", "ecommerce-development",
  "shopify-development", "wordpress-development", "api-integration", "marketing-automation-suite", "database-design", "devops-services", "ai-consulting",
];
const PAGES = ["/", "/agent-economy", "/creative", "/solutions", "/services/ai-staff", "/services/automation", "/services/seo-services", "/h360", "/malta", "/h360/restaurant-phone-ai-malta", "/contact"];
const TOWNS = [["valletta", "Valletta"], ["sliema", "Sliema"], ["st-julians", "St Julian’s"], ["mosta", "Mosta"], ["birkirkara", "Birkirkara"], ["qormi", "Qormi"], ["hamrun", "Ħamrun"], ["naxxar", "Naxxar"]];

/** The translated page where there is one, otherwise the English page marked as English. */
export function localeLink(locale: Locale, path: string): { href: string; hrefLang?: "en" } {
  const twin = hasTwins(path) || (locale === "mt" && isMtOnly(path));
  return twin ? { href: localeHref(locale, path) } : { href: path, hrefLang: "en" };
}

export default function AgentsTwin({ locale, t }: { locale: Locale; t: AgentsText }) {
  const L = (path: string) => localeLink(locale, path);
  const free = wa(t.freeMessage);
  const industries = t.industries.items.map((x) => ({ ...x, link: L(`/ai/${x.slug}`) }));
  return (
    <>
      <meta httpEquiv="content-language" content={locale} />
      <HtmlLang locale={locale} />
      {locale === "mt" && <MalteseFonts />}
      <div className={a.nav}><MinimalNav theme="dark" showMobileTrigger /></div>
      <div lang={locale}>
        <main className={`${s.page} ${s.super} ${a.read}`}>
          <section className={a.hero}>
            <video autoPlay loop muted playsInline preload="auto" poster={AI_AGENTS_HERO_POSTER} aria-hidden="true"><source src={AI_AGENTS_HERO_VIDEO} type="video/mp4" /></video>
            <div className={a.heroIn}>
              <h1 style={{ fontSize: t.hero.size }} data-speakable>{t.hero.h1[0]}<br /> {t.hero.h1[1]}</h1>
              <p data-speakable>{t.hero.p}</p>
              <div className={a.heroBtns}>
                <a className={`${a.pill} ${a.white}`} href={free} target="_blank" rel="noopener noreferrer" data-testid="button-hero-cta"><SiWhatsapp aria-hidden="true" /> {t.hero.free}</a>
                <a className={`${a.pill} ${a.line}`} href="#team">{t.hero.meet}</a>
              </div>
            </div>
          </section>

          <div className={a.strip} aria-hidden="true">
            <div>{[0, 1, 2, 3].map((i) => <span key={i}>{t.strip.join("\u2002 ")}</span>)}</div>
          </div>

          <section className={s.section} data-testid="section-not-chatbots">
            <div className={s.wrap}>
              <div className={a.say}>
                <h2 className={a.big} data-speakable>{t.say.h2}</h2>
                <div>
                  <p className={s.lead}>{t.say.first}</p>
                  <p className={s.lead}>{t.say.before}<Link {...L("/")} data-testid="link-home-context">OARC Digital</Link>{t.say.after}</p>
                </div>
              </div>
              <div className={a.nums}>
                {["15", String(industries.length), "72h", "€0"].map((n, i) => (<div key={n}><b>{n}</b><span>{t.nums[i]}</span></div>))}
              </div>
            </div>
          </section>

          <section className={`${s.section} ${s.flush}`} id="team" data-testid="section-meet-ai-team">
            <div className={s.wrap}>
              <div className={s.pair}>
                <h2 className={a.big} data-speakable>{t.team.h2}</h2>
                <div>
                  <p className={s.lead}>{t.team.lead}</p>
                  <a className={s.btn} href="#industries">{t.team.btn}</a>
                </div>
              </div>
              <div className={a.team}>
                {TEAM.map(([img, href], i) => {
                  const [job, text] = t.team.items[i];
                  return (
                    <Link className={a.who} key={img} {...L(href)} data-testid={`link-ai-team-${img}`}>
                      <h3>{job}</h3>
                      <p>{text}</p>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/images/ai-team/${img}.webp`} alt={`${t.team.alt}: ${job}`} width={600} height={600} loading="lazy" decoding="async" />
                    </Link>
                  );
                })}
                <Link className={`${a.who} ${a.own}`} {...L("/services/custom-ai-agents")}>
                  <h3>{t.team.own[0]}</h3>
                  <p>{t.team.own[1]}</p>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={AI_AGENTS_HERO_POSTER} alt={t.team.own[2]} loading="lazy" decoding="async" />
                </Link>
              </div>
              <p className={a.also}>{ALSO.map((href, i) => (<Link key={href} {...L(href)}>{t.team.also[i]}</Link>))}</p>
            </div>
          </section>

          <section className={s.section} id="industries" data-testid="section-ai-industries">
            <div className={s.wrap}>
              <div className={s.pair}>
                <h2 className={a.big}>{t.industries.h2}</h2>
                <div>
                  <p className={s.lead}>{t.industries.lead}</p>
                  <Link className={s.btn} {...L("/ai")}>{t.industries.btn}</Link>
                </div>
              </div>
              <PickerTwin items={industries} label={t.industries.pick} see={t.industries.see} />
            </div>
          </section>

          <section className={`${s.section} ${s.dark} ${a.night}`} data-testid="section-tom">
            <div className={s.wrap}>
              <div className={a.tom}>
                <div>
                  <h2 className={a.big}>{t.tom.h2[0]}<br /> {t.tom.h2[1]}</h2>
                  <ul>{t.tom.list.map((x) => (<li key={x}>{x}</li>))}</ul>
                  <Link className={s.btn} {...L("/voice-ai-worker")}>{t.tom.btn}</Link>
                </div>
                <div className={a.tomArt}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/media/hero/oarc-operator-campaign-still.jpg" alt={t.tom.alt} width={1024} height={1024} loading="lazy" decoding="async" />
                  <div className={a.call}>
                    <b>{t.tom.call[0]}</b>
                    <span><i>22:41:08</i>{t.tom.call[1]}</span>
                    <span><i>22:41:09</i>{t.tom.call[2]}</span>
                    <span><i>22:41:15</i>{t.tom.call[3]}</span>
                  </div>
                </div>
              </div>
              <div className={a.shift}>
                {SHIFT.map((time, i) => (<div key={time}><b>{time}</b><p>{t.shift[i][0]}</p><p>{t.shift[i][1]}</p></div>))}
              </div>
            </div>
          </section>

          <section className={`${s.section} ${a.plain}`} data-testid="section-voice-suite">
            <div className={s.wrap}>
              <div className={s.pair}>
                <h2 className={a.big}>{t.phone.h2}</h2>
                <p className={s.lead}>{t.phone.lead}</p>
              </div>
              <div className={a.lines}>
                {PHONE.map(([href, name], i) => (<Link key={name} {...L(href)}><b>{name}</b><span>{t.phone.items[i]}</span><i aria-hidden="true">→</i></Link>))}
              </div>
            </div>
          </section>

          <section className={a.born} data-testid="section-intelligence-showcase">
            <ShowcaseTwin t={t.born} href={wa(t.born.message)} />
          </section>

          <section className={`${s.section} ${s.sage}`}>
            <div className={`${s.wrap} ${a.split}`}>
              <div>
                <h2 className={a.big}>{t.channels.h2[0]}<br /> {t.channels.h2[1]}</h2>
                <dl>{t.channels.items.map(([c, text]) => (<div key={c}><dt>{c}</dt><dd>{text}</dd></div>))}</dl>
              </div>
              <div className={a.rule}>
                <h3>{t.channels.train}</h3>
                {t.channels.chat.map((x, i) => (<p key={x} className={i % 2 ? a.in : a.out}>{x}</p>))}
              </div>
            </div>
          </section>

          <section className={s.section}>
            <div className={s.wrap}>
              <h2 className={`${a.big} ${s.head}`}>{t.boss.h2}</h2>
              <div className={a.boss}>{t.boss.items.map(([h, p]) => (<div key={h}><h3>{h}</h3><p>{p}</p></div>))}</div>
            </div>
          </section>

          <section className={`${s.section} ${a.sky}`}>
            <div className={s.wrap}>
              <div className={s.pair}>
                <h2 className={`${a.big} ${a.mid}`}>{t.custom.h2[0]}<br /> {t.custom.h2[1]}</h2>
                <p className={s.lead}>{t.custom.lead}</p>
              </div>
              <div className={a.tags}>{CUSTOM.map((slug, i) => (<Link key={slug} {...L(`/services/${slug}`)}>{t.custom.items[i]}</Link>))}</div>
            </div>
          </section>

          <section className={s.section} data-testid="section-ai-agents-business-case">
            <div className={`${s.wrap} ${s.faq}`}>
              <div>
                <h2 className={s.h2} data-speakable>{t.faq.h2}</h2>
                <p className={`${s.lead} ${s.narrow}`}>{t.faq.lead}</p>
              </div>
              <div>{t.faq.items.map((x) => (<details key={x.question}><summary>{x.question}</summary><p>{x.answer}</p></details>))}</div>
            </div>
          </section>

          <section className={`${s.section} ${s.dark} ${a.night} ${s.end}`}>
            <div className={s.wrap}>
              <h2 className={a.big}>{t.end.h2}</h2>
              <p className={s.lead}>{t.end.lead}</p>
              <div className={s.btns}>
                <a className={s.btn} href={free} target="_blank" rel="noopener noreferrer" data-testid="button-final-cta"><SiWhatsapp aria-hidden="true" /> {t.end.free}</a>
                <a className={`${s.btn} ${s.ghost}`} href={bookingUrl(`${locale}/ai-agents`)} target="_blank" rel="noopener noreferrer">{t.end.call}</a>
              </div>
            </div>
          </section>

          <div className={`${s.wrap} ${s.links}`} data-testid="ai-agents-entity-block">
            <p data-speakable>{t.about}</p>
            <div>
              {PAGES.map((href, i) => (<Link key={href} {...L(href)}>{t.pages[i]}</Link>))}
              {TOWNS.map(([slug, name]) => (<Link key={slug} {...L(`/malta/${slug}`)}>{name}</Link>))}
            </div>
          </div>
        </main>
      </div>
      <LangFooter locale={locale} path={PATH} />
    </>
  );
}
