"use client";

import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Divider } from "@astryxdesign/core/Divider";
import { homeWhy } from "@/config/home";
import { Band } from "@/components/site/Band";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";

/** Editorial spread: a held statement on the left, a numbered reading list on the right. */
export function WhySection() {
  return (
    <Band labelledBy="why-title">
      <Grid columns={{ minWidth: 360, max: 2 }} columnGap={10} rowGap={8}>
        <VStack gap={5} className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <Text type="label" color="accent" weight="semibold">
              {homeWhy.eyebrow}
            </Text>
          </Reveal>
          <Heading level={2} type="display-2" id="why-title" textWrap="balance">
            <WordReveal text={homeWhy.title} delay={0.06} />
          </Heading>
          <Reveal delay={0.2}>
            <Text as="p" type="large" color="secondary" textWrap="pretty">
              {homeWhy.description}
            </Text>
          </Reveal>
        </VStack>

        <Stagger as="ol">
          {homeWhy.points.map((p, i) => (
            <StaggerItem as="li" key={p.title}>
              {i > 0 && <Divider />}
              <HStack gap={6} paddingBlock={6} vAlign="start">
                <Text
                  type="label"
                  color="accent"
                  hasTabularNumbers
                  weight="semibold"
                >
                  {String(i + 1).padStart(2, "0")}
                </Text>
                <VStack gap={2}>
                  <Heading level={3}>{p.title}</Heading>
                  <Text as="p" color="secondary" textWrap="pretty">
                    {p.description}
                  </Text>
                </VStack>
              </HStack>
            </StaggerItem>
          ))}
        </Stagger>
      </Grid>
    </Band>
  );
}
