"use client";

import Image from "next/image";
import NextLink from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@astryxdesign/core/Section";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { homeBusinessTypes as content } from "@/config/home";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

/**
 * "Built for Businesses That Need Devices Without Capital Blockage".
 *
 * Six white cards on the muted band, three across on desktop, two on tablet,
 * one on phones. Each card is one link (illustration, title, description) to
 * the matching industry. Cards rise in one after another as the grid scrolls
 * into view; on hover a card lifts, its illustration floats up a little, the
 * title takes the accent colour and an arrow slides in.
 */
export function BusinessTypesSection() {
  return (
    <Section variant="muted" aria-labelledby="business-types-title">
      <VStack maxWidth={1180} width="100%" className="mx-auto" gap={10}>
        <Reveal>
          <Heading
            level={2}
            type="display-2"
            id="business-types-title"
            justify="center"
            textWrap="balance"
            className="mx-auto max-w-5xl"
          >
            {content.title.lead}{" "}
            <Text as="span" className="biz-highlight">
              {content.title.highlight}
            </Text>
          </Heading>
        </Reveal>

        <Stagger gap={0.08}>
          <Grid role="list" columns={{ minWidth: 300, max: 3 }} columnGap={6} rowGap={6}>
            {content.items.map((item) => (
              <StaggerItem key={item.id} role="listitem">
                <NextLink href={item.href} className="biz-card">
                  <VStack gap={6} padding={8} width="100%">
                    <Image
                      src={item.image}
                      alt=""
                      width={440}
                      height={260}
                      className="biz-art"
                    />
                    <VStack gap={2}>
                      <HStack gap={2} vAlign="center" justify="between">
                        <Heading level={3} className="biz-title">
                          {item.title}
                        </Heading>
                        <ArrowRight aria-hidden="true" className="biz-arrow shrink-0" />
                      </HStack>
                      <Text as="p" color="secondary" textWrap="pretty">
                        {item.description}
                      </Text>
                    </VStack>
                  </VStack>
                </NextLink>
              </StaggerItem>
            ))}
          </Grid>
        </Stagger>
      </VStack>
    </Section>
  );
}
