"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  CircleDot,
  Mic2,
  Orbit,
  Sparkles,
} from "lucide-react";
import Layout from "@/components/layout/Layout";
import ContactForm from "@/components/contact/ContactForm";
import s from "./blueprint.module.css";

const themes = [
  {
    id: "ai",
    number: "01",
    title: "AI, automation\nand Voice AI",
    summary: "Put useful intelligence inside the work already happening.",
    detail:
      "From missed calls and follow-up to internal workflows, we find the moments where a well-designed agent can remove friction without removing judgement.",
    icon: Mic2,
    tone: "graphite",
    points: ["Voice and WhatsApp agents", "Workflow design and integrations", "Human handoffs, guardrails and training"],
  },
  {
    id: "growth",
    number: "02",
    title: "Digital marketing\nand creative growth",
    summary: "Make the right people notice, choose and remember you.",
    detail:
      "Strategy, creative, paid media and content working from the same commercial brief — not a pile of disconnected deliverables.",
    icon: Sparkles,
    tone: "green",
    points: ["Campaign and content direction", "Paid acquisition and landing journeys", "Brand systems that make speed possible"],
  },
  {
    id: "systems",
    number: "03",
    title: "H360 and full\noperating systems",
    summary: "Connect the front door of the business to what happens next.",
    detail:
      "A joined-up view of discovery, enquiries, bookings, service, reviews and retention — shaped around the way your team actually operates.",
    icon: Orbit,
    tone: "bone",
    points: ["Customer journey and channel map", "Connected tools and operating rhythm", "A clearer brief for your internal team"],
  },
];

const steps = [
  ["01", "Tell us what is moving", "A short enquiry gives us the commercial context, not a generic checklist."],
  ["02", "We open the blueprint", "We look at the business, the bottlenecks and the opportunities across all three themes."],
  ["03", "We send the blueprint", "You receive a tailored written summary of what to do first, what to leave alone and where OARC could help build."],
];

const faqs = [
  ["Is the blueprint really free?", "Yes. The expert working session and tailored written blueprint summary are free, with no obligation to continue. It covers the relevant priorities, opportunities, workflow or system recommendations, sequence and next actions. If implementation or deeper research would help, OARC scopes that separately before anything starts."],
  ["Do we need to know which service we need?", "No. The three entry themes are deliberately broad. Tell us what is stuck, expensive, slow or underperforming and we will help place it in the right part of the blueprint."],
  ["What exactly will we receive?", "After the working session, OARC sends a tailored blueprint summary covering the relevant parts of the six-point framework shown above. It is a practical first-move plan, not a generic report or a promise of results that still need validating."],
  ["Can OARC implement what it recommends?", "Yes, where there is a fit. OARC works across strategy, creative, marketing, automation and connected operating systems, so the next step can be practical rather than another document."],
];

const themeLabels: Record<string, string> = {
  ai: "AI, automation and Voice AI",
  growth: "Digital marketing and creative growth",
  systems: "H360 and full operating systems",
};

const deliverables = [
  ["01", "Priority map", "Channel and creative priorities, so the team knows where attention is worth spending."],
  ["02", "Use-case shortlist", "AI-agent and Voice AI opportunities, separated from ideas that are not ready yet."],
  ["03", "Workflow map", "The automation path: trigger, decision, human handoff, system update and next action."],
  ["04", "System recommendations", "A practical view of the tools, connections and operating habits the work needs."],
  ["05", "Sequence and next actions", "What to do first, what can wait and what the first build or campaign should prove."],
  ["06", "Expected business impact", "A grounded view of where time, responsiveness, demand or clarity could improve — without invented guarantees."],
];

const doorTones: Record<string, string> = { graphite: s.doorInk, green: s.doorSage };

