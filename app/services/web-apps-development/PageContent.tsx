import Link from "next/link";
import { ArrowRight, CalendarDays, Check, CheckCheck, FileText, LayoutDashboard, Phone, Smartphone, Store, UserRound, Users } from "lucide-react";
import Layout from "@/components/layout/Layout";
import RelatedServices from "@/components/RelatedServices";
import { FaqBlock } from "@/components/build-pages/parts";
import MaltaContextBlock from "@/components/seo/MaltaContextBlock";
import TrustBlock from "@/components/seo/TrustBlock";
import { NAP } from "@/lib/seo/nap";
import { SERVICE_SCHEMAS } from "@/lib/seo/serviceSchemaConfig";
import b from "@/components/build-pages/build.module.css";
import s from "./webapps.module.css";

const SCHEMA = SERVICE_SCHEMAS["web-apps-development"];

const testId = (t: string) => t.replace(/[^a-z0-9]+/gi, "-").toLowerCase();

const useCases = [
  { icon: LayoutDashboard, title: "Internal tools & ops dashboards", detail: "Retire the spreadsheet, the Airtable or the old Access database your operations team has outgrown. Same data, now with audit trails, permissions and a screen nobody curses at." },
  { icon: UserRound, title: "Customer portals", detail: "Clients log in under your brand to see orders, raise tickets, upload documents and pay invoices. Wired into the CRM, ERP or accounting tool you already run." },
  { icon: Store, title: "Marketplaces & directories", detail: "Two-sided marketplaces, supplier directories, classifieds and B2B catalogues. Search, filters, payments and moderation built in." },
  { icon: CalendarDays, title: "Booking & scheduling apps", detail: "Resources, appointments and course enrolment in one place, synced with Google Calendar, Outlook and Microsoft 365." },
  { icon: Smartphone, title: "Progressive Web Apps", detail: "Feels like an iPhone or Android app, without the App Store overhead. Installs on the home screen, works offline, sends push notifications." },
  { icon: CheckCheck, title: "Workflow & approval systems", detail: "Multi-step approvals for procurement, HR, finance or compliance. Audit logs, email and Slack alerts and reports come built in." },
];

const phases = [
  { title: "Discovery & architecture", when: "Week 1", detail: "We map how you work, draft the data model, sketch the screens and price the build. One week, one fixed fee. You keep the architecture document and the full task list in Linear, even if you stop there." },
  { title: "Foundation build", when: "Weeks 2–4", detail: "Logins, permissions, the database, the deployment pipeline and the empty shell of every screen. Your team can log in, click around and see exactly where it is going." },
  { title: "Feature build", when: "Weeks 5–10", detail: "Two-week sprints. Each one ends with a Loom video demo and a written list of what changed. Your people try it on a test site long before launch. No big-reveal surprises." },
  { title: "Launch & handover", when: "Week 11", detail: "We go live with monitoring, error tracking, 30 days of on-call cover and a written runbook. The code sits in your GitHub from day one, so handover is a permission change, not a migration." },
];

const stack = [
  { area: "Frontend", choice: "Next.js 15, TypeScript and Tailwind. Server components make the first screen fast, client components keep it interactive, and you are never locked into one framework." },
  { area: "API layer", choice: "Node.js with Hono or tRPC. Type-safe from end to end, so a renamed database column shows up as an error while we build, not a 3am alarm." },
  { area: "Database", choice: "PostgreSQL through Drizzle or Prisma. Battle-tested in EU regions, easy to hire for and supported by every major Maltese hosting partner." },
  { area: "Auth & permissions", choice: "Clerk or Auth.js. Who can see what is locked in the database itself with Postgres policies, not just hidden on the screen." },
  { area: "Hosting", choice: "Vercel, Render or AWS in eu-central-1 / eu-west-1. Under 100ms for users in Malta, and your EU customers' data stays in the EU for GDPR." },
];

