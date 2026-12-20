"use client";

import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Divider } from "@astryxdesign/core/Divider";
import type { Solution } from "@/config/solutions";
import type { RequirementType } from "@/lib/leads/schema";
import { QuoteAction } from "./QuoteAction";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

/**
 * Solutions as an editorial index: one row per solution, read left to right —
 * what it is, what it covers, and a direct quote action. Each row is a
 * linkable anchor (#short-term, #bulk …).
 */
export function SolutionIndex({
  items,
  requirement,
  ctaPrefix,
}: {
  items: Solution[];
  requirement: RequirementType;
  ctaPrefix: string;
}) {
  return (
    <VStack as="ol" gap={0}>
      {items.map((s, i) => (
        <VStack as="li" key={s.id} id={s.id} gap={0}>
          <Divider variant={i === 0 ? "strong" : "subtle"} />
          <Stagger gap={0.1}>
          <VStack paddingBlock={8}>
            <Grid columns={{ minWidth: 260, max: 3 }} columnGap={8} rowGap={4}>
              <StaggerItem>
              <VStack gap={2}>
                <Text
                  type="supporting"
                  color="accent"
                  weight="semibold"
                  hasTabularNumbers
                >
                  {String(i + 1).padStart(2, "0")}
                </Text>
                <Heading level={3} type="display-3" textWrap="balance">
                  {s.title}
                </Heading>
                <Text type="supporting">Ideal for: {s.idealFor}</Text>
              </VStack>
              </StaggerItem>
              <StaggerItem>
              <Text as="p" color="secondary" textWrap="pretty">
                {s.summary}
              </Text>
              </StaggerItem>
              <StaggerItem>
              <VStack gap={4} hAlign="start">
                <VStack as="ul" gap={2}>
                  {s.points.map((p) => (
                    <li key={p}>
                      <Text>{p}</Text>
                    </li>
                  ))}
                </VStack>
                <QuoteAction
                  label={`${ctaPrefix}`}
                  variant="secondary"
                  size="md"
                  requirement={requirement}
                  interest={`solution:${s.id}`}
                  formId={`solution-${s.id}`}
                  title={`${s.title} — get a quote`}
                />
              </VStack>
              </StaggerItem>
            </Grid>
          </VStack>
          </Stagger>
        </VStack>
      ))}
    </VStack>
  );
}
