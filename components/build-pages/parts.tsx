import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { buildFAQ } from "@/lib/schema";
import s from "./build.module.css";

export interface Faq {
  question: string;
  answer: string;
}

export function Ticks({ items }: { items: readonly string[] }) {
  return (
    <ul className={s.ticks}>
      {items.map((t) => (
        <li key={t}>
          <Check aria-hidden="true" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function Chips({ items }: { items: readonly string[] }) {
  return (
    <ul className={s.chips}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

/** Questions and answers. Pass schemaId only where this block must carry its own FAQ structured data. */
export function FaqBlock({ faqs, intro, schemaId }: { faqs: readonly Faq[]; intro?: ReactNode; schemaId?: string }) {
  return (
    <section className={s.sec} data-testid="section-faq">
      {schemaId && (
        <script
          type="application/ld+json"
          id={schemaId}
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFAQ([...faqs], true)) }}
        />
      )}
      <div className={`${s.wrap} ${s.faq}`}>
        <div>
          <h2 className={s.h2} data-testid="heading-faq">
            Frequently asked <em>questions</em>
          </h2>
          {intro && (
            <p className={s.lead} style={{ marginTop: 18 }}>
              {intro}
            </p>
          )}
        </div>
        <div className={s.faqList}>
          {faqs.map((f, i) => (
            <details key={f.question} open={i === 0} data-testid={`accordion-item-${i}`}>
              <summary>
                <h3>{f.question}</h3>
                <span className={s.plus} aria-hidden="true" />
              </summary>
              <p className="faq-answer">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
