import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Eye } from "lucide-react";
import { about, whyChoose } from "@/config/content";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { QuoteButton } from "@/components/inquiry/QuoteButton";
import { ButtonLink } from "@/components/ui/Button";
import { StatsBand } from "@/components/sections/StatsBand";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = buildMetadata({
  title: "About Us — Your Business Laptop Partner",
  description:
    "RentFoxxy helps businesses across India rent and buy laptops with flexible plans, transparent quotations and dedicated support. Our vision, mission and approach.",
  path: "/about-us",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About RentFoxxy"
        crumbs={[{ name: "About Us", href: "/about-us" }]}
        title={
          <>
            Technology that works for your business — <span className="text-gradient">not the other way round</span>
          </>
        }
        description={about.intro}
      >
        <QuoteButton size="lg" formId="about-hero">
          Get a Free Quote
        </QuoteButton>
        <ButtonLink href="/contact-us" variant="outline-light" size="lg">
          Contact Us
        </ButtonLink>
      </PageHero>

      <Section labelledBy="intro-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            id="intro-title"
            align="left"
            eyebrow="Who we are"
            title="A laptop partner that starts with your requirement"
          />
          <Reveal className="space-y-5 text-lg leading-relaxed text-ink-500 lg:pt-10">
            <p>{about.introSecondary}</p>
            <p>
              That&apos;s why we offer both <Link href="/laptop-rental" className="font-medium text-brand-600 underline-offset-4 hover:underline">laptop rental</Link> and{" "}
              <Link href="/laptop-sales" className="font-medium text-brand-600 underline-offset-4 hover:underline">laptop sales</Link> — so the advice you get is about
              what suits your business, not about what we prefer to sell.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section tone="dark" labelledBy="vm-title" className="overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-grid-dark mask-radial opacity-70" />
        <h2 id="vm-title" className="sr-only">
          Our vision and mission
        </h2>
        <div className="relative grid gap-6 md:grid-cols-2">
          {[
            { icon: Eye, label: "Our Vision", text: about.vision },
            { icon: Compass, label: "Our Mission", text: about.mission },
          ].map((b, i) => (
            <Reveal key={b.label} delay={i * 0.08} className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur sm:p-10">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-500 text-white shadow-brand">
                <b.icon className="size-5.5" aria-hidden />
              </span>
              <h3 className="mt-6 text-2xl font-semibold text-white">{b.label}</h3>
              <p className="mt-3 text-lg leading-relaxed text-ink-300">{b.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="relative">
          <StatsBand />
        </div>
      </Section>

      <Section labelledBy="approach-title">
        <SectionHeading id="approach-title" eyebrow="Our Approach" title="How we work with every client" />
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {about.approach.map((a, i) => (
            <Reveal as="li" key={a.title} delay={i * 0.06} className="rounded-3xl border border-ink-100 bg-white p-7 shadow-soft">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                  <Icon name={a.icon} className="size-5" />
                </span>
                <span className="font-mono text-sm text-ink-300">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-ink-950">{a.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{a.description}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section tone="muted" labelledBy="why-about-title">
        <SectionHeading id="why-about-title" eyebrow="Why Businesses Choose Us" title="What you can expect from RentFoxxy" />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((w, i) => (
            <Reveal as="li" key={w.title} delay={(i % 3) * 0.06} className="flex gap-4 rounded-2xl border border-ink-100 bg-white p-6 shadow-soft">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ink-950 text-white">
                <Icon name={w.icon} className="size-4.5" />
              </span>
              <div>
                <h3 className="font-semibold text-ink-950">{w.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-500">{w.description}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>
      <FinalCta />
    </>
  );
}
