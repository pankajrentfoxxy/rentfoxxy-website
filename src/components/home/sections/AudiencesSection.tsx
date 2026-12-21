"use client";

import Image from "next/image";
import NextLink from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@astryxdesign/core/Section";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { homeAudiences as content } from "@/config/homepage";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/home/SectionHead";

/**
 * Four tall photo tiles with the title over a dark fade: the photo is the
 * card. Each tile is one link; on hover the photo zooms and the arrow turns
 * pink.
 */
export function AudiencesSection() {
  return (
    <Section variant="muted" aria-labelledby="audiences-title">
      <VStack maxWidth={1240} width="100%" className="mx-auto" gap={10}>
        <SectionHead
          id="audiences-title"
          eyebrow={content.eyebrow}
          title={content.title}
        />
        <Grid role="list" columns={{ minWidth: 240, max: 4 }} columnGap={5} rowGap={5}>
          {content.cards.map((card, i) => (
            <Stagger key={card.id} delay={(i % 4) * 0.08}>
              <StaggerItem role="listitem" variant="settle">
                <NextLink href={card.href} className="aud-card media-zoom-trigger">
                  <VStack className="aud-media media-zoom" aria-hidden="true">
                    <Image
                      src={card.image.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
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
