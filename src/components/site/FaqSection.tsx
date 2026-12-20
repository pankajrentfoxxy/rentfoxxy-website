"use client";

import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Divider } from "@astryxdesign/core/Divider";
import { Collapsible } from "@astryxdesign/core/Collapsible";
import type { Faq } from "@/config/faqs";
import { faqSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Band } from "./Band";
import { QuoteAction } from "./QuoteAction";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";

/** Questions as quiet disclosure rows, with FAQPage structured data. */
export function FaqSection({
  faqs,
  title = "Frequently asked questions",
  variant = "section",
}: {
  faqs: Faq[];
  title?: string;
  variant?: "section" | "muted";
}) {
  return (
    <Band id="faq" variant={variant} labelledBy="faq-title">
      <JsonLd data={faqSchema(faqs)} />
      <Grid columns={{ minWidth: 340, max: 2 }} columnGap={10} rowGap={8}>
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
        <VStack gap={4}>
          <Text type="label" color="accent" weight="semibold">
            FAQs
          </Text>
          <Heading level={2} type="display-2" id="faq-title" textWrap="balance">
            <WordReveal text={title} delay={0.06} />
          </Heading>
          <Text as="p" color="secondary" textWrap="pretty">
            Can&apos;t find what you&apos;re looking for? Ask our team directly.
          </Text>
          <VStack hAlign="start">
            <QuoteAction
              label="Ask Our Team"
              variant="secondary"
              size="md"
              formId="faq"
              title="Ask Our Team"
            />
          </VStack>
        </VStack>
        </Reveal>
        <Stagger gap={0.05}>
          {faqs.map((f, i) => (
            <StaggerItem key={f.q}>
              {i > 0 && <Divider />}
              <VStack paddingBlock={2}>
                <Collapsible
                  defaultIsOpen={i === 0}
                  trigger={<Heading level={3}>{f.q}</Heading>}
                >
                  <VStack paddingBlockEnd={4}>
                    <Text as="p" color="secondary" textWrap="pretty">
                      {f.a}
                    </Text>
                  </VStack>
                </Collapsible>
              </VStack>
            </StaggerItem>
          ))}
        </Stagger>
      </Grid>
    </Band>
  );
}
