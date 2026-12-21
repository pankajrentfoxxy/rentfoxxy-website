import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { HeroSplit } from "@/components/home/sections/HeroSplit";
import { WhyRentSection } from "@/components/home/sections/WhyRentSection";
import { LaptopOptionsSection } from "@/components/home/sections/LaptopOptionsSection";
import { AudiencesSection } from "@/components/home/sections/AudiencesSection";
import { CoverageSection } from "@/components/home/sections/CoverageSection";
import { HowItWorksSection } from "@/components/home/sections/HowItWorksSection";
import { QuoteCtaSection } from "@/components/home/sections/QuoteCtaSection";

export const metadata: Metadata = buildMetadata({
  title: "Corporate Laptop Rental in India from ₹799/month | RentFoxxy",
  absoluteTitle: true,
  description:
    "Corporate laptop rental for offices, MNCs, startups and institutions across India. Dell, HP, Lenovo, Acer and ASUS laptops starting at ₹799/month. Get a bulk rental quote.",
  path: "/",
  keywords: [
    "laptop rental in India",
    "laptop on rent",
    "laptop rental for businesses",
    "corporate laptop rental",
    "bulk laptop rental",
    "laptop rental for offices",
    "business laptop rental",
  ],
});

export default function HomePage() {
  return (
    <>
      <HeroSplit />
      <WhyRentSection />
      <LaptopOptionsSection />
      <AudiencesSection />
      <HowItWorksSection />
      <CoverageSection />
      <QuoteCtaSection />
    </>
  );
}
