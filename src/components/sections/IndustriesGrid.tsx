import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/config/industries";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";

export function IndustriesGrid() {
  return (
    <Section id="industries" tone="muted" labelledBy="industries-title">
      <SectionHeading
        id="industries-title"
        eyebrow="Industries We Serve"
        title={
          <>
            Laptop solutions shaped around <span className="text-gradient-dark">how your industry works</span>
          </>
        }
        description="From fast-hiring startups to enterprise delivery centres and classrooms, every industry uses laptops differently. We plan around yours."
      />
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((ind, i) => (
          <Reveal as="li" key={ind.id} delay={(i % 4) * 0.05} className={i === 0 ? "lg:col-span-2" : undefined}>
            <Link
              href={`/industries#${ind.id}`}
              className="group relative flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-ink-950 text-white transition group-hover:bg-brand-500">
                  <Icon name={ind.icon} className="size-5" />
                </span>
                <ArrowUpRight className="size-5 text-ink-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-500" aria-hidden />
              </div>
              <h3 className="mt-5 text-[17px] font-semibold text-ink-950">{ind.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{ind.short}</p>
            </Link>
          </Reveal>
        ))}
        <Reveal as="li" delay={0.15} className="sm:col-span-2 lg:col-span-4">
          <Link
            href="/industries"
            className="group flex h-full flex-col justify-between gap-4 rounded-2xl sm:flex-row sm:items-center bg-gradient-to-br from-brand-500 to-brand-700 p-6 text-white shadow-brand transition hover:-translate-y-0.5"
          >
            <p className="text-lg font-semibold leading-snug">Explore how we support each industry</p>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium">
              View all industries <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
            </span>
          </Link>
        </Reveal>
      </ul>
    </Section>
  );
}
