import type { Metadata, Viewport } from "next";
import { buildMetadata } from "@/lib/seo";
import { AstryxProviders } from "@/components/astryx/AstryxProviders";
import { HomeHeader } from "@/components/home/HomeHeader";
import { HomeFooter } from "@/components/home/HomeFooter";
import { HeroSection } from "@/components/home/sections/HeroSection";
import { SolutionsSection } from "@/components/home/sections/SolutionsSection";
import { WhySection } from "@/components/home/sections/WhySection";
import { ImpactSection } from "@/components/home/sections/ImpactSection";
import { RentBuySection } from "@/components/home/sections/RentBuySection";
import { ComparisonSection } from "@/components/home/sections/ComparisonSection";
import { StepsSection } from "@/components/home/sections/StepsSection";
import { FinalCtaSection } from "@/components/home/sections/FinalCtaSection";

export const metadata: Metadata = buildMetadata({
  title: "Laptop Rental & Sales for Businesses in India | RentFoxxy",
  absoluteTitle: true,
  description:
    "Corporate laptop rental and business laptop sales in India. Flexible short & long-term plans, bulk laptops and dedicated support. Get a free quote.",
  path: "/",
  keywords: [
    "laptop rental in India",
    "laptop rental for businesses",
    "corporate laptop rental",
    "bulk laptop rental",
    "laptop on rent for companies",
    "business laptop rental",
    "laptop sales for corporates",
  ],
});

export const viewport: Viewport = { themeColor: "#ffffff" };

/** Redesigned homepage (Astryx + RentFoxxy theme). Inner pages keep their own layout in (site)/. */
export default function HomePage() {
  return (
    <AstryxProviders>
      <HomeHeader />
      <main id="main">
        <HeroSection />
        <SolutionsSection />
        <WhySection />
        <ImpactSection />
        <RentBuySection />
        <ComparisonSection />
        <StepsSection />
        <FinalCtaSection />
      </main>
      <HomeFooter />
    </AstryxProviders>
  );
}
