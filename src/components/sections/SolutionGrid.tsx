import { Check } from "lucide-react";
import type { Solution } from "@/config/solutions";
import type { RequirementType } from "@/lib/leads/schema";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { QuoteButton } from "@/components/inquiry/QuoteButton";

/** Detailed solution cards with anchor ids (linked from the footer & home). */
export function SolutionGrid({ items, requirement, ctaPrefix }: { items: Solution[]; requirement: RequirementType; ctaPrefix: string }) {
  return (
    <ul className="mt-14 grid gap-6 lg:grid-cols-2">
      {items.map((s, i) => (
        <Reveal
          as="li"
          key={s.id}
          delay={(i % 2) * 0.06}
          className={items.length % 2 === 1 && i === items.length - 1 ? "lg:col-span-2" : undefined}
        >
          <article
            id={s.id}
            className="group relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white p-7 shadow-soft transition duration-300 hover:border-brand-200 hover:shadow-lift sm:p-8"
          >
            <div aria-hidden className="absolute -right-16 -top-16 size-48 rounded-full bg-brand-500/0 blur-3xl transition duration-500 group-hover:bg-brand-500/10" />
            <div className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-brand">
                <Icon name={s.icon} className="size-5.5" />
              </span>
              <h3 className="text-xl font-semibold text-ink-950">{s.title}</h3>
            </div>
            <p className="mt-5 leading-relaxed text-ink-500">{s.summary}</p>
            <ul className="mt-5 space-y-2.5">
              {s.points.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-[15px] text-ink-700">
                  <Check className="mt-0.5 size-4.5 shrink-0 text-brand-500" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-4 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-ink-400">
                <span className="font-medium text-ink-600">Ideal for:</span> {s.idealFor}
              </p>
              <QuoteButton
                size="sm"
                variant="dark"
                requirement={requirement}
                interest={`${requirement}:${s.id}`}
                formId={`solution-${s.id}`}
                title={`${ctaPrefix} — ${s.title}`}
              >
                Get a Quote
              </QuoteButton>
            </div>
          </article>
        </Reveal>
      ))}
    </ul>
  );
}
