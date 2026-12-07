"use client";

import { useState, useRef } from 'react';
import { m, useInView, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { AnimatedGridBackground } from '@/components/ui/animated-grid-background';
import FAQSection, { FAQItem } from '@/components/FAQSection';
import Footer from '@/components/Footer';
import MinimalNav from '@/components/MinimalNav';
import QuickLeadModal from '@/components/QuickLeadModal';
import { NAP } from "@/lib/seo/nap";
import ApprovedQuotes from "@/components/ApprovedQuotes";
import { automationQuotes } from "@/lib/reviews/approvedQuotes";
import { 
  ArrowRight, Check, Zap, Users, BarChart3, 
  Calendar, Bot, Workflow, Settings, ChevronRight,
  MessageSquare, FileText, Code, Database, Cloud, Cpu,
  Layers, GitBranch, Shield, Rocket, Target, Sparkles,
  Building2, CreditCard, Package, Phone
} from 'lucide-react';
import s from './pillar.module.css';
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
    description: "We closely examine your business processes, pain points, and goals, and map everything.",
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
    question: "Do you only do automation, or can you build custom software too?",
    answer: "We do both - and often together. Many clients start with automation to solve immediate operational pain, then expand into custom software for unique competitive advantages. Having one team handle both means tight integration."
  },
  {
    question: "What types of businesses in Malta do you work with?",
    answer: "We work across all sectors including real estate, legal, finance, healthcare, hospitality, iGaming, retail, and professional services. Our solutions are customized for each industry's specific workflows and challenges."
  },
  {
    question: "How long does a typical project take?",
    answer: "Automation projects typically go live in 2-4 weeks. Custom software MVPs take 6-8 weeks. Full enterprise platforms may take 3-6 months. We prioritize quick wins that deliver immediate ROI."
  },
  {
    question: "What technologies do you use?",
    answer: "We use modern, proven technologies: React, Node.js, Python for development. PostgreSQL, MongoDB for databases. AWS, Docker, Kubernetes for infrastructure. Make, n8n, Zapier for automation. Always choosing the right tool for your specific needs."
  },
  {
    question: "Do I need technical knowledge to use what you build?",
    answer: "Absolutely not. We design everything to be user-friendly. You get training, documentation, and ongoing support. Your team can confidently manage day-to-day operations without any technical background."
  },
  {
    question: "How do you price your services?",
    answer: "We offer project-based pricing with clear milestones, or retainer packages for ongoing work. Every engagement starts with a discovery phase so we can provide accurate, no-surprise quotes."
  },
  {
    question: "What makes OARC different from other agencies?",
    answer: "We're based in Malta and understand the local business landscape. We combine automation AND custom software under one roof. We focus on revenue-driving solutions, not just technical implementations. And we maintain everything we build."
  },
  {
    question: "What does ongoing support look like?",
    answer: "All projects include dedicated support. We monitor systems, handle updates, and are available via WhatsApp for quick questions. Growth clients get priority support with faster response times and proactive optimization."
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

      <main className={`${s.page} ${s.sky}`}>
        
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
                data-speakable
              >
                One Team.<br />
                <span className={s.hi}>Complete</span> Digital<br />
                Transformation.
              </h1>
              
              <p 
                className={s.lede}
                data-speakable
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
                    Having one team handle both means tight integration, faster delivery,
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

        <div className={s.quotes}>
          <ApprovedQuotes quotes={automationQuotes} />
        </div>

        {/* ========== FAQ SECTION ========== */}
        <div className={s.faq}>
          <FAQSection 
            emitJsonLd={false}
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
