"use client";

import { useState, useRef } from 'react';
import Link from "next/link";
import { m, useInView, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { AnimatedGridBackground } from '@/components/ui/animated-grid-background';
import FAQSection, { FAQItem } from '@/components/FAQSection';
import Footer from '@/components/Footer';
import MinimalNav from '@/components/MinimalNav';
import QuickLeadModal from '@/components/QuickLeadModal';
import { NAP } from "@/lib/seo/nap";
import ApprovedQuotes from "@/components/ApprovedQuotes";
import { solutionsQuotes } from "@/lib/reviews/approvedQuotes";
import { 
  ArrowRight, Check, Zap, Users, BarChart3, 
  Calendar, Bot, Workflow, Settings, ChevronRight,
  MessageSquare, FileText, Code, Database, Cloud, Cpu,
  Layers, GitBranch, Shield, Rocket, Target, Sparkles,
  Building2, CreditCard, Package, Phone
} from 'lucide-react';
import s from '../automation/pillar.module.css';
import { SiWhatsapp, SiReact, SiNodedotjs, SiPython, SiPostgresql, SiDocker, SiAmazon } from 'react-icons/si';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const solutionPillars = [
  {
    id: 'automation',
    icon: Workflow,
    title: 'Business Automation',
    subtitle: 'Eliminate Manual Work',
    color: '#c4ff4d',
    description: 'Transform repetitive tasks into seamless automated workflows. Your tools work together while you focus on growth.',
    features: [
      'CRM & Sales Pipeline Automation',
      'Client Onboarding Workflows', 
      'Invoice & Payment Processing',
      'Project Management Integration',
      'Content Generation Pipelines'
    ],
    metrics: { value: '20+', label: 'Hours Saved Weekly' }
  },
  {
    id: 'software',
    icon: Code,
    title: 'Custom Software',
    subtitle: 'Built For Your Business',
    color: '#8b5cf6',
    description: 'Purpose-built applications that solve your unique challenges. From MVPs to enterprise platforms.',
    features: [
      'Web & Mobile Applications',
      'SaaS Products & Platforms',
      'API Development & Integration',
      'Database Architecture',
      'Cloud Infrastructure'
    ],
    metrics: { value: '6-8', label: 'Weeks to Launch' }
  }
];

const automationServices = [
  {
    icon: Users,
    title: "CRM Management",
    description: "Every lead status, meeting note, and follow-up task gets logged automatically."
  },
  {
    icon: Calendar,
    title: "Client Onboarding",
    description: "Contracts and kick-off meetings happen automatically when clients sign."
  },
  {
    icon: Package,
    title: "Project Management",
    description: "Your project tools talk to each other, work flows naturally."
  },
  {
    icon: CreditCard,
    title: "Invoice Management",
    description: "Turn completed work into paid invoices automatically."
  },
];

const softwareServices = [
  {
    icon: Layers,
    title: "Web Applications",
    description: "Full-stack web apps with React, Node.js, and modern frameworks."
  },
  {
    icon: Cpu,
    title: "SaaS Platforms",
    description: "Multi-tenant solutions with subscriptions, analytics, and scaling."
  },
  {
    icon: Database,
    title: "API Development",
    description: "RESTful and GraphQL APIs that connect your entire ecosystem."
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    description: "AWS, Docker, Kubernetes - built for scale and reliability."
  },
];

const techStack = [
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
  { name: 'Python', icon: SiPython, color: '#3776AB' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
  { name: 'Docker', icon: SiDocker, color: '#2496ED' },
  { name: 'AWS', icon: SiAmazon, color: '#FF9900' },
];

const processPhases = [
  {
    phase: "01",
    title: "Discovery",
    duration: "Week 1",
    description: "We map your business processes, pain points, and goals in full. Every workflow documented.",
    color: "#c4ff4d"
  },
  {
    phase: "02",
    title: "Design",
    duration: "Week 2",
    description: "Architecture planning, workflow mapping, and solution design with your team.",
    color: "#8b5cf6"
  },
  {
    phase: "03",
    title: "Develop",
    duration: "Weeks 3-8",
    description: "Agile sprints with weekly demos. You see progress and provide feedback continuously.",
    color: "#14b8a6"
  },
  {
    phase: "04",
    title: "Deploy & Scale",
    duration: "Ongoing",
    description: "Launch, monitor, optimize. Dedicated support and continuous improvements.",
    color: "#f97316"
  }
];


const faqItems: FAQItem[] = [
  {
    question: "What business automation solutions does OARC offer in Malta?",
    answer: "OARC combines creative, AI agents, Voice AI Worker, and workflow automation so Malta businesses capture more demand and run fewer manual loops under one Birkirkara team."
  },
  {
    question: "Do you only do automation, or can you build custom software too?",
    answer: "We do both—and often together. Many clients start with automation to solve immediate operational pain, then expand into custom software for unique advantages. One team means fewer integration gaps."
  },
  {
    question: "Where should I start: AI, creative, or SEO?",
    answer: "Start where money leaks: missed calls (Voice AI Worker), weak brand (Creative), invisible search (SEO), or manual follow-up (automation / AI agents). OARC sequences from that leak on the first call."
  },
  {
    question: "What types of businesses in Malta do you work with?",
    answer: "Hospitality, iGaming and fintech, healthcare and clinics, professional services, retail, and high-growth SaaS. Solutions are customised for each industry's workflows."
  },
  {
    question: "How long does a typical project take?",
    answer: "Single workflow automations often ship in 1–2 weeks. Marketing-automation suites typically take 4–8 weeks. Custom software MVPs are scoped per engagement."
  },
  {
    question: "Will the automation work with my existing tools?",
    answer: "Yes. We work with HubSpot, Salesforce, Pipedrive, Zoho, Monday, Airtable, Notion, Stripe, WhatsApp Business API, Meta, Google, and systems with a REST or webhook API."
  },
  {
    question: "What makes OARC different from other agencies?",
    answer: "We are based in Birkirkara and combine creative, AI agents, voice, and automation under one roof—focused on revenue-driving systems, not slide theatre. We maintain what we build."
  },
  {
    question: "Who is OARC Digital?",
    answer: "OARC Digital is Malta's AI-native creative and automation agency at The Brewhouse, Birkirkara CBD. Phone +356 7971 1799. Same team for creative, AI workforce, and solutions."
  },
];


export default function PageContent() {
  const [showModal, setShowModal] = useState(false);
  const [modalSource, setModalSource] = useState('Solutions Page');
  const [activePillar, setActivePillar] = useState<string | null>(null);
  const [activePhase, setActivePhase] = useState(0);
  
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  const openModal = (source: string) => {
    setModalSource(source);
    setShowModal(true);
  };

  return (
    <>
      <>
<script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Business Automation Services Malta",
          "provider": {"@type": "Organization", "name": "OARC Digital", "url": "https://oarcdigital.com"},
          "description": "Complete business automation for Malta businesses. Workflow automation, CRM integration, API connections, lead generation funnels, email marketing sequences, and custom software development.",
          "serviceType": "Business Automation",
          "areaServed": [{"@type": "Country", "name": "Malta"}, {"@type": "Place", "name": "Europe"}],
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Automation Services",
            "itemListElement": [
              {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Workflow Automation", "description": "Automate repetitive business processes and connect your tools."}},
              {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "CRM & Pipeline Automation", "description": "Set up and automate your sales pipeline with HubSpot, Pipedrive, or custom CRM."}},
              {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Lead Generation Funnels", "description": "Automated lead capture, qualification, and nurturing funnels."}},
              {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Email Marketing Sequences", "description": "Automated email campaigns, drip sequences, and re-engagement flows."}},
              {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Custom Software Development", "description": "Bespoke web applications, dashboards, and internal tools built for your business."}}
            ]
          },
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "OARC Digital - Business Automation",
          "description": "Malta's premier business automation partner. Workflow automation, CRM, and custom software development.",
          "url": "https://oarcdigital.com/automation",
          "telephone": NAP.phoneE164,
          "email": NAP.email,
          "address": {"@type": "PostalAddress", "streetAddress": NAP.streetAddress, "addressLocality": NAP.addressLocality, "addressRegion": NAP.addressRegion, "postalCode": NAP.postalCode, "addressCountry": NAP.addressCountry},
          "geo": {"@type": "GeoCoordinates", "latitude": NAP.geo.lat, "longitude": NAP.geo.lng},
          "areaServed": [{"@type": "Country", "name": "Malta"}],
          "priceRange": "€€€"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://oarcdigital.com/"},
            {"@type": "ListItem", "position": 2, "name": "Business Automation", "item": "https://oarcdigital.com/automation"}
          ]
        })}</script>
</>

      <MinimalNav theme="dark" showMobileTrigger />

      <main className={`${s.page} ${s.sand}`}>
        
        {/* ========== HERO SECTION - Premium Dark with Grid ========== */}
        <section ref={heroRef} className={s.hero}>
          <AnimatedGridBackground 
            intensity="medium" 
            showScanLine={true} 
            showParticles={true}
            showConcentricRings={true}
            showDiagonalGrid={false}
          />

          <div className={s.heroIn}>
            <m.div
              
            >
              {/* Eyebrow */}
              <m.div
                className={s.pill}
              >
                <Sparkles />
                <span>Automation + Software Development</span>
              </m.div>

              <h1 
                className={s.h1}
                data-testid="text-hero-headline"
              >
                Business solutions Malta —<br />
                <span className={s.hi}>creative, AI staff,</span><br />
                and systems that run.
              </h1>
              
              <p 
                className={s.lede}
              >
                We automate your operations AND build custom software to solve your unique challenges.
                Stop juggling vendors — get one partner for your entire digital strategy.
              </p>

              {/* Dual CTA */}
              <div className={s.ctas}>
                <a
                  href={`https://wa.me/${NAP.whatsappNumber}?text=Hi%20OARC%2C%20I%27d%20like%20to%20explore%20solutions%20for%20my%20business`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="lg"
                    className={s.btn}
                    data-testid="button-hero-whatsapp"
                  >
                    <SiWhatsapp className="w-5 h-5" />
                    Chat With Us
                  </Button>
                </a>
                <a href={`tel:${NAP.phoneE164}`}>
                  <Button
                    size="lg"
                    variant="outline"
                    className={s.btn2}
                    data-testid="button-hero-call"
                  >
                    <Phone className="w-5 h-5" />
                    {NAP.phoneDisplay}
                  </Button>
                </a>
              </div>
            </m.div>

            {/* Two Pillars Visual */}
            <div className={s.pillars}>
              {solutionPillars.map((pillar, index) => (
                <m.div
                  key={pillar.id}
                >
                  <div
                    className={s.pillar}
                    onClick={() => setActivePillar(activePillar === pillar.id ? null : pillar.id)}
                  >
                    <div 
                      className={s.tile}
                    >
                      <pillar.icon />
                    </div>
                    
                    <h3>{pillar.title}</h3>
                    <p className={s.sub}>{pillar.subtitle}</p>
                    <p>{pillar.description}</p>
                    
                    <AnimatePresence>
                      {activePillar === pillar.id && (
                        <m.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className={s.more}
                        >
                          <ul>
                            {pillar.features.map((feature, i) => (
                              <m.li 
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                              >
                                <Check />
                                {feature}
                              </m.li>
                            ))}
                          </ul>
                        </m.div>
                      )}
                    </AnimatePresence>

                    <div className={s.metric}>
                      <div>
                        <span className={s.big}>{pillar.metrics.value}</span>
                        <span>{pillar.metrics.label}</span>
                      </div>
                      <ChevronRight className={`${s.chev} ${activePillar === pillar.id ? s.open : ''}`} />
                    </div>
                  </div>
                </m.div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== TECH STACK MARQUEE ========== */}
        <section className={s.strip}>
          <div className="flex animate-marquee">
            {[...techStack, ...techStack, ...techStack].map((tech, i) => (
              <div key={i} className={s.tech}>
                <tech.icon />
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ========== AUTOMATION SERVICES GRID ========== */}
        <section className={s.sec}>
          <div className={s.in}>
            <m.div
              className={s.head}
            >
              <div className={s.pill}>
                <Workflow />
                <span>Automation Services</span>
              </div>
              <h2 className={s.h2}>
                Automate Your Operations
              </h2>
              <p className={s.p}>
                Your tools working together. Manual tasks eliminated. More time for what matters.
              </p>
              <p className={s.p}>
                Automation and custom software are built by the AI and tech team at our <Link href="/" data-testid="link-home-context">digital and AI agency in Malta</Link>.
              </p>
            </m.div>

            <div className={s.grid4}>
              {automationServices.map((service, i) => (
                <m.div
                  key={i}
                >
                  <div className={s.card}>
                    <div className={s.tile}>
                      <service.icon />
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                </m.div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== SOFTWARE SERVICES GRID ========== */}
        <section className={`${s.sec} ${s.tint}`}>
          <div className={s.in}>
            <m.div
              className={s.head}
            >
              <div className={s.pill}>
                <Code />
                <span>Software Development</span>
              </div>
              <h2 className={s.h2}>
                Custom Software That Scales
              </h2>
              <p className={s.p}>
                Purpose-built applications for your unique challenges. From idea to production.
              </p>
            </m.div>

            <div className={s.grid4}>
              {softwareServices.map((service, i) => (
                <m.div
                  key={i}
                >
                  <div className={s.card}>
                    <div className={s.tile}>
                      <service.icon />
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                </m.div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== INTERACTIVE PROCESS TIMELINE ========== */}
        <section className={`${s.sec} ${s.dark}`}>
          <AnimatedGridBackground 
            intensity="subtle" 
            showScanLine={false} 
            showParticles={true}
            showConcentricRings={false}
            showDiagonalGrid={false}
          />
          
          <div className={s.in}>
            <m.div
              className={s.head}
            >
              <h2 className={s.h2}>
                Our Process
              </h2>
              <p className={s.p}>
                From discovery to deployment - transparent, iterative, collaborative.
              </p>
            </m.div>

            {/* Desktop Timeline */}
            <div className="hidden lg:block">
              <div className={s.steps}>
                {processPhases.map((phase, i) => (
                  <m.div
                    key={i}
                    className="flex-1"
                  >
                    <div
                      className={`${s.step} ${activePhase === i ? s.on : ''}`}
                      onClick={() => setActivePhase(i)}
                    >
                      <div 
                        className={s.num}
                      >
                        {phase.phase}
                      </div>
                      <h3>{phase.title}</h3>
                      <p className={s.when}>{phase.duration}</p>
                      <p className={s.what}>{phase.description}</p>
                    </div>
                  </m.div>
                ))}
              </div>
            </div>

            {/* Mobile Carousel */}
            <div className="lg:hidden">
              <div className={`${s.step} ${s.on}`}>
                <div 
                  className={s.num}
                >
                  {processPhases[activePhase].phase}
                </div>
                <h3>{processPhases[activePhase].title}</h3>
                <p className={s.when}>{processPhases[activePhase].duration}</p>
                <p className={s.what}>{processPhases[activePhase].description}</p>
                
                <div className={s.dots}>
                  {processPhases.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActivePhase(i)}
                      className={activePhase === i ? s.dotOn : ''}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========== COMBINED VALUE PROP ========== */}
        <section className={s.sec}>
          <div className={s.in}>
            <m.div
            >
              <div className={`${s.both} ${s.rise}`}>
                
                <div>
                  <div className={s.pair}>
                    <div className={s.tile}>
                      <Workflow />
                    </div>
                    <span>+</span>
                    <div className={s.tile}>
                      <Code />
                    </div>
                  </div>
                  
                  <h3>
                    Why Choose Both?
                  </h3>
                  <p>
                    Most businesses need automation <span className={s.mark}>AND</span> custom software.
                    Having one team handle both means faster delivery, fewer handoff gaps,
                    and a partner who understands your entire digital ecosystem.
                  </p>
                  
                  <div className={s.nums}>
                    <div>
                      <div>1</div>
                      <p>Team, Complete Stack</p>
                    </div>
                    <div>
                      <div>50%</div>
                      <p>Faster Integration</p>
                    </div>
                    <div>
                      <div>∞</div>
                      <p>Scalability</p>
                    </div>
                  </div>
                </div>
              </div>
            </m.div>
          </div>
        </section>

        {/* ========== REVENUE LEAKAGE PROSE — Where Revenue Disappears ========== */}
        <section className={s.sec} data-testid="section-solutions-prose">
          <div className={s.in}>
            <m.div className={s.prose}>
              <h2 className={s.h2} data-speakable>
                Where Revenue Disappears in a Malta Business
              </h2>

              <div className={s.text}>
                <div>
                  <p className={s.point}>Most Malta businesses do not have a growth problem.</p>
                  <p>
                    They have a compounding inefficiency problem that looks like a growth problem from the inside.
                  </p>
                  <p>
                    The symptoms are familiar: the sales pipeline is inconsistent, the team is stretched, and nobody can give you a clear number on which activity is actually generating revenue versus which is generating busy-ness.
                  </p>
                </div>

                <div>
                  <p className={s.point}>The pattern shows up across every sector.</p>
                  <p>
                    A hospitality operator cannot tell you which booking channel is profitable at the table-type level, so marketing spend goes to the channel that looks busiest rather than the one that fills the most covers.
                  </p>
                  <p>
                    A Malta-based financial advisory firm has qualified prospects sitting in the pipeline for three months because nobody has a structured follow-up process — the advisor meant to send that email but the week ran away.
                  </p>
                  <p>
                    A professional services practice spends two weeks on new client onboarding because it runs entirely through email threads where critical information gets buried and tasks fall through the gaps.
                  </p>
                </div>

                <div>
                  <p className={s.point}>The problem in each case is not effort.</p>
                  <p>
                    Everyone is working. The problem is that the business is running on disconnected systems — a CRM that nobody updates consistently, a booking platform that does not talk to the marketing stack, an inbox that doubles as a project management tool.
                  </p>
                  <p>
                    The gaps between those systems are where revenue disappears.
                  </p>
                  <p>
                    A lead that arrives at 11pm does not get a response until 9am the next morning, by which point they have already contacted two competitors.
                  </p>
                  <p>
                    An invoice sent with no automated follow-up sits unpaid for 45 days.
                  </p>
                  <p>
                    A customer asks a question on WhatsApp, gets no response, and leaves a review explaining why they chose someone else.
                  </p>
                </div>

                <div>
                  <p className={s.point}>The OARC solutions stack is designed around the specific topology of that gap.</p>
                  <p>
                    The AI workforce layer — AI SDR agent, AI support specialist, AI admin agent — closes the response-time and coverage gaps that the human team cannot fill because the human team is already at capacity.
                  </p>
                  <p>
                    The automation layer — revenue automation, marketing automation suite, funnel automation — wires the disconnected systems together so handoffs happen automatically rather than depending on someone remembering to update a field.
                  </p>
                  <p>
                    The intelligence layer — AI data analyst reporting daily in plain English — gives the owner or commercial director a reliable picture of what is actually working and what is not.
                  </p>
                </div>

                <div>
                  <p className={s.point}>This is not a technology transformation project.</p>
                  <p>
                    It is a revenue operations project.
                  </p>
                  <p>
                    The question we ask at the start of every engagement is not what technology do you want, but where is your revenue leaking? The answer to that question shapes the deployment roadmap, the order in which we build, and the metrics we measure against in the first 90 days.
                  </p>
                  <p>
                    <strong>For an iGaming operator,</strong> the answer is typically: player acquisition costs are rising because acquisition and CRM are managed by separate teams with separate tools and no shared attribution model.
                  </p>
                  <p>
                    <strong>For a Malta restaurant group,</strong> it is missed cover capacity during shoulder hours because reservation follow-up is manual.
                  </p>
                  <p>
                    <strong>For a law firm,</strong> it is partner time spent on client onboarding tasks that a well-designed automation could handle in minutes rather than hours.
                  </p>
                </div>

                <div>
                  <p className={s.point}>The deployment always starts with the highest-revenue-impact gap — whatever is leaking the most, gets fixed first.</p>
                  <p>
                    That is why most OARC clients see measurable improvement within 30 days of going live, and why the improvements compound as the engagement matures: each layer we add closes a new gap and connects to the layers already running.
                  </p>
                </div>
              </div>
            </m.div>
          </div>
        </section>

        <div className={s.quotes}>
          <ApprovedQuotes quotes={solutionsQuotes} />
        </div>

        {/* ========== 90 / 180 / 360 DAY REVENUE ROADMAP ========== */}
        <section className={`${s.sec} ${s.dark}`} data-testid="section-solutions-roadmap">
          <div className={s.in}>
            <m.div
              className={`${s.head} ${s.plain}`}
            >
              <h2 className={s.h2} data-speakable>
                What Results Look Like at 90, 180, and 360 Days
              </h2>
              <p className={s.p} data-speakable>
                Most Malta businesses arrive with the same problem: manual tasks consuming the team, leads
                falling through gaps in the follow-up process, and no clear view of which activities are
                generating revenue. The OARC solutions stack addresses each layer in sequence — so results
                compound as the engagement matures rather than flattening after the first sprint.
              </p>
            </m.div>

            <div className={s.road}>
              {[
                {
                  period: "Day 1–90",
                  period_no: "90",
                  headline: "Foundation and Quick Wins",
                  problem: "The business problem",
                  problemDesc: "Leads fall through gaps between marketing and sales. The inbox is overloaded. Nobody knows which channel is generating real pipeline versus vanity clicks.",
                  solution: "What we deploy",
                  solutionDesc: "AI SDR agent for lead qualification and first contact. AI admin agent to triage the inbox and chase outstanding tasks. A revenue tracking dashboard connected to your CRM and ad accounts from day one.",
                  outcome: "Measurable by day 90",
                  outcomeDesc: "Lead response time drops from hours to under 2 minutes. Between 15 and 20 qualified sales conversations handled weekly without adding headcount. A clear picture of which campaigns are driving real pipeline rather than traffic.",
                },
                {
                  period: "Day 90–180",
                  period_no: "180",
                  headline: "Compounding Systems",
                  problem: "The next layer",
                  problemDesc: "The early wins are holding but growth is still tied to individuals — customer support, bookings and follow-up all depend on someone picking up the phone or opening the inbox.",
                  solution: "What we layer in",
                  solutionDesc: "AI support specialist handling tier-1 customer queries on WhatsApp and email. Automated booking and reminder sequences for appointment-based businesses. Multi-step follow-up flows for leads that went cold after first contact.",
                  outcome: "Measurable by day 180",
                  outcomeDesc: "Support volume handled without human input reaches 70 to 80 percent. Booking no-shows reduce by half with automated reminders. The sales pipeline is consistently fed without manual outreach from your team each morning.",
                },
                {
                  period: "Day 180–360",
                  period_no: "360",
                  headline: "Full Revenue Operations",
                  problem: "The strategic shift",
                  problemDesc: "The business has working systems but growth is capped because strategy and execution are still handled by the same small team — there is no leverage without proportional headcount.",
                  solution: "What the full stack delivers",
                  solutionDesc: "Marketing automation suite running multi-channel campaigns across email, SMS and WhatsApp. Funnel automation from first click through to second purchase. AI data analyst reporting weekly on the revenue levers that matter most.",
                  outcome: "Measurable at year one",
                  outcomeDesc: "Businesses running the full OARC revenue stack typically see a 40 to 60 percent reduction in cost per acquired customer and three to five times the qualified lead volume they had at day one — without proportional increases in headcount or spend.",
                },
              ].map((phase, idx) => (
                <m.div
                  key={phase.period}
                >
                  <div className={s.phase}>
                    <div>
                      <div className={s.num} aria-hidden="true">
                        {phase.period_no}
                      </div>
                      <span className={s.period}>
                        {phase.period}
                      </span>
                      <h3>{phase.headline}</h3>
                    </div>
                    <div>
                      <p className={s.lab}>{phase.problem}</p>
                      <p>{phase.problemDesc}</p>
                    </div>
                    <div>
                      <p className={s.lab}>{phase.solution}</p>
                      <p>{phase.solutionDesc}</p>
                    </div>
                    <div className={s.out}>
                      <p className={s.lab}>{phase.outcome}</p>
                      <p>{phase.outcomeDesc}</p>
                    </div>
                  </div>
                </m.div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== EXPLORE THE STACK — 10 SPOKES + IMAGE GRID ========== */}
        <section className={`${s.sec} ${s.tint}`} data-testid="section-solutions-spokes">
          <div className={s.in}>
            <m.div
              className={`${s.head} ${s.plain}`}
            >
              <h2 className={s.h2}>
                Explore the Revenue & Automation Stack
              </h2>
              <p className={s.p}>
                Ten focused services make up the OARC revenue stack for Malta SMBs and EU operators.
                Each one ships standalone, and they compound when run together — your AI workforce, your
                marketing engine, and your funnel, on one balance sheet.
              </p>
            </m.div>

            {/* Image grid — hero + 4 supporting from the registry */}
            <div className={s.mosaic} data-testid="grid-solutions-images">
              <picture>
                <source srcSet="/images/registry/ai-product-solutions-malta-revenue-stack.avif" type="image/avif" />
                <source srcSet="/images/registry/ai-product-solutions-malta-revenue-stack.webp" type="image/webp" />
                <img
                  src="/images/registry/ai-product-solutions-malta-revenue-stack.jpg"
                  alt="OARC Digital Malta revenue stack — AI product solutions across sales, support and ops"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <picture>
                <source srcSet="/images/registry/workflow-automations-malta-revenue-operations.avif" type="image/avif" />
                <source srcSet="/images/registry/workflow-automations-malta-revenue-operations.webp" type="image/webp" />
                <img
                  src="/images/registry/workflow-automations-malta-revenue-operations.jpg"
                  alt="Workflow automation map — revenue operations for Malta SMBs"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <picture>
                <source srcSet="/images/registry/operations-360-from-chaos-to-control-malta.avif" type="image/avif" />
                <source srcSet="/images/registry/operations-360-from-chaos-to-control-malta.webp" type="image/webp" />
                <img
                  src="/images/registry/operations-360-from-chaos-to-control-malta.jpg"
                  alt="Operations 360 — from chaos to control framework for Malta operators"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <picture>
                <source srcSet="/images/registry/operations-360-time-money-savings-framework.avif" type="image/avif" />
                <source srcSet="/images/registry/operations-360-time-money-savings-framework.webp" type="image/webp" />
                <img
                  src="/images/registry/operations-360-time-money-savings-framework.jpg"
                  alt="Hours and Euros recovered every month across business functions"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <picture>
                <source srcSet="/images/registry/ai-agent-multichannel-orchestration.avif" type="image/avif" />
                <source srcSet="/images/registry/ai-agent-multichannel-orchestration.webp" type="image/webp" />
                <img
                  src="/images/registry/ai-agent-multichannel-orchestration.jpg"
                  alt="AI agent orchestrating WhatsApp, email and web chat from one inbox"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>

            {/* 10 spoke cards */}
            <div className={s.spokes} data-testid="grid-solutions-spokes">
              {[
                { slug: "hire-ai-employees", title: "Hire AI Employees", desc: "Bring on a full AI workforce — sales, support, ops and admin — billed per role, not per hour." },
                { slug: "ai-consulting", title: "AI Consulting", desc: "Roadmap your AI rollout: opportunity audit, build-vs-buy calls, and a 90-day deployment plan." },
                { slug: "ai-sdr-agent", title: "AI SDR Agent", desc: "Always-on outbound and inbound qualification — calls booked into your calendar overnight." },
                { slug: "ai-support-specialist", title: "AI Support Specialist", desc: "Handle 80%+ of tier-1 customer queries on WhatsApp, email and chat with full handover to humans." },
                { slug: "ai-appointment-booker", title: "AI Appointment Booker", desc: "Conversational booker for clinics, salons, restaurants and service businesses across Malta." },
                { slug: "ai-data-analyst", title: "AI Data Analyst", desc: "Daily and weekly answers from your CRM, ads and finance data — written in plain English." },
                { slug: "ai-admin-agent", title: "AI Admin Agent", desc: "Inboxes triaged, invoices chased, calendars defended — your back office on autopilot." },
                { slug: "revenue-automation", title: "Revenue Automation", desc: "Pipeline plumbing: lead capture, routing, scoring, follow-up and reporting wired together." },
                { slug: "marketing-automation-suite", title: "Marketing Automation Suite", desc: "Email, SMS, WhatsApp and ad-platform sync — one stack, one source of truth." },
                { slug: "funnel-automation", title: "Funnel Automation", desc: "Build and instrument the funnel from first click to second purchase, then keep tuning it." },
              ].map((spoke) => (
                <Link
                  key={spoke.slug}
                  href={`/services/${spoke.slug}`}
                  data-testid={`link-solutions-spoke-${spoke.slug}`}
                  className="block"
                >
                  <div className={s.spoke}>
                    <h3>
                      <span>{spoke.title}</span>
                      <ArrowRight />
                    </h3>
                    <p>{spoke.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* ItemList JSON-LD — priority Malta locality hubs */}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Priority Malta markets for solutions",
            "description": "Locality hubs that pair with OARC creative, AI, and automation solutions.",
            "numberOfItems": 8,
            "itemListOrder": "https://schema.org/ItemListOrderAscending",
            "itemListElement": [
              ["valletta", "Valletta"],
              ["sliema", "Sliema"],
              ["st-julians", "St Julian's"],
              ["mosta", "Mosta"],
              ["birkirkara", "Birkirkara"],
              ["qormi", "Qormi"],
              ["hamrun", "Hamrun"],
              ["naxxar", "Naxxar"],
            ].map(([slug, name], i) => ({
              "@type": "ListItem",
              "position": i + 1,
              "url": `https://oarcdigital.com/malta/${slug}`,
              "name": `${name} digital services`,
            })),
          }) }} />
          {/* ItemList JSON-LD for the 10 revenue/automation services */}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "OARC Digital — Revenue & Automation Stack",
            "description": "Ten revenue and automation services that compose the OARC Digital solutions pillar for Malta and EU operators.",
            "numberOfItems": 10,
            "itemListOrder": "https://schema.org/ItemListOrderAscending",
            "itemListElement": [
              { slug: "hire-ai-employees", name: "Hire AI Employees" },
              { slug: "ai-consulting", name: "AI Consulting" },
              { slug: "ai-sdr-agent", name: "AI SDR Agent" },
              { slug: "ai-support-specialist", name: "AI Support Specialist" },
              { slug: "ai-appointment-booker", name: "AI Appointment Booker" },
              { slug: "ai-data-analyst", name: "AI Data Analyst" },
              { slug: "ai-admin-agent", name: "AI Admin Agent" },
              { slug: "revenue-automation", name: "Revenue Automation" },
              { slug: "marketing-automation-suite", name: "Marketing Automation Suite" },
              { slug: "funnel-automation", name: "Funnel Automation" },
            ].map((s, i) => ({
              "@type": "ListItem",
              "position": i + 1,
              "url": `https://oarcdigital.com/services/${s.slug}`,
              "name": s.name,
            })),
          }) }} />
        </section>


        <section className={s.slim} data-testid="section-solutions-agent-economy">
          <div className={s.panel}>
            <div>
              <p className={s.kick}>Agent economy</p>
              <h2>Browse marketing agents that work for you</h2>
              <p>SEO/AEO, creative, outreach, GBP, voice — public marketplace energy on the same OARC rail as solutions and AI staff.</p>
            </div>
            <Link
              href="/agent-economy"
              className={s.enter}
              data-testid="cta-solutions-to-economy"
            >
              Enter agent economy
            </Link>
          </div>
        </section>

        <section className={s.entity} data-testid="solutions-entity-block">
          <div className={s.in}>
            <p className={s.who} data-speakable>
              OARC Digital is a Birkirkara solutions partner for Malta owners who need creative, AI agents, Voice AI Worker, and automation wired together—so more demand becomes booked work with fewer manual loops.
            </p>
            <p className={s.links} data-testid="solutions-money-links">
              Explore:{" "}
              <Link href="/">Home</Link>
              {" · "}
              <Link href="/creative">Creative</Link>
              {" · "}
              <Link href="/ai-agents">AI agents</Link>
              {" · "}
              <Link href="/agent-economy">Agent economy</Link>
              {" · "}
              <Link href="/voice-ai-worker">Voice AI Worker</Link>
              {" · "}
              <Link href="/services/automation">Automation</Link>
              {" · "}
              <Link href="/services/ai-staff">AI staff</Link>
              {" · "}
              <Link href="/services/seo-services">SEO</Link>
              {" · "}
              <Link href="/h360">H360</Link>
              {" · "}
              <Link href="/malta">Malta hubs</Link>
            </p>
            <p className={s.links} data-testid="solutions-malta-location-links">
              Malta markets:{" "}
              <Link href="/malta/valletta">Valletta</Link>
              {" · "}
              <Link href="/malta/sliema">Sliema</Link>
              {" · "}
              <Link href="/malta/st-julians">St Julian&apos;s</Link>
              {" · "}
              <Link href="/malta/mosta">Mosta</Link>
              {" · "}
              <Link href="/malta/birkirkara">Birkirkara</Link>
              {" · "}
              <Link href="/malta/qormi">Qormi</Link>
              {" · "}
              <Link href="/malta/hamrun">Ħamrun</Link>
              {" · "}
              <Link href="/malta/naxxar">Naxxar</Link>
            </p>
          </div>
        </section>

        {/* ========== FAQ SECTION ========== */}
        <div className={s.faq}>
          <FAQSection 
            faqs={faqItems}
            schemaId="solutions-faq"
          />
        </div>

        {/* ========== FINAL CTA ========== */}
        <section className={`${s.sec} ${s.end}`}>
          <div className={s.in}>
            <m.div
            >
              <h2 className={s.h2}>
                Ready to Transform<br />
                Your Business?
              </h2>
              <p className={s.p}>
                Whether you need automation, custom software, or both — 
                let's discuss how we can help you achieve your goals.
              </p>
              
              <div className={s.ctas}>
                <a
                  href={`https://wa.me/${NAP.whatsappNumber}?text=Hi%20OARC%2C%20I%27d%20like%20to%20discuss%20solutions%20for%20my%20business`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="lg"
                    className={s.btn}
                    data-testid="button-final-whatsapp"
                  >
                    <SiWhatsapp className="w-6 h-6" />
                    Start a Conversation
                  </Button>
                </a>
                <a href={`tel:${NAP.phoneE164}`}>
                  <Button
                    size="lg"
                    variant="outline"
                    className={s.btn2}
                    data-testid="button-final-call"
                  >
                    <Phone className="w-6 h-6" />
                    Call Us Directly
                  </Button>
                </a>
              </div>
              
              <p className={s.note}>
                Average response time: 2 hours during business hours
              </p>
            </m.div>
          </div>
        </section>

      </main>

      <Footer />
      <QuickLeadModal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)}
        source={modalSource}
      />

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      ` }} />
    </>
  );
}