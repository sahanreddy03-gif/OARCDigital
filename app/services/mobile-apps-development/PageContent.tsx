import Link from "next/link";
import { ArrowRight, Bell, CalendarCheck, RefreshCw, ScanFace, ShoppingBag } from "lucide-react";
import { SiApple, SiFlutter, SiGoogleplay, SiKotlin, SiReact, SiSwift } from "react-icons/si";
import Layout from "@/components/layout/Layout";
import RelatedServices from "@/components/RelatedServices";
import { Chips, FaqBlock, Ticks, type Faq } from "@/components/build-pages/parts";
import b from "@/components/build-pages/build.module.css";
import s from "./mobile.module.css";

const heroImg = "/images/services/woman-working-on-laptop.webp";

const numbers = [
  { value: "75+", label: "apps shipped" },
  { value: "5M+", label: "total downloads" },
  { value: "4.7", label: "average rating" },
  { value: "99.5%", label: "crash-free rate" },
  { value: "iOS", label: "and Android" },
];

const phases = [
  {
    when: "8-10 weeks",
    title: "MVP: prove your idea",
    desc: "Core features only. Get to market fast and learn from real users.",
    points: ["Core user flow", "Essential features", "Basic analytics"],
  },
  {
    when: "+4-6 weeks",
    title: "v1.0: polish it for launch",
    desc: "App Store ready. Easy to use, quick to load, with your launch marketing prepared.",
    points: ["Full feature set", "Easy to find in the stores (ASO)", "Crash-free launch"],
  },
  {
    when: "Ongoing",
    title: "Growth: scale and improve",
    desc: "Listen to users, A/B test, dig into the analytics and give people reasons to come back.",
    points: ["Push notifications", "Referral system", "In-app purchases"],
  },
];

const features = [
  {
    title: "Push notifications",
    desc: "Smart, personal alerts that bring people back.",
    artClass: "",
    art: (
      <div className={s.pings}>
        <span><Bell /> It is back in stock</span>
        <span><Bell /> See you at 3pm</span>
      </div>
    ),
  },
  { title: "Secure login", desc: "Face or fingerprint unlock, OAuth sign-in and secure sessions.", artClass: s.scan, art: <ScanFace /> },
  {
    title: "Analytics",
    desc: "See what people do, who comes back and what makes them buy.",
    artClass: "",
    art: (
      <div className={s.graph}>
        {[34, 52, 46, 70, 100].map((h) => (
          <i key={h} style={{ height: `${h}%` }} />
        ))}
      </div>
    ),
  },
  { title: "Offline mode", desc: "No signal? It still works, then syncs when you are back online.", artClass: s.spin, art: <RefreshCw /> },
  { title: "Native performance", desc: "Smooth 60fps animations and instant load times.", artClass: "", art: <div className={s.fps}>60<small>fps</small></div> },
  {
    title: "Social features",
    desc: "Chat, profiles, sharing and activity feeds.",
    artClass: "",
    art: (
      <div className={s.talk}>
        <span>Have you seen this?</span>
        <span>Just bought it</span>
      </div>
    ),
  },
];

const shipped = [
  {
    title: "SportsAI Interactive",
    type: "Consumer app, iOS and Android",
    number: "50K+",
    meaning: "users in the first week",
    facts: ["4.8 App Store rating", "Featured by Apple"],
    tech: ["React Native", "Firebase", "OpenAI"],
  },
  {
    title: "Enterprise Field Ops",
    type: "Enterprise app, iOS and Android",
    number: "10K+",
    meaning: "people active every day",
    facts: ["50+ countries", "99.9% uptime"],
    tech: ["Flutter", "AWS", "GraphQL"],
  },
];

const faqs: Faq[] = [
  { question: "What mobile platforms do you develop for?", answer: "iOS, Android, and cross-platform using React Native and Flutter. Native and hybrid solutions based on your needs and budget." },
  { question: "How long does mobile app development take?", answer: "MVPs take 8-12 weeks. Full-featured apps typically require 4-6 months. Timeline depends on complexity and features." },
  { question: "What makes OARC's mobile development different?", answer: "We combine product thinking with technical excellence. Our apps are designed for user engagement, not just functionality." },
  { question: "Do you handle App Store submission?", answer: "Yes, we manage complete App Store and Google Play submission including metadata, screenshots, and approval process." },
  { question: "Can you integrate with existing systems?", answer: "Absolutely. API integration with your backend, CRM, payment systems, and third-party services is standard practice." },
  { question: "Do you offer app maintenance and updates?", answer: "Yes, we provide ongoing maintenance packages including bug fixes, OS updates, and feature enhancements." },
  { question: "What is the investment for mobile app development?", answer: "Our mobile app development packages are tailored to your project scope and feature requirements. Contact us for a custom quote." },
  { question: "Native or cross-platform—which should I choose?", answer: "We recommend based on your goals. Cross-platform offers cost efficiency; native provides better performance for complex apps." },
];

