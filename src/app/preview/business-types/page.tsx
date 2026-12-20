import type { Metadata } from "next";
import { BusinessTypesSection } from "@/components/home/sections/BusinessTypesSection";

/** Temporary preview of the new homepage section; not linked or indexed. */
export const metadata: Metadata = {
  title: "Preview: Built for Businesses",
  robots: { index: false, follow: false },
};

export default function BusinessTypesPreviewPage() {
  return <BusinessTypesSection />;
}
