import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { ContactPage } from "@/components/pages/ContactPage";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us — Get a Laptop Rental Quote",
  description:
    "Contact Supply India for corporate laptop rental, bulk laptop rental and short-term laptop rental. Submit your requirement, call or WhatsApp our team for a customised quotation.",
  path: "/contact-us",
});

export default function Page() {
  return <ContactPage />;
}
