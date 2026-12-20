import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { QuoteButton } from "@/components/inquiry/QuoteButton";
import { ButtonLink } from "@/components/ui/Button";
import { LaptopCatalog } from "@/components/laptops/LaptopCatalog";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = buildMetadata({
  title: "Business, Developer & MacBook Laptops on Rent",
  description:
    "Business, premium, developer and workstation laptops plus MacBooks — available on rent or purchase for companies across India. Compare specs and get a quote.",
  path: "/laptops",
  keywords: ["business laptop rental", "MacBook rental for business", "developer laptop rental", "workstation laptop rental", "bulk laptop purchase"],
});

export default function LaptopsPage() {
  return (
    <>
      <PageHero
        eyebrow="Laptop Categories"
        crumbs={[{ name: "Laptops", href: "/laptops" }]}
        title={
          <>
            The right laptop for <span className="text-gradient">every role</span> in your business
          </>
        }
        description="Browse laptop categories by use case and availability. Every category can be rented or purchased — share your requirement and we'll recommend exact models and configurations in your quotation."
      >
        <QuoteButton size="lg" formId="laptops-hero" title="Not sure which laptop fits?" description="Tell us about your team — we'll recommend configurations and send a quotation.">
          Get a Recommendation
        </QuoteButton>
        <ButtonLink href="/laptop-rental" variant="outline-light" size="lg">
          Rental Plans
        </ButtonLink>
      </PageHero>
      <Section className="pt-10 sm:pt-12 lg:pt-14">
        <LaptopCatalog />
      </Section>
      <FinalCta
        title="Need a mix of configurations for different teams?"
        description="We can combine business, developer and MacBook laptops in a single rental or purchase quotation."
        primaryLabel="Request Bulk Laptop Pricing"
      />
    </>
  );
}
