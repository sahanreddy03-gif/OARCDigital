import Link from "next/link";
import a from "@/components/home/aistaff.module.css";

/**
 * AI staff + custom AI builds, one section. Replaces HireAIEmployeesSection +
 * LetsTalkRevenueSection on the homepage (endless glow/particle loops and
 * 2–3 MB avatar PNGs made scrolling stutter).
 * Black, white, yellow (highlight on black) and blue (highlight on white), nothing else.
 * Reveal-on-scroll is pure CSS
 * (animation-timeline: view()), skipped where unsupported or reduced motion.
 */
const AI_STAFF = [
  {
    title: "Sales rep",
    text: "Tom calls back every lead and books the meeting.",
    href: "/services/ai-sdr-agent",
  },
  {
    title: "Customer support",
    text: "Tom answers calls, chat and WhatsApp, day and night.",
    href: "/services/ai-support-specialist",
  },
  {
    title: "Appointment booker",
    text: "Fills your calendar and sends reminders.",
    href: "/services/ai-appointment-booker",
  },
  {
    title: "Admin assistant",
    text: "Handles forms, emails and data entry.",
    href: "/services/ai-admin-agent",
  },
  {
    title: "Data analyst",
    text: "Turns your numbers into a weekly report.",
    href: "/services/ai-data-analyst",
  },
  {
    title: "Content strategist",
    text: "Plans and drafts posts and emails.",
    href: "/services/content-marketing",
  },
  {
    title: "Compliance checker",
    text: "Checks documents against your rules.",
    href: "/services/ai-compliance-auditor",
  },
  {
    title: "Business development",
    text: "Finds and qualifies new prospects.",
    href: "/services/lead-generation",
  },
] as const;

const CUSTOM = [
  { label: "Custom AI agents", href: "/services/custom-ai-agents" },
  {
    label: "Custom AI solutions",
    href: "/services/custom-software-development",
  },
  { label: "Mobile apps", href: "/services/mobile-apps-development" },
  { label: "Web apps", href: "/services/web-apps-development" },
  { label: "SaaS products", href: "/services/saas-development" },
  { label: "MVP in weeks", href: "/services/mvp-development" },
  { label: "E-commerce", href: "/services/ecommerce-development" },
  { label: "Shopify", href: "/services/shopify-development" },
  { label: "WordPress", href: "/services/wordpress-development" },
  { label: "API & integrations", href: "/services/api-integration" },
  {
    label: "Marketing automation",
    href: "/services/marketing-automation-suite",
  },
  { label: "Databases", href: "/services/database-design" },
  { label: "DevOps & hosting", href: "/services/devops-services" },
  { label: "AI consulting", href: "/services/ai-consulting" },
] as const;

// Heights of the voice bars on the Tom card (a drawn sound wave, not data).
const WAVE = [
  34, 58, 44, 82, 62, 100, 70, 46, 88, 54, 76, 38, 64, 96, 52, 72, 40, 84, 58,
  30,
] as const;

export default function HomepageAIStaff() {
  return (
    <section
      aria-labelledby="homepage-ai-staff-title"
      className={a.ai}
      data-testid="homepage-ai-staff"
    >
      <div className={a.wrap}>
        <div className={a.top}>
          <h2 id="homepage-ai-staff-title">
            AI staff that
            <br />
            <em>never clock out.</em>
          </h2>
          <p>
            Ready-made AI employees for sales, support, bookings and admin.
            Trained on your business, checked by our team in Malta.
          </p>
        </div>

        {/* Featured: Tom */}
        <Link href="/voice-ai-worker" className={`${a.rise} ${a.tom}`}>
          <span className={a.tomText}>
            <span className={a.live}>
              <i aria-hidden="true" /> Live in Malta businesses
            </span>
            <span className={a.name}>Meet Tom, your Voice AI Worker.</span>
            <span className={a.about}>
              Answers every call, sells, supports customers and books them in.
              In English, Maltese and Italian.
            </span>
          </span>
          <span className={a.wave} aria-hidden="true">
            {WAVE.map((h, i) => (
              <span
                key={i}
                style={{
                  height: `${h}%`,
                  animationDelay: `${-(i % 7) * 0.23}s`,
                }}
              />
            ))}
          </span>
          <span className={a.hear}>Hear Tom answer →</span>
        </Link>

        <ul className={a.staff}>
          {AI_STAFF.map((item) => (
            <li key={item.title} className={a.rise}>
              <Link href={item.href}>
                <span className={a.job}>
                  {item.title}
                  <span aria-hidden="true" className={a.go}>
                    →
                  </span>
                </span>
                <span className={a.does}>{item.text}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className={`${a.rise} ${a.custom}`}>
          <div>
            <h3>Need something custom?</h3>
            <p>
              Apps, AI tools, websites and systems, designed and built by our
              team around how you already work.
            </p>
          </div>
          <ul>
            {CUSTOM.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>
                  {item.label}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={a.foot}>
          <Link href="/ai-agents" className={a.all}>
            Meet all the AI staff →
          </Link>
          <Link href="/ai" data-testid="link-home-ai-industry">
            AI systems by industry: real estate, law firms
          </Link>
          <Link href="/agent-economy">What is the agent economy?</Link>
        </div>
      </div>
    </section>
  );
}
