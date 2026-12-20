"use client";

import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Divider } from "@astryxdesign/core/Divider";
import { Card } from "@astryxdesign/core/Card";
import type { RequirementType } from "@/lib/leads/schema";
import { LeadForm } from "@/components/forms/LeadForm";
import { Band } from "./Band";
import { Reveal } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";

/** An on-page quotation form beside what the customer can expect. */
export function QuoteSection({
  id = "quote",
  eyebrow = "Free quotation",
  title,
  description,
  points,
  formId,
  requirement,
  submitLabel,
  variant = "muted",
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description: string;
  points: string[];
  formId: string;
  requirement?: RequirementType;
  submitLabel?: string;
  variant?: "section" | "muted";
}) {
  return (
    <Band id={id} variant={variant} labelledBy={`${id}-title`}>
      <Grid columns={{ minWidth: 340, max: 2 }} columnGap={10} rowGap={8}>
        <Reveal>
        <VStack gap={5}>
          <Text type="label" color="accent" weight="semibold">
            {eyebrow}
          </Text>
          <Heading
            level={2}
            type="display-2"
            id={`${id}-title`}
            textWrap="balance"
          >
            <WordReveal text={title} delay={0.08} />
          </Heading>
          <Text as="p" type="large" color="secondary" textWrap="pretty">
            {description}
          </Text>
          <VStack as="ul" gap={0}>
            {points.map((p, i) => (
              <VStack as="li" key={p} gap={0}>
                <Divider />
                <HStack gap={4} paddingBlock={3}>
                  <Text
                    type="supporting"
                    color="accent"
                    weight="semibold"
                    hasTabularNumbers
                  >
                    {String(i + 1).padStart(2, "0")}
                  </Text>
                  <Text>{p}</Text>
                </HStack>
              </VStack>
            ))}
          </VStack>
        </VStack>
        </Reveal>
        <Reveal delay={0.12}>
        <Card padding={8}>
          <LeadForm
            formId={formId}
            defaultRequirement={requirement}
            submitLabel={submitLabel}
            hasEmail
            hasMessage
          />
        </Card>
        </Reveal>
      </Grid>
    </Band>
  );
}
