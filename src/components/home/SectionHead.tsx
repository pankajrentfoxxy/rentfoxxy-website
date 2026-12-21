"use client";

import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";

/**
 * Homepage section heading: a pill eyebrow, a display title revealed word by
 * word and one supporting line. `isOnDark` switches to light text for the
 * dark bands.
 */
export function SectionHead({
  id,
  eyebrow,
  title,
  description,
  align = "center",
  isOnDark = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  isOnDark?: boolean;
}) {
  const isCenter = align === "center";
  return (
    <Stagger className={isCenter ? "mx-auto w-full max-w-3xl" : "w-full max-w-2xl"}>
      <VStack gap={4} hAlign={isCenter ? "center" : "start"} className={isOnDark ? "sh sh-dark" : "sh"}>
        <StaggerItem>
          <Text type="label" weight="semibold" className="sh-eyebrow">
            {eyebrow}
          </Text>
        </StaggerItem>
        <Heading level={2} type="display-2" id={id} textWrap="balance" justify={align} className="sh-title">
          <WordReveal text={title} delay={0.06} />
        </Heading>
        {description && (
          <StaggerItem>
            <Text as="p" type="large" textWrap="pretty" justify={align} className="sh-lead">
              {description}
            </Text>
          </StaggerItem>
        )}
      </VStack>
    </Stagger>
  );
}
