import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { IndustriesPage } from "@/components/pages/IndustriesPage";

export const metadata: Metadata = buildMetadata({
  title: "Laptop Rental for IT Companies, Startups & BPOs",
  description:
    "Laptop rental and sales for IT companies, startups, enterprises, BPO & KPO, educational institutions, staffing firms and event companies across India.",
  path: "/industries",
  keywords: ["laptop rental for IT companies", "laptop rental for startups", "laptop rental for employees", "corporate laptop rental", "bulk laptop rental"],
});

export default function Page() {
  return <IndustriesPage />;
}
