import type { Metadata } from "next";
import { salesSolutions } from "@/config/solutions";
import { salesFaqs } from "@/config/faqs";
import { buildMetadata, serviceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { QuoteButton } from "@/components/inquiry/QuoteButton";
import { SolutionGrid } from "@/components/sections/SolutionGrid";
import { FeaturedCategories } from "@/components/sections/FeaturedCategories";
import { InlineQuote } from "@/components/sections/InlineQuote";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Reveal } from "@/components/motion/Reveal";
import { LaptopIllustration } from "@/components/laptops/LaptopIllustration";

const description =
  "Corporate laptop procurement and bulk laptop purchase in India. Role-based business laptop configurations, clear quotations and expert procurement support.";

export const metadata: Metadata = buildMetadata({
  title: "Laptop Sales for Corporates & Bulk Purchase",
  description,
  path: "/laptop-sales",
  keywords: ["laptop sales for corporates", "bulk laptop purchase", "corporate laptop procurement", "business laptops India"],
});

export default function LaptopSalesPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Corporate Laptop Sales & Procurement",
          serviceType: "Laptop sales",
          description,
          path: "/laptop-sales",
          offers: salesSolutions.map((s) => s.title),
        })}
      />
      <PageHero
        eyebrow="Laptop Sales"
        crumbs={[{ name: "Laptop Sales", href: "/laptop-sales" }]}
        title={
          <>
            Business laptop sales &amp; <span className="text-gradient">corporate procurement</span>
          </>
        }
        description="Buy the right laptops for your team — with configurations matched to each role, clear quotations and coordinated delivery. From a handful of machines to a bulk laptop purchase for a whole office."
        aside={
          <div aria-hidden className="relative hidden lg:block">
            <div className="absolute inset-0 rounded-full bg-brand-500/20 blur-3xl" />
            <div className="relative grid grid-cols-2 gap-4">
              {(["premium", "macbook", "business", "workstation"] as const).map((v, i) => (
                <div key={v} className={`rounded-3xl border border-white/10 bg-white/[0.03] p-3 backdrop-blur ${i % 2 ? "translate-y-6" : ""}`}>
                  <LaptopIllustration variant={v} className="w-full" />
                </div>
              ))}
            </div>
          </div>
        }
      >
        <QuoteButton size="lg" requirement="purchase" formId="sales-hero" title="Request Bulk Laptop Pricing">
          Request Bulk Laptop Pricing
        </QuoteButton>
        <ButtonLink href="#laptop-categories" variant="outline-light" size="lg">
          Browse Categories
        </ButtonLink>
      </PageHero>

      <Section id="sales-solutions" labelledBy="sales-title">
        <SectionHeading
          id="sales-title"
          eyebrow="Sales Solutions"
          title={
            <>
              Laptop procurement, <span className="text-gradient-dark">simplified</span>
            </>
          }
          description="We help businesses buy laptops with confidence — the right configurations, honest guidance on condition and warranty, and one point of contact from quote to delivery."
        />
        <SolutionGrid items={salesSolutions} requirement="purchase" ctaPrefix="Purchase quote" />
      </Section>

      <FeaturedCategories
        tone="muted"
        title={
          <>
            Laptop categories <span className="text-gradient-dark">available to buy</span>
          </>
        }
        description="Every category can be purchased outright. Exact models, condition and warranty are confirmed in your quotation."
      />

      <Section labelledBy="rent-or-buy-title">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-white p-8 sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 id="rent-or-buy-title" className="text-2xl font-semibold text-ink-950 sm:text-3xl">
                Not sure whether to buy or rent?
              </h2>
              <p className="mt-3 max-w-xl text-ink-500">
                Buying makes sense for permanent roles; renting protects cash flow for growing teams and projects. Many businesses
                combine both. Compare the numbers for your scenario.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <ButtonLink href="/#rent-vs-buy" variant="dark">
                Rent vs Buy Calculator
              </ButtonLink>
              <ButtonLink href="/laptop-rental" variant="secondary">
                Explore Laptop Rental
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Section>

      <InlineQuote
        title="Request a quotation for laptop purchase"
        description="Tell us how many laptops you need and for which roles. We'll respond with suitable configurations and a clear purchase quotation."
        points={[
          "Corporate & bulk laptop purchase",
          "Role-based configuration guidance",
          "Condition & warranty clearly stated",
          "Rental options available alongside",
        ]}
        formId="sales-page"
        requirement="purchase"
        submitLabel="Get My Purchase Quote"
      />

      <Faq faqs={salesFaqs} title="Laptop sales FAQs" tone="white" />
      <FinalCta title="Equip your team with the right business laptops" primaryLabel="Explore Laptop Sales Pricing" />
    </>
  );
}
