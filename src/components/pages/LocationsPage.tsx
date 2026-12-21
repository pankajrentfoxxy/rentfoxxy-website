"use client";

import { PageIntro } from "@/components/site/PageIntro";
import { QuoteAction } from "@/components/site/QuoteAction";
import { CoverageSection } from "@/components/home/sections/CoverageSection";
import { HowItWorksSection } from "@/components/home/sections/HowItWorksSection";
import { QuoteCtaSection } from "@/components/home/sections/QuoteCtaSection";

export function LocationsPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ name: "Locations", href: "/locations" }]}
        eyebrow="Locations"
        title="Laptop Rental, Delivered Across India."
        description="One rental partner for every office and remote employee. We deliver to metros and growing business cities, and arrange more locations on request."
        actions={<QuoteAction label="Get a Rental Quote" formId="locations-intro" requirement="rental" className="btn-brand" />}
      />
      <CoverageSection />
      <HowItWorksSection />
      <QuoteCtaSection formId="locations-final" />
    </>
  );
}
