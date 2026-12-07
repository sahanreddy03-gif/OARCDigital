import Link from "next/link";
import { SiWhatsapp } from "react-icons/si";
import MinimalNav from "@/components/MinimalNav";
import Footer from "@/components/Footer";
import LanguageSwitch from "@/components/i18n/LanguageSwitch";
import IntelligenceShowcase from "@/components/ai/IntelligenceShowcase";
import AiAgentsSchema from "@/components/studio/AiAgentsSchema";
import IndustryPicker, { type Industry } from "@/components/studio/IndustryPicker";
import s from "@/components/studio/studio.module.css";
import a from "@/components/studio/ai.module.css";
import { AI_SYSTEMS } from "@/lib/ai-systems";
import { AI_AGENTS_HERO_POSTER, AI_AGENTS_HERO_VIDEO } from "@/lib/media/aiAgentsHeroVideo";
import { NAP } from "@/lib/seo/nap";
import { bookingUrl } from "@/lib/utm";

// The AI agents pages have their own WhatsApp line.
const wa = (text: string) => `https://wa.me/${NAP.whatsappAgentNumber}?text=${encodeURIComponent(text)}`;
const FREE = wa("Hi OARC Digital, I want to claim my free month of AI staff. My business is: ");

const NAMES: Record<string, string> = {
  "real-estate": "Real estate", "law-firms": "Law firms", clinics: "Clinics", hotels: "Hotels", restaurants: "Restaurants",
  supermarkets: "Supermarkets and retail", tourism: "Tours and charters", education: "Schools and colleges",
  "igaming-operators": "iGaming operators", "igaming-suppliers": "iGaming suppliers", "igaming-affiliates": "iGaming affiliates",
  "business-admin": "Any other business",
};

// A new industry in AI_SYSTEMS shows here by itself. Casinos has its own page, so it is added by hand.
const industries: Industry[] = AI_SYSTEMS.flatMap((c) => {
  const scene = c.film.scenes.find((x) => x.visual.type === "chat");
  if (!scene || scene.visual.type !== "chat") return [];
  const { name, origin, messages } = scene.visual;
  return [{
    slug: c.slug, name: NAMES[c.slug] ?? c.hub.title, body: c.hub.body, proof: c.proof?.line, when: scene.clock, result: scene.result,
    chat: { name, origin, messages }, agents: c.agents.items.map((x) => ({ name: x.name, title: x.title })),
  }];
});
industries.splice(industries.findIndex((x) => x.slug === "restaurants") + 1, 0, {
  slug: "casinos", name: "Casinos and casino hotels",
  body: "Rooms, restaurant tables, events, the loyalty club and a staff app, all in one system. Your people make every money decision.",
  when: "Thursday · 22:15", result: "Answered the same minute",
  chat: { name: "Claire D.", origin: "Email · company event", messages: [
    { from: "in", text: "Hello, we are 60 people in May. Can you do 30 rooms, dinner and a private evening?", time: "22:15" },
    { from: "out", text: "Good evening Claire. Yes, the rooms and the restaurant are free on 14 May. Your quote will be with you by 10:00.", time: "22:15" },
    { from: "in", text: "Wonderful. We also need airport cars.", time: "22:18" },
  ] },
  agents: [{ name: "The hotel", title: "Direct bookings, arrivals and guest messages." }, { name: "Restaurants and bars", title: "Every table booked, every guest remembered." }, { name: "Events and groups", title: "Quoted and followed up fast." }],
});

const team = [
  ["atlas", "Sales", "Calls every lead back and books the meeting.", "/ai-agents/sales"],
  ["nova", "Support", "Answers every question, day and night.", "/ai-agents/support"],
  ["aria", "Bookings", "Fills your calendar and reminds everyone.", "/ai-agents/bookings"],
  ["vault", "Finance", "Sends the invoice. Chases the money.", "/ai-agents/finance"],
  ["echo", "Follow-up", "Wins back the leads you forgot.", "/ai-agents/followup"],
  ["harmony", "Customer care", "Picks up every call, with a smile.", "/ai-agents/customer-support"],
  ["maverick", "New business", "Finds your next customers.", "/ai-agents/business-dev"],
  ["cipher", "Data", "Tells you what is working, every morning.", "/ai-agents/analytics"],
  ["luna", "Marketing", "Runs the campaign while you run the business.", "/ai-agents/marketing"],
  ["orion", "Admin", "Does the paperwork nobody wants.", "/ai-agents/operations"],
  ["summit", "Sales manager", "Keeps every deal moving.", "/ai-agents/sales-manager"],
  ["quill", "Content", "Writes your posts, pages and blogs.", "/ai-agents/content"],
  ["pulse", "Email", "Sends the emails people open.", "/ai-agents/email"],
  ["sage", "HR", "Books interviews and helps new staff settle in.", "/ai-agents/hr"],
];

