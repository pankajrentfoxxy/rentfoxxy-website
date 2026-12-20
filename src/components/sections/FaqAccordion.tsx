"use client";

import { useId, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Plus } from "lucide-react";
import type { Faq } from "@/config/faqs";
import { cn } from "@/lib/utils";

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const uid = useId();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-ink-100 rounded-3xl border border-ink-100 bg-white px-2 shadow-soft sm:px-4">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <h3>
              <button
                type="button"
                id={`${uid}-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${uid}-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 px-4 py-5 text-left text-[16px] font-medium text-ink-900 transition hover:text-brand-600"
              >
                {f.q}
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-full border transition duration-300",
                    isOpen ? "rotate-45 border-brand-500 bg-brand-500 text-white" : "border-ink-200 text-ink-500",
                  )}
                >
                  <Plus className="size-4" aria-hidden />
                </span>
              </button>
            </h3>
            {/* Answer stays in the DOM (hidden) so it is crawlable */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  key="a"
                  id={`${uid}-a-${i}`}
                  role="region"
                  aria-labelledby={`${uid}-q-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <p className="px-4 pb-5 pr-14 text-[15px] leading-relaxed text-ink-500">{f.a}</p>
                </m.div>
              )}
            </AnimatePresence>
            {!isOpen && (
              <div id={`${uid}-a-${i}`} role="region" aria-labelledby={`${uid}-q-${i}`} hidden>
                {f.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
