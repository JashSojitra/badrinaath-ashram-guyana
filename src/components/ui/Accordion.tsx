"use client";

import { useId, useState } from "react";
import { motion } from "motion/react";

export type QA = { q: string; a: React.ReactNode };

/** Questions that open smoothly. Closed answers stay in the page (folded, and skipped by keyboards and screen readers) so search engines can read them. One open at a time keeps long answers from burying the list. */
export default function Accordion({ items, light = false }: { items: QA[]; light?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <ul className={`border-t ${light ? "border-ivory/15" : "border-ink/12"}`}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <li key={it.q} className={`border-b ${light ? "border-ivory/15" : "border-ink/12"}`}>
            <h3>
              <button
                type="button"
                id={`${base}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span className="font-display text-lg font-bold leading-snug">{it.q}</span>
                <span className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors ${isOpen ? "bg-gold text-ink" : light ? "bg-ivory/10" : "bg-sand"}`} aria-hidden>
                  <span className="absolute h-[2px] w-3.5 rounded bg-current" />
                  <motion.span className="absolute h-3.5 w-[2px] rounded bg-current" animate={{ scaleY: isOpen ? 0 : 1 }} transition={{ duration: 0.25 }} />
                </span>
              </button>
            </h3>
            <div
              id={`${base}-a${i}`}
              role="region"
              aria-labelledby={`${base}-q${i}`}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-[350ms] ease-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="min-h-0 overflow-hidden">
                <div className={`max-w-2xl pb-6 ${light ? "text-ivory/75" : "text-ink/75"}`}>{it.a}</div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