export default function AIConsulting() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedTheme, setSelectedTheme] = useState("");

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("theme") || "";
    setSelectedTheme(themeLabels[value] || "");
  }, []);

  return (
    <Layout>
      <main className={s.page}>
        <section className={s.hero}>
          <div className={s.heroIn}>
            <div>
              <p className={s.kicker}>OARC growth blueprint / Malta and beyond</p>
              <h1 className={s.h1}>
                Your free AI &amp;<br />{" "}
                growth <em>blueprint.</em>
              </h1>
              <p className={s.lede} data-speakable>
                Open the working blueprint with a senior OARC team. We map the opportunity across AI, marketing, creative and the operating system underneath it.
              </p>
              <p className={s.sub}>
                The blueprint is put together by the Strategy and AI and tech teams at <Link href="/" data-testid="link-home-context">OARC Digital</Link>, a digital and AI agency in Malta.
              </p>
              <div className={s.ctas}>
                <a href="#enquiry" className={s.btn}>
                  Get the free expert blueprint <ArrowRight />
                </a>
                <a href="#themes" className={s.btnLine}>
                  See the three entry themes <ChevronDown />
                </a>
              </div>
              <p className={s.note}>No obligation · useful before it is commercial</p>
            </div>
            <div className={s.sheet}>
              <div className={s.sheetPic}>
                <img src="/attached_assets/premium-work/h360-public-product-hub_b339c106.webp" alt="H360 connected restaurant operating system" />
              </div>
              <div className={s.sheetFoot}>
                <div><p>Working view / 03</p><p>One business.<br />One joined-up brief.</p></div>
                <span>OARC</span>
              </div>
            </div>
          </div>
        </section>

        <section id="themes" className={s.sec}>
          <div className={s.wrap}>
            <p className={s.kicker}>Choose the door, not the deliverable</p>
            <h2 className={s.h2}>Three ways in.<br /><em>One clear next move.</em></h2>
            <div className={s.doors}>
              {themes.map((theme) => {
                const Icon = theme.icon;
                return (
                  <a href="#enquiry" onClick={() => setSelectedTheme(themeLabels[theme.id])} key={theme.id} className={`${s.door} ${doorTones[theme.tone] ?? ""}`}>
                    <div className={s.doorTop}><span className={s.doorNo}>{theme.number}</span><span className={s.doorIcon}><Icon /></span></div>
                    <h3>{theme.title}</h3>
                    <p className={s.doorSum}>{theme.summary}</p>
                    <p className={s.doorMore}>{theme.detail}</p>
                    <div className={s.points}>{theme.points.map((point) => <p key={point}><Check />{point}</p>)}</div>
                    <span className={s.doorGo}>Use this as your starting point <ArrowRight /></span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section className={`${s.sec} ${s.tint}`}>
          <div className={s.wrap}>
            <p className={s.kicker}>The blueprint is a working session</p>
            <h2 className={s.h2}>Useful<br /><em>before it is sold.</em></h2>
            <div className={s.steps}>
              {steps.map(([number, title, body]) => (
                <div key={number} className={s.step}><span className={s.no}>{number}</span><h3>{title}</h3><p>{body}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className={s.sec}>
          <div className={s.wrap}>
            <div className={s.lead}>
              <div>
                <p className={s.kicker}>What you leave with</p>
                <h2 className={s.h2}>Not a nice<br /><em>conversation.</em></h2>
              </div>
              <p className={s.p}>The blueprint turns a broad growth question into a set of decisions your team can use. It is deliberately specific, while staying honest about what still needs validating.</p>
            </div>
            <div className={s.mosaic}>
              <div className={s.big}>
                <div className={s.pic}>
                  <img src="/attached_assets/premium-work/h360-service-blueprint_49d8f69c.jpg" alt="H360 service blueprint showing a connected customer operating system" loading="lazy" />
                </div>
                <p className={s.cap}>Example lens / service and system connections</p>
              </div>
              <div className={s.face}>
                <img src="/attached_assets/generated_images/oarc-growth-editorial-proof.jpg" alt="OARC creative growth editorial visual" loading="lazy" />
              </div>
              <div className={s.say}><p>The blueprint connects the front door to the work behind it.</p></div>
            </div>
            <div className={s.list}>
              {deliverables.map(([number, title, body]) => (
                <div key={number} className={s.item}>
                  <span>{number}</span>
                  <div><h3>{title}</h3><p>{body}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="enquiry" className={`${s.sec} ${s.dark}`}>
          <div className={`${s.wrap} ${s.ask}`}>
            <div className={s.askCopy}>
              <p className={s.kicker}>Open the blueprint</p>
              <h2 className={s.h2}>Bring the<br /><em>real</em> problem.</h2>
              <p className={s.p}>Choose the theme that feels closest, or describe the knot in your own words. The working session and tailored written blueprint summary are free.</p>
              <div className={s.dots}>
                <p><CircleDot />Senior working session, not a sales script</p>
                <p><CircleDot />A practical view across the whole business</p>
                <p><CircleDot />A tailored written first-move plan, with no obligation</p>
              </div>
            </div>
            <div className={s.form}><ContactForm funnelTheme={selectedTheme} submitLabel="Request my free blueprint" successMessage="Request sent. We’ll be in touch within 24 hours to arrange your working session." /></div>
          </div>
        </section>

        <section className={s.sec}>
          <div className={`${s.wrap} ${s.faq}`}>
            <div className={s.faqCopy}>
              <p className={s.kicker}>Before you enquire</p>
              <h2 className={s.h2}>Good questions<br /><em>make good work.</em></h2>
            </div>
            <div className={s.qs}>
              {faqs.map(([question, answer], index) => (
                <div key={question} className={s.q}>
                  <button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><span>{question}</span><ChevronDown /></button>
                  {openFaq === index && <p className={`faq-answer ${s.answer}`}>{answer}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={s.end}>
          <div className={s.endIn}>
            <h2>The next move should make the rest easier.</h2>
            <a href="#enquiry" className={`${s.btn} ${s.btnInk}`}>Open the blueprint <ArrowRight /></a>
          </div>
        </section>
      </main>
    </Layout>
  );
}
