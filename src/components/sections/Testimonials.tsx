import { Quote } from "lucide-react";
import { testimonials } from "@/config/content";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

/** Renders only verified testimonials; the whole section is hidden while none exist. */
export function Testimonials() {
  const items = testimonials.filter((t) => t.verified);
  if (items.length === 0) return null;
  return (
    <Section id="testimonials" labelledBy="testimonials-title">
      <SectionHeading id="testimonials-title" eyebrow="Customer Stories" title="What businesses say about RentFoxxy" />
      <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((t, i) => (
          <Reveal as="li" key={t.name + t.company} delay={(i % 3) * 0.06}>
            <figure className="flex h-full flex-col rounded-3xl border border-ink-100 bg-white p-7 shadow-soft">
              <Quote className="size-7 text-brand-500" aria-hidden />
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-700">“{t.quote}”</blockquote>
              <figcaption className="mt-6 border-t border-ink-100 pt-5">
                <p className="font-semibold text-ink-950">{t.name}</p>
                <p className="text-sm text-ink-500">
                  {t.role}, {t.company}
                </p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
