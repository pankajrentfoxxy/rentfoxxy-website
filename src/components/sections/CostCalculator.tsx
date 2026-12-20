"use client";

import { useId, useMemo, useState } from "react";
import { m } from "framer-motion";
import { Calculator, Info } from "lucide-react";
import { cn, formatINR } from "@/lib/utils";
import { useInquiry } from "@/components/inquiry/InquiryProvider";

type Mode = "compare" | "rental";

const clampInt = (v: string, min: number, max: number) => {
  const n = parseInt(v.replace(/\D/g, ""), 10);
  if (Number.isNaN(n)) return min;
  return Math.min(max, Math.max(min, n));
};

/**
 * Rental vs purchase estimator. All money inputs start EMPTY — we never
 * pre-fill prices we cannot stand behind. Results are clearly labelled as
 * estimates and lead to a real quotation request.
 */
export function CostCalculator({ mode = "compare" }: { mode?: Mode }) {
  const uid = useId();
  const { open } = useInquiry();
  const [laptops, setLaptops] = useState(10);
  const [months, setMonths] = useState(12);
  const [monthly, setMonthly] = useState("");
  const [price, setPrice] = useState("");

  const r = useMemo(() => {
    const rent = parseFloat(monthly) || 0;
    const buy = parseFloat(price) || 0;
    const rentalTotal = laptops * months * rent;
    const purchaseTotal = laptops * buy;
    const monthlyFleet = laptops * rent;
    const breakEven = rent > 0 && buy > 0 ? buy / rent : null;
    return {
      rent,
      buy,
      rentalTotal,
      purchaseTotal,
      monthlyFleet,
      diff: purchaseTotal - rentalTotal,
      breakEven,
      ready: mode === "rental" ? rent > 0 : rent > 0 && buy > 0,
    };
  }, [laptops, months, monthly, price, mode]);

  const max = Math.max(r.rentalTotal, r.purchaseTotal, 1);

  const requestQuote = () =>
    open({
      formId: mode === "rental" ? "rental-calculator" : "rent-vs-buy-calculator",
      title: "Get an Actual Quotation",
      description: `Share your details and we'll send a real quotation for ${laptops} laptop${laptops > 1 ? "s" : ""}${
        mode === "rental" || r.rent ? ` for ${months} month${months > 1 ? "s" : ""}` : ""
      }.`,
      requirement: mode === "rental" ? "rental" : "both",
      quantity: laptops,
      interest: `calculator:${laptops}x${months}m`,
      submitLabel: "Request Actual Quotation",
    });

  const moneyInput = (id: string, label: string, value: string, set: (v: string) => void, hint: string) => (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink-700">
        {label}
      </label>
      <div className="relative mt-2">
        <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-ink-400">₹</span>
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={0}
          placeholder="Enter amount"
          value={value}
          onChange={(e) => set(e.target.value.replace(/[^\d.]/g, "").slice(0, 10))}
          className="h-12 w-full rounded-xl border border-ink-200 bg-white pl-9 pr-4 text-[15px] font-medium text-ink-950 outline-none transition placeholder:font-normal placeholder:text-ink-300 focus:border-brand-400 focus:ring-4 focus:ring-brand-500/15"
          aria-describedby={`${id}-hint`}
        />
      </div>
      <p id={`${id}-hint`} className="mt-1.5 text-xs text-ink-400">
        {hint}
      </p>
    </div>
  );

  const slider = (
    id: string,
    label: string,
    value: number,
    set: (n: number) => void,
    min: number,
    maxV: number,
    unit: string,
  ) => (
    <div>
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-medium text-ink-700">
          {label}
        </label>
        <div className="flex items-center gap-1.5 rounded-lg border border-ink-200 bg-white px-2 focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-500/15">
          <input
            type="number"
            aria-label={`${label} (exact)`}
            value={value}
            min={min}
            max={maxV}
            onChange={(e) => set(clampInt(e.target.value, min, maxV))}
            className="h-8 w-16 bg-transparent text-right text-[15px] font-semibold text-ink-950 outline-none"
          />
          <span className="text-xs text-ink-400">{unit}</span>
        </div>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={maxV}
        value={value}
        onChange={(e) => set(Number(e.target.value))}
        className="mt-3 w-full accent-brand-500"
      />
    </div>
  );

  return (
    <div className="overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-lift">
      <div className="grid lg:grid-cols-[1fr_1.05fr]">
        {/* Inputs */}
        <div className="border-b border-ink-100 p-7 sm:p-9 lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100">
              <Calculator className="size-5" aria-hidden />
            </span>
            <div>
              <h3 className="text-xl font-semibold text-ink-950">
                {mode === "rental" ? "Laptop Rental Cost Calculator" : "Rental vs Purchase Calculator"}
              </h3>
              <p className="text-sm text-ink-400">Enter your own figures to get an estimate</p>
            </div>
          </div>
          <div className="mt-8 space-y-7">
            {slider(`${uid}-n`, "Number of laptops", laptops, setLaptops, 1, 500, "units")}
            {slider(`${uid}-m`, "Rental duration", months, setMonths, 1, 48, "months")}
            <div className={cn("grid gap-5", mode === "compare" && "sm:grid-cols-2")}>
              {moneyInput(`${uid}-rent`, "Estimated monthly rental (per laptop)", monthly, setMonthly, "Your estimate or a quoted rate")}
              {mode === "compare" &&
                moneyInput(`${uid}-buy`, "Estimated purchase price (per laptop)", price, setPrice, "Price of a comparable laptop")}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="relative bg-ink-950 p-7 text-white sm:p-9" aria-live="polite">
          <div aria-hidden className="absolute -right-20 -top-20 size-64 rounded-full bg-brand-500/25 blur-3xl" />
          <div className="relative">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-300">Estimated results</p>

            {!r.ready ? (
              <div className="mt-8 rounded-2xl border border-dashed border-white/15 p-6 text-center">
                <p className="text-ink-300">
                  Enter {mode === "rental" ? "an estimated monthly rental" : "estimated rental and purchase prices"} to see your
                  estimate.
                </p>
                <p className="mt-2 text-sm text-ink-500">Don&apos;t have figures yet? Request a quotation and we&apos;ll provide actual pricing.</p>
              </div>
            ) : mode === "rental" ? (
              <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                <ResultTile label="Estimated monthly cost (all laptops)" value={formatINR(r.monthlyFleet)} />
                <ResultTile label={`Estimated total for ${months} months`} value={formatINR(r.rentalTotal)} highlight />
              </dl>
            ) : (
              <>
                <dl className="mt-6 space-y-5">
                  <Bar label={`Estimated rental cost · ${months} mo`} value={r.rentalTotal} max={max} tone="brand" />
                  <Bar label="Estimated purchase cost" value={r.purchaseTotal} max={max} tone="ink" />
                </dl>
                <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-sm text-ink-400">Estimated difference</p>
                  <p className="mt-1 text-3xl font-semibold tracking-tight">{formatINR(Math.abs(r.diff))}</p>
                  <p className="mt-1.5 text-sm text-ink-300">
                    {r.diff > 0
                      ? `Renting is estimated to cost less than buying over ${months} months.`
                      : r.diff < 0
                        ? `Buying is estimated to cost less over ${months} months — renting may still help with cash flow and flexibility.`
                        : "Both options are estimated to cost about the same."}
                  </p>
                  {r.breakEven !== null && (
                    <p className="mt-3 text-xs text-ink-500">
                      Rental reaches the purchase price after ~{r.breakEven.toFixed(1)} months (before maintenance, upgrades or resale value).
                    </p>
                  )}
                </div>
              </>
            )}

            <button
              type="button"
              onClick={requestQuote}
              className="mt-7 inline-flex h-12 w-full items-center justify-center rounded-full bg-brand-500 font-semibold text-white shadow-brand transition hover:bg-brand-600"
            >
              Request an Actual Quotation
            </button>
            <p className="mt-4 flex gap-2 text-xs leading-relaxed text-ink-500">
              <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
              Results are estimates based only on the figures you enter. They exclude taxes, maintenance, insurance, depreciation
              and resale value, and are not a quotation or offer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResultTile({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={cn("rounded-2xl border p-5", highlight ? "border-brand-400/30 bg-brand-500/10" : "border-white/10 bg-white/[0.04]")}>
      <dt className="text-sm text-ink-400">{label}</dt>
      <dd className="mt-1 text-2xl font-semibold tracking-tight">{value}</dd>
    </div>
  );
}

function Bar({ label, value, max, tone }: { label: string; value: number; max: number; tone: "brand" | "ink" }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <dt className="text-sm text-ink-300">{label}</dt>
        <dd className="text-lg font-semibold">{formatINR(value)}</dd>
      </div>
      <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/[0.06]">
        <m.div
          className={cn("h-full rounded-full", tone === "brand" ? "bg-gradient-to-r from-brand-500 to-glow" : "bg-ink-400")}
          initial={false}
          animate={{ width: `${Math.max(2, (value / max) * 100)}%` }}
          transition={{ type: "spring", stiffness: 140, damping: 22 }}
        />
      </div>
    </div>
  );
}
