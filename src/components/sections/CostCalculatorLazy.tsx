"use client";

import dynamic from "next/dynamic";

/** The calculator is interactive-only, so it is split into its own chunk. */
export const CostCalculatorLazy = dynamic(() => import("./CostCalculator").then((m) => m.CostCalculator), {
  ssr: false,
  loading: () => <div className="h-[560px] animate-pulse rounded-3xl bg-ink-50" aria-label="Loading calculator" />,
});
