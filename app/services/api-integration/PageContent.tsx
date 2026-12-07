"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Plug, Zap, Shield, BarChart3, CheckCircle2, Code2, Layers, Cloud, Lock, Users, ChevronRight, RefreshCw, Workflow, ArrowLeftRight, Box, Cpu } from 'lucide-react';
import { SiStripe, SiTwilio, SiSalesforce, SiShopify, SiZapier, SiSlack, SiHubspot, SiMailchimp } from 'react-icons/si';
import Layout from '@/components/layout/Layout';
import FAQSection, { FAQItem } from '@/components/FAQSection';
import RelatedServices from '@/components/RelatedServices';
import s from './api.module.css';

const apiIntegrationFAQs: FAQItem[] = [
  { question: "What is API integration?", answer: "Connecting different software systems to work together seamlessly. We build bridges between your tools so data flows automatically." },
  { question: "What systems can you integrate?", answer: "CRMs, ERPs, payment systems, marketing tools, databases, and custom software. If it has an API, we can connect it." },
  { question: "How long does integration take?", answer: "Simple integrations take 1-2 weeks. Complex multi-system projects typically require 4-8 weeks depending on scope." },
  { question: "What makes OARC's integration different?", answer: "We build robust, maintainable connections. Our integrations include error handling, monitoring, and documentation." },
  { question: "Can you integrate legacy systems?", answer: "Yes, we specialize in connecting modern tools with older systems. Custom middleware solutions bridge the gap." },
  { question: "Do you provide ongoing support?", answer: "Absolutely. Maintenance packages include monitoring, updates, and troubleshooting to keep integrations running smoothly." },
  { question: "What is the investment for API integration?", answer: "Our API integration packages are tailored to your technical requirements and system complexity. Contact us for a custom quote." },
  { question: "How do you handle data security?", answer: "Encrypted connections, secure authentication, and access controls. Your data stays protected throughout the integration." }
];

const heroImg = "/images/services/circuit-board-integration.webp";

const hubServices = [
  { Icon: SiStripe, name: "Stripe" },
  { Icon: SiSalesforce, name: "Salesforce" },
  { Icon: SiTwilio, name: "Twilio" },
  { Icon: SiShopify, name: "Shopify" },
  { Icon: SiSlack, name: "Slack" },
  { Icon: SiHubspot, name: "HubSpot" },
  { Icon: SiZapier, name: "Zapier" },
  { Icon: SiMailchimp, name: "Mailchimp" },
];

/* The wires of the hub drawing: from each tool into "Your System". */
const wires = [
  "M12.5 0V42H32", "M37.5 0V32", "M62.5 0V32", "M87.5 0V42H68",
  "M12.5 100V58H32", "M37.5 100V68", "M62.5 100V68", "M87.5 100V58H68",
];

