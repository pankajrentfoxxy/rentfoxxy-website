import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { AboutPage } from "@/components/pages/AboutPage";

export const metadata: Metadata = buildMetadata({
  title: "About Us — Your Business Laptop Partner",
  description:
    "Supply India helps businesses across India rent and buy laptops with flexible plans, transparent quotations and dedicated support. Our vision, mission and approach.",
  path: "/about-us",
});

export default function Page() {
  return <AboutPage />;
}
