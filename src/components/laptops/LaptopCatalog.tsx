"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Check, SlidersHorizontal } from "lucide-react";
import { laptopCategories, useCaseTags, type Availability, type UseCaseTag } from "@/config/laptops";
import { cn } from "@/lib/utils";
import { QuoteButton } from "@/components/inquiry/QuoteButton";
import { LaptopVisual } from "./LaptopCard";

type AvailFilter = "all" | Availability;

export function LaptopCatalog() {
  const [avail, setAvail] = useState<AvailFilter>("all");
  const [tag, setTag] = useState<UseCaseTag | "all">("all");

  const items = useMemo(
    () =>
      laptopCategories.filter(
        (c) => (avail === "all" || c.availability.includes(avail)) && (tag === "all" || c.tags.includes(tag)),
      ),
    [avail, tag],
  );

  const chip = (active: boolean) =>
    cn(
      "rounded-full border px-4 py-2 text-sm font-medium transition",
      active ? "border-ink-950 bg-ink-950 text-white" : "border-ink-200 bg-white text-ink-600 hover:border-ink-400 hover:text-ink-900",
    );

  return (
    <div>
      {/* Filters */}
      <div className="sticky top-16 z-30 -mx-5 border-y border-ink-100 bg-white/85 px-5 py-4 backdrop-blur-xl sm:mx-0 sm:rounded-2xl sm:border lg:top-[84px]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="size-4 text-ink-400" aria-hidden />
            <div role="group" aria-label="Filter by availability" className="flex rounded-full bg-ink-100 p-1">
              {(["all", "rent", "buy"] as const).map((a) => (
                <button
                  key={a}
                  type="button"
                  aria-pressed={avail === a}
                  onClick={() => setAvail(a)}
                  className={cn(
                    "relative whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition",
                    avail === a ? "text-white" : "text-ink-600 hover:text-ink-900",
                  )}
                >
                  {avail === a && <m.span layoutId="avail-pill" className="absolute inset-0 rounded-full bg-brand-500" />}
                  <span className="relative">{a === "all" ? "All" : a === "rent" ? "For Rent" : "For Purchase"}</span>
                </button>
              ))}
            </div>
          </div>
          <div role="group" aria-label="Filter by use case" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:pb-0">
            <button type="button" aria-pressed={tag === "all"} onClick={() => setTag("all")} className={cn(chip(tag === "all"), "shrink-0")}>
              All uses
            </button>
            {useCaseTags.map((t) => (
              <button key={t} type="button" aria-pressed={tag === t} onClick={() => setTag(t)} className={cn(chip(tag === t), "shrink-0")}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-6 text-sm text-ink-400" aria-live="polite">
        Showing {items.length} of {laptopCategories.length} categories
      </p>

      <m.ul layout className="mt-6 grid gap-6">
        <AnimatePresence mode="popLayout">
          {items.map((c) => (
            <m.li
              layout
              key={c.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
            >
              <article
                id={c.id}
                className="grid scroll-mt-44 overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-soft transition hover:shadow-lift md:grid-cols-[0.9fr_1.1fr]"
              >
                <div className="relative min-h-60 bg-gradient-to-br from-ink-50 via-white to-brand-50/40">
                  <div className="absolute left-5 top-5 flex gap-1.5">
                    {c.availability.map((a) => (
                      <span key={a} className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-ink-700 shadow-soft ring-1 ring-ink-100">
                        {a === "rent" ? "Rent" : "Buy"}
                      </span>
                    ))}
                  </div>
                  <div className="absolute inset-0 p-6 pt-12">
                    <LaptopVisual c={c} sizes="(min-width: 768px) 40vw, 100vw" />
                  </div>
                </div>
                <div className="flex flex-col p-7 sm:p-9">
                  <h2 className="text-2xl font-semibold text-ink-950">{c.name}</h2>
                  <p className="mt-1 font-medium text-brand-600">{c.tagline}</p>
                  <p className="mt-4 leading-relaxed text-ink-500">{c.description}</p>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-400">Key specifications</h3>
                      <dl className="mt-3 space-y-2">
                        {c.specs.map((s) => (
                          <div key={s.label} className="text-sm">
                            <dt className="inline font-medium text-ink-800">{s.label}: </dt>
                            <dd className="inline text-ink-500">{s.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-400">Suitable for</h3>
                      <ul className="mt-3 space-y-2">
                        {c.useCases.map((u) => (
                          <li key={u} className="flex items-start gap-2 text-sm text-ink-700">
                            <Check className="mt-0.5 size-4 shrink-0 text-brand-500" aria-hidden /> {u}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 border-t border-ink-100 pt-6 sm:flex-row sm:items-center">
                    {c.availability.includes("rent") && (
                      <QuoteButton
                        requirement="rental"
                        interest={`laptops:${c.id}`}
                        formId="catalog"
                        title={`Rental quote — ${c.name}`}
                        description="Tell us the quantity and tenure — we'll send a customised rental quotation."
                      >
                        Rental Inquiry
                      </QuoteButton>
                    )}
                    {c.availability.includes("buy") && (
                      <QuoteButton
                        variant="secondary"
                        requirement="purchase"
                        interest={`laptops:${c.id}`}
                        formId="catalog"
                        title={`Purchase quote — ${c.name}`}
                        description="Share your quantity and preferred configuration — we'll send a purchase quotation."
                      >
                        Purchase Inquiry
                      </QuoteButton>
                    )}
                    <p className="text-xs text-ink-400 sm:ml-auto sm:max-w-[12rem] sm:text-right">
                      Models &amp; availability confirmed in your quotation.
                    </p>
                  </div>
                </div>
              </article>
            </m.li>
          ))}
        </AnimatePresence>
      </m.ul>

      {items.length === 0 && (
        <div className="mt-6 rounded-3xl border border-dashed border-ink-200 p-12 text-center">
          <p className="text-ink-600">No categories match these filters.</p>
          <button
            type="button"
            onClick={() => {
              setAvail("all");
              setTag("all");
            }}
            className="mt-4 text-sm font-medium text-brand-600 underline underline-offset-4"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
