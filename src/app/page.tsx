import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { HeroCarousel } from "@/components/home/sections/HeroCarousel";
import { WhyRentSection } from "@/components/home/sections/WhyRentSection";
import { BrandsSection } from "@/components/home/sections/BrandsSection";
import { AudiencesSection } from "@/components/home/sections/AudiencesSection";
import { CoverageSection } from "@/components/home/sections/CoverageSection";
import { HowItWorksSection } from "@/components/home/sections/HowItWorksSection";
import { QuoteCtaSection } from "@/components/home/sections/QuoteCtaSection";

export const metadata: Metadata = buildMetadata({
  title: "Laptop Rental for Businesses in India | Supply India",
  absoluteTitle: true,
  description:
    "Rent MacBook, HP, Dell and Lenovo laptops for your business from ₹799/month. Flexible plans, doorstep delivery across India and ongoing support. Get a free quote.",
  path: "/",
  keywords: [
    "laptop rental in India",
    "laptop on rent",
    "laptop rental for businesses",
    "corporate laptop rental",
    "bulk laptop rental",
    "MacBook on rent",
    "business laptop rental",
  ],
});

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <WhyRentSection />
      <BrandsSection />
      <AudiencesSection />
      <CoverageSection />
      <HowItWorksSection />
      <QuoteCtaSection />
    </>
  );
}
