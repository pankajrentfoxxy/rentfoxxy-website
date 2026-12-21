"use client";

import { Section } from "@astryxdesign/core/Section";
import { VStack } from "@astryxdesign/core/VStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { homeHowItWorks as content } from "@/config/homepage";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/home/SectionHead";
import { HomeIcon } from "@/components/home/homeIcons";

/**
 * Four numbered steps on a warm band. On wide screens a line draws in
 * behind the icons, linking the steps left to right, then each step pops
 * in along it.
 */
export function HowItWorksSection() {
  return (
    <Section aria-labelledby="how-title" className="how">
      <VStack maxWidth={1240} width="100%" className="mx-auto" gap={10}>
        <SectionHead id="how-title" eyebrow={content.eyebrow} title={content.title} />
        <VStack className="how-track">
          <Reveal variant="draw" className="how-line origin-left" aria-hidden="true" />
          <Stagger gap={0.15} delay={0.2}>
            <Grid role="list" columns={{ minWidth: 220, max: 4 }} columnGap={8} rowGap={10}>
              {content.steps.map((step, i) => (
                <StaggerItem role="listitem" key={step.title}>
                  <VStack gap={4} hAlign="center" className="how-step">
                    <VStack className="how-icon" hAlign="center" justify="center">
                      <HomeIcon name={step.icon} className="how-icon-svg" />
                      <Text type="label" weight="semibold" className="how-num" hasTabularNumbers>
                        {String(i + 1).padStart(2, "0")}
                      </Text>
                    </VStack>
                    <Heading level={3} justify="center" className="how-title">
                      {step.title}
                    </Heading>
                    <Text as="p" color="secondary" justify="center" textWrap="pretty" className="max-w-60">
                      {step.text}
                    </Text>
                  </VStack>
                </StaggerItem>
              ))}
            </Grid>
          </Stagger>
        </VStack>
      </VStack>
    </Section>
  );
}
