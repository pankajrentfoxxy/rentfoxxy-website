"use client";

import { useState } from "react";
import { Building2, Check, Laptop } from "lucide-react";
import { rentVsBuy } from "@/config/comparison";
import { cn } from "@/lib/utils";

type Focus = "rent" | "buy" | null;

export function RentBuyTable() {
  const [focus, setFocus] = useState<Focus>(null);

  const card = (side: "rent" | "buy") => {
    const isRent = side === "rent";
    const dim = focus !== null && focus !== side;
    return (
      <div
        className={cn(
          "group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border p-7 text-left transition duration-300 sm:p-8",
          isRent
            ? "border-brand-200 bg-gradient-to-b from-brand-50 to-white shadow-[0_20px_50px_-24px_rgb(249_97_26/0.45)]"
            : "border-ink-100 bg-white shadow-soft",
          focus === side && "ring-4 ring-brand-500/15",
          dim && "opacity-50",
          "hover:-translate-y-0.5",
        )}
      >
        {isRent && <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 to-glow" />}
        <button
          type="button"
          onClick={() => setFocus((f) => (f === side ? null : side))}
          aria-pressed={focus === side}
          className="flex items-center gap-3 rounded-xl text-left after:absolute after:inset-0 after:content-['']"
        >
          <span
            className={cn(
              "grid size-11 place-items-center rounded-xl",
              isRent ? "bg-brand-500 text-white shadow-brand" : "bg-ink-100 text-ink-600",
            )}
          >
            {isRent ? <Laptop className="size-5" aria-hidden /> : <Building2 className="size-5" aria-hidden />}
          </span>
          <span>
            <span className="block text-lg font-semibold text-ink-950">{isRent ? "Renting with RentFoxxy" : "Buying Laptops"}</span>
            <span className="block text-sm text-ink-400">{isRent ? "Flexibility & lower upfront cost" : "Permanent ownership"}</span>
          </span>
        </button>
        <dl className="mt-6 divide-y divide-ink-100">
          {rentVsBuy.map((r) => (
            <div key={r.parameter} className="flex items-start justify-between gap-4 py-3.5">
              <dt className="text-sm text-ink-400">{r.parameter}</dt>
              <dd className={cn("flex items-start gap-2 text-right text-[15px] font-medium", isRent ? "text-ink-900" : "text-ink-600")}>
                {isRent && r.favours === "rent" && <Check className="mt-0.5 size-4 shrink-0 text-brand-500" aria-hidden />}
                {!isRent && r.favours === "buy" && <Check className="mt-0.5 size-4 shrink-0 text-ink-500" aria-hidden />}
                {isRent ? r.renting : r.buying}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    );
  };

  return (
    <div className="mt-14">
      <div className="grid gap-6 lg:grid-cols-2">
        {card("rent")}
        {card("buy")}
      </div>
      <p className="mt-4 text-center text-sm text-ink-400">Select a card to focus on one option.</p>
    </div>
  );
}
