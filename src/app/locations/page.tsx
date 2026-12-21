import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { LocationsPage } from "@/components/pages/LocationsPage";

export const metadata: Metadata = buildMetadata({
  title: "Laptop Rental Locations Across India",
  description:
    "Business laptop rental with doorstep delivery in Delhi NCR, Mumbai, Bengaluru, Hyderabad, Chennai, Pune, Kolkata and more cities across India.",
  path: "/locations",
});

export default function Page() {
  return <LocationsPage />;
}
