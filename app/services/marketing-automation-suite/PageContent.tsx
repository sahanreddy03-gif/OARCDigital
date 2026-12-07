import Link from "next/link";
import MaltaContextBlock from "@/components/seo/MaltaContextBlock";
import RelatedServices from "@/components/RelatedServices";
import look from "./suite.module.css";

const IMG_HERO = "/images/optimized/marketing-automation-hero.webp";
const IMG_IGAMING = "/images/optimized/marketing-automation-igaming.webp";

const imageSchemas = [
  {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    name: "OARC Digital marketing automation suite — social media, ads, and AI handled weekly",
    description: "OARC Digital marketing automation handling social media management, paid advertising, and AI automation every week for Malta businesses.",
    url: "https://oarcdigital.com" + IMG_HERO,
    width: 1080,
    height: 1080,
    contentUrl: "https://oarcdigital.com" + IMG_HERO,
  },
  {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    name: "iGaming operator Malta — marketing automation saved 14 hours per week",
    description: "iGaming operator in Malta saved 14 hours per week using OARC Digital marketing automation — player reactivation rate increased 34% in the first month.",
    url: "https://oarcdigital.com" + IMG_IGAMING,
    width: 1080,
    height: 1080,
    contentUrl: "https://oarcdigital.com" + IMG_IGAMING,
  },
];