/* Drawn app window, decoration only. */
function AppWindow() {
  const rows = [
    ["New laptops", "Sent by Operations"],
    ["Supplier invoice", "Sent by Finance"],
    ["Holiday request", "Sent by HR"],
    ["Client refund", "Sent by Support"],
  ];
  return (
    <div className={s.win} aria-hidden="true">
      <div className={s.bar}><i /><i /><i /><span>yourcompany.app</span></div>
      <div className={s.body}>
        <div className={s.menu}>
          <span><CheckCheck />Approvals</span>
          <span><LayoutDashboard />Dashboard</span>
          <span><Users />Customers</span>
          <span><FileText />Invoices</span>
          <span><CalendarDays />Bookings</span>
        </div>
        <div className={s.main}>
          <div className={s.mainTop}>Waiting for you<b>New</b></div>
          <div className={s.rows}>
            {rows.map(([what, who]) => (
              <span key={what}>
                {what}
                <u>{who}</u>
                <span className={s.state}><em>Waiting</em><em>Approved</em></span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WebAppsDevelopmentContent() {
  return (
    <Layout>
      <div className={`${b.page} ${s.peach}`}>
        <section className={s.hero}>
          <div className={b.wrap}>
            <div className={s.heroText}>
              <h1 className={b.h1}>
                Web Apps Development <em>for Malta &amp; EU Businesses</em>
              </h1>
              <div>
                <p className={b.lead}>
                  Internal tools, customer portals, marketplaces and progressive web apps. Built in weeks by a Birkirkara team, yours from day one, and we stay around for the awkward edge cases.
                </p>
                <div className={b.btns}>
                  <Link href="/contact" className={`${b.btn} ${b.btnYellow}`} data-testid="button-book-call">
                    Book a discovery call <ArrowRight aria-hidden="true" />
                  </Link>
                  <a href={`tel:${NAP.phoneE164}`} className={`${b.btn} ${b.btnLine}`} data-testid="button-call-phone">
                    <Phone aria-hidden="true" /> {NAP.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
            <nav className={s.crumbs} aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/services">Services</Link>
              <span aria-hidden="true">/</span>
              <span>Web Apps Development</span>
            </nav>
          </div>
          <div className={s.stage}>
            <div className={b.wrap}>
              <AppWindow />
            </div>
          </div>
        </section>

        <section className={`${b.sec} ${b.tight}`}>
          <div className={`${b.wrap} ${s.merge}`}>
            <div className={s.swap} aria-hidden="true">
              <s>Spreadsheet one</s>
              <s>Spreadsheet two</s>
              <s>Spreadsheet three</s>
              <s>That forgotten Airtable</s>
              <s>Approvals by email</s>
              <b>One app. Yours.</b>
            </div>
            <div className={s.copy}>
              <h2 className={b.h2}>
                When a spreadsheet is <em>no longer enough</em>
              </h2>
              <p className={s.first}>
                Most Malta businesses don&apos;t need a SaaS product. They need one app that replaces three spreadsheets, a forgotten Airtable and a chain of email approvals.
              </p>
              <p>
                One that knows who is allowed to do what, keeps a record of every change, talks to your accounting system and doesn&apos;t fall over each time payroll runs an export. Shipped this quarter, not next financial year.
              </p>
              <p>
                That is what we do at OARC Digital. A small, senior team in Birkirkara building for one client at a time: internal tools for ops, customer portals for B2B, marketplaces for retail and hospitality, dashboards for finance and compliance. The technology is boring on purpose. The way we deliver it isn&apos;t.
              </p>
            </div>
          </div>
        </section>

        <section className={`${b.sec} ${b.accent}`}>
          <div className={b.wrap}>
            <div className={b.head}>
              <h2 className={b.h2}>
                What we <em>build</em>
              </h2>
            </div>
            <div className={s.cases}>
              {useCases.map((u) => (
                <div key={u.title} className={s.case} data-testid={`use-case-${testId(u.title)}`}>
                  <u.icon aria-hidden="true" />
                  <div>
                    <h3 className={b.h3}>{u.title}</h3>
                    <p>{u.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={b.sec}>
          <div className={`${b.wrap} ${s.run}`}>
            <h2 className={b.h2}>
              How an OARC web app <em>build runs</em>
            </h2>
            <div className={s.steps}>
              <div className={s.line} aria-hidden="true"><i /></div>
              {phases.map((p, i) => (
                <div key={p.title} className={s.step}>
                  <span className={s.no} aria-hidden="true">{i + 1}</span>
                  <h3>{p.title}</h3>
                  <b>{p.when}</b>
                  <p>{p.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`${b.sec} ${b.dark}`}>
          <div className={b.wrap}>
            <div className={`${b.head} ${b.headSplit}`}>
              <h2 className={b.h2}>
                The default stack <em>(and why)</em>
              </h2>
              <p className={b.lead}>
                Boring, hireable technology. Any engineer, in Malta or remote, should be able to read your code and ship a feature in their first week.
              </p>
            </div>
            <dl className={s.stack}>
              {stack.map((x) => (
                <div key={x.area}>
                  <dt>{x.area}</dt>
                  <dd>{x.choice}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={b.sec}>
          <div className={b.wrap}>
            <div className={b.head}>
              <h2 className={b.h2}>
                What comes with <em>every web app build</em>
              </h2>
            </div>
            <ul className={s.gets}>
              {SCHEMA.features.map((f) => (
                <li key={f.name}>
                  <Check aria-hidden="true" /> {f.name}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${b.sec} ${b.accent}`}>
          <div className={b.wrap}>
            <div className={`${b.head} ${b.headSplit}`}>
              <h2 className={b.h2}>
                Web app vs. SaaS vs. mobile app: <em>how to decide</em>
              </h2>
              <p className={b.lead}>We build all three, and we are happy to talk you out of the wrong one.</p>
            </div>
            <div className={s.which}>
              <div>
                <h3>Custom web app</h3>
                <p>Right when one organisation, or a known set of accounts, needs a tool you can&apos;t buy off the shelf.</p>
              </div>
              <div>
                <h3>SaaS product</h3>
                <p>Right when hundreds of organisations share the same problem and you plan to charge them a subscription.</p>
              </div>
              <div>
                <h3>Native mobile app</h3>
                <p>Right only when you truly need camera access, offline-first data, push at scale or the App Store. Otherwise a Progressive Web App covers 90% of it at a quarter of the cost.</p>
              </div>
            </div>
            <p className={s.unsure}>
              Not sure? The discovery sprint will tell you. We have cut our own scope on more than one project because the right answer was a Notion automation or a Make.com flow, not a custom build.
            </p>
          </div>
        </section>

        <div className={b.sec}>
          <div className={b.wrap}>
            <section className={s.read}>
              <h2>Integrations we wire in most often</h2>
              <div>
                <p>
                  Your app has to talk to what you already use: HubSpot or Salesforce for sales, Xero or QuickBooks for finance, and the internal systems your IT team would rather not rebuild. That is part of the standard build. Webhooks where a system supports them, polling where it doesn&apos;t, and a properly versioned ETL job for the rest.
                </p>
                <p>
                  Hold a Malta licence? We also connect KYC providers, AML screening, MFSA filing endpoints, MGA reporting feeds and local banking APIs. Every connection is documented, monitored and retried with exponential back-off. So when a third party breaks, your team gets a message in Slack, not a call from an angry customer.
                </p>
              </div>
            </section>
            <section className={s.read}>
              <h2>Performance, security and the boring operational stuff</h2>
              <div>
                <p>Fast is a rule here, not a hope. These are our targets:</p>
                <div className={s.marks}>
                  <div><b>1.5s</b><span>or less to load on Maltese 4G (LCP)</span></div>
                  <div><b>200ms</b><span>or less to react to a tap (INP)</span></div>
                  <div><b>90+</b><span>Lighthouse score on the busiest screens</span></div>
                </div>
                <p>We measure them on every pull request and refuse to merge code that makes your app slower.</p>
                <p>
                  Security gets the same treatment. Every endpoint is rate-limited, every input is checked on the server with Zod, every database query is parameterised, and every secret is rotated through a managed vault, never left in a .env file. You also get weekly dependency audits, a written threat model after launch and a free security review at six months.
                </p>
              </div>
            </section>
            <section className={s.read} style={{ paddingBottom: 0 }}>
              <h2>Documentation and knowledge transfer built into every sprint</h2>
              <div>
                <p>
                  Every sprint review includes a recorded walkthrough of the code we shipped, an updated architecture diagram and a short note on technical debt taken on or paid down.
                </p>
                <p>
                  Onboarding documents, runbooks and an operations manual live in your repository from the first sprint. When you hire your first in-house engineer or bring on a CTO, it is all ready for them on day one.
                </p>
              </div>
            </section>
          </div>
        </div>

        <section className={`${b.sec} ${b.dark}`}>
          <div className={b.wrap}>
            <div className={`${b.head} ${b.headSplit}`}>
              <h2 className={b.h2}>
                Three ways to start. <em>Custom pricing.</em>
              </h2>
              <p className={b.lead}>No setup fees. No annual lock-in.</p>
            </div>
            <div className={s.prices}>
              {SCHEMA.offers.map((offer) => (
                <div key={offer.name} className={`${s.price} ${b.lift}`} data-testid={`pricing-tier-${testId(offer.name)}`}>
                  <h3 className={b.h3}>{offer.name}</h3>
                  <b>
                    Custom<small>per {offer.unitText?.toLowerCase() ?? "project"}</small>
                  </b>
                  <p>{offer.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FaqBlock faqs={SCHEMA.faqs} />

        <section className={`${b.sec} ${b.tight}`}>
          <div className={b.wrap}>
            <div className={s.malta}>
              <MaltaContextBlock slug="web-apps-development" />
            </div>
            <div style={{ marginTop: 72 }}>
              <h2 className={b.h2} style={{ marginBottom: 32 }}>
                Visit <em>OARC Digital</em>
              </h2>
              <div className={b.visit}>
                <TrustBlock variant="visit" />
              </div>
            </div>
          </div>
        </section>

        <section className={`${b.sec} ${b.tight}`}>
          <div className={b.wrap}>
            <div className={b.cta}>
              <div className={b.ctaText}>
                <h2 className={b.h2}>
                  Have a web app idea <em>sitting in a doc?</em>
                </h2>
                <p className={b.lead}>
                  Bring it to a 30-minute discovery call. We will tell you honestly whether to build it, buy it or duct-tape it together. If it is worth building, you will hear what it would cost and how long it takes.
                </p>
                <div className={b.btns}>
                  <Link href="/contact" className={`${b.btn} ${b.btnYellow}`} data-testid="button-cta-contact">
                    Book the call <ArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className={`${b.sec} ${b.tight}`}>
          <div className={`${b.wrap} ${b.related}`}>
            <RelatedServices slug="/services/web-apps-development" />
          </div>
        </div>
      </div>
    </Layout>
  );
}
