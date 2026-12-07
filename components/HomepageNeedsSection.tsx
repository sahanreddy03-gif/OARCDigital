import Link from "next/link";
import n from "@/components/home/needs.module.css";

/**
 * "What do you need?" — 16 plain cards (Ship sits inside Custom software), replacing the
 * Shift Happens headline and the 16-card department rail on the homepage.
 * Every department page keeps its internal link from the homepage.
 */
const NEEDS = [
  {
    title: "Get more customers",
    text: "Digital marketing for Malta businesses: ads, SEO and content.",
    href: "/services/growth",
    image: "/attached_assets/generated_images/oarc-growth-card-v2.jpg",
  },
  {
    title: "AI built for your industry",
    text: "One AI system for your kind of business: hotels, clinics, law firms, casinos and more.",
    href: "/ai",
    image: "/attached_assets/generated_images/oarc-dept-ship.jpg",
  },
  {
    title: "Build a brand people pay more for",
    text: "Branding agency: logo, identity and brand strategy.",
    href: "/services/brand",
    image: "/attached_assets/generated_images/oarc-dept-brand.jpg",
  },
  {
    title: "Hire an AI employee",
    text: "AI staff for sales, support and bookings. Works 24/7.",
    href: "/services/ai-staff",
    image: "/attached_assets/generated_images/oarc-dept-ai-staff.jpg",
  },
  {
    title: "Close more sales",
    text: "Sales systems and follow-up that turn leads into customers.",
    href: "/services/sales",
    image: "/attached_assets/generated_images/oarc-dept-sales.jpg",
  },
  {
    title: "Answer every enquiry in seconds",
    text: "AI receptionist for WhatsApp, calls, DMs and email.",
    href: "/voice-ai-worker",
    image: "/attached_assets/generated_images/oarc-dept-enquiries.jpg",
  },
  {
    title: "Look like the biggest brand in your market",
    text: "Creative agency: ads, video, design and websites.",
    href: "/services/creative",
    image: "/attached_assets/generated_images/oarc-dept-creative.jpg",
  },
  {
    title: "Let your business run itself",
    text: "Business automation that connects all your tools.",
    href: "/services/automation",
    image: "/attached_assets/generated_images/oarc-dept-automation.jpg",
  },
  {
    title: "Win on social media",
    text: "Social media management: we plan, film, edit and post.",
    href: "/services/social",
    image: "/attached_assets/generated_images/oarc-dept-social.jpg",
  },
  {
    title: "Know what's actually working",
    text: "Marketing reports that tell you what to do next.",
    href: "/services/clarity",
    image: "/attached_assets/generated_images/oarc-dept-clarity.jpg",
  },
  {
    title: "Run your restaurant on one system",
    text: "H360: QR menus, kitchen display, payments, loyalty.",
    href: "/h360",
    image: "/attached_assets/generated_images/oarc-dept-products.jpg",
  },
  {
    title: "Custom software, built for you",
    text: "Apps and systems built in weeks. You own the code.",
    href: "/services/transformation",
    image: "/attached_assets/generated_images/oarc-dept-transformation.jpg",
  },
  {
    title: "Ads that pay for themselves",
    text: "Google, Meta and TikTok ads, managed in Malta.",
    href: "/services/media",
    image: "/attached_assets/generated_images/oarc-dept-media.jpg",
  },
  {
    title: "Get 10+ hours back every week",
    text: "We take the repetitive admin off your plate.",
    href: "/services/operations",
    image: "/attached_assets/generated_images/oarc-dept-operations.jpg",
  },
  {
    title: "Why OARC, not another agency",
    text: "We build working systems, not reports.",
    href: "/why-oarc",
    image: "/attached_assets/generated_images/oarc-dept-compare.jpg",
  },
  {
    title: "Get famous in Malta",
    text: "PR, press, creators and 5-star Google reviews.",
    href: "/services/reputation",
    image: "/attached_assets/generated_images/oarc-dept-reputation.jpg",
  },
] as const;

export default function HomepageNeedsSection() {
  return (
    <section
      id="departments"
      aria-labelledby="homepage-needs-title"
      className="bg-[#F7F9F2] px-4 py-16 text-[#0E0E0E] md:px-10 md:py-24"
      data-testid="homepage-needs"
    >
      <div className="mx-auto max-w-[1180px]">
        <h2
          id="homepage-needs-title"
          className="text-[clamp(2.4rem,5vw,3.9rem)] font-semibold leading-none tracking-[-0.045em]"
        >
          What do you{" "}
          <em className="font-normal tracking-[-0.02em]" style={{ fontFamily: "var(--font-instrument-serif), Georgia, serif" }}>
            need?
          </em>
        </h2>

        <div className={n.grid}>
          {NEEDS.map((need) => (
            <Link
              key={need.title}
              href={need.href}
              className={n.card}
            >
              <span className={n.pic}>
                <img src={need.image} alt="" aria-hidden="true" loading="lazy" decoding="async" />
              </span>
              <span className={n.body}>
                <h3>{need.title}</h3>
                <p>{need.text}</p>
                <span aria-hidden="true" className={n.go}>
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
