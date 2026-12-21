"use client";

import Image from "next/image";
import { Section } from "@astryxdesign/core/Section";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { homeFinal as content } from "@/config/homepage";
import { QuoteAction } from "@/components/site/QuoteAction";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";

/**
 * Closing call to action: a rounded pink panel with a stack of laptops
 * fading in from the right. The panel settles in, then its copy and buttons
 * follow.
 */
export function QuoteCtaSection({ formId = "home-final" }: { formId?: string }) {
  return (
    <Section aria-labelledby="final-cta-title">
      <Reveal variant="settle" className="mx-auto w-full max-w-310">
        <VStack className="cta-panel">
          <VStack className="cta-media" aria-hidden="true">
            <Image src="/images/home/photos/why-flexible.jpg" alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          </VStack>
          <Stagger delay={0.25}>
            <VStack gap={5} hAlign="start" maxWidth={620} className="cta-body">
              <Heading level={2} type="display-2" id="final-cta-title" textWrap="balance" className="cta-title">
                <WordReveal text={content.title} delay={0.3} />
              </Heading>
              <StaggerItem>
                <Text as="p" type="large" textWrap="pretty" className="cta-lead">
                  {content.description}
                </Text>
              </StaggerItem>
              <StaggerItem>
                <HStack gap={3} wrap="wrap">
                  <QuoteAction label={content.cta} formId={formId} requirement="rental" title="Request a bulk rental quote" className="btn-light" />
                  <Button
                    label={content.secondary.label}
                    href={content.secondary.href}
                    size="lg"
                    variant="secondary"
                    className="btn-glass"
                  />
                </HStack>
              </StaggerItem>
            </VStack>
          </Stagger>
        </VStack>
      </Reveal>
    </Section>
  );
}
