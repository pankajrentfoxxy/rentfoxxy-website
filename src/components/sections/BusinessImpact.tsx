import { businessImpact } from "@/config/content";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { QuoteButton } from "@/components/inquiry/QuoteButton";
import { StatsBand } from "./StatsBand";

export function BusinessImpact() {
  return (
    <Section id="business-impact" tone="dark" labelledBy="impact-title" className="overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-grid-dark mask-radial opacity-70" />
      <div aria-hidden className="absolute left-1/2 top-0 h-72 w-[60rem] -translate-x-1/2 rounded-full bg-brand-500/15 blur-[120px]" />
      <div className="relative">
        <SectionHeading
          id="impact-title"
          dark
          eyebrow="Business Impact"
          title={
            <>
              Focus on Growing Your Business. <span className="text-gradient">We&apos;ll Help Power Your Technology.</span>
            </>
          }
          description="Laptops are essential, but managing them shouldn't slow you down. Here's how RentFoxxy helps businesses spend less time and capital on hardware."
        />
        <StatsBand />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {businessImpact.map((b, i) => (
            <Reveal as="li" key={b.title} delay={(i % 3) * 0.06} className="group relative bg-ink-950 p-8 transition hover:bg-ink-900">
              <span className="font-mono text-xs text-ink-500">{String(i + 1).padStart(2, "0")}</span>
              <span className="mt-5 grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-brand transition group-hover:scale-105">
                <Icon name={b.icon} className="size-5.5" />
              </span>
              <h3 className="mt-6 text-lg font-semibold text-white">{b.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-400">{b.description}</p>
            </Reveal>
          ))}
        </ul>
        <div className="mt-12 flex justify-center">
          <QuoteButton size="lg" formId="impact" title="Get a Customized Rental Plan">
            Get a Customized Rental Plan
          </QuoteButton>
        </div>
      </div>
    </Section>
  );
}
