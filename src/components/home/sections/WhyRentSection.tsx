"use client";

import Image from "next/image";
import { Section } from "@astryxdesign/core/Section";
import { VStack } from "@astryxdesign/core/VStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { homeWhyRent as content } from "@/config/homepage";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/home/SectionHead";
import { HomeIcon } from "@/components/home/homeIcons";

/**
 * Six photo cards: image on top with an icon badge riding its lower edge,
 * then a title and one line. Each card rises in on its own as it scrolls
 * into view; on hover it lifts and its photo zooms a touch.
 */
export function WhyRentSection() {
  return (
    <Section aria-labelledby="why-rent-title" className="why">
      <VStack maxWidth={1240} width="100%" className="mx-auto" gap={10}>
        <SectionHead
          id="why-rent-title"
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />
        <Grid role="list" columns={{ minWidth: 300, max: 3 }} columnGap={6} rowGap={6}>
          {content.cards.map((card, i) => (
            <Stagger key={card.id} delay={(i % 3) * 0.08}>
              <StaggerItem role="listitem" className="h-full">
                <VStack as="article" gap={0} className="why-card h-full">
                  <VStack className="why-media media-zoom">
                    <Image
                      src={card.image.src}
                      alt={card.image.alt}
                      fill
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </VStack>
                  <VStack gap={2} padding={6} className="why-body">
                    <VStack className="why-icon" hAlign="center" justify="center">
                      <HomeIcon name={card.icon} className="why-icon-svg" />
                    </VStack>
                    <Heading level={3} className="why-title">
                      {card.title}
                    </Heading>
                    <Text as="p" color="secondary" textWrap="pretty">
                      {card.text}
                    </Text>
                  </VStack>
                </VStack>
              </StaggerItem>
            </Stagger>
          ))}
        </Grid>
      </VStack>
    </Section>
  );
}
