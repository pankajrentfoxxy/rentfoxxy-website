"use client";

import { useState } from "react";
import { m } from "framer-motion";
import { Check, Minus } from "lucide-react";
import { partnerComparison } from "@/config/comparison";
import { cn } from "@/lib/utils";
import { QuoteButton } from "@/components/inquiry/QuoteButton";

/**
 * RentFoxxy vs a generic "Traditional Rental Providers" category.
 * Desktop: full table with row focus. Mobile: toggle between the two columns.
 */
export function PartnerComparison() {
  const [active, setActive] = useState<number | null>(null);
  const [mobileView, setMobileView] = useState<"rentfoxxy" | "traditional">("rentfoxxy");

  return (
    <div className="mt-20">
      <h3 className="text-center text-2xl font-semibold text-ink-950 sm:text-3xl">RentFoxxy vs Traditional Rental Providers</h3>
      <p className="mx-auto mt-3 max-w-2xl text-center text-ink-500">
        A general comparison with the typical rental model — not with any specific company.
      </p>

      {/* Mobile toggle */}
      <div className="mx-auto mt-8 flex w-full max-w-sm rounded-full bg-ink-100 p-1 md:hidden" role="tablist" aria-label="Comparison view">
        {(["rentfoxxy", "traditional"] as const).map((v) => (
          <button
            key={v}
            role="tab"
            aria-selected={mobileView === v}
            onClick={() => setMobileView(v)}
            className={cn(
              "relative flex-1 rounded-full py-2.5 text-sm font-semibold transition",
              mobileView === v ? "text-white" : "text-ink-600",
            )}
          >
            {mobileView === v && (
              <m.span layoutId="cmp-pill" className={cn("absolute inset-0 rounded-full", v === "rentfoxxy" ? "bg-brand-500" : "bg-ink-700")} />
            )}
            <span className="relative">{v === "rentfoxxy" ? "RentFoxxy" : "Traditional"}</span>
          </button>
        ))}
      </div>
      <ul className="mt-6 space-y-3 md:hidden">
        {partnerComparison.map((row) => (
          <li key={row.parameter} className="rounded-2xl border border-ink-100 bg-white p-5 shadow-soft">
            <p className="text-xs font-medium uppercase tracking-wider text-ink-400">{row.parameter}</p>
            <p className="mt-2 flex gap-2.5 text-[15px] text-ink-800">
              {mobileView === "rentfoxxy" ? (
                <Check className="mt-0.5 size-4.5 shrink-0 text-brand-500" aria-hidden />
              ) : (
                <Minus className="mt-0.5 size-4.5 shrink-0 text-ink-300" aria-hidden />
              )}
              {mobileView === "rentfoxxy" ? row.rentfoxxy : row.traditional}
            </p>
          </li>
        ))}
      </ul>

      {/* Desktop table */}
      <div className="mt-10 hidden overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-soft md:block">
        <table className="w-full text-left">
          <caption className="sr-only">Comparison of RentFoxxy with traditional laptop rental providers</caption>
          <thead>
            <tr className="border-b border-ink-100">
              <th scope="col" className="w-[24%] px-6 py-5 text-sm font-medium text-ink-400">
                Parameter
              </th>
              <th scope="col" className="relative w-[40%] bg-brand-50/60 px-6 py-5">
                <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 to-glow" />
                <span className="text-base font-semibold text-ink-950">RentFoxxy</span>
              </th>
              <th scope="col" className="px-6 py-5 text-base font-semibold text-ink-500">
                Traditional Rental Providers
              </th>
            </tr>
          </thead>
          <tbody onMouseLeave={() => setActive(null)}>
            {partnerComparison.map((row, i) => (
              <tr
                key={row.parameter}
                onMouseEnter={() => setActive(i)}
                className={cn(
                  "border-b border-ink-100 transition-colors last:border-0",
                  active !== null && active !== i && "opacity-55",
                )}
              >
                <th scope="row" className="px-6 py-4.5 text-[15px] font-medium text-ink-800">
                  {row.parameter}
                </th>
                <td className={cn("bg-brand-50/60 px-6 py-4.5 text-[15px] text-ink-800 transition-colors", active === i && "bg-brand-100/70")}>
                  <span className="flex gap-2.5">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-500 text-white">
                      <Check className="size-3" aria-hidden />
                    </span>
                    {row.rentfoxxy}
                  </span>
                </td>
                <td className="px-6 py-4.5 text-[15px] text-ink-500">
                  <span className="flex gap-2.5">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-ink-100 text-ink-400">
                      <Minus className="size-3" aria-hidden />
                    </span>
                    {row.traditional}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-10 flex justify-center">
        <QuoteButton size="lg" formId="partner-comparison" title="Talk to a Laptop Rental Expert">
          Talk to a Laptop Rental Expert
        </QuoteButton>
      </div>
    </div>
  );
}
