import type { Metadata } from "next";
import { rentalSolutions } from "@/config/solutions";
import { buildMetadata, serviceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { RentalPage } from "@/components/pages/RentalPage";

const description =
  "Corporate and bulk laptop rental in India. Short-term, long-term, onboarding and project-based rental plans for startups, IT companies and enterprises.";

export const metadata: Metadata = buildMetadata({
  title: "Corporate & Bulk Laptop Rental in India",
  description,
  path: "/laptop-rental",
  keywords: [
    "corporate laptop rental",
    "bulk laptop rental",
    "laptop rental for employees",
    "laptop rental for startups",
    "laptop rental for IT companies",
    "business laptop rental",
    "laptop on rent for companies",
    "MacBook rental for business",
  ],
});

export default function LaptopRentalPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Corporate Laptop Rental",
          serviceType: "Laptop rental",
          description,
          path: "/laptop-rental",
          offers: rentalSolutions.map((s) => s.title),
        })}
      />
      <RentalPage />
    </>
  );
}
