import type { Faq as FaqItem } from "@/config/faqs";
import { faqSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "./FaqAccordion";
import { QuoteButton } from "@/components/inquiry/QuoteButton";

export function Faq({
  faqs,
  title = "Frequently asked questions",
  tone = "muted",
}: {
  faqs: FaqItem[];
  title?: string;
  tone?: "white" | "muted";
}) {
  return (
    <Section id="faq" tone={tone} labelledBy="faq-title">
      <JsonLd data={faqSchema(faqs)} />
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading
            id="faq-title"
            align="left"
            eyebrow="FAQs"
            title={title}
            description="Everything you need to know about laptop rental and purchase with RentFoxxy. Can't find your answer?"
          />
          <div className="mt-8">
            <QuoteButton variant="dark" formId="faq" title="Ask Our Team">
              Ask Our Team
            </QuoteButton>
          </div>
        </div>
        <FaqAccordion faqs={faqs} />
      </div>
    </Section>
  );
}
