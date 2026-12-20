"use client";

import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { homeFinalCta } from "@/config/home";
import { HomeBand } from "../HomeBand";
import { QuoteAction } from "../QuoteAction";

export function FinalCtaSection() {
  return (
    <HomeBand variant="muted" labelledBy="final-title" width={900}>
      <VStack gap={6} hAlign="center">
        <Heading
          level={2}
          type="display-2"
          id="final-title"
          justify="center"
          textWrap="balance"
        >
          {homeFinalCta.title}
        </Heading>
        <Text
          as="p"
          type="large"
          color="secondary"
          justify="center"
          textWrap="pretty"
        >
          {homeFinalCta.description}
        </Text>
        <QuoteAction label={homeFinalCta.cta} formId="home-final-cta" />
      </VStack>
    </HomeBand>
  );
}
