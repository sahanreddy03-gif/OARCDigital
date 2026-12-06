import Link from "next/link";
import { SiWhatsapp } from "react-icons/si";
import MinimalNav from "@/components/MinimalNav";
import Footer from "@/components/Footer";
import AiAgentsSchema from "@/components/studio/AiAgentsSchema";
import s from "@/components/studio/studio.module.css";
import { AI_SYSTEMS } from "@/lib/ai-systems";
import { AI_AGENTS_HERO_POSTER, AI_AGENTS_HERO_VIDEO } from "@/lib/media/aiAgentsHeroVideo";
import { NAP } from "@/lib/seo/nap";
import { bookingUrl } from "@/lib/utm";

// The AI agents pages have their own WhatsApp line.
const WA = `https://wa.me/${NAP.whatsappAgentNumber}?text=${encodeURIComponent("Hi OARC Digital, I'm interested in your AI agents")}`;

const SHORT: Record<string, [string, string]> = {
  "real-estate": ["Real estate", "Agencies and property managers"],
  "law-firms": ["Law firms", "Advocates, notaries, corporate"],
  clinics: ["Clinics", "GPs, dentists and specialists"],
  hotels: ["Hotels", "Hotels and guesthouses"],
  restaurants: ["Restaurants", "Restaurants, cafés and bars"],
  supermarkets: ["Supermarkets", "Supermarkets, malls and retail"],
  tourism: ["Tourism", "Tours, boats and activities"],
  education: ["Schools", "Schools, colleges and tuition"],
  "igaming-operators": ["iGaming operators", "Online casinos and sportsbooks"],
  "igaming-suppliers": ["iGaming suppliers", "Platforms and studios"],
  "igaming-affiliates": ["iGaming affiliates", "Review sites and media"],
  "business-admin": ["Any business", "Invoices, bills and files"],
};
// A new industry in AI_SYSTEMS shows here by itself. Casinos is its own page, so it is added by hand.
const industries = AI_SYSTEMS.map((c) => ({ slug: c.slug, name: SHORT[c.slug]?.[0] ?? c.hub.title, line: SHORT[c.slug]?.[1] ?? c.hub.gain }));
industries.splice(industries.findIndex((x) => x.slug === "restaurants") + 1, 0, { slug: "casinos", name: "Casinos", line: "Casino, hotel and poker room" });

const phone = [
  { href: "/services/ai-restaurant-voice-host", name: "Host", text: "Answers your restaurant’s phone and books the table.", who: "Restaurants" },
  { href: "/services/ai-voice-receptionist", name: "Front", text: "Your reception. Picks up, helps and takes the message.", who: "Any business" },
  { href: "/services/ai-voice-csr", name: "Line", text: "Customer service that answers the phone.", who: "Support teams" },
  { href: "/services/ai-voice-dispatcher", name: "Route", text: "Takes the job and sends it to the right person.", who: "Field teams" },
  { href: "/services/ai-voice-sales", name: "Close", text: "Talks to buyers and follows up.", who: "Sales teams" },
  { href: "/services/ai-voice-follow-up", name: "Return", text: "Calls back to confirm, remind or check in.", who: "Bookings" },
];

const staff = [
  { slug: "ai-sdr-agent", name: "Sales rep", text: "Replies to every lead and books the meeting." },
  { slug: "ai-support-specialist", name: "Support", text: "Answers calls, chat and WhatsApp, day and night." },
  { slug: "ai-appointment-booker", name: "Booker", text: "Fills your calendar and sends reminders." },
  { slug: "ai-admin-agent", name: "Admin", text: "Handles forms, emails and data entry." },
  { slug: "ai-data-analyst", name: "Analyst", text: "Turns your numbers into a weekly report." },
  { slug: "ai-compliance-auditor", name: "Compliance", text: "Checks documents against your rules." },
  { slug: "ai-real-estate-agent", name: "Property", text: "Answers buyers and books viewings." },
  { slug: "content-marketing", name: "Content", text: "Plans and drafts posts and emails." },
  { slug: "custom-ai-agents", name: "Custom", text: "Need something else? We build it for you." },
];