const shift = [
  ["00:12", "A guest calls late.", "Answered in their language. Table booked."],
  ["03:10", "A delivery goes wrong.", "Every client told before anyone wakes up."],
  ["08:00", "Tom calls you.", "Two minutes: what happened, what needs a yes."],
  ["09:12", "A quote went quiet.", "Tom calls. The job is booked."],
  ["14:20", "A lease is about to end.", "Your team hears about it early."],
  ["22:40", "A lead arrives at night.", "Answered in seconds. Next step ready."],
];

const phone = [
  ["/services/ai-restaurant-voice-host", "HOST", "Answers your restaurant and books the table."],
  ["/services/ai-voice-receptionist", "FRONT", "Runs your reception. No more voicemail."],
  ["/services/ai-voice-csr", "LINE", "Looks after your customers, call after call."],
  ["/services/ai-voice-dispatcher", "ROUTE", "Takes the job and sends the right person."],
  ["/services/ai-voice-sales", "CLOSE", "Talks to buyers until they buy."],
  ["/services/ai-voice-follow-up", "RETURN", "Calls back, confirms, reminds, wins back."],
];

const channels = [
  ["WhatsApp", "Bookings, questions and follow-ups, where Malta actually talks."],
  ["Phone", "Missed calls returned in seconds, with your greeting."],
  ["Instagram, Facebook", "Messages answered while you serve customers."],
  ["Email", "Quotes, confirmations and invoices: written, sent, chased."],
];

const control = [
  ["You set the rules.", "What it may say, what it may do, and what always needs your OK."],
  ["When it is not sure, it asks.", "It hands the conversation to a person, with the full history."],
  ["You can see everything.", "Every message and every action is kept in a record you can read."],
  ["A person can step in.", "Your team can take over any conversation at any moment."],
  ["Tested before it goes live.", "We try it on real questions from your business first."],
  ["You can switch it off.", "It is your system. One click stops it."],
];

const custom = [
  ["Custom AI agents", "custom-ai-agents"], ["Custom software", "custom-software-development"], ["Mobile apps", "mobile-apps-development"], ["Web apps", "web-apps-development"],
  ["SaaS products", "saas-development"], ["MVP in weeks", "mvp-development"], ["Online shops", "ecommerce-development"], ["Shopify", "shopify-development"], ["WordPress", "wordpress-development"],
  ["Integrations", "api-integration"], ["Marketing automation", "marketing-automation-suite"], ["Databases", "database-design"], ["Hosting and DevOps", "devops-services"], ["AI consulting", "ai-consulting"],
];

