"use client";

import { m } from "framer-motion";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { partner } from "@/config/home-sample";
import { Band } from "@/components/site/Band";
import { WordReveal } from "@/components/motion/WordReveal";
import { QuoteAction } from "@/components/site/QuoteAction";
import { duration, ease } from "@/components/motion/tokens";

/**
 * Storytelling list: the title stays pinned while seven statements scroll
 * past; each one brightens as it reaches the middle of the screen and dims
 * again as it leaves, with a hairline that fills beside it.
 */
export function PartnerSection() {
  return (
    <Band id="partner" variant="muted" labelledBy="partner-title">
      <VStack className="lg:grid lg:grid-cols-12 lg:gap-12" gap={10}>
        <VStack className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start" gap={6}>
          <Text type="label" color="accent" weight="semibold">
            {partner.eyebrow}
          </Text>
          <Heading level={2} type="display-2" id="partner-title" textWrap="balance">
            <WordReveal text={partner.title} />
          </Heading>
          <VStack className="items-start">
            <QuoteAction label="Talk to Our Team" formId="home-partner" />
          </VStack>
        </VStack>

        <VStack as="ol" className="lg:col-span-7" gap={0}>
          {partner.points.map((p, i) => (
            <m.li
              key={p.title}
              className="partner-point"
              initial={{ opacity: 0.28 }}
              whileInView={{ opacity: 1 }}
              viewport={{ amount: 0.9, margin: "-30% 0px -30% 0px" }}
              transition={{ duration: duration.slow, ease: ease.standard }}
            >
              <VStack gap={2} paddingBlock={8}>
                <Text type="label" color="accent" weight="semibold" hasTabularNumbers>
                  {String(i + 1).padStart(2, "0")}
                </Text>
                <Heading level={3} type="display-3" textWrap="balance">
                  {p.title}
                </Heading>
                <Text as="p" type="large" color="secondary" textWrap="pretty">
                  {p.description}
                </Text>
              </VStack>
            </m.li>
          ))}
        </VStack>
      </VStack>
    </Band>
  );
}