const aiAgentsFAQs = [
  { question: "What is an AI agent and how is it different from a chatbot?", answer: "An AI agent completes multi-step workflows—qualify a lead, book the meeting, update your CRM, follow up—without a human for the predictable steps. A chatbot answers single questions. OARC agents are trained on your tone and data with direct stack integrations." },
  { question: "Do you offer voice phone agents as well as chat?", answer: "Yes. OARC builds chat, WhatsApp, and Voice AI Worker phone agents so callers and chatters both get a next step instead of voicemail—especially useful for Malta hospitality, clinics, and service businesses." },
  { question: "Will it sound like a robot?", answer: "No. It is trained on your tone, phrases, menu or script. Most customers never ask—and when they do, it answers honestly. You approve everything before it goes live." },
  { question: "What if the agent doesn't know the answer?", answer: "It says so, takes a message, and hands the conversation to a human with full context—it never invents answers. That rule is not optional, and you set where and how it escalates." },
  { question: "Will this replace our staff?", answer: "It removes repetitive work and lets your team focus on higher-value tasks. The AI handles tier-1 volume—bookings, queries, follow-ups—so humans handle the cases that need real judgement." },
  { question: "Is my data safe?", answer: "Data remains yours, processed on EU-resident infrastructure under GDPR. We provide a data processing agreement and no data is used to train external models. For MGA/MFSA operators, additional documentation is available on request." },
  { question: "How quickly can you deploy?", answer: "Most standard AI employees are live in 14–21 days from signed scope. We handle integration, training and handover—you do not need to learn a new platform to start." },
  { question: "Which tools do you integrate?", answer: "CRMs (Salesforce, HubSpot), booking systems (Calendly, Cal.com), payment gateways (Stripe), email, Slack/Teams, WhatsApp Business, and most hospitality and booking platforms used by Malta operators." },
  { question: "Can creative and AI agents work together?", answer: "Yes. Creative drives demand; AI agents and Voice AI Worker catch and qualify it. One Birkirkara team owns the brief from asset to answer—see also /creative and /solutions." },
  { question: "Who builds OARC AI agents?", answer: "OARC Digital in Birkirkara builds and supports the agents—the same Malta team as creative and automation. Not an offshore chatbot reseller bolted onto a media retainer." },
  { question: "Who is OARC Digital and where are you based?", answer: "OARC Digital is a Birkirkara marketing and AI studio at Level 1, The Brewhouse, Central Business District. On Google Maps, OARC Digital shows a 5.0 rating from 6 Google reviews. Phone +356 7971 1799." },
  { question: "How do AI agents connect to automation and solutions?", answer: "Agents handle conversations; automation wires CRM and follow-up; solutions packages the revenue stack. Start at /ai-agents, then /services/automation and /solutions—plus /voice-ai-worker for phone coverage and /aeo/ai-agents-business-malta for Malta-specific answers." },
];

