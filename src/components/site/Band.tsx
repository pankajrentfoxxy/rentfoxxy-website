"use client";

import { Section } from "@astryxdesign/core/Section";
import { VStack } from "@astryxdesign/core/VStack";
import { Text } from "@astryxdesign/core/Text";
import { Heading } from "@astryxdesign/core/Heading";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";

/**
 * One homepage band: full-bleed background from the theme, content centred to
 * a readable measure. Vertical rhythm comes from the theme's section padding.
 */
export function Band({
  id,
  variant = "section",
  width = 1180,
  labelledBy,
  children,
}: {
  id?: string;
  variant?: "section" | "muted" | "transparent";
  width?: number;
  labelledBy?: string;
  children: React.ReactNode;
}) {
  return (
    <Section variant={variant} aria-labelledby={labelledBy} id={id}>
      <VStack maxWidth={width} width="100%" className="mx-auto" gap={10}>
        {children}
      </VStack>
    </Section>
  );
}

/**
 * Eyebrow + display title + supporting line used at the top of a band.
 * Reveals as the band scrolls in: eyebrow, then the title word by word, then
 * the supporting line.
 */
export function BandIntro({
  id,
  eyebrow,
  title,
  description,
  align = "start",
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "start" | "center";
}) {
  return (
    <Stagger className={align === "center" ? "mx-auto w-full max-w-3xl" : "max-w-3xl"}>
      <VStack gap={4} hAlign={align === "center" ? "center" : "start"}>
        <StaggerItem>
          <Text type="label" color="accent" weight="semibold">
            {eyebrow}
          </Text>
        </StaggerItem>
        <Heading
          level={2}
          type="display-2"
          id={id}
          textWrap="balance"
          justify={align}
        >
          <WordReveal text={title} delay={0.06} />
        </Heading>
        {description && (
          <StaggerItem>
            <Text
              as="p"
              type="large"
              color="secondary"
              textWrap="pretty"
              justify={align}
            >
              {description}
            </Text>
          </StaggerItem>
        )}
      </VStack>
    </Stagger>
  );
}
