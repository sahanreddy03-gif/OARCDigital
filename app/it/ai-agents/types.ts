import type { Industry } from "@/components/studio/IndustryPicker";

export type Pair = readonly [string, string];

export type ShowcaseText = {
  kicker: string; h2: Pair; lead: string; tabs: string; play: string; pause: string; live: string; rec: string; paused: string;
  acts: { id: string; label: string; head: string; accent: string; body: string; msgs: { side: "sys" | "in" | "out"; text: string; sub?: string }[] }[];
  close: Pair; btn: string; note: string; message: string;
};

/** Every word of the AI agents page in one language. Lists keep the order of AgentsTwin.tsx. */
export type AgentsText = {
  freeMessage: string;
  hero: { h1: Pair; size: string; p: string; free: string; meet: string };
  strip: readonly string[];
  say: { h2: string; first: string; before: string; after: string };
  nums: readonly string[];
  team: { h2: string; lead: string; btn: string; alt: string; items: readonly Pair[]; own: readonly [string, string, string]; also: readonly string[] };
  industries: { h2: string; lead: string; btn: string; pick: string; see: string; items: Industry[] };
  tom: { h2: Pair; list: readonly string[]; btn: string; alt: string; call: readonly string[] };
  shift: readonly Pair[];
  phone: { h2: string; lead: string; items: readonly string[] };
  born: ShowcaseText;
  channels: { h2: Pair; items: readonly Pair[]; train: string; chat: readonly string[] };
  boss: { h2: string; items: readonly Pair[] };
  custom: { h2: Pair; lead: string; items: readonly string[] };
  faq: { h2: string; lead: string; items: readonly { question: string; answer: string }[] };
  end: { h2: string; lead: string; free: string; call: string };
  about: string;
  pages: readonly string[];
};
