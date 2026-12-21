"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Section } from "@astryxdesign/core/Section";
import { VStack } from "@astryxdesign/core/VStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { homeBrands as content } from "@/config/homepage";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/home/SectionHead";

/**
 * The dark band: four brand cards, each a product photo over a soft glow,
 * the brand, its model lines, one line of copy and a "View Laptops" button.
 * Cards rise in one by one; on hover a card lifts and its glow warms.
 */
export function BrandsSection() {
  return (
    <Section aria-labelledby="brands-title" className="brands" id="laptops">
      <VStack maxWidth={1240} width="100%" className="mx-auto" gap={10}>
        <SectionHead
          id="brands-title"
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
          isOnDark
        />
        <Grid role="list" columns={{ minWidth: 250, max: 4 }} columnGap={5} rowGap={5}>
          {content.cards.map((card, i) => (
            <Stagger key={card.id} delay={i * 0.09}>
              <StaggerItem role="listitem" className="h-full">
                <VStack as="article" gap={0} className="brand-card media-zoom-trigger h-full" aria-labelledby={`brand-${card.id}`}>
                  <VStack className="brand-media media-zoom">
                    <Image
                      src={card.image.src}
                      alt={card.image.alt}
                      fill
                      sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </VStack>
                  <VStack gap={3} padding={6} className="grow">
                    <VStack gap={1}>
                      <Heading level={3} id={`brand-${card.id}`} className="brand-name">
                        {card.brand}
                      </Heading>
                      <Text type="label" className="brand-models">
                        {card.models}
                      </Text>
                    </VStack>
                    <Text as="p" textWrap="pretty" className="brand-text grow">
                      {card.text}
                    </Text>
                    <Button
                      label={`${content.cta}: ${card.brand}`}
                      href={card.href}
                      variant="secondary"
                      size="md"
                      width="100%"
                      endContent={<ArrowRight aria-hidden="true" className="brand-btn-arrow" />}
                      className="brand-btn"
                    >
                      {content.cta}
                    </Button>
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