/* Drawn phones, decoration only. */
function Phones() {
  return (
    <div className={s.phones} aria-hidden="true">
      <div className={`${s.phone} ${s.side} ${s.left}`}>
        <div className={s.screen}>
          <span className={s.hi}>Messages</span>
          <span className={s.bub}>Hi! Is this still available?</span>
          <span className={`${s.bub} ${s.me}`}>Yes. Want it today?</span>
          <span className={s.bub}>Yes please</span>
          <span className={`${s.bub} ${s.me}`}>Done. On its way.</span>
        </div>
      </div>
      <div className={`${s.phone} ${s.side} ${s.right}`}>
        <div className={s.screen}>
          <span className={s.hi}>This week</span>
          <div className={s.bars}>
            {[38, 55, 48, 72, 64, 100].map((h) => (
              <i key={h} style={{ height: `${h}%` }} />
            ))}
          </div>
          <span className={s.row}><i />Sign-ups</span>
          <span className={s.row}><i />Came back</span>
          <span className={s.row}><i />Sales</span>
        </div>
      </div>
      <div className={`${s.phone} ${s.front}`}>
        <div className={s.screen}>
          <span className={s.note}><i><Bell /></i>Your order is ready</span>
          <span className={s.hi} style={{ marginTop: 62 }}>Good morning</span>
          <span className={s.big}>Your app, opened every day<b>Order again</b></span>
          <div className={s.tiles}>
            <span><CalendarCheck />Book</span>
            <span><ShoppingBag />Shop</span>
          </div>
          <span className={s.row}><i />Your rewards</span>
          <span className={s.row}><i />Your orders</span>
        </div>
      </div>
    </div>
  );
}

