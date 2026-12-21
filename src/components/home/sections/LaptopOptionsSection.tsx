"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Section } from "@astryxdesign/core/Section";
import { VStack } from "@astryxdesign/core/VStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { homeLaptopOptions as content } from "@/config/homepage";
import { QuoteAction } from "@/components/site/QuoteAction";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/home/SectionHead";

/**
 * Six laptop series cards on a soft gradient band: product photo, brand,
 * series name, typical use and a "View Options" button that opens the
 * enquiry form with the series noted. Cards rise in one by one; on hover a
 * card lifts and its photo zooms a touch.
 */
export function LaptopOptionsSection() {
  return (
    <Section aria-labelledby="options-title" className="opts" id="laptops">
      <VStack maxWidth={1240} width="100%" className="mx-auto" gap={10}>
        <SectionHead
          id="options-title"
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />
        <Grid role="list" columns={{ minWidth: 300, max: 3 }} columnGap={6} rowGap={6}>
          {content.cards.map((card, i) => (
            <Stagger key={card.id} delay={(i % 3) * 0.08}>
              <StaggerItem role="listitem" className="h-full">
                <VStack as="article" gap={0} className="opt-card h-full" aria-labelledby={`opt-${card.id}`}>
                  <VStack className="opt-media media-zoom">
                    <Image
                      src={card.image.src}
                      alt={card.image.alt}
                      fill
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </VStack>
                  <VStack gap={4} padding={6} className="grow">
                    <VStack gap={1}>
                      <Text type="label" weight="semibold" className="opt-brand">
                        {card.brand}
                      </Text>
                      <Heading level={3} id={`opt-${card.id}`} className="opt-series">
                        {card.brand} {card.series}
                      </Heading>
                      <Text type="supporting" color="secondary">
                        {card.use}
                      </Text>
                    </VStack>
                    <QuoteAction
                      label={`${content.cta}: ${card.brand} ${card.series}`}
                      formId={`home-options-${card.id}`}
                      requirement="rental"
                      interest={`series:${card.id}`}
                      title={`${card.brand} ${card.series} rental options`}
                      variant="secondary"
                      size="md"
                      width="100%"
                      className="opt-btn"
                      endContent={<ArrowRight aria-hidden="true" className="opt-btn-arrow" />}
                    >
                      {content.cta}
                    </QuoteAction>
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
