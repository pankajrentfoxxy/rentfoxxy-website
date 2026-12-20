import type { Metadata } from "next";
import { homeFaqs } from "@/config/faqs";
import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { SolutionsOverview } from "@/components/sections/SolutionsOverview";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { BusinessImpact } from "@/components/sections/BusinessImpact";
import { RentVsBuy } from "@/components/sections/RentVsBuy";
import { IndustriesGrid } from "@/components/sections/IndustriesGrid";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FeaturedCategories } from "@/components/sections/FeaturedCategories";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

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

export default function HomePage() {
  return (
    <>
      <Hero />
      <SolutionsOverview />
      <WhyChoose />
      <BusinessImpact />
      <RentVsBuy />
      <IndustriesGrid />
      <HowItWorks />
      <FeaturedCategories tone="muted" />
      <Testimonials />
      <Faq faqs={homeFaqs} tone="white" />
      <FinalCta />
    </>
  );
}
