import { Fragment, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { SiWhatsapp } from "react-icons/si";
import MinimalNav from "@/components/MinimalNav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { aiTeamMembers, type AITeamMember } from "@/components/ai/aiAgentsData";
import { AGENT_LOOKS, DEFAULT_LOOK, INK, type Block, type Tone } from "@/components/studio/agentLooks";
import { AGENT_PAGES } from "@/components/studio/agentPages";
import { buildFAQ } from "@/lib/schema";
import { NAP } from "@/lib/seo/nap";
import { bookingUrl } from "@/lib/utm";
import s from "./studio.module.css";
import a from "./ai.module.css";
import g from "./agent.module.css";

const control = [
  ["You set the rules.", "What it may say, what it may do, and what always needs your OK."],
  ["Not sure? It asks.", "It hands the conversation to a person, with the full history."],
  ["You see everything.", "Every message and every action is kept in a record you can read."],
];

/** One AI employee: /ai-agents/[agentId]. The words live in agentPages.ts. */
export default function AgentPage({ agent }: { agent: AITeamMember }) {
  const p = AGENT_PAGES[agent.id];
  // "AI sales agent", but "AI HR agent".
  const job = agent.role.split(" ").map((w) => (w === w.toUpperCase() ? w : w.toLowerCase())).join(" ");
  const free = `https://wa.me/${NAP.whatsappAgentNumber}?text=${encodeURIComponent(`Hi OARC Digital, I want ${agent.name}, your AI ${job}, free for a month. My business is: `)}`;
  const pals = p.pals.map((id) => aiTeamMembers.find((x) => x.id === id)!);
  const rest = aiTeamMembers.filter((x) => x.id !== agent.id);

  const look = AGENT_LOOKS[agent.id] ?? DEFAULT_LOOK;
  const darkHero = look.hero === INK;
  const tones: Record<Tone, string> = {
    paper: s.section,
    ink: `${s.section} ${s.dark} ${g.ink}`,
    a: `${s.section} ${g.toneA}`,
    b: `${s.section} ${g.toneB}`,
  };
  const blocks: Record<Block, (tone: Tone) => ReactNode> = {
    jobs: (tone) => (
      <section className={tones[tone]}>
        <div className={s.wrap}>
          <h2 className={`${a.big} ${s.head} ${g.wide}`} data-speakable>{p.jobsTitle}</h2>
          <div className={g.jobs}>{p.jobs.map(([h, t]) => (<div key={h}><h3>{h}</h3><p>{t}</p></div>))}</div>
          <div className={a.nums}>
            <div><b>24/7</b><span>on shift, nights and Sundays too</span></div>
            <div><b>72h</b><span>and {agent.name} is set up</span></div>
            <div><b>3</b><span>languages: English, Maltese, Italian</span></div>
            <div><b>€0</b><span>for your first month, for a limited time</span></div>
          </div>
        </div>
      </section>
    ),
    beyond: (tone) => (
      <section className={tones[tone]}>
        <div className={`${s.wrap} ${g.beyond}`}>
          <h2 className={a.big} data-speakable>{p.beyondTitle}</h2>
          <div>{p.beyond.map(([h, x]) => (<div key={h}><h3>{h}</h3><p>{x}</p></div>))}</div>
        </div>
      </section>
    ),
    chat: (tone) => (
      <section className={tones[tone]}>
        <div className={`${s.wrap} ${g.two}`}>
          <div>
            <h2 className={a.big}>{p.chatTitle}</h2>
            <p className={`${s.lead} ${g.gap}`}>{p.chatText}</p>
          </div>
          <div className={g.chat}>
            <p className={a.phoneTop}><b>{p.chat.name}</b><span>{p.chat.where}</span></p>
            {p.chat.lines.map(([from, text, time]) => (<p key={text} className={from === "in" ? a.in : a.out}>{text}<small>{time}</small></p>))}
            <p className={a.done}><b>{p.chat.done}</b><span>{p.chat.when}</span></p>
          </div>
        </div>
      </section>
    ),
    day: (tone) => (
      <section className={tones[tone]}>
        <div className={s.wrap}>
          <h2 className={`${a.big} ${s.head}`}>{p.dayTitle}</h2>
          <div className={g.day}>{p.day.map(([time, what, done]) => (<div key={time}><b>{time}</b><p>{what}</p><p>{done}</p></div>))}</div>
        </div>
      </section>
    ),
    card: (tone) => (
      <section className={tones[tone]}>
        <div className={`${s.wrap} ${g.two}`}>
          <div>
            <h2 className={a.big}>{p.cardTitle}</h2>
            <p className={`${s.lead} ${g.gap}`}>{p.cardText}</p>
          </div>
          <div className={g.card}>
            <h3>{p.card.head}</h3>
            <dl>{p.card.rows.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}</dl>
          </div>
        </div>
        <div className={`${s.wrap} ${g.swapWrap}`}>
          <div className={g.swap}>
            <h3>Before {agent.name}</h3>
            <ul>{p.swap.map(([b]) => (<li key={b}>{b}</li>))}</ul>
          </div>
          <div className={`${g.swap} ${g.after}`}>
            <h3>With {agent.name}</h3>
            <ul>{p.swap.map(([, x]) => (<li key={x}>{x}</li>))}</ul>
          </div>
        </div>
      </section>
    ),
    industries: (tone) => (
      <section className={tones[tone]}>
        <div className={s.wrap}>
          <div className={s.pair}>
            <h2 className={a.big}>Built for your kind of business.</h2>
            <div>
              <p className={s.lead}>{agent.name} learns how your industry really works before the first customer says hello.</p>
              <Link className={s.btn} href="/ai">See every industry</Link>
            </div>
          </div>
          <div className={g.ind}>
            {p.industries.map(([slug, name, text]) => (<Link href={`/ai/${slug}`} key={slug}><h3>{name}</h3><p>{text}</p><i aria-hidden="true">→</i></Link>))}
          </div>
        </div>
      </section>
    ),
    train: (tone) => (
      <section className={tones[tone]}>
        <div className={`${s.wrap} ${g.two} ${g.top}`}>
          <div>
            <h2 className={a.big}>No training course. Just tell {agent.name}.</h2>
            <p className={`${s.lead} ${g.gap}`}>Talk the way you would to a new colleague. The rule counts everywhere from that second on.</p>
            <div className={g.tools}>
              <h3>Works with what you already use</h3>
              <div>{p.tools.map((t) => (<span key={t}>{t}</span>))}</div>
            </div>
          </div>
          <div className={`${g.chat} ${g.shade}`}>
            <p className={a.phoneTop}><b>You and {agent.name}</b></p>
            {p.say.map(([you, it]) => (<div className={g.turn} key={you}><p className={a.out}>{you}</p><p className={a.in}>{it}</p></div>))}
          </div>
        </div>
        <div className={`${s.wrap} ${g.boss}`}>
          <div className={a.boss}>{control.map(([h, t]) => (<div key={h}><h3>{h}</h3><p>{t}</p></div>))}</div>
        </div>
      </section>
    ),
    steps: (tone) => (
      <section className={tones[tone]}>
        <div className={s.wrap}>
          <h2 className={`${a.big} ${s.head}`}>Working for you in 72 hours.</h2>
          <div className={g.steps}>
            <div><b>1</b><h3>We listen</h3><p>One call. You tell us how your business works, what people ask and what you want {agent.name} to do.</p></div>
            <div><b>2</b><h3>We train</h3><p>{agent.name} learns your prices, your rules and your way of talking. We connect your tools and test it on real questions.</p></div>
            <div><b>3</b><h3>You say go</h3><p>You see it work first. Then {agent.name} starts, and your first month is free for a limited time.</p></div>
          </div>
        </div>
      </section>
    ),
  };

  return (
    <>
      <JsonLd id={`faq-schema-${agent.id}`} data={buildFAQ(agent.faqs)} />
      <div className={darkHero ? g.navInk : g.nav}><MinimalNav theme={darkHero ? "dark" : "light"} showMobileTrigger /></div>
      <main className={`${s.page} ${s.super} ${g.look}`} style={{ "--hero": look.hero, "--a": look.a, "--b": look.b } as CSSProperties}>
        <section className={`${g.hero} ${darkHero ? g.heroInk : ""}`}>
          <div className={g.heroText}>
            <h1 data-speakable>{p.h1}</h1>
            <p data-speakable>{p.lead}</p>
            <div className={g.btns}>
              <a className={a.pill} href={free} target="_blank" rel="noopener noreferrer" data-testid={`button-deploy-${agent.id}`}><SiWhatsapp aria-hidden="true" /> Try {agent.name} free</a>
              <Link className={`${a.pill} ${a.white}`} href="/ai-agents">See the whole team</Link>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={g.face} src={`/images/ai-team/${p.img}-big.webp`} alt={agent.avatarAlt} width={1100} height={1100} fetchPriority="high" />
        </section>

        <section className={`${g.does} ${look.order[0][1] === "paper" ? g.doesFlush : ""}`} data-testid="agent-detail-capabilities">
          <div className={`${s.wrap} ${g.two} ${g.top}`}>
            <div>
              <h2 className={a.big}>What {agent.name} does</h2>
              <p className={g.about} data-speakable>{agent.description}</p>
            </div>
            <div className={g.caps}>
              <h3>Core capabilities built into this agent</h3>
              <ul>{agent.capabilities.map((c) => (<li key={c}>{c}</li>))}</ul>
            </div>
          </div>
        </section>

        {look.order.map(([block, tone]) => (<Fragment key={block}>{blocks[block](tone)}</Fragment>))}

        <section className={s.section}>
          <div className={`${s.wrap} ${s.faq}`}>
            <div>
              <h2 className={s.h2}>Questions about {agent.name}</h2>
              <p className={g.ask}>Common questions about deploying {agent.name} as your AI {job} in Malta</p>
              <ul className={g.more}>{p.more.map(([href, name]) => (<li key={href}><Link href={href}>{name} <span aria-hidden="true">→</span></Link></li>))}</ul>
            </div>
            <div>{agent.faqs.map((x) => (<details key={x.question}><summary>{x.question}</summary><p className="faq-answer">{x.answer}</p></details>))}</div>
          </div>
        </section>

        <section className={`${s.section} ${s.flush}`}>
          <div className={s.wrap}>
            <div className={s.pair}>
              <h2 className={a.big}>Even better together.</h2>
              <p className={s.lead}>Start with {agent.name}, then add {pals[0].name} and {pals[1].name}. They share the same notes, so nobody asks your customer twice.</p>
            </div>
            <div className={g.team}>
              {rest.map((x) => (
                <Link href={`/ai-agents/${x.id}`} key={x.id} data-testid={`link-agent-${x.id}`}>
                  <h3>{x.name}</h3>
                  <p>{x.role}</p>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/images/ai-team/${AGENT_PAGES[x.id].img}.webp`} alt={x.name} width={300} height={300} loading="lazy" decoding="async" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className={`${s.section} ${s.dark} ${s.end} ${g.ink}`}>
          <div className={s.wrap}>
            <h2 className={a.big}>{agent.name} is free for a month.</h2>
            <p className={s.lead}>Limited-time offer. Send us your business name and {agent.name} is set up in 72 hours.</p>
            <div className={s.btns}>
              <a className={s.btn} href={free} target="_blank" rel="noopener noreferrer" data-testid={`button-cta-deploy-${agent.id}`}><SiWhatsapp aria-hidden="true" /> Claim your free month</a>
              <a className={`${s.btn} ${s.ghost}`} href={bookingUrl("ai-agents")} target="_blank" rel="noopener noreferrer">Book a call</a>
            </div>
          </div>
        </section>

        <div className={`${s.wrap} ${s.links}`} data-testid="agent-detail-entity-block">
          <p data-speakable>{agent.name} is an OARC Digital AI {agent.role} built in Birkirkara for Malta businesses—part of the same workforce studio as automation, Voice AI Worker, and solutions. Deploy the role you need; escalate to humans when judgement matters.</p>
          <div data-testid="agent-detail-speakable-qa">
            <p data-speakable><b>Who builds this AI agent?</b> OARC Digital in Birkirkara—the same Malta team behind AI staff, automation, and Voice AI Worker phone agents.</p>
            <p data-speakable><b>Where does this fit with automation and voice?</b> Chat and workflow agents cover digital channels; Voice AI Worker covers the phone; automation wires CRM and follow-up so nothing drops between systems.</p>
          </div>
          <div data-testid="agent-detail-money-links">
            {[["/ai-agents", "All AI agents"], ["/solutions", "Solutions"], ["/services/automation", "Automation"], ["/voice-ai-worker", "Voice AI Worker"], ["/services/ai-staff", "AI staff"], ["/malta", "Malta hubs"]].map(([href, name]) => (<Link href={href} key={href}>{name}</Link>))}
          </div>
        </div>
      </main>
      <Footer hideGetInTouch />
    </>
  );
}
