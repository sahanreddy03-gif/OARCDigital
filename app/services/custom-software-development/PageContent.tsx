import Link from "next/link";
import { ArrowRight, BarChart3, CalendarDays, Cloud, Database, FileText, Heart, Lock, Monitor, Package, Server, ShoppingCart, Smartphone, Users } from "lucide-react";
import { SiAmazon, SiDocker, SiGraphql, SiKubernetes, SiMongodb, SiNodedotjs, SiPostgresql, SiPython, SiReact, SiRedis, SiTensorflow, SiTypescript } from "react-icons/si";
import Layout from "@/components/layout/Layout";
import RelatedServices from "@/components/RelatedServices";
import { Chips, FaqBlock, Ticks, type Faq } from "@/components/build-pages/parts";
import b from "@/components/build-pages/build.module.css";
import s from "./software.module.css";

const stock = "/attached_assets/stock_images/";

const faqs: Faq[] = [
  { question: "What custom software do you build?", answer: "Web applications, mobile apps, APIs, automation tools, dashboards, and enterprise systems. Custom solutions for unique business needs." },
  { question: "What technologies do you use?", answer: "React, Node.js, Python, TypeScript, PostgreSQL, and cloud platforms. We choose the right stack for each project's needs." },
  { question: "How long does custom development take?", answer: "Simple applications take 4-8 weeks. Complex enterprise systems typically require 3-6 months depending on scope." },
  { question: "What makes OARC's development different?", answer: "We combine modern tech with AI acceleration. Our development process is 40% faster while maintaining enterprise-grade quality." },
  { question: "Do you provide ongoing maintenance?", answer: "Yes, we offer maintenance packages including updates, security patches, performance monitoring, and feature additions." },
  { question: "Can you integrate with existing systems?", answer: "Absolutely. API integration with CRMs, ERPs, payment systems, and legacy software is our specialty." },
  { question: "What is the investment for custom software?", answer: "Our custom software packages are tailored to your project requirements and business objectives. Contact us for a custom quote." },
  { question: "Do you offer fixed-price or time-and-materials?", answer: "Both options available. Fixed-price for defined scopes, time-and-materials for flexible ongoing development." },
];

const capabilities = [
  { icon: Monitor, title: "Web apps", desc: "React, Next.js, Vue" },
  { icon: Smartphone, title: "Mobile", desc: "React Native, Flutter" },
  { icon: Server, title: "Backend", desc: "Node, Python, Go" },
  { icon: Database, title: "Databases", desc: "SQL, NoSQL, Graph" },
  { icon: Cloud, title: "Cloud", desc: "AWS, GCP, Azure" },
  { icon: Lock, title: "Security", desc: "SOC2, HIPAA, GDPR" },
];

const layers = [
  { name: "Presentation layer", desc: "What people see and tap: your web and mobile apps.", tech: ["React", "Next.js", "TypeScript"] },
  { name: "Application layer", desc: "The rules of your business, with the APIs and microservices that run them.", tech: ["Node.js", "Python", "Go"] },
  { name: "Data layer", desc: "Where your information is stored, cached and moved through data pipelines.", tech: ["PostgreSQL", "MongoDB", "Redis"] },
  { name: "Infrastructure layer", desc: "The cloud, containers and CI/CD that keep it all running.", tech: ["AWS", "Docker", "Kubernetes"] },
];

const projects = [
  { title: "SaaS dashboard", category: "Enterprise", img: "financial_dashboard__226af471.jpg", tech: "React, Node.js, PostgreSQL" },
  { title: "Mobile commerce", category: "E-commerce", img: "mobile_app_developme_12e99cc2.jpg", tech: "React Native, AWS" },
  { title: "AI platform", category: "AI/ML", img: "ai_software_developm_171781f0.jpg", tech: "Python, TensorFlow" },
  { title: "Dev tools", category: "Developer", img: "software_development_5606ca42.jpg", tech: "TypeScript, Docker" },
  { title: "API gateway", category: "Infrastructure", img: "software_development_bf22fbae.jpg", tech: "Go, Kubernetes" },
  { title: "Data pipeline", category: "Analytics", img: "software_development_e22831c9.jpg", tech: "Python, Spark" },
];

const techStack = [
  { name: "React", Icon: SiReact },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "Python", Icon: SiPython },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "AWS", Icon: SiAmazon },
  { name: "Docker", Icon: SiDocker },
  { name: "Kubernetes", Icon: SiKubernetes },
  { name: "GraphQL", Icon: SiGraphql },
  { name: "TensorFlow", Icon: SiTensorflow },
  { name: "Redis", Icon: SiRedis },
];