export default function PageContent() {
    return (
      <>
        {imageSchemas.map((s, i) => (
          <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
        ))}

        {/* HERO IMAGE */}
        <div className={look.banner} data-testid="section-hero-image">
          <img
            src={IMG_HERO}
            alt="OARC Digital marketing automation — social media management, paid ads, and AI automation handled every week for Malta businesses | OARC Digital"
            width={1080}
            height={1080}
            fetchPriority="high"
            data-testid="img-hero-marketing-automation"
          />
        </div>

      <section className={look.deep}>
        <div className={look.wrap}>
          <h1 className={look.title}>
            Marketing automation Malta — campaigns that run on rails
          </h1>

          <div className={look.row}>
            <h2>Why most marketing automation projects underdeliver</h2>
            <div>
              <p>
                Marketing automation has been sold for fifteen years and most Malta SMEs have at least one piece of it deployed — a Mailchimp account, a HubSpot trial, a Klaviyo install on a Shopify store.
              </p>
              <p>
                The reason it underdelivers in production is rarely the tool: it is that the team-of-one who set up the welcome flow in 2022 is now doing other work, and nobody has touched the cadence since.
              </p>
              <p className={look.lead}>
                The OARC Marketing Automation Suite is the operated version of marketing automation — built, run, tuned, and reported on weekly so the cadence stays alive.
              </p>
              <p>
                The suite is built and managed by the Performance marketing and AI and tech teams at our <Link href="/" data-testid="link-home-context">marketing agency in Malta</Link>.
              </p>
              <p>
                We do not sell software licences and we do not take vendor commissions. The retainer covers the strategy, the engineering, the copy, the design, the deployment, the deliverability, the reporting, and the quarterly executive review.
              </p>
              <p>
                Tools are licensed direct by the client to avoid switching-cost lock-in. The product is the operating discipline; the tools are interchangeable.
              </p>
            </div>
          </div>

          <div className={look.row}>
            <h2>What the suite covers, by funnel stage</h2>
            <div>
              <ul className={look.tiles}>
                <li><b>Top-of-funnel:</b> lead-magnet welcome flows, content-series nurture, behavioural-trigger educational sequences.</li>
                <li><b>Mid-funnel:</b> SQL-to-MQL re-engagement, demo-no-show recovery, free-trial activation cadences, sales-team prompted re-engagement triggers.</li>
                <li><b>Bottom-of-funnel:</b> post-purchase onboarding, upgrade prompts, churn-prevention warnings, win-back cadences for cancelled customers.</li>
                <li><b>Plus the broadcast layer:</b> editorial campaigns, product-launch announcements, seasonal campaigns, post-event follow-ups.</li>
              </ul>
              <p>
                Each cadence is keyed to behavioural triggers, not arbitrary day-counts. 'Send the email three days after they signed up if they have not yet completed onboarding step three' is a useful trigger; 'send the email three days after signup' is not.
              </p>
              <p>
                The triggers come out of the behavioural data in your CRM and product analytics, which is why every engagement starts with an audit of the data sources before any cadence ships.
              </p>
            </div>
          </div>

          <div className={look.row}>
            <h2>Tools we deploy on, and how we choose</h2>
            <div>
              <ul className={look.facts}>
                <li><b>ESPs:</b> <span>Klaviyo for ecommerce, HubSpot for B2B, Customer.io and Iterable for product-led SaaS, Mailchimp / Brevo for SMEs, Active Campaign for service businesses.</span></li>
                <li><b>CRMs:</b> <span>HubSpot, Salesforce, Pipedrive, Close.</span></li>
                <li><b>Product analytics:</b> <span>Mixpanel, Amplitude, PostHog, Heap.</span></li>
                <li><b>Reverse ETL:</b> <span>Hightouch, Census.</span></li>
                <li><b>Workflow glue:</b> <span>n8n, Workato, Make, custom Node.js workers depending on volume.</span></li>
              </ul>
              <p>
                Choice is on stack-fit, cost-per-event, and team comfort. We do not insist on the OARC-favourite tool.
              </p>
              <p>
                We do insist on a single source of customer truth — fragmented stacks dilute the automation gains and we will recommend consolidation before bolting on more cadences. That recommendation often saves clients more annual licence cost than the OARC retainer.
              </p>
            </div>
          </div>

          <div className={look.row}>
            <h2>Pricing and engagement model</h2>
            <div>
              <p className={look.lead}>Every engagement is custom-priced.</p>
              <ul className={look.picks}>
                <li><b>Suite Audit</b> is a two-week diagnostic of every cadence, every tool, every data source. Output: a prioritised remediation roadmap with effort and expected-impact estimates.</li>
                <li><b>Suite Build</b> is a six-week sprint to ship the first wave of cadences (typically welcome + onboarding + win-back).</li>
                <li><b>Suite Retainer</b> is the ongoing operation tier — monthly cadence iteration, weekly performance review, quarterly strategic review.</li>
              </ul>
              <p>
                Most clients combine the Build and Retainer — the Build ships the foundation, the Retainer keeps it alive. About 70% of Audit clients commission the Build; about 90% of Build clients move into the Retainer.
              </p>
              <p>
                Engagement length is six-month minimum on the Retainer because cadence performance compounds and a thirty-day judgement is not informative.
              </p>
            </div>
          </div>

          <div className={look.row}>
            <h2>Where this fits next to /services/funnel-automation and /services/revenue-automation</h2>
            <div>
              <ul className={look.picks}>
                <li><b>Marketing Automation Suite</b> is email-and-lifecycle-led.</li>
                <li><b>Funnel Automation</b> is the wider funnel-engineering view — adds form-to-CRM piping, AI qualification, calendar booking, dashboards.</li>
                <li><b>Revenue Automation</b> is the widest scope — adds billing automation, customer-success ops, finance integration, and fractional RevOps leadership.</li>
              </ul>
              <p>
                The three offerings overlap deliberately because clients have different bottlenecks; the Audit step tells us which one fits.
              </p>
              <p>
                If your bottleneck is 'we have a list and we email it once a month and revenue is flat', <b>this is the right starting point.</b>
              </p>
              <p>
                If your bottleneck is 'leads come in but nothing happens to them', <b>start with Funnel Automation.</b>
              </p>
              <p>
                If your bottleneck is 'the CRM is a mess and we cannot tell which deals are real', <b>start with Revenue Automation.</b>
              </p>
              <p>
                We try to scope each engagement to the actual bottleneck rather than upsell into the broadest contract.
              </p>
            </div>
          </div>

          <div className={look.case} data-testid="section-igaming-case-study">
            <h2>Results from a Malta iGaming operator</h2>
            <div className={look.casePic}>
              <img
                src={IMG_IGAMING}
                alt="iGaming operator Malta — marketing automation saved 14 hours per week and lifted player reactivation 34% in the first month | OARC Digital"
                width={1080}
                height={1080}
                data-testid="img-igaming-case-study"
              />
            </div>
            <div className={look.caseCopy}>
              <p>
                A Malta-licensed iGaming operator running acquisition across affiliate and paid channels, with a CRM that had never been properly configured for lifecycle beyond the welcome bonus flow.
              </p>
              <p>
                Inside six weeks we rebuilt the onboarding sequence, the first-deposit re-engagement, and the 30-day churn-prevention trigger.
              </p>
              <p className={look.result}>
                In month one: 14 hours per week saved on manual campaign management and a 34% increase in player reactivation rate against the previous quarter.
              </p>
            </div>
          </div>

          <div className={look.malta}>
            <MaltaContextBlock slug="marketing-automation-suite" />
          </div>

          <div className={look.related}>
            <RelatedServices slug="/services/marketing-automation-suite" />
          </div>
        </div>
      </section>
      </>
    );
  }