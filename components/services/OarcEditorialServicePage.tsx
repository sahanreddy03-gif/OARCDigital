"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, CircleArrowRight, Square, type LucideIcon } from "lucide-react";
import Layout from "@/components/layout/Layout";
import MaltaContextBlock from "@/components/seo/MaltaContextBlock";
import s from "./editorial.module.css";

export type EditorialService = {
  slug: string;
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  accent: string;
  accentSoft: string;
  ownerTitle: string;
  ownerCopy: string;
  customerTitle: string;
  customerCopy: string;
  marquee: string[];
  proof: { label: string; value: string }[];
  capabilities: { title: string; copy: string }[];
  steps: { title: string; copy: string }[];
  faqs: { q: string; a: string }[];
  related: { title: string; href: string; copy: string }[];
  /** Optional sentence with one text link to the homepage. Absent = nothing rendered. */
  homeLine?: { before: string; anchor: string; after: string };
};

/* The signs in the copy, drawn as icons: some phones turn the characters into emoji. */
const SIGNS: Record<string, LucideIcon> = { "↗": ArrowUpRight, "→": ArrowRight, "✓": Check, "□": Square };

/** Same words, same order: what follows the first `cut` is set in the serif italic. */
function Accent({ text, cut }: { text: string; cut: string }) {
  const at = text.indexOf(cut);
  if (at < 0) return <>{text}</>;
  return <>{text.slice(0, at + cut.length)}<em>{text.slice(at + cut.length)}</em></>;
}

export default function OarcEditorialServicePage({ service }: { service: EditorialService }) {
  const [openFaq, setOpenFaq] = useState(0);
  return (
    <Layout navTheme="light">
      <main className={s.page}>
        <section className={s.hero}>
          <div className={s.copy}>
            <p className={s.eyebrow}>OARC DIGITAL / {service.eyebrow}</p>
            <h1><Accent text={service.title} cut=" — " /></h1>
            <p className={s.intro} data-speakable>{service.intro}</p>
            <div className={s.actions}>
              <Link href="/contact" className={s.btn}>Talk through the work <ArrowUpRight aria-hidden="true" /></Link>
              <a href="#how-it-works" className={s.btnLine}>See what it changes <CircleArrowRight aria-hidden="true" /></a>
            </div>
            <p className={s.note}>Built around your existing tools, permissions and review process.</p>
            <p className={s.note}>A standalone OARC service. Looking for a managed Voice AI Worker configured for your industry? <Link href="/voice-ai-worker">Voice AI Worker →</Link></p>
          </div>
          <div className={s.art}>
            <Image src={service.image} alt={service.imageAlt} fill priority sizes="(max-width: 1023px) 100vw, 47vw" />
            <div className={s.artNote}>A working system, not a demo</div>
          </div>
        </section>

        <section className={s.strip} aria-label="Service outcomes">
          {service.marquee.map((item, index) => (
            <Fragment key={item}>
              {index > 0 && <span aria-hidden="true">+</span>}
              <div>{item}</div>
            </Fragment>
          ))}
        </section>

        <section id="how-it-works" className={s.sec}>
          <div className={s.in}>
            <div className={s.label}>01 / The point</div>
            <div className={s.point}>
              <h2><Accent text={service.ownerTitle} cut=". " /></h2>
              <div>
                <p className={s.big}>{service.ownerCopy}</p>
                {service.homeLine && (
                  <p>
                    {service.homeLine.before}
                    <Link href="/" data-testid="link-home-context">{service.homeLine.anchor}</Link>
                    {service.homeLine.after}
                  </p>
                )}
                <p>The useful measure is not how clever the system sounds. It is the completed work, the decision it supports and the evidence left behind.</p>
              </div>
            </div>
            <div className={s.proofs}>
              {service.proof.map((item) => {
                const Sign = SIGNS[item.value];
                return <div className={`${s.proof} ${s.rise}`} key={item.label}><strong>{Sign ? <Sign aria-hidden="true" /> : item.value}</strong><span>{item.label}</span></div>;
              })}
            </div>
          </div>
        </section>

        <section className={`${s.sec} ${s.other}`}>
          <div className={s.in}>
            <div className={s.label}>02 / On the other side</div>
            <div className={`${s.panel} ${s.settle}`}>
              <div className={s.mark}><ArrowUpRight aria-hidden="true" /></div>
              <h2>{service.customerTitle}</h2>
              <p>{service.customerCopy}</p>
            </div>
            <p className={s.after}>That is the distinction: the business gets a clearer operating picture, while the person on the other side gets a shorter path to a useful answer.</p>
          </div>
        </section>

        <section className={`${s.sec} ${s.peach}`}>
          <div className={s.in}>
            <div className={s.label}>03 / What we make real</div>
            <div className={s.real}>
              <h2>From question<br /><em>to outcome.</em></h2>
              <div className={s.caps}>
                {service.capabilities.map((item, index) => (
                  <article key={item.title} className={`${s.cap} ${s.rise}`}>
                    <span>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.copy}</p></div><Check aria-hidden="true" />
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={s.sec}>
          <div className={s.in}>
            <div className={s.label}>04 / A grounded build</div>
            <h2 className={s.gap}>Useful on day one.<br /><em>More accountable over time.</em></h2>
            <div className={s.steps}>
              {service.steps.map((step, i) => (
                <div className={s.step} key={step.title}><span>0{i + 1}</span><h3>{step.title}</h3><p>{step.copy}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className={s.malta}><MaltaContextBlock slug={service.slug} /></section>
        <section className={`${s.sec} ${s.dark}`}>
          <div className={s.in}>
            <div className={s.label}>05 / Plain answers</div>
            <div className={s.faq}><h2>Questions buyers<br /><em>actually ask.</em></h2><div>
              {service.faqs.map((faq, i) => <div className={`${s.ask} ${openFaq === i ? s.open : ""}`} key={faq.q}>
                <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}><span>{faq.q}</span><ChevronDown aria-hidden="true" /></button>
                {openFaq === i && <p>{faq.a}</p>}
              </div>)}
            </div></div>
          </div>
        </section>

        <section className={s.sec}>
          <div className={s.in}>
            <div className={s.label}>Keep exploring</div>
            <div className={s.rels}>{service.related.map((item) => <Link className={s.rel} href={item.href} key={item.href}><span>{item.title}</span><ArrowUpRight aria-hidden="true" /><p>{item.copy}</p></Link>)}</div>
          </div>
        </section>
        <section className={`${s.sec} ${s.peach} ${s.end}`}><div className={s.in}><p className={s.eyebrow}>OARC DIGITAL</p><h2>Make the work<br /><em>move forward.</em></h2><Link href="/contact" className={s.btn}>Start with the problem <ArrowUpRight aria-hidden="true" /></Link></div></section>
      </main>
    </Layout>
  );
}
