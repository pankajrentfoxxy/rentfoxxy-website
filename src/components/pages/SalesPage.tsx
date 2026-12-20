"use client";

import { HStack } from "@astryxdesign/core/HStack";
import { Button } from "@astryxdesign/core/Button";
import { salesSolutions } from "@/config/solutions";
import { salesFaqs } from "@/config/faqs";
import { getCategory } from "@/config/laptops";
import { PageIntro } from "@/components/site/PageIntro";
import { Band, BandIntro } from "@/components/site/Band";
import { QuoteAction } from "@/components/site/QuoteAction";
import { SolutionIndex } from "@/components/site/SolutionIndex";
import { CategoryImage, CategoryShowcase } from "@/components/site/CategoryShowcase";
import { QuoteSection } from "@/components/site/QuoteSection";
import { FaqSection } from "@/components/site/FaqSection";
import { FinalCtaSection } from "@/components/home/sections/FinalCtaSection";

export function SalesPage() {
  const hero = getCategory("premium");
  return (
    <>
      <PageIntro
        crumbs={[{ name: "Laptop Sales", href: "/laptop-sales" }]}
        eyebrow="Laptop Sales"
        title="Business laptop sales & corporate procurement"
        description="Buy the right laptops for your team — with configurations matched to each role, clear quotations and coordinated delivery. From a handful of machines to a bulk laptop purchase for a whole office."
        actions={
          <>
            <QuoteAction
              label="Request Bulk Laptop Pricing"
              requirement="purchase"
              formId="sales-hero"
              title="Request Bulk Laptop Pricing"
            />
            <Button label="Browse Categories" variant="secondary" size="lg" href="#laptop-categories" />
          </>
        }
        visual={hero && <CategoryImage c={hero} priority sizes="(min-width: 1024px) 45vw, 100vw" />}
      />

      <Band id="procurement" labelledBy="procurement-title" variant="muted">
        <BandIntro
          id="procurement-title"
          eyebrow="Procurement"
          title="Laptop procurement, simplified"
          description="We help businesses buy laptops with confidence — the right configurations, honest guidance on condition and warranty, and one point of contact from quote to delivery."
        />
        <SolutionIndex items={salesSolutions} requirement="purchase" ctaPrefix="Get a purchase quote" />
      </Band>

      <CategoryShowcase
        title="Laptop categories available to buy"
        description="Every category can be purchased outright. Exact models, condition and warranty are confirmed in your quotation."
      />

      <Band labelledBy="rent-or-buy-title" variant="muted" width={900}>
        <BandIntro
          id="rent-or-buy-title"
          eyebrow="Rent or buy"
          title="Not sure whether to buy or rent?"
          description="Buying makes sense for permanent roles; renting protects cash flow for growing teams and projects. Many businesses combine both. Compare the numbers for your scenario."
        />
        <HStack gap={3} wrap="wrap">
          <Button label="Rent vs Buy Calculator" variant="primary" size="lg" href="/#rent-vs-buy" />
          <Button label="Explore Laptop Rental" variant="secondary" size="lg" href="/laptop-rental" />
        </HStack>
      </Band>

      <QuoteSection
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
        variant="section"
      />

      <FaqSection faqs={salesFaqs} title="Laptop sales FAQs" variant="muted" />

      <FinalCtaSection
        variant="section"
        title="Equip your team with the right business laptops"
        cta="Explore Laptop Sales Pricing"
        requirement="purchase"
        formId="sales-final"
      />
    </>
  );
}
