import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { homeBulkCta } from "@/config/home";
import { HeroSection } from "@/components/home/sections/HeroSection";
import { RentInsteadSection } from "@/components/home/sections/RentInsteadSection";
import { SolutionsSection } from "@/components/home/sections/SolutionsSection";
import { CategoriesSection } from "@/components/home/sections/CategoriesSection";
import { WhySection } from "@/components/home/sections/WhySection";
import { ImpactSection } from "@/components/home/sections/ImpactSection";
import { RentBuySection } from "@/components/home/sections/RentBuySection";
import { ComparisonSection } from "@/components/home/sections/ComparisonSection";
import { StepsSection } from "@/components/home/sections/StepsSection";
import { FinalCtaSection } from "@/components/home/sections/FinalCtaSection";

export const metadata: Metadata = buildMetadata({
  title: "Laptop Rental for Businesses in India | Supply India",
  absoluteTitle: true,
  description:
    "Corporate and business laptop rental in India. Flexible short & long-term plans, bulk laptops and dedicated support. Get a free quote.",
  path: "/",
  keywords: [
    "laptop rental in India",
    "laptop rental for businesses",
    "corporate laptop rental",
    "bulk laptop rental",
    "laptop on rent for companies",
    "business laptop rental",
    "short-term laptop rental",
  ],
});


export default function HomePage() {
  return (
    <>
        <HeroSection />
        <WhySection />
        <CategoriesSection />
        <RentInsteadSection />
        <SolutionsSection />
        <ImpactSection />
        <RentBuySection />
        <ComparisonSection />
        <StepsSection />
        <FinalCtaSection
          title={homeBulkCta.title}
          description={homeBulkCta.description}
          cta={homeBulkCta.cta}
          formId="home-bulk"
          requirement="rental"
        />
      </>
  );
}
