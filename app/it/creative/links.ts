// The links of the /creative page, in the English order. Paths are ENGLISH addresses;
// the names come from copy.ts in the same order.
type HelpLink = { path: string; testId?: string };

const spoke = (slug: string): HelpLink => ({ path: `/services/${slug}`, testId: `link-creative-spoke-${slug}` });

export const HELP: HelpLink[] = [
  spoke("social-media-creative-management"),
  spoke("branding"),
  spoke("video-production"),
  spoke("paid-advertising"),
  spoke("web-design"),
  { path: "/services/influencer-marketing" },
  { path: "/services/seo-services" },
  { path: "/ai-agents" },
  { path: "/services" },
  { path: "/services" },
  { path: "/services" },
  { path: "/services" },
  { path: "/services/ai-consulting" },
];

export const MORE = [
  "content-marketing", "email-marketing", "motion-design", "ad-creative",
  "design-systems", "presentation-pitch", "immersive-3d-ar", "social",
];

export const EXPLORE = [
  "/", "/ai-agents", "/solutions", "/voice-ai-worker", "/services/automation",
  "/services/seo-services", "/services/branding", "/services/video-production", "/malta",
];

export const PLACES = ["valletta", "sliema", "st-julians", "mosta", "birkirkara", "qormi", "hamrun", "naxxar"];
