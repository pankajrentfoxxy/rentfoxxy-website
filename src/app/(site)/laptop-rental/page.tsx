import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { rentalSolutions } from "@/config/solutions";
import { rentalFaqs } from "@/config/faqs";
import { industries } from "@/config/industries";
import { buildMetadata, serviceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { QuoteButton } from "@/components/inquiry/QuoteButton";
import { SolutionGrid } from "@/components/sections/SolutionGrid";
import { CostCalculatorLazy } from "@/components/sections/CostCalculatorLazy";
import { FeaturedCategories } from "@/components/sections/FeaturedCategories";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { InlineQuote } from "@/components/sections/InlineQuote";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { LaptopIllustration } from "@/components/laptops/LaptopIllustration";

const description =
  "Corporate and bulk laptop rental in India. Short-term, long-term, onboarding and project-based rental plans for startups, IT companies and enterprises.";

export const metadata: Metadata = buildMetadata({
  title: "Corporate & Bulk Laptop Rental in India",
  description,
  path: "/laptop-rental",
  keywords: [
    "corporate laptop rental",
    "bulk laptop rental",
    "laptop rental for employees",
    "laptop rental for startups",
    "laptop rental for IT companies",
    "business laptop rental",
    "laptop on rent for companies",
    "MacBook rental for business",
  ],
});

export default function LaptopRentalPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Corporate Laptop Rental",
          serviceType: "Laptop rental",
          description,
          path: "/laptop-rental",
          offers: rentalSolutions.map((s) => s.title),
        })}
      />
      <PageHero
        eyebrow="Laptop Rental Solutions"
        crumbs={[{ name: "Laptop Rental", href: "/laptop-rental" }]}
        title={
          <>
            Laptop rental for businesses that <span className="text-gradient">move fast</span>
          </>
        }
        description="Rent business-ready laptops for your employees, projects and new offices — for a few weeks or a few years. Predictable monthly costs, configurations matched to each role and a team that plans around your timelines."
        aside={
          <div aria-hidden className="relative hidden lg:block">
            <div className="absolute inset-0 rounded-full bg-brand-500/20 blur-3xl" />
            <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur">
              <LaptopIllustration variant="developer" className="w-full" />
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs text-ink-300">
                {["Short-term", "Long-term", "Bulk"].map((t) => (
                  <span key={t} className="rounded-xl border border-white/10 bg-white/5 py-2.5">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        }
      >
        <QuoteButton size="lg" requirement="rental" formId="rental-hero" title="Get a Customized Rental Plan">
          Get a Customized Rental Plan
        </QuoteButton>
        <ButtonLink href="#quote" variant="outline-light" size="lg">
          Request Bulk Laptop Pricing
        </ButtonLink>
      </PageHero>

      <Section id="rental-plans" labelledBy="plans-title">
        <SectionHeading
          id="plans-title"
          eyebrow="Rental Plans"
          title={
            <>
              A laptop rental plan for <span className="text-gradient-dark">every business need</span>
            </>
          }
          description="Whether you're onboarding a new batch of employees, staffing a client project or opening a new office, choose the rental model that fits — or combine several."
        />
        <SolutionGrid items={rentalSolutions} requirement="rental" ctaPrefix="Rental quote" />
      </Section>

      <Section id="rental-calculator" tone="muted" labelledBy="calc-title">
        <SectionHeading
          id="calc-title"
          eyebrow="Rental Cost Calculator"
          title="Estimate your monthly laptop rental budget"
          description={
            <>
              Plug in your quantity, tenure and an estimated rate to plan your budget. Comparing with buying?{" "}
              <Link href="/#rent-vs-buy" className="font-medium text-brand-600 underline underline-offset-4">
                Try the rent vs buy calculator
              </Link>
              .
            </>
          }
        />
        <div className="mt-14">
          <CostCalculatorLazy mode="rental" />
        </div>
      </Section>

      <FeaturedCategories
        ids={["business", "developer", "performance", "macbook", "workstation", "premium"]}
        title={
          <>
            Laptops available <span className="text-gradient-dark">on rent</span>
          </>
        }
        description="Choose from business, premium, performance, developer and workstation laptops, plus MacBook rental for business teams."
      />

      <Section id="rental-industries" tone="muted" labelledBy="rental-ind-title">
        <SectionHeading
          id="rental-ind-title"
          eyebrow="Who We Serve"
          title="Laptop rental for every kind of team"
          description="See how businesses in your industry use laptop rental."
        />
        <ul className="mt-12 flex flex-wrap justify-center gap-3">
          {industries.map((ind) => (
            <li key={ind.id}>
              <Link
                href={`/industries#${ind.id}`}
                className="group inline-flex items-center gap-2.5 rounded-full border border-ink-200 bg-white py-2.5 pl-3 pr-4 text-[15px] font-medium text-ink-800 shadow-soft transition hover:border-brand-300 hover:text-brand-700"
              >
                <Icon name={ind.icon} className="size-4.5 text-brand-500" />
                {ind.name}
                <ArrowUpRight className="size-4 text-ink-300 transition group-hover:text-brand-500" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <HowItWorks />

      <InlineQuote
        title="Request bulk laptop rental pricing"
        description="Share your requirement and our rental experts will send a customised plan with configuration options, tenure and pricing."
        points={[
          "Short-term, long-term and bulk rental",
          "Configurations matched to each role",
          "Delivery planned around your start date",
          "Clear maintenance & replacement terms",
        ]}
        formId="rental-page"
        requirement="rental"
        submitLabel="Get My Rental Quote"
      />

      <Faq faqs={rentalFaqs} title="Laptop rental FAQs" tone="white" />
      <FinalCta title="Get laptops for your team without the capital expense" primaryLabel="Get a Customized Rental Plan" />
    </>
  );
}
