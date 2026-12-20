import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { homeSolutions } from "@/config/solutions";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { LaptopIllustration } from "@/components/laptops/LaptopIllustration";

export function SolutionsOverview() {
  return (
    <Section id="solutions" labelledBy="solutions-title">
      <SectionHeading
        id="solutions-title"
        eyebrow="Rental & Sales Solutions"
        title={
          <>
            One partner for every way your business <span className="text-gradient-dark">gets laptops</span>
          </>
        }
        description="Rent when you need flexibility, buy when you need ownership — or combine both. RentFoxxy brings corporate laptop rental and business laptop sales together under one roof."
      />
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {homeSolutions.map((s, i) => (
          <Reveal key={s.href} delay={i * 0.08}>
            <Link
              href={s.href}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-gradient-to-b from-white to-ink-50/60 p-8 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift sm:p-10"
            >
              <div aria-hidden className="absolute -right-24 -top-24 size-64 rounded-full bg-brand-500/0 blur-3xl transition duration-500 group-hover:bg-brand-500/15" />
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-600">{s.eyebrow}</p>
                  <h3 className="mt-3 max-w-md text-2xl font-semibold leading-snug text-ink-950 sm:text-[1.7rem]">{s.title}</h3>
                </div>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-ink-200 bg-white text-ink-700 transition group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white">
                  <ArrowUpRight className="size-5" aria-hidden />
                </span>
              </div>
              <p className="mt-4 max-w-lg text-ink-500">{s.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {s.bullets.map((b) => (
                  <li key={b} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm text-ink-700 ring-1 ring-ink-100">
                    <Check className="size-3.5 text-brand-500" aria-hidden /> {b}
                  </li>
                ))}
              </ul>
              <div className="relative mt-8 flex items-end justify-between">
                <span className="text-[15px] font-semibold text-ink-950 underline decoration-brand-500/40 decoration-2 underline-offset-4 transition group-hover:decoration-brand-500">
                  {s.cta}
                </span>
                <LaptopIllustration
                  variant={i === 0 ? "business" : "premium"}
                  className="-mb-4 -mr-4 w-48 transition duration-500 group-hover:-translate-y-1 group-hover:scale-[1.03] sm:w-60"
                />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