const aiAgentsFAQs = [
  { question: "What is an AI agent and how is it different from a chatbot?", answer: "An AI agent completes multi-step workflows—qualify a lead, book the meeting, update your CRM, follow up—without a human for the predictable steps. A chatbot answers single questions. OARC agents are trained on your tone and data with direct stack integrations." },
  { question: "Do you offer voice phone agents as well as chat?", answer: "Yes. OARC builds chat, WhatsApp, and Voice AI Worker phone agents so callers and chatters both get a next step instead of voicemail—especially useful for Malta hospitality, clinics, and service businesses." },
  { question: "Will it sound like a robot?", answer: "No. It is trained on your tone, phrases, menu or script. Most customers never ask—and when they do, it answers honestly. You approve everything before it goes live." },
  { question: "What if the agent doesn't know the answer?", answer: "It says so, takes a message, and hands the conversation to a human with full context—it never invents answers. That rule is not optional, and you set where and how it escalates." },
  { question: "Will this replace our staff?", answer: "It removes repetitive work and lets your team focus on higher-value tasks. The AI handles tier-1 volume—bookings, queries, follow-ups—so humans handle the cases that need real judgement." },
  { question: "Is my data safe?", answer: "Data remains yours, processed on EU-resident infrastructure under GDPR. We provide a data processing agreement and no data is used to train external models. For MGA/MFSA operators, additional documentation is available on request." },
  { question: "How quickly can you deploy?", answer: "We set up your first AI employee in 72 hours. Bigger systems with many tools take longer, and you get the date before we start. We do the setup and the training, so there is nothing new for you to learn." },
  { question: "Which tools do you integrate?", answer: "CRMs (Salesforce, HubSpot), booking systems (Calendly, Cal.com), payment gateways (Stripe), email, Slack/Teams, WhatsApp Business, and most hospitality and booking platforms used by Malta operators." },
  { question: "Can creative and AI agents work together?", answer: "Yes. Creative drives demand; AI agents and Voice AI Worker catch and qualify it. One Birkirkara team owns the brief from asset to answer—see also /creative and /solutions." },
  { question: "Who builds OARC AI agents?", answer: "OARC Digital in Birkirkara builds and supports the agents—the same Malta team as creative and automation. Not an offshore chatbot reseller bolted onto a media retainer." },
  { question: "Who is OARC Digital and where are you based?", answer: "OARC Digital is a Birkirkara marketing and AI studio at Level 1, The Brewhouse, Central Business District. On Google Maps, OARC Digital shows a 5.0 rating from 6 Google reviews. Phone +356 7971 1799." },
  { question: "How do AI agents connect to automation and solutions?", answer: "Agents handle conversations; automation wires CRM and follow-up; solutions packages the revenue stack. Start at /ai-agents, then /services/automation and /solutions—plus /voice-ai-worker for phone coverage and /aeo/ai-agents-business-malta for Malta-specific answers." },
];

const towns = [["valletta", "Valletta"], ["sliema", "Sliema"], ["st-julians", "St Julian’s"], ["mosta", "Mosta"], ["birkirkara", "Birkirkara"], ["qormi", "Qormi"], ["hamrun", "Ħamrun"], ["naxxar", "Naxxar"]];
const pages = [["/", "Home"], ["/agent-economy", "Agent economy"], ["/creative", "Creative"], ["/solutions", "Solutions"], ["/services/ai-staff", "AI staff"], ["/services/automation", "Automation"], ["/services/seo-services", "SEO"], ["/h360", "H360"], ["/malta", "Malta"], ["/h360/restaurant-phone-ai-malta", "Restaurant phone AI"], ["/contact", "Contact"]];

