"use client";

import Image from "next/image";
import NextLink from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@astryxdesign/core/Section";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { homeAudiences as content } from "@/config/homepage";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/home/SectionHead";

/**
 * Six full-bleed photo tiles with the title over a dark fade. Unlike the
 * "why rent" cards, the photo is the card. Each tile is one link; on hover
 * the photo zooms, the fade deepens and the one-line description slides up.
 */
export function AudiencesSection() {
  return (
    <Section variant="muted" aria-labelledby="audiences-title">
      <VStack maxWidth={1240} width="100%" className="mx-auto" gap={10}>
        <SectionHead
          id="audiences-title"
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />
        <Grid role="list" columns={{ minWidth: 300, max: 3 }} columnGap={5} rowGap={5}>
          {content.cards.map((card, i) => (
            <Stagger key={card.id} delay={(i % 3) * 0.08}>
              <StaggerItem role="listitem" variant="settle">
                <NextLink href={card.href} className="aud-card media-zoom-trigger">
                  <VStack className="aud-media media-zoom" aria-hidden="true">
                    <Image
                      src={card.image.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </VStack>
                  <VStack gap={2} padding={6} className="aud-body">
                    <HStack gap={3} justify="between" vAlign="end">
                      <Heading level={3} className="aud-title">
                        {card.title}
                      </Heading>
                      <VStack className="aud-arrow" hAlign="center" justify="center" aria-hidden="true">
                        <ArrowUpRight className="aud-arrow-svg" />
                      </VStack>
                    </HStack>
                    <Text as="p" textWrap="pretty" className="aud-text">
                      {card.text}
                    </Text>
                  </VStack>
                </NextLink>
              </StaggerItem>
            </Stagger>
          ))}
        </Grid>
      </VStack>
    </Section>
  );
}
