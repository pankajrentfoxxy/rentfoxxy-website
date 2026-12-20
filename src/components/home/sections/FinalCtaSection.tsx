"use client";

import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { homeFinalCta } from "@/config/home";
import { Band } from "@/components/site/Band";
import { QuoteAction } from "@/components/site/QuoteAction";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";

export function FinalCtaSection({
  title = homeFinalCta.title,
  description = homeFinalCta.description,
  cta = homeFinalCta.cta,
  formId = "final-cta",
  requirement,
  variant = "muted",
}: {
  title?: string;
  description?: string;
  cta?: string;
  formId?: string;
  requirement?: "rental" | "purchase" | "both";
  variant?: "section" | "muted";
}) {
  return (
    <Band variant={variant} labelledBy="final-title" width={900}>
      <Stagger>
      <VStack gap={6} hAlign="center">
        <Heading
          level={2}
          type="display-2"
          id="final-title"
          justify="center"
          textWrap="balance"
        >
          <WordReveal text={title} />
        </Heading>
        <StaggerItem>
        <Text
          as="p"
          type="large"
          color="secondary"
          justify="center"
          textWrap="pretty"
        >
          {description}
        </Text>
        </StaggerItem>
        <StaggerItem>
          <QuoteAction label={cta} formId={formId} requirement={requirement} />
        </StaggerItem>
      </VStack>
      </Stagger>
    </Band>
  );
}