export default function PageContent() {
  return (
    <>
      <AiAgentsSchema />
      <MinimalNav theme="light" showMobileTrigger />
      <main className={`${s.page} ${s.mono}`}>
        <section className={`${s.wrap} ${s.aiHero}`}>
          <div>
            <h1 className={s.h1} data-speakable>AI agents Malta&nbsp;— employees that work when you cannot</h1>
            <p className={s.lead} data-speakable>They answer, book, sell and do the admin. Day and night. Trained on your business by our team in Malta.</p>
            <div className={s.btns}>
              <a className={s.btn} href={WA} target="_blank" rel="noopener noreferrer" data-testid="button-hero-cta"><SiWhatsapp aria-hidden="true" /> WhatsApp us</a>
              <a className={`${s.btn} ${s.ghost}`} href="#industries">Find your industry</a>
            </div>
          </div>
          <div className={s.photo}>
            <video autoPlay loop muted playsInline preload="metadata" poster={AI_AGENTS_HERO_POSTER} aria-hidden="true"><source src={AI_AGENTS_HERO_VIDEO} type="video/mp4" /></video>
          </div>
        </section>

        <section className={`${s.section} ${s.dark}`} id="industries" data-testid="section-ai-industries">
          <div className={s.wrap}>
            <div className={s.head}>
              <h2 className={s.h2}>AI built for your industry</h2>
              <p className={s.lead}>A complete system for how your business really works. Pick yours.</p>
            </div>
            <div className={s.ind}>
              {industries.map((x) => (
                <Link href={`/ai/${x.slug}`} key={x.slug} data-testid={`link-ai-industry-${x.slug}`}><span><b>{x.name}</b><small>{x.line}</small></span><i aria-hidden="true">→</i></Link>
              ))}
              <Link href="/ai"><span><b>See all AI systems</b><small>How it works, step by step</small></span><i aria-hidden="true">→</i></Link>
            </div>
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <div className={s.head}>
              <h2 className={s.h2}>Never miss a call</h2>
              <p className={s.lead}>Six AI workers for your phone. Choose the job.</p>
            </div>
            <div className={s.cards}>
              {phone.map((x) => (
                <Link className={s.cardA} href={x.href} key={x.name}><h3>{x.name}</h3><p>{x.text}<small>{x.who}</small></p></Link>
              ))}
            </div>
          </div>
        </section>

        <section className={`${s.section} ${s.dark}`}>
          <div className={`${s.wrap} ${s.tom}`}>
            <div>
              <h2 className={s.h2}>Meet Tom, your Voice AI Worker</h2>
              <p className={s.lead}>Tom answers the phone, helps customers and books them in. In English, Maltese and Italian.</p>
            </div>
            <Link className={s.btn} href="/voice-ai-worker">Hear Tom answer</Link>
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <div className={s.head}>
              <h2 className={s.h2}>Build your AI team</h2>
              <p className={s.lead}>Start with one. Add more when you see it working.</p>
            </div>
            <div className={s.cards}>
              {staff.map((x) => (
                <Link className={s.cardA} href={`/services/${x.slug}`} key={x.slug}><h3>{x.name}</h3><p>{x.text}</p></Link>
              ))}
            </div>
          </div>
        </section>

        <section className={`${s.section} ${s.tint}`}>
          <div className={s.wrap}>
            <h2 className={`${s.h2} ${s.head}`}>We set it up. You stay in charge.</h2>
            <div className={s.grid3}>
              <div className={s.point}><h3>We come to you</h3><p>We learn your prices, your rules and how you talk to customers.</p></div>
              <div className={s.point}><h3>We plug it in</h3><p>It connects to your phone, WhatsApp, calendar and customer list.</p></div>
              <div className={s.point}><h3>We look after it</h3><p>We check it and improve it. Anything it isn’t sure about goes to your team.</p></div>
            </div>
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <h2 className={s.h2} data-speakable>Why Malta businesses are switching to AI employees</h2>
            <p className={`${s.lead} ${s.narrow}`}>
              Nobody can work all night. AI employees handle the repeat work, such as sales replies, customer questions, bookings and invoice follow-up, so your people can do the work that needs a person. Every AI agent is built and looked after by <Link href="/" data-testid="link-home-context">OARC Digital</Link>, a digital and AI agency in Malta.
            </p>
          </div>
        </section>

        <section className={`${s.section} ${s.flush}`}>
          <div className={`${s.wrap} ${s.faq}`}>
            <h2 className={s.h2}>Good questions</h2>
            <div>{aiAgentsFAQs.map((x) => (<details key={x.question}><summary>{x.question}</summary><p>{x.answer}</p></details>))}</div>
          </div>
        </section>

        <section className={`${s.section} ${s.dark} ${s.end}`}>
          <div className={s.wrap}>
            <h2 className={s.h2}>Get your first AI employee</h2>
            <p className={s.lead}>Tell us your business name. We’ll show you which job to hand over first.</p>
            <div className={s.btns}>
              <a className={s.btn} href={WA} target="_blank" rel="noopener noreferrer"><SiWhatsapp aria-hidden="true" /> WhatsApp us</a>
              <a className={`${s.btn} ${s.ghost}`} href={bookingUrl("ai-agents")} target="_blank" rel="noopener noreferrer">Book a call</a>
            </div>
          </div>
        </section>

        <div className={`${s.wrap} ${s.links}`}>
          <p data-speakable>OARC Digital is a Birkirkara AI workforce studio for Malta businesses that need agents for sales, support, booking, and ops—plus Voice AI Worker on the phone—built by the same team that runs creative and automation.</p>
          <div>
            <Link href="/">Home</Link>
            <Link href="/agent-economy">Agent economy</Link>
            <Link href="/creative">Creative</Link>
            <Link href="/solutions">Solutions</Link>
            <Link href="/services/ai-staff">AI staff</Link>
            <Link href="/services/automation">Automation</Link>
            <Link href="/services/seo-services">SEO</Link>
            <Link href="/h360">H360</Link>
            <Link href="/malta">Malta</Link>
            <Link href="/malta/valletta">Valletta</Link>
            <Link href="/malta/sliema">Sliema</Link>
            <Link href="/malta/st-julians">St Julian’s</Link>
            <Link href="/malta/mosta">Mosta</Link>
            <Link href="/malta/birkirkara">Birkirkara</Link>
            <Link href="/malta/qormi">Qormi</Link>
            <Link href="/malta/hamrun">Ħamrun</Link>
            <Link href="/malta/naxxar">Naxxar</Link>
          </div>
        </div>
      </main>
      <Footer hideGetInTouch />
    </>
  );
}
