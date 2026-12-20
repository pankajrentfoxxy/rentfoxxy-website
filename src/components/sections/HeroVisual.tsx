import Image from "next/image";
import { Check, Laptop, Truck, Users } from "lucide-react";
import { siteConfig } from "@/config/site";

/**
 * Hero visual: a crisp CSS-rendered laptop showing an illustrative quotation
 * workflow (no real customer data or statistics). If `siteConfig.heroImage`
 * is set, a photo (e.g. professionals at work) is layered behind it.
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[640px] sm:py-12 lg:max-w-none" aria-hidden="true">
      {/* glow */}
      <div className="absolute -inset-10 rounded-full bg-brand-500/25 blur-[90px]" />
      <div className="absolute -bottom-10 right-0 h-48 w-72 rounded-full bg-glow/20 blur-[80px]" />

      {siteConfig.heroImage && (
        <div className="absolute -right-6 -top-10 hidden h-72 w-60 overflow-hidden rounded-3xl ring-1 ring-white/10 lg:block">
          <Image src={siteConfig.heroImage} alt="" fill sizes="240px" className="object-cover" priority />
        </div>
      )}

      {/* Laptop */}
      <div className="relative [perspective:1600px]">
        <div className="relative mx-auto w-[92%] [transform:rotateX(6deg)] [transform-origin:bottom]">
          {/* lid */}
          <div className="rounded-t-[18px] rounded-b-md bg-gradient-to-b from-ink-600 to-ink-800 p-[9px] shadow-[0_40px_80px_-20px_rgb(0_0_0/0.6)] ring-1 ring-white/10">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[8px] bg-ink-950">
              <ScreenUI />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.07] via-transparent to-transparent" />
            </div>
          </div>
        </div>
        {/* base */}
        <div className="relative mx-auto h-4 w-full rounded-b-[18px] rounded-t-sm bg-gradient-to-b from-ink-300 via-ink-400 to-ink-600 shadow-[0_20px_40px_-10px_rgb(0_0_0/0.6)]">
          <div className="absolute left-1/2 top-0 h-1.5 w-24 -translate-x-1/2 rounded-b-lg bg-ink-500/80" />
        </div>
      </div>

      {/* floating chips */}
      <div className="absolute -left-2 top-0 hidden animate-float rounded-2xl border border-white/10 bg-ink-900/80 p-3 pr-4 shadow-2xl backdrop-blur-xl sm:flex sm:items-center sm:gap-3 lg:-left-6">
        <span className="grid size-9 place-items-center rounded-xl bg-brand-500/15 text-brand-300">
          <Users className="size-4.5" />
        </span>
        <span>
          <span className="block text-[11px] text-ink-400">New team onboarding</span>
          <span className="block text-sm font-semibold text-white">Laptops ready on day one</span>
        </span>
      </div>
      <div className="absolute -right-2 bottom-0 hidden animate-float rounded-2xl border border-white/10 bg-ink-900/80 p-3 pr-4 shadow-2xl backdrop-blur-xl [animation-delay:-3.5s] sm:flex sm:items-center sm:gap-3 lg:-right-4">
        <span className="grid size-9 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
          <Truck className="size-4.5" />
        </span>
        <span>
          <span className="block text-[11px] text-ink-400">Delivery</span>
          <span className="block text-sm font-semibold text-white">Coordinated to your schedule</span>
        </span>
      </div>
    </div>
  );
}

function ScreenUI() {
  const rows = [
    { label: "Developer laptops", qty: "16 GB · 512 GB SSD", tag: "Rental", tone: "bg-brand-500/15 text-brand-300" },
    { label: "Business laptops", qty: "8 GB · 256 GB SSD", tag: "Rental", tone: "bg-brand-500/15 text-brand-300" },
    { label: "MacBook Pro", qty: "Apple silicon", tag: "Purchase", tone: "bg-sky-400/15 text-sky-300" },
  ];
  return (
    <div className="absolute inset-0 flex text-[10px] text-ink-300 sm:text-[11px]">
      {/* sidebar */}
      <div className="hidden w-[22%] flex-col gap-2 border-r border-white/5 bg-white/[0.02] p-3 sm:flex">
        <div className="mb-2 flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-red-400/80" />
          <span className="size-2 rounded-full bg-amber-400/80" />
          <span className="size-2 rounded-full bg-emerald-400/80" />
        </div>
        {["Requirement", "Configuration", "Quotation", "Delivery"].map((s, i) => (
          <div key={s} className={`rounded-md px-2 py-1.5 ${i === 2 ? "bg-brand-500/15 text-brand-200" : "text-ink-400"}`}>
            {s}
          </div>
        ))}
      </div>
      {/* main */}
      <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[9px] uppercase tracking-widest text-ink-500">Quotation</p>
            <p className="text-[13px] font-semibold text-white sm:text-[15px]">Customised laptop plan</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2 py-1 text-[9px] font-medium text-emerald-300">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" /> In progress
          </span>
        </div>
        <div className="space-y-1.5">
          {rows.map((r) => (
            <div key={r.label} className="flex items-center gap-2.5 rounded-lg border border-white/5 bg-white/[0.03] px-2.5 py-2">
              <span className="grid size-6 place-items-center rounded-md bg-white/5 text-ink-300">
                <Laptop className="size-3.5" />
              </span>
              <span className="flex-1">
                <span className="block font-medium text-ink-100">{r.label}</span>
                <span className="block text-[9px] text-ink-500">{r.qty}</span>
              </span>
              <span className={`rounded-full px-2 py-0.5 text-[9px] font-medium ${r.tone}`}>{r.tag}</span>
            </div>
          ))}
        </div>
        <div className="mt-auto grid grid-cols-3 gap-1.5">
          {["Configured", "Quality checked", "Ready to ship"].map((s) => (
            <div key={s} className="flex items-center gap-1 rounded-md bg-white/[0.03] px-2 py-1.5 text-[9px] text-ink-300">
              <Check className="size-3 text-emerald-400" /> {s}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
