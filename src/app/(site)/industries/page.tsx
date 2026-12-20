import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { industries } from "@/config/industries";
import { getCategory } from "@/config/laptops";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { QuoteButton } from "@/components/inquiry/QuoteButton";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FinalCta } from "@/components/sections/FinalCta";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Laptop Rental for IT Companies, Startups & BPOs",
  description:
    "Laptop rental and sales for IT companies, startups, enterprises, BPO & KPO, educational institutions, staffing firms and event companies across India.",
  path: "/industries",
  keywords: ["laptop rental for IT companies", "laptop rental for startups", "laptop rental for employees", "corporate laptop rental", "bulk laptop rental"],
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries We Serve"
        crumbs={[{ name: "Industries", href: "/industries" }]}
        title={
          <>
            Laptop solutions built for <span className="text-gradient">your industry</span>
          </>
        }
        description="Every industry uses laptops differently — different volumes, configurations and timelines. Here's how RentFoxxy supports each one with laptop rental and purchase solutions."
      >
        <QuoteButton size="lg" formId="industries-hero">
          Get a Free Quote
        </QuoteButton>
      </PageHero>

      {/* Industry jump nav */}
      <nav aria-label="Industries" className="sticky top-16 z-30 border-b border-ink-100 bg-white/85 backdrop-blur-xl lg:top-[72px]">
        <Container>
          <ul className="-mx-1 flex gap-1 overflow-x-auto px-1 py-3">
            {industries.map((ind) => (
              <li key={ind.id} className="shrink-0">
                <a href={`#${ind.id}`} className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium text-ink-600 transition hover:bg-ink-50 hover:text-ink-950">
                  <Icon name={ind.icon} className="size-4 text-brand-500" />
                  {ind.name}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <div className="bg-white">
        {industries.map((ind, i) => (
          <section
            key={ind.id}
            id={ind.id}
            aria-labelledby={`${ind.id}-title`}
            className={cn("scroll-mt-32 py-16 sm:py-20", i % 2 === 1 && "bg-ink-50/70")}
          >
            <Container>
              <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
                <Reveal>
                  <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-brand">
                    <Icon name={ind.icon} className="size-6" />
                  </span>
                  <h2 id={`${ind.id}-title`} className="mt-6 text-3xl font-semibold text-ink-950 sm:text-4xl">
                    {ind.name}
                  </h2>
                  <p className="mt-3 text-lg font-medium text-ink-700">{ind.short}</p>
                  <p className="mt-4 leading-relaxed text-ink-500">{ind.challenge}</p>
                  <div className="mt-8">
                    <QuoteButton formId={`industry-${ind.id}`} interest={`industry:${ind.id}`} title={`Laptop quote for ${ind.name}`}>
                      Get a Free Quote
                    </QuoteButton>
                  </div>
                </Reveal>
                <Reveal delay={0.08} className="rounded-3xl border border-ink-100 bg-white p-7 shadow-soft sm:p-9">
                  <h3 className="text-lg font-semibold text-ink-950">How RentFoxxy helps</h3>
                  <ul className="mt-5 space-y-3.5">
                    {ind.howWeHelp.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-[15px] leading-relaxed text-ink-700">
                        <span className="mt-0.5 grid size-5.5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                          <Check className="size-3.5" aria-hidden />
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                  <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-ink-400">Recommended categories</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {ind.recommended.map((id) => {
                      const c = getCategory(id);
                      if (!c) return null;
                      return (
                        <li key={id}>
                          <Link
                            href={`/laptops#${c.id}`}
                            className="group inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-3.5 py-1.5 text-sm font-medium text-ink-700 transition hover:border-brand-300 hover:text-brand-700"
                          >
                            {c.name}
                            <ArrowUpRight className="size-3.5 text-ink-300 group-hover:text-brand-500" aria-hidden />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </Reveal>
              </div>
            </Container>
          </section>
        ))}
      </div>
      <HowItWorks />
      <FinalCta title="Tell us about your industry's laptop requirements" primaryLabel="Submit Your Requirement" />
    </>
  );
}