export default function MobileAppsDevelopment() {
  return (
    <Layout navTheme="light">
      {/* Structured data — ImageObject for hero */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ImageObject",
            "url": "https://oarcdigital.com/images/services/woman-working-on-laptop.webp",
            "name": "Mobile app developer at work — iOS and Android development for Malta businesses | OARC Digital",
            "description": "Mobile app development — OARC Digital builds native iOS, Android, and cross-platform apps for Malta and EU businesses using React Native and Flutter.",
            "width": 1600,
            "height": 2400,
            "representativeOfPage": true,
          }),
        }}
      />
      <div className={`${b.page} ${s.sky}`}>
        <section className={s.hero}>
          <div className={`${b.wrap} ${s.heroGrid}`}>
            <div className={s.heroText}>
              <h1 className={b.h1} data-testid="heading-mobile-apps">
                Mobile apps Malta — products people <em>actually use</em>
              </h1>
              <p className={b.lead}>
                An app should earn its place on the home screen. We design it, build it and grow it with your business, from first prototype to first million users.
              </p>
              <div className={b.btns}>
                <Link href="/contact" className={b.btn} data-testid="button-build-app">
                  Build your app <ArrowRight aria-hidden="true" />
                </Link>
              </div>
              <p className={s.stores}>
                <SiApple aria-hidden="true" /> <SiGoogleplay aria-hidden="true" /> iOS and Android, native or cross-platform
              </p>
            </div>
            <Phones />
          </div>
        </section>

        <section className={s.nums}>
          <div className={b.wrap}>
            <ul>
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
            <div className={`${b.head} ${b.headSplit}`}>
              <h2 className={b.h2}>
                From idea to <em>App Store</em>
              </h2>
              <p className={b.lead}>
                Start small. Launch strong. Then grow. Apps are designed and built in house at{" "}
                <Link href="/" className={b.link} data-testid="link-home-context">OARC Digital</Link>, a digital and AI agency in Malta.
              </p>
            </div>
            <div className={s.road}>
              <div className={s.track} aria-hidden="true"><i /></div>
              {phases.map((p, i) => (
                <div key={p.title} className={s.step} data-testid={`phase-${i + 1}`}>
                  <span className={s.dot} aria-hidden="true">{i + 1}</span>
                  <div className={s.when}>{p.when}</div>
                  <h3 className={b.h3}>{p.title}</h3>
                  <p>{p.desc}</p>
                  <Ticks items={p.points} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`${b.sec} ${b.accent}`}>
          <div className={b.wrap}>
            <div className={`${b.head} ${b.headSplit}`}>
              <h2 className={b.h2}>
                Everything your app <em>needs</em>
              </h2>
              <p className={b.lead}>The core features and the polish. A complete app, not half of one.</p>
            </div>
            <div className={s.needs}>
              {features.map((f, i) => (
                <div key={f.title} className={`${s.need} ${b.lift}`} data-testid={`feature-${i}`}>
                  <div className={`${s.art} ${f.artClass}`} aria-hidden="true">{f.art}</div>
                  <div className={s.needText}>
                    <h3 className={b.h3}>{f.title}</h3>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={b.sec}>
          <div className={b.wrap}>
            <div className={`${b.head} ${b.headSplit}`}>
              <div>
                <h2 className={b.h2}>
                  Apps we&apos;ve <em>shipped</em>
                </h2>
                <p className={b.lead} style={{ marginTop: 14 }}>Real products, real users.</p>
              </div>
              <div>
                <Link href="/our-work" className={b.btn}>
                  View all work <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className={s.ships}>
              {shipped.map((a, i) => (
                <article key={a.title} className={`${s.ship} ${b.lift}`} data-testid={`app-case-${i}`}>
                  <header>
                    <h3>{a.title}</h3>
                    <span>{a.type}</span>
                  </header>
                  <div className={s.hit}>
                    <b>{a.number}</b>
                    <span>{a.meaning}</span>
                  </div>
                  <Ticks items={a.facts} />
                  <Chips items={a.tech} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${b.sec} ${b.accent}`}>
          <div className={b.wrap}>
            <div className={`${b.head} ${b.headSplit}`}>
              <h2 className={b.h2}>
                Right tech for your <em>goals</em>
              </h2>
              <p className={b.lead}>Native when you need performance. Cross-platform when you need speed. We tell you which.</p>
            </div>
            <div className={s.pick}>
              <div>
                <h3>Native development</h3>
                <p>Maximum performance and full access to the phone.</p>
                <ul className={s.tools}>
                  <li><SiSwift aria-hidden="true" /> Swift</li>
                  <li><SiKotlin aria-hidden="true" /> Kotlin</li>
                </ul>
                <p className={s.best}>Best for:</p>
                <Ticks items={["Games and AR/VR experiences", "Hardware integration", "Maximum performance apps"]} />
              </div>
              <div>
                <h3>Cross-platform</h3>
                <p>One codebase. Runs on iPhone and Android.</p>
                <ul className={s.tools}>
                  <li><SiReact aria-hidden="true" /> React Native</li>
                  <li><SiFlutter aria-hidden="true" /> Flutter</li>
                </ul>
                <p className={s.best}>Best for:</p>
                <Ticks items={["MVPs and startups", "Getting to market faster", "Content and e-commerce apps"]} />
              </div>
            </div>
          </div>
        </section>

        <FaqBlock faqs={faqs} schemaId="faq-mobile-apps" intro="Everything you need to know about mobile app development." />

        <section className={`${b.sec} ${b.tight}`}>
          <div className={b.wrap}>
            <div className={`${b.cta} ${b.ctaTwo} ${s.end}`}>
              <div className={b.ctaText}>
                <h2 className={b.h2}>
                  Got an <em>app idea</em>?
                </h2>
                <p className={b.lead}>Let&apos;s bring it to life. It starts with a free consultation and project scoping.</p>
                <div className={b.btns}>
                  <Link href="/contact" className={b.btn} data-testid="button-cta-contact">
                    Start your app project <ArrowRight aria-hidden="true" />
                  </Link>
                </div>
                <Ticks items={["Free consultation", "MVP in 8-10 weeks", "App Store ready"]} />
              </div>
              <div className={b.ctaPic}>
                <img src={heroImg} alt="Developer at keyboard — mobile app development for iOS and Android | OARC Digital Malta" width={683} height={1024} loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </section>

        <div className={`${b.sec} ${b.tight}`}>
          <div className={`${b.wrap} ${b.related}`}>
            <RelatedServices slug="/services/mobile-apps-development" />
          </div>
        </div>
      </div>
    </Layout>
  );
}