export default function PageContent() {
  return (
    <>
      <AiAgentsSchema />
      <div className={a.nav}><MinimalNav theme="dark" showMobileTrigger /></div>
      <main className={`${s.page} ${s.super} ${a.read}`}>
        <section className={a.hero}>
          <video autoPlay loop muted playsInline preload="auto" poster={AI_AGENTS_HERO_POSTER} aria-hidden="true"><source src={AI_AGENTS_HERO_VIDEO} type="video/mp4" /></video>
          <div className={a.heroIn}>
            <h1 data-speakable>The AI agents<br /> Malta runs on</h1>
            <p data-speakable>They sell, answer, book, chase and file. All at the same time. Every hour of the day.</p>
            <div className={a.heroBtns}>
              <a className={`${a.pill} ${a.white}`} href={FREE} target="_blank" rel="noopener noreferrer" data-testid="button-hero-cta"><SiWhatsapp aria-hidden="true" /> Claim your free month</a>
              <a className={`${a.pill} ${a.line}`} href="#team">Meet the team</a>
            </div>
          </div>
        </section>

        <div className={a.strip} aria-hidden="true">
          <div>{[0, 1, 2, 3].map((i) => <span key={i}>Every call answered.&ensp; Every lead chased.&ensp; Every booking made.&ensp; Every invoice sent.</span>)}</div>
        </div>

        <section className={s.section} data-testid="section-not-chatbots">
          <div className={s.wrap}>
            <div className={a.say}>
              <h2 className={a.big} data-speakable>Everyone sells you a chatbot login. We build you a workforce that works.</h2>
              <div>
                <p className={s.lead}>We are Malta’s first AI-native agency. Our AI already works inside 8 real estate agencies and 10 law and accounting firms in Malta.</p>
                <p className={s.lead}>Every AI agent is built and looked after by <Link href="/" data-testid="link-home-context">OARC Digital</Link>, a digital and AI agency in Malta.</p>
              </div>
            </div>
            <div className={a.nums}>
              <div><b>15</b><span>AI employees to choose from</span></div>
              <div><b>{industries.length}</b><span>industries, already built</span></div>
              <div><b>72h</b><span>and your first one is set up</span></div>
              <div><b>€0</b><span>for your first month, for a limited time</span></div>
            </div>
          </div>
        </section>

        <section className={`${s.section} ${s.flush}`} id="team" data-testid="section-meet-ai-team">
          <div className={s.wrap}>
            <div className={s.pair}>
              <h2 className={a.big} data-speakable>Your next 15 hires never sleep.</h2>
              <div>
                <p className={s.lead}>Take one. Take five. Take the whole team. Each one is trained on your business, your prices and your way of talking.</p>
                <a className={s.btn} href="#industries">Or pick your industry</a>
              </div>
            </div>
            <div className={a.team}>
              {team.map(([img, job, text, href]) => (
                <Link className={a.who} href={href} key={img} data-testid={`link-ai-team-${img}`}>
                  <h3>{job}</h3>
                  <p>{text}</p>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/images/ai-team/${img}.webp`} alt={`AI employee for ${job.toLowerCase()}`} width={600} height={600} loading="lazy" decoding="async" />
                </Link>
              ))}
              <Link className={`${a.who} ${a.own}`} href="/services/custom-ai-agents">
                <h3>Yours</h3>
                <p>Need someone else? Tell us the job. We build them.</p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={AI_AGENTS_HERO_POSTER} alt="Your own custom AI employee" loading="lazy" decoding="async" />
              </Link>
            </div>
            <p className={a.also}><Link href="/ai-agents/seo">SEO agent</Link><Link href="/services/ai-appointment-booker">Appointment agent</Link><Link href="/services/ai-compliance-auditor">Compliance agent</Link><Link href="/services/ai-real-estate-agent">Property agent</Link><Link href="/services/ai-staff">See all AI staff</Link></p>
          </div>
        </section>

        <section className={s.section} id="industries" data-testid="section-ai-industries">
          <div className={s.wrap}>
            <div className={s.pair}>
              <h2 className={a.big}>AI built for every industry.</h2>
              <div>
                <p className={s.lead}>Not one robot for everyone. {industries.length} complete systems, each built for how that business really works. Pick yours.</p>
                <Link className={s.btn} href="/ai">See all AI systems</Link>
              </div>
            </div>
            <IndustryPicker items={industries} />
          </div>
        </section>

        <section className={`${s.section} ${s.dark} ${a.night}`} data-testid="section-tom">
          <div className={s.wrap}>
            <div className={a.tom}>
              <div>
                <h2 className={a.big}>Meet Tom.<br /> One call and it’s done.</h2>
                <ul>
                  <li>Calls every new lead in seconds</li>
                  <li>Sends the quote while they are still talking</li>
                  <li>Follows up seven times, always politely</li>
                  <li>Speaks English, Maltese and Italian</li>
                  <li>Calls you at 8 with last night’s news</li>
                </ul>
                <Link className={s.btn} href="/voice-ai-worker">Hear Tom answer</Link>
              </div>
              <div className={a.tomArt}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/media/hero/oarc-operator-campaign-still.jpg" alt="Tom, the OARC Voice AI Worker" width={1024} height={1024} loading="lazy" decoding="async" />
                <div className={a.call}>
                  <b>22:41. A German guest wants a table for four.</b>
                  <span><i>22:41:08</i>Table booked</span>
                  <span><i>22:41:09</i>Confirmation sent, in German</span>
                  <span><i>22:41:15</i>Note left for the owner</span>
                </div>
              </div>
            </div>
            <div className={a.shift}>
              {shift.map(([time, what, done]) => (<div key={time}><b>{time}</b><p>{what}</p><p>{done}</p></div>))}
            </div>
          </div>
        </section>

        <section className={`${s.section} ${a.plain}`} data-testid="section-voice-suite">
          <div className={s.wrap}>
            <div className={s.pair}>
              <h2 className={a.big}>One phone. Six specialists.</h2>
              <p className={s.lead}>Every call goes to someone who does only that job, and does it better than anyone.</p>
            </div>
            <div className={a.lines}>
              {phone.map(([href, name, text]) => (<Link href={href} key={name}><b>{name}</b><span>{text}</span><i aria-hidden="true">→</i></Link>))}
            </div>
          </div>
        </section>

        <section className={a.born} data-testid="section-intelligence-showcase">
          <IntelligenceShowcase />
        </section>

        <section className={`${s.section} ${s.sage}`}>
          <div className={`${s.wrap} ${a.split}`}>
            <div>
              <h2 className={a.big}>Hire once.<br /> Answer everywhere.</h2>
              <dl>{channels.map(([c, text]) => (<div key={c}><dt>{c}</dt><dd>{text}</dd></div>))}</dl>
            </div>
            <div className={a.rule}>
              <h3>Train it like a new hire. Just talk to it.</h3>
              <p className={a.out}>If someone asks for a refund under €50 and it’s their first, approve it. Anything else, call me.</p>
              <p className={a.in}>Got it. Same rule now on phone, WhatsApp, email and social.</p>
              <p className={a.out}>We’re closed on the 15th for a private event.</p>
              <p className={a.in}>Done. Calendar updated, 3 bookings moved, guests told.</p>
            </div>
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <h2 className={`${a.big} ${s.head}`}>It does the work. You stay the boss.</h2>
            <div className={a.boss}>{control.map(([h, p]) => (<div key={h}><h3>{h}</h3><p>{p}</p></div>))}</div>
          </div>
        </section>

        <section className={`${s.section} ${a.sky}`}>
          <div className={s.wrap}>
            <div className={s.pair}>
              <h2 className={`${a.big} ${a.mid}`}>Need something bigger?<br /> We build that too.</h2>
              <p className={s.lead}>Apps, AI tools, websites and whole systems, designed and built by our own team.</p>
            </div>
            <div className={a.tags}>{custom.map(([name, slug]) => (<Link href={`/services/${slug}`} key={slug}>{name}</Link>))}</div>
          </div>
        </section>

        <section className={s.section} data-testid="section-ai-agents-business-case">
          <div className={`${s.wrap} ${s.faq}`}>
            <div>
              <h2 className={s.h2} data-speakable>Why Malta businesses are switching to AI employees</h2>
              <p className={`${s.lead} ${s.narrow}`}>Good people are hard to find in Malta, and nobody can be on the phone, on WhatsApp and at the till at once. AI employees take the repeat work, so your people do the work only people can do.</p>
            </div>
            <div>{aiAgentsFAQs.map((x) => (<details key={x.question}><summary>{x.question}</summary><p>{x.answer}</p></details>))}</div>
          </div>
        </section>

        <section className={`${s.section} ${s.dark} ${a.night} ${s.end}`}>
          <div className={s.wrap}>
            <h2 className={a.big}>Your first month is free.</h2>
            <p className={s.lead}>Limited-time offer. Send us your business name. We set up your first AI employee in 72 hours.</p>
            <div className={s.btns}>
              <a className={s.btn} href={FREE} target="_blank" rel="noopener noreferrer" data-testid="button-final-cta"><SiWhatsapp aria-hidden="true" /> Claim your free month</a>
              <a className={`${s.btn} ${s.ghost}`} href={bookingUrl("ai-agents")} target="_blank" rel="noopener noreferrer">Book a call</a>
            </div>
          </div>
        </section>

        <div className={`${s.wrap} ${s.links}`} data-testid="ai-agents-entity-block">
          <p data-speakable>OARC Digital is a Birkirkara AI workforce studio for Malta businesses that need agents for sales, support, booking, and ops—plus Voice AI Worker on the phone—built by the same team that runs creative and automation.</p>
          <div>
            {pages.map(([href, name]) => (<Link href={href} key={href}>{name}</Link>))}
            {towns.map(([slug, name]) => (<Link href={`/malta/${slug}`} key={slug}>{name}</Link>))}
          </div>
        </div>
      </main>
      <LanguageSwitch current="en" path="/ai-agents" />
      <Footer hideGetInTouch />
    </>
  );
}