const steps = [
  { when: "Week 1-2", title: "Discovery", desc: "What you need, and the plan to build it.", points: ["Stakeholder interviews", "Technical assessment", "Architecture design"] },
  { when: "Week 2-3", title: "Design", desc: "How it looks and how it works.", points: ["Wireframes and prototypes", "API specifications", "Database schema"] },
  { when: "Week 3-10", title: "Build", desc: "Agile sprints, feature by feature.", points: ["Feature development", "Code reviews", "CI/CD pipeline"] },
  { when: "Week 10-11", title: "Test", desc: "We try to break it before anyone else can.", points: ["Automated testing (QA)", "Security audit", "Performance tuning"] },
  { when: "Week 12", title: "Deploy", desc: "It goes live, and we watch it closely.", points: ["Production deployment", "Monitoring setup", "Knowledge transfer"] },
];

const numbers = [
  { value: "500+", label: "projects delivered" },
  { value: "12 weeks", label: "average timeline" },
  { value: "99.9%", label: "uptime guarantee" },
  { value: "Full", label: "code ownership" },
];

const reasons = [
  { stat: "5+", title: "Senior engineers only", desc: "Nobody learns on your project. Every engineer has 5+ years of production experience." },
  { stat: "ROI", title: "Your business comes first", desc: "We learn your goals before we write any code, then build software that drives ROI." },
  { stat: "SOC2", title: "Enterprise security", desc: "SOC2, HIPAA and GDPR compliance. Your data, and your customers' data, are protected." },
];

/* Sliding tiles, decoration only. */
function FitTiles() {
  return (
    <div className={s.fit} aria-hidden="true">
      <span className={s.tile}><ShoppingCart />Orders</span>
      <span className={s.tile}><Package />Stock</span>
      <span className={s.tile}><Users />Team</span>
      <span className={s.tile}><FileText />Invoices</span>
      <span className={`${s.tile} ${s.hot} ${s.m2}`}><Heart />Your way</span>
      <span className={`${s.tile} ${s.m3}`}><CalendarDays />Bookings</span>
      <span className={s.tile}><Smartphone />App</span>
      <span className={`${s.tile} ${s.m1}`}><BarChart3 />Reports</span>
      <span className={`${s.tile} ${s.gap}`} />
    </div>
  );
}

