import { Check } from "lucide-react";
import type { RequirementType } from "@/lib/leads/schema";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { InquiryForm } from "@/components/forms/InquiryForm";

/** A page-level quotation form section (rental, sales, contact). */
export function InlineQuote({
  id = "quote",
  eyebrow = "Free Quotation",
  title,
  description,
  points,
  formId,
  requirement,
  submitLabel,
  showMessage,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description: string;
  points: string[];
  formId: string;
  requirement?: RequirementType;
  submitLabel?: string;
  showMessage?: boolean;
}) {
  return (
    <Section id={id} tone="muted" labelledBy={`${id}-title`} className="scroll-mt-20">
      <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id={`${id}-title`} className="mt-4 text-3xl font-semibold leading-tight text-ink-950 sm:text-4xl">
            {title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-500">{description}</p>
          <ul className="mt-8 space-y-3.5">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-ink-700">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-500 text-white">
                  <Check className="size-3.5" aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-lift sm:p-9">
          <InquiryForm formId={formId} defaultRequirement={requirement} submitLabel={submitLabel} showMessage={showMessage} />
        </div>
      </div>
    </Section>
  );
}
