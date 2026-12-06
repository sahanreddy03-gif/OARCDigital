"use client";

import { useState } from "react";
import Link from "next/link";
import s from "./ai.module.css";

export type Industry = {
  slug: string;
  name: string;
  body: string;
  proof?: string;
  when: string;
  result: string;
  chat: { name: string; origin: string; messages: { from: "in" | "out"; text: string; time: string }[] };
  agents: { name: string; title: string }[];
};

/** Pick an industry, see its AI system at work. Every panel is in the HTML, so Google reads all of them. */
export default function IndustryPicker({ items }: { items: Industry[] }) {
  const [on, setOn] = useState(items[0].slug);
  return (
    <div className={s.pick}>
      <div className={s.pickList} role="tablist" aria-label="Pick your industry">
        {items.map((x) => (
          <button
            key={x.slug}
            type="button"
            role="tab"
            id={`tab-${x.slug}`}
            aria-selected={x.slug === on}
            aria-controls={`panel-${x.slug}`}
            onClick={() => setOn(x.slug)}
            data-testid={`tab-ai-industry-${x.slug}`}
          >
            {x.name}
          </button>
        ))}
      </div>
      {items.map((x) => (
        <div key={x.slug} id={`panel-${x.slug}`} role="tabpanel" aria-labelledby={`tab-${x.slug}`} hidden={x.slug !== on} className={s.panel}>
          <div className={s.panelText}>
            <h3>{x.name}</h3>
            <p>{x.body}</p>
            <ul>
              {x.agents.map((a) => (
                <li key={a.name}>
                  <b>{a.name}</b>
                  <span>{a.title}</span>
                </li>
              ))}
            </ul>
            <Link className={s.pill} href={`/ai/${x.slug}`} data-testid={`link-ai-industry-${x.slug}`}>
              See the full system
            </Link>
            {x.proof && <p className={s.proof}>{x.proof}</p>}
          </div>
          <div className={s.phone}>
            <p className={s.phoneTop}>
              <b>{x.chat.name}</b>
              <span>{x.chat.origin}</span>
            </p>
            {x.chat.messages.map((m) => (
              <p key={m.text} className={m.from === "in" ? s.in : s.out}>
                {m.text}
                <small>{m.time}</small>
              </p>
            ))}
            <p className={s.done}>
              <b>{x.result}</b>
              <span>{x.when}</span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
