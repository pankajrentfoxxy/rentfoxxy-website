"use client";

import { HStack } from "@astryxdesign/core/HStack";
import { Button } from "@astryxdesign/core/Button";
import { Text } from "@astryxdesign/core/Text";
import { Link } from "@astryxdesign/core/Link";
import { rentalSolutions } from "@/config/solutions";
import { rentalFaqs } from "@/config/faqs";
import { industries } from "@/config/industries";
import { getCategory } from "@/config/laptops";
import { PageIntro } from "@/components/site/PageIntro";
import { Band, BandIntro } from "@/components/site/Band";
import { QuoteAction } from "@/components/site/QuoteAction";
import { SolutionIndex } from "@/components/site/SolutionIndex";
import { CostCalculator } from "@/components/site/CostCalculator";
import { CategoryImage, CategoryShowcase } from "@/components/site/CategoryShowcase";
import { QuoteSection } from "@/components/site/QuoteSection";
import { FaqSection } from "@/components/site/FaqSection";
import { StepsSection } from "@/components/home/sections/StepsSection";
import { FinalCtaSection } from "@/components/home/sections/FinalCtaSection";

export function RentalPage() {
  const hero = getCategory("developer");
  return (
    <>
      <PageIntro
        crumbs={[{ name: "Laptop Rental", href: "/laptop-rental" }]}
        eyebrow="Laptop Rental Solutions"
        title="Laptop rental for businesses that move fast"
        description="Rent business-ready laptops for your employees, projects and new offices — for a few weeks or a few years. Predictable monthly costs, configurations matched to each role and a team that plans around your timelines."
        actions={
          <>
            <QuoteAction
              label="Get a Customized Rental Plan"
              requirement="rental"
              formId="rental-hero"
              title="Get a Customized Rental Plan"
            />
            <Button label="Request Bulk Laptop Pricing" variant="secondary" size="lg" href="#quote" />
          </>
        }
        visual={hero && <CategoryImage c={hero} priority sizes="(min-width: 1024px) 45vw, 100vw" />}
      />

      <Band id="rental-plans" labelledBy="plans-title" variant="muted">
        <BandIntro
          id="plans-title"
          eyebrow="Rental plans"
          title="A laptop rental plan for every business need"
          description="Whether you're onboarding a new batch of employees, staffing a client project or opening a new office, choose the rental model that fits — or combine several."
        />
        <SolutionIndex items={rentalSolutions} requirement="rental" ctaPrefix="Get a rental quote" />
      </Band>

      <Band id="rental-calculator" labelledBy="calc-title">
        <BandIntro
          id="calc-title"
          eyebrow="Rental cost calculator"
          title="Estimate your monthly laptop rental budget"
          description="Plug in your quantity, tenure and an estimated rate to plan your budget."
        />
        <CostCalculator mode="rental" />
        <Text as="p" color="secondary">
          Comparing with buying? <Link href="/#rent-vs-buy">Try the rent vs buy calculator</Link>.
        </Text>
      </Band>

      <CategoryShowcase
        variant="muted"
        title="Laptops available on rent"
        description="Choose from business, premium, performance, developer and workstation laptops, plus MacBook rental for business teams."
        ids={["business", "developer", "performance", "macbook", "workstation", "premium"]}
      />

      <Band id="rental-industries" labelledBy="rental-ind-title">
        <BandIntro
          id="rental-ind-title"
          eyebrow="Who we serve"
          title="Laptop rental for every kind of team"
          description="See how businesses in your industry use laptop rental."
        />
        <HStack as="ul" gap={3} wrap="wrap">
          {industries.map((ind) => (
            <HStack as="li" key={ind.id}>
              <Button label={ind.name} variant="secondary" href={`/industries#${ind.id}`} />
            </HStack>
          ))}
        </HStack>
      </Band>

      <StepsSection variant="muted" />

      <QuoteSection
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
        variant="section"
      />

      <FaqSection faqs={rentalFaqs} title="Laptop rental FAQs" variant="muted" />

      <FinalCtaSection
        variant="section"
        title="Get laptops for your team without the capital expense"
        cta="Get a Customized Rental Plan"
        requirement="rental"
        formId="rental-final"
      />
    </>
  );
}
