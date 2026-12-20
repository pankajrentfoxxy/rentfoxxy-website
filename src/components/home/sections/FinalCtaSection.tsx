"use client";

import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { homeFinalCta } from "@/config/home";
import { Band } from "@/components/site/Band";
import { QuoteAction } from "@/components/site/QuoteAction";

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
      <VStack gap={6} hAlign="center">
        <Heading
          level={2}
          type="display-2"
          id="final-title"
          justify="center"
          textWrap="balance"
        >
          {title}
        </Heading>
        <Text
          as="p"
          type="large"
          color="secondary"
          justify="center"
          textWrap="pretty"
        >
          {description}
        </Text>
        <QuoteAction label={cta} formId={formId} requirement={requirement} />
      </VStack>
    </Band>
  );
}
