import Image from "next/image";
import type { LaptopCategory } from "@/config/laptops";
import { LaptopIllustration } from "./LaptopIllustration";
import { QuoteButton } from "@/components/inquiry/QuoteButton";

export function LaptopVisual({ c, sizes = "(min-width: 1024px) 33vw, 100vw" }: { c: LaptopCategory; sizes?: string }) {
  return c.image ? (
    <Image src={c.image} alt={c.imageAlt} fill sizes={sizes} className="object-contain p-6" />
  ) : (
    <LaptopIllustration variant={c.illustration} title={c.imageAlt} className="h-full w-full p-4" />
  );
}

/** Compact category card used on the home & sales pages. */
export function LaptopCard({ c, headingLevel = "h3" }: { c: LaptopCategory; headingLevel?: "h3" | "h4" }) {
  const H = headingLevel;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[16/10] bg-gradient-to-b from-ink-50 to-white">
        <div aria-hidden className="absolute inset-x-10 bottom-4 h-10 rounded-full bg-brand-500/0 blur-2xl transition duration-500 group-hover:bg-brand-500/20" />
        <div className="relative h-full transition duration-500 group-hover:scale-[1.04]">
          <LaptopVisual c={c} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <H className="text-lg font-semibold text-ink-950">{c.name}</H>
        <p className="mt-1 text-sm text-ink-500">{c.tagline}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {c.useCases.slice(0, 3).map((u) => (
            <li key={u} className="rounded-full bg-ink-50 px-2.5 py-1 text-xs text-ink-600">
              {u}
            </li>
          ))}
        </ul>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-6">
          <QuoteButton
            size="sm"
            arrow={false}
            requirement="rental"
            interest={`laptops:${c.id}`}
            formId="laptop-card"
            title={`Rent ${c.name}`}
            description="Tell us how many you need and for how long — we'll send a customised rental quotation."
          >
            Rent
          </QuoteButton>
          <QuoteButton
            size="sm"
            variant="secondary"
            arrow={false}
            requirement="purchase"
            interest={`laptops:${c.id}`}
            formId="laptop-card"
            title={`Buy ${c.name}`}
            description="Share your quantity and configuration — we'll send a purchase quotation."
          >
            Buy
          </QuoteButton>
        </div>
      </div>
    </article>
  );
}
