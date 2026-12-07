import { FRONT } from "./agents/front";
import { GROWTH } from "./agents/growth";
import { OFFICE } from "./agents/office";

/** Everything the 15 AI employee pages say. One entry per id in aiTeamMembers. */
export type AgentPage = {
  /** Picture name in /public/images/ai-team. */
  img: string;
  h1: string;
  lead: string;
  jobsTitle: string;
  jobs: [title: string, text: string][];
  /** The next-level things, after the everyday jobs. */
  beyondTitle: string;
  beyond: [title: string, text: string][];
  chatTitle: string;
  chatText: string;
  chat: { name: string; where: string; lines: [from: "in" | "out", text: string, time: string][]; done: string; when: string };
  dayTitle: string;
  day: [time: string, what: string, done: string][];
  cardTitle: string;
  cardText: string;
  card: { head: string; rows: [label: string, value: string][] };
  swap: [before: string, after: string][];
  say: [you: string, agent: string][];
  industries: [slug: string, name: string, text: string][];
  tools: string[];
  /** Deeper pages about the same job. */
  more: [href: string, name: string][];
  /** Two colleagues it works best with. */
  pals: [string, string];
};

export const AGENT_PAGES: Record<string, AgentPage> = { ...FRONT, ...GROWTH, ...OFFICE };
