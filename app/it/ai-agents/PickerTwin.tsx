"use client";

import { useState } from "react";
import Link from "next/link";
import s from "@/components/studio/ai.module.css";
import type { Industry } from "@/components/studio/IndustryPicker";

type Item = Industry & { link: { href: string; hrefLang?: "en" } };

/** Translated copy of components/studio/IndustryPicker.tsx: same markup, the words and links come in as props. */
export default function PickerTwin({ items, label, see }: { items: Item[]; label: string; see: string }) {
  const [on, setOn] = useState(items[0].slug);
  return (
    <div className={s.pick}>
      <div className={s.pickList} role="tablist" aria-label={label}>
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
            <Link className={s.pill} {...x.link} data-testid={`link-ai-industry-${x.slug}`}>
              {see}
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
