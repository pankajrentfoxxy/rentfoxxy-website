import type { Metadata } from "next";
import { salesSolutions } from "@/config/solutions";
import { buildMetadata, serviceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SalesPage } from "@/components/pages/SalesPage";

const description =
  "Corporate laptop procurement and bulk laptop purchase in India. Role-based business laptop configurations, clear quotations and expert procurement support.";

export const metadata: Metadata = buildMetadata({
  title: "Laptop Sales for Corporates & Bulk Purchase",
  description,
  path: "/laptop-sales",
  keywords: ["laptop sales for corporates", "bulk laptop purchase", "corporate laptop procurement", "business laptops India"],
});

export default function LaptopSalesPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Corporate Laptop Sales & Procurement",
          serviceType: "Laptop sales",
          description,
          path: "/laptop-sales",
          offers: salesSolutions.map((s) => s.title),
        })}
      />
      <SalesPage />
    </>
  );
}
