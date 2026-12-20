import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { LaptopsPage } from "@/components/pages/LaptopsPage";

export const metadata: Metadata = buildMetadata({
  title: "Business, Developer & MacBook Laptops on Rent",
  description:
    "Business, premium, developer and workstation laptops plus MacBooks — available on rent or purchase for companies across India. Compare specs and get a quote.",
  path: "/laptops",
  keywords: ["business laptop rental", "MacBook rental for business", "developer laptop rental", "workstation laptop rental", "bulk laptop purchase"],
});

export default function Page() {
  return <LaptopsPage />;
}
