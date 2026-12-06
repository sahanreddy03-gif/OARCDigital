/**
 * Each AI employee page has its own colours and its own running order, so the 15 pages
 * feel like one family without being the same page 15 times. All colours come from one
 * small set (paper, ink, sky, pink, sand, peach).
 */
export type Block = "jobs" | "beyond" | "chat" | "day" | "card" | "industries" | "train" | "steps";
export type Tone = "paper" | "ink" | "a" | "b";
export type Look = { hero: string; a: string; b: string; order: [Block, Tone][] };

const SKY = "#c0e2ff";
const PINK = "#ffafed";
const SAND = "#eee2ca";
const PEACH = "#f8cdb4";
const INK = "#0a211f";

const colours = {
  sky: { hero: SKY, a: SKY, b: SAND },
  pink: { hero: PINK, a: PINK, b: SKY },
  sand: { hero: SAND, a: SAND, b: PINK },
  peach: { hero: PEACH, a: PEACH, b: SKY },
  ink: { hero: INK, a: SKY, b: PINK },
};

const orders: Record<"jobsFirst" | "chatFirst" | "proofFirst", [Block, Tone][]> = {
  jobsFirst: [["jobs", "paper"], ["beyond", "ink"], ["chat", "b"], ["day", "a"], ["card", "paper"], ["industries", "b"], ["train", "paper"], ["steps", "a"]],
  chatFirst: [["chat", "b"], ["jobs", "paper"], ["day", "a"], ["beyond", "ink"], ["card", "paper"], ["industries", "a"], ["train", "paper"], ["steps", "b"]],
  proofFirst: [["jobs", "paper"], ["card", "a"], ["chat", "ink"], ["day", "paper"], ["beyond", "b"], ["industries", "paper"], ["steps", "a"], ["train", "paper"]],
};

const look = (colour: keyof typeof colours, order: keyof typeof orders): Look => ({ ...colours[colour], order: orders[order] });

export const AGENT_LOOKS: Record<string, Look> = {
  sales: look("pink", "jobsFirst"),
  support: look("sky", "chatFirst"),
  bookings: look("sand", "proofFirst"),
  operations: look("ink", "jobsFirst"),
  followup: look("peach", "chatFirst"),
  marketing: look("sky", "proofFirst"),
  seo: look("ink", "chatFirst"),
  "sales-manager": look("sand", "jobsFirst"),
  "customer-support": look("pink", "proofFirst"),
  "business-dev": look("peach", "jobsFirst"),
  hr: look("sky", "jobsFirst"),
  finance: look("ink", "proofFirst"),
  analytics: look("peach", "proofFirst"),
  content: look("pink", "chatFirst"),
  email: look("sand", "chatFirst"),
};

export const DEFAULT_LOOK = look("sky", "jobsFirst");
export { INK };
