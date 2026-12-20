"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { howItWorks } from "@/config/content";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import { QuoteButton } from "@/components/inquiry/QuoteButton";

export function HowItWorks({ heading = true }: { heading?: boolean }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (paused || reduce) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % howItWorks.length), 4200);
    return () => window.clearInterval(t);
  }, [paused, reduce]);

  return (
    <section id="how-it-works" aria-labelledby="how-title" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {heading && (
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-brand-600">
              <span aria-hidden className="h-px w-6 bg-brand-500/60" /> How It Works
            </p>
            <h2 id="how-title" className="mt-4 text-3xl font-semibold leading-[1.1] text-ink-950 sm:text-4xl lg:text-[2.75rem]">
              From requirement to delivery in <span className="text-gradient-dark">four simple steps</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-500 sm:text-lg">
              A straightforward process designed around your timelines — whether you need five laptops or five hundred.
            </p>
          </div>
        )}

        <ol
          className="relative mt-14 grid gap-4 md:grid-cols-4"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* connector line */}
          <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-[34px] hidden h-px bg-ink-100 md:block">
            <m.div
              className="h-full bg-gradient-to-r from-brand-500 to-glow"
              animate={{ width: `${(active / (howItWorks.length - 1)) * 100}%` }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            />
          </div>
          {howItWorks.map((step, i) => {
            const isActive = i === active;
            const done = i < active;
            return (
              <li key={step.title} className="relative">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={isActive ? "step" : undefined}
                  className={cn(
                    "flex h-full w-full flex-col items-center rounded-3xl border p-6 text-center transition duration-300",
                    isActive ? "border-brand-200 bg-brand-50/50 shadow-lift" : "border-transparent hover:bg-ink-50",
                  )}
                >
                  <span
                    className={cn(
                      "relative z-10 grid size-[46px] place-items-center rounded-full border-2 transition duration-300",
                      isActive
                        ? "border-brand-500 bg-brand-500 text-white shadow-brand"
                        : done
                          ? "border-brand-500 bg-white text-brand-600"
                          : "border-ink-200 bg-white text-ink-400",
                    )}
                  >
                    <Icon name={step.icon} className="size-5" />
                  </span>
                  <span className="mt-5 font-mono text-xs text-ink-400">Step {i + 1}</span>
                  <span className="mt-1.5 text-[17px] font-semibold text-ink-950">{step.title}</span>
                  <AnimatePresence initial={false}>
                    <m.span
                      key={isActive ? "open" : "closed"}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={cn("mt-2 block text-[15px] leading-relaxed", isActive ? "text-ink-600" : "text-ink-400")}
                    >
                      {step.description}
                    </m.span>
                  </AnimatePresence>
                </button>
              </li>
            );
          })}
        </ol>
        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <QuoteButton size="lg" formId="how-it-works" title="Submit Your Requirement">
            Submit Your Requirement
          </QuoteButton>
        </div>
      </div>
    </section>
  );
}