export default function CustomSoftwareDevelopment() {
  return (
    <Layout>
      <div className={`${b.page} ${s.sage}`}>
        <section className={s.hero}>
          <div className={b.wrap}>
            <div className={s.heroGrid}>
              <div>
                <h1 className={b.h1} data-testid="heading-custom-software">
                  Custom software Malta — build what <em>actually fits how you work</em>
                </h1>
                <p className={b.lead}>
                  Stop bending your business around someone else&apos;s software. From web apps to enterprise platforms: no templates, no compromises, just code that solves real problems.
                </p>
                <div className={b.btns}>
                  <Link href="/contact" className={`${b.btn} ${b.btnYellow}`} data-testid="button-start-project">
                    Start building <ArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <FitTiles />
            </div>
            <ul className={s.three}>
              {capabilities.slice(0, 3).map((c) => (
                <li key={c.title}>
                  <c.icon aria-hidden="true" />
                  <span><b>{c.title}</b>{c.desc}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={b.sec}>
          <div className={b.wrap}>
            <div className={`${b.head} ${b.headSplit}`}>
              <h2 className={b.h2}>
                How we build <em>scalable</em> systems
              </h2>
              <p className={b.lead}>
                Four layers, so your software grows when your business does. Custom software is written by the AI and tech team at{" "}
                <Link href="/" className={b.link} data-testid="link-home-context">OARC Digital</Link>, a digital and AI agency in Malta.
              </p>
            </div>
            <div className={s.layers}>
              <div className={s.pile} aria-hidden="true">
                <i className={s.slab} /><i className={s.slab} /><i className={s.slab} /><i className={s.slab} />
              </div>
              <div className={s.layerList}>
                {layers.map((l) => (
                  <div key={l.name} className={s.layer}>
                    <div>
                      <h3>{l.name}</h3>
                      <p>{l.desc}</p>
                    </div>
                    <Chips items={l.tech} />
                  </div>
                ))}
              </div>
            </div>
            <ul className={s.facts}>
              <li>Scalability<b>Horizontal and vertical</b></li>
              <li>Performance<b>99.9% uptime SLA</b></li>
              <li>Security<b>Enterprise-grade</b></li>
            </ul>
          </div>
        </section>

        <section className={`${b.sec} ${b.tight}`}>
          <div className={b.wrap}>
            <div className={`${b.head} ${b.headSplit}`}>
              <h2 className={b.h2}>
                What we <em>build</em>
              </h2>
              <p className={b.lead}>From startups to Fortune 500s: software that scales.</p>
            </div>
            <div className={s.work}>
              {projects.map((p, i) => (
                <div key={p.title} className={s.piece} data-testid={`project-${i}`}>
                  <img src={stock + p.img} alt={p.title} loading="lazy" decoding="async" />
                  <div className={s.pieceText}>
                    <h3>{p.title}</h3>
                    <p>{p.category}<br />{p.tech}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={s.strip}>
          <div className={b.wrap}>
            <h2 className={b.h2}>
              Our <em>tech stack</em>
            </h2>
          </div>
          <div className={s.belt}>
            {[0, 1].map((n) => (
              <ul key={n} aria-hidden={n === 1}>
                {techStack.map((t) => (
                  <li key={t.name}>
                    <t.Icon aria-hidden="true" /> {t.name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </section>

        <section className={b.sec}>
          <div className={b.wrap}>
            <div className={`${b.head} ${b.headSplit}`}>
              <h2 className={b.h2}>
                From idea to launch <em>in 12 weeks</em>
              </h2>
              <p className={b.lead}>A proven process that gets you working software, fast.</p>
            </div>
            <div className={s.weeks}>
              <div className={s.track} aria-hidden="true"><i /></div>
              {steps.map((x, i) => (
                <div key={x.title} className={s.week} data-testid={`process-step-${i}`}>
                  <span className={s.no} aria-hidden="true">{i + 1}</span>
                  <h3>{x.title}</h3>
                  <p className={s.when}>{x.when}</p>
                  <p>{x.desc}</p>
                  <Ticks items={x.points} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={b.dark}>
          <div className={b.wrap}>
            <ul className={s.nums}>
              {numbers.map((n, i) => (
                <li key={n.label} data-testid={`stat-${i}`}>
                  <b>{n.value}</b>
                  <span>{n.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={b.sec}>
          <div className={b.wrap}>
            <div className={b.head}>
              <h2 className={b.h2}>
                Full-stack <em>capabilities</em>
              </h2>
            </div>
            <div className={s.caps}>
              {capabilities.map((c, i) => (
                <div key={c.title} className={s.cap} data-testid={`capability-${i}`}>
                  <c.icon aria-hidden="true" />
                  <div>
                    <h3 className={b.h3}>{c.title}</h3>
                    <p>{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`${b.sec} ${b.accent}`}>
          <div className={b.wrap}>
            <div className={`${b.head} ${b.headSplit}`}>
              <h2 className={b.h2}>
                Why OARC <em>for software?</em>
              </h2>
              <p className={b.lead}>You get more than developers. You get technical partners for growth.</p>
            </div>
            <div className={s.why}>
              {reasons.map((r) => (
                <div key={r.title} className={`${s.reason} ${b.lift}`}>
                  <b>{r.stat}</b>
                  <div>
                    <h3 className={b.h3}>{r.title}</h3>
                    <p>{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FaqBlock faqs={faqs} schemaId="faq-custom-software" intro="Everything you need to know about custom software development." />

        <section className={`${b.sec} ${b.tight}`}>
          <div className={b.wrap}>
            <div className={b.cta}>
              <div className={b.ctaText}>
                <h2 className={b.h2}>
                  Ready to build <em>something great?</em>
                </h2>
                <p className={b.lead}>Get a free consultation with our technical team. No obligations.</p>
                <div className={b.btns}>
                  <Link href="/contact" className={`${b.btn} ${b.btnYellow}`} data-testid="button-cta-contact">
                    Schedule free consultation <ArrowRight aria-hidden="true" />
                  </Link>
                </div>
                <Ticks items={["No-risk discovery call", "Working MVP in 12 weeks", "Full code ownership"]} />
              </div>
            </div>
          </div>
        </section>

        <div className={`${b.sec} ${b.tight}`}>
          <div className={`${b.wrap} ${b.related}`}>
            <RelatedServices slug="/services/custom-software-development" />
          </div>
        </div>
      </div>
    </Layout>
  );
}
