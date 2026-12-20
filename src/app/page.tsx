import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { finalQuote } from "@/config/home-sample";
import { HeroSlider } from "@/components/home/v2/HeroSlider";
import { WhyRentSection } from "@/components/home/v2/WhyRentSection";
import { BrandShowcase } from "@/components/home/v2/BrandShowcase";
import { CitiesSection } from "@/components/home/v2/CitiesSection";
import { PartnerSection } from "@/components/home/v2/PartnerSection";
import { QuoteSection } from "@/components/site/QuoteSection";

export const metadata: Metadata = buildMetadata({
  title: "Laptop Rental & Sales for Businesses in India | Supply India",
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


export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <WhyRentSection />
      <BrandShowcase />
      <CitiesSection />
      <PartnerSection />
      <QuoteSection
        id="quote"
        eyebrow={finalQuote.eyebrow}
        title={finalQuote.title}
        description={finalQuote.description}
        points={[
          "For companies and individuals",
          "Rental, purchase or both",
          "Apple, Dell, Lenovo, HP and ASUS options",
          "One team from quotation to delivery",
        ]}
        formId="home-final"
        variant="section"
      />
    </>
  );
}