export default function APIIntegrationServices() {
  const [activeIntegration, setActiveIntegration] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const integrationCategories = [
    {
      title: "Payment & Commerce",
      icon: Zap,
      integrations: [
        { name: "Stripe", Icon: SiStripe, desc: "Payments, subscriptions, invoicing" },
        { name: "Shopify", Icon: SiShopify, desc: "E-commerce platform sync" },
      ],
      useCases: ["Subscription billing", "Marketplace payments", "Inventory sync"]
    },
    {
      title: "Communication",
      icon: Users,
      integrations: [
        { name: "Twilio", Icon: SiTwilio, desc: "SMS, voice, video" },
        { name: "Slack", Icon: SiSlack, desc: "Team notifications" },
      ],
      useCases: ["Automated alerts", "Customer messaging", "Team workflows"]
    },
    {
      title: "CRM & Marketing",
      icon: BarChart3,
      integrations: [
        { name: "Salesforce", Icon: SiSalesforce, desc: "CRM & sales automation" },
        { name: "HubSpot", Icon: SiHubspot, desc: "Marketing automation" },
      ],
      useCases: ["Lead sync", "Email campaigns", "Customer scoring"]
    },
    {
      title: "Automation",
      icon: RefreshCw,
      integrations: [
        { name: "Zapier", Icon: SiZapier, desc: "Workflow automation" },
        { name: "Mailchimp", Icon: SiMailchimp, desc: "Email marketing" },
      ],
      useCases: ["Multi-app workflows", "Data sync", "Triggered actions"]
    },
  ];

  const integrationServices = [
    { 
      icon: Plug, 
      title: "API Development", 
      desc: "Custom REST and GraphQL APIs built for your specific needs",
      features: ["RESTful design", "GraphQL schemas", "OpenAPI docs", "Rate limiting"]
    },
    { 
      icon: ArrowLeftRight, 
      title: "Third-Party Integration", 
      desc: "Connect your systems with any external service or platform",
      features: ["OAuth flows", "Webhook handlers", "Data mapping", "Error handling"]
    },
    { 
      icon: Workflow, 
      title: "Data Synchronization", 
      desc: "Keep your data consistent across all platforms in real-time",
      features: ["Real-time sync", "Batch processing", "Conflict resolution", "Audit trails"]
    },
    { 
      icon: Shield, 
      title: "Legacy System Integration", 
      desc: "Connect modern apps with existing enterprise systems",
      features: ["SOAP/XML support", "Database bridges", "File transfers", "Middleware"]
    },
  ];

  const integrationFlow = [
    { phase: "Analyze", icon: Cpu, desc: "Map existing systems and data flows" },
    { phase: "Design", icon: Layers, desc: "Architecture and API specifications" },
    { phase: "Build", icon: Code2, desc: "Develop and test integrations" },
    { phase: "Deploy", icon: Cloud, desc: "Launch with monitoring" },
    { phase: "Monitor", icon: BarChart3, desc: "Ongoing health checks" },
  ];

  return (
    <Layout>
      {/* Structured data — ImageObject for hero */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ImageObject",
            "url": "https://oarcdigital.com/images/services/circuit-board-integration.webp",
            "name": "Circuit board — API integration and system connectivity for Malta businesses | OARC Digital",
            "description": "API integration and system connectivity — OARC Digital connects Malta businesses' tools, platforms, and data sources through custom REST APIs, GraphQL, and third-party integration engineering.",
            "width": 1920,
            "height": 1280,
            "representativeOfPage": true,
          }),
        }}
      />

      <div className={s.page}>
        {/* HERO */}
        <section className={`${s.sec} ${s.dark} ${s.hero}`}>
          <div className={s.heroPic}>
            <img
              src={heroImg}
              alt="Circuit board close-up — API integration and system connectivity for Malta businesses | OARC Digital"
              fetchPriority="high"
              width={1024}
              height={683}
            />
          </div>
          <div className={`${s.in} ${s.heroIn}`}>
            <div>
              <div className={s.pill}>
                <i aria-hidden="true" />
                Integration Services
              </div>
              <h1 data-testid="heading-api-integration">
                Connect <em>Everything</em>
              </h1>
              <p className={s.lede}>
                Seamless API integrations that make your systems work together. Payment, CRM, marketing, and custom APIs—all connected.
              </p>
              <Link href="/contact" className={s.btn} data-testid="button-start-project">
                Start Integration
                <ArrowRight aria-hidden="true" />
              </Link>

              {/* Quick stats */}
              <div className={s.quick}>
                {[
                  { value: "500+", label: "APIs Integrated" },
                  { value: "99.9%", label: "Uptime" },
                  { value: "<100ms", label: "Response Time" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className={s.quickNum}>{stat.value}</div>
                    <div className={s.quickLabel}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Integration Hub Visualization */}
            <div className={s.hub}>
              <div className={s.mid}>
                <svg className={s.wires} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  {wires.map((d) => <path key={d} d={d} />)}
                  {wires.map((d) => <path key={`${d} flow`} d={d} className={s.flowing} />)}
                </svg>
                <div className={s.core}>
                  <div>Integration Hub</div>
                  <Box aria-hidden="true" />
                  <div className={s.sys}>Your System</div>
                </div>
              </div>
              <div className={s.apps}>
                {hubServices.map(({ Icon, name }) => (
                  <div className={s.app} key={name}>
                    <Icon aria-hidden="true" />
                    <div>{name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* INTEGRATION PROCESS FLOW */}
        <section className={s.sec}>
          <div className={s.in}>
            <div className={s.head}>
              <div>
                <div className={s.pill}>
                  <Workflow aria-hidden="true" />
                  Integration Process
                </div>
                <h2>
                  How We <em>Connect</em> Systems
                </h2>
              </div>
              <div className={s.say}>
                <p>
                  Our proven methodology ensures reliable, maintainable integrations
                </p>
                <p>
                  Integrations are built and tested by the AI and tech team at <Link href="/" data-testid="link-home-context">OARC Digital</Link>, a digital and AI agency in Malta.
                </p>
              </div>
            </div>

            <div className={s.flow}>
              {integrationFlow.map((step) => (
                <div className={s.step} key={step.phase}>
                  <span className={s.dot}><step.icon aria-hidden="true" /></span>
                  <div className={s.stepName}>{step.phase}</div>
                  <div className={s.stepText}>{step.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INTEGRATION SERVICES */}
        <section className={`${s.sec} ${s.sand}`}>
          <div className={s.in}>
            <div className={s.head}>
              <h2>
                Integration <em>Services</em>
              </h2>
              <p className={s.say}>
                From custom APIs to complex enterprise integrations
              </p>
            </div>

            <div className={s.two}>
              {integrationServices.map((service, i) => (
                <div className={`${s.card} ${s.rise}`} key={service.title} data-testid={`service-${i}`}>
                  <span className={s.tile}><service.icon aria-hidden="true" /></span>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <ul className={s.chips}>
                    {service.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INTEGRATION CATEGORIES */}
        <section className={s.sec}>
          <div className={s.in}>
            <div className={s.head}>
              <h2>
                Popular <em>Integrations</em>
              </h2>
              <p className={s.say}>
                We integrate with 500+ platforms across all categories
              </p>
            </div>

            <div className={`${s.two} ${s.cats}`}>
              {integrationCategories.map((category, i) => (
                <div
                  key={category.title}
                  className={`${s.cat} ${activeIntegration === i ? s.catOn : ''}`}
                  onClick={() => setActiveIntegration(activeIntegration === i ? null : i)}
                  data-testid={`category-${i}`}
                >
                  <div className={s.catTop}>
                    <span className={s.tile}><category.icon aria-hidden="true" /></span>
                    {/* the click climbs up to the card, so the button needs no handler of its own */}
                    <h3><button type="button" aria-expanded={activeIntegration === i}>{category.title}</button></h3>
                    <ChevronRight className={s.turn} aria-hidden="true" />
                  </div>

                  <div className={s.brands}>
                    {category.integrations.map((integration) => (
                      <div className={s.brand} key={integration.name}>
                        <integration.Icon aria-hidden="true" />
                        <span>{integration.name}</span>
                      </div>
                    ))}
                  </div>

                  {activeIntegration === i && (
                    <div className={s.uses}>
                      <div className={s.usesTitle}>Common Use Cases</div>
                      <ul className={s.chips}>
                        {category.useCases.map((useCase) => (
                          <li key={useCase}>{useCase}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className={`${s.sec} ${s.dark} ${s.slim}`}>
          <div className={`${s.in} ${s.nums}`}>
            {[
              { value: "500+", label: "APIs Integrated", icon: Plug },
              { value: "<100ms", label: "Avg Response Time", icon: Zap },
              { value: "99.9%", label: "Uptime SLA", icon: Shield },
              { value: "24/7", label: "Monitoring", icon: BarChart3 },
            ].map((stat, i) => (
              <div key={stat.label} data-testid={`stat-${i}`}>
                <stat.icon aria-hidden="true" />
                <div className={s.num}>{stat.value}</div>
                <div className={s.numLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* WHY CUSTOM INTEGRATION */}
        <section className={`${s.sec} ${s.sand}`}>
          <div className={s.in}>
            <div className={s.head}>
              <h2>
                Why <em>Custom</em> Integration?
              </h2>
              <p className={s.say}>
                Off-the-shelf connectors have limits. Custom integrations give you control.
              </p>
            </div>

            <div className={s.three}>
              {[
                {
                  icon: Lock,
                  title: "Full Control",
                  desc: "Own your integration code. No vendor lock-in, no monthly fees for connectors.",
                },
                {
                  icon: Zap,
                  title: "Optimized Performance",
                  desc: "Custom integrations are built for your specific data volumes and latency needs.",
                },
                {
                  icon: RefreshCw,
                  title: "Flexible & Scalable",
                  desc: "Easily modify and extend as your business requirements evolve.",
                },
              ].map((item) => (
                <div className={`${s.card} ${s.rise}`} key={item.title}>
                  <span className={s.tile}><item.icon aria-hidden="true" /></span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className={s.faq}>
          <FAQSection faqs={apiIntegrationFAQs} title="Frequently Asked Questions" subtitle="Everything you need to know about API integration" schemaId="faq-api-integration" />
        </div>

        {/* FINAL CTA */}
        <section className={`${s.sec} ${s.dark} ${s.end}`}>
          <div className={s.in}>
            <h2>
              Need to <em>connect</em> your systems?
            </h2>
            <p className={s.lede}>
              Free integration assessment. We'll map your systems and propose the optimal architecture.
            </p>
            <Link href="/contact" className={s.btn} data-testid="button-cta-contact">
              Get Integration Assessment
              <ArrowRight aria-hidden="true" />
            </Link>

            <div className={s.ticks}>
              <div>
                <CheckCircle2 aria-hidden="true" />
                <span>Free assessment</span>
              </div>
              <div>
                <Zap aria-hidden="true" />
                <span>500+ integrations</span>
              </div>
              <div>
                <Shield aria-hidden="true" />
                <span>99.9% uptime SLA</span>
              </div>
            </div>
          </div>
        </section>

        <div className={s.related}>
          <RelatedServices slug="/services/api-integration" />
        </div>
      </div>
    </Layout>
  );
}
