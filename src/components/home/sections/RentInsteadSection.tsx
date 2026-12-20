"use client";

import { Check, Minus, X } from "lucide-react";
import { Section } from "@astryxdesign/core/Section";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { homeRentInstead as content } from "@/config/home";
import { siteConfig } from "@/config/site";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

/**
 * Second homepage section: "Why Smart Businesses Rent Instead of Buy".
 *
 * One rounded panel with two columns. Buying sits on white with quiet minus
 * marks; renting is a tinted accent column with checkmarks, under a solid
 * accent heading. The two columns stay side by side at every width, so each
 * buying line always reads against its rental answer (rows tighten on phones).
 *
 * Motion: the title rises in, the panel follows, the accent heading is
 * uncovered from the left, then the rows arrive one after another. Hovering a
 * row deepens its tint and nudges its check.
 */
export function RentInsteadSection() {
  const rentLabel = `Renting with ${siteConfig.name}`;

  return (
    <Section aria-labelledby="rent-instead-title">
      <VStack maxWidth={1180} width="100%" className="mx-auto" gap={10}>
        <Reveal>
          <Heading
            level={2}
            type="display-2"
            id="rent-instead-title"
            justify="center"
            textWrap="balance"
            className="mx-auto max-w-4xl"
          >
            {content.title.lead}{" "}
            <Text as="span" color="accent" className="rvb-highlight">
              {content.title.highlight}
            </Text>
          </Heading>
        </Reveal>

        <Reveal delay={0.1} className="rvb-panel">
          {/* Column heads */}
          <VStack className="rvb-grid" aria-hidden="true">
            <HStack gap={3} vAlign="center" className="rvb-cell rvb-head-buy">
              <X className="rvb-icon" />
              <Text weight="semibold" color="secondary" className="rvb-head-text">
                {content.buyLabel}
              </Text>
            </HStack>
            <Reveal variant="wipe" delay={0.25} className="rvb-head-rent-wrap">
              <HStack gap={3} vAlign="center" className="rvb-cell rvb-head-rent">
                <Check className="rvb-icon" />
                <Text weight="semibold" className="rvb-head-text">
                  {rentLabel}
                </Text>
              </HStack>
            </Reveal>
          </VStack>

          <Stagger
            as="ul"
            delay={0.35}
            gap={0.06}
            aria-label={`${content.buyLabel} compared with ${rentLabel}`}
          >
            {content.rows.map((row) => (
              <StaggerItem as="li" key={row.buy} variant="fade" className="rvb-grid rvb-row">
                <HStack gap={3} vAlign="start" className="rvb-cell rvb-buy">
                  <Minus aria-hidden="true" className="rvb-icon rvb-icon-buy" />
                  <Text color="secondary" className="rvb-text">
                    <Text as="span" className="sr-only">{`${content.buyLabel}: `}</Text>
                    {row.buy}
                  </Text>
                </HStack>
                <HStack gap={3} vAlign="start" className="rvb-cell rvb-rent">
                  <Check aria-hidden="true" className="rvb-icon rvb-icon-rent" />
                  <Text weight="semibold" className="rvb-text">
                    <Text as="span" weight="normal" className="sr-only">{`${rentLabel}: `}</Text>
                    {row.rent}
                  </Text>
                </HStack>
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>
      </VStack>
    </Section>
  );
}
