"use client";

import { Check, Minus } from "lucide-react";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { homeRentAdvantage as content } from "@/config/home";
import { siteConfig } from "@/config/site";
import { Band, BandIntro } from "@/components/site/Band";
import { QuoteAction } from "@/components/site/QuoteAction";
import { ArrowLink } from "@/components/motion/ArrowLink";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "Why rent" — an editorial comparison, not a table. Each factor is one row:
 * the factor, what buying means (quiet), and what renting means (raised).
 * On wide screens the rental cells line up into one continuous white column
 * with an accent edge, so the eye reads straight down the rental story.
 * On narrow screens each factor stacks: buying first, the rental card under it.
 * Hover lights the row and grows the accent bar on its rental cell.
 */
export function SolutionsSection() {
  const rentLabel = `Renting with ${siteConfig.name}`;
  const last = content.factors.length - 1;

  return (
    <Band id="solutions" variant="muted" labelledBy="solutions-title">
      <BandIntro
        id="solutions-title"
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />

      <VStack gap={0}>
        {/* Column heads (wide screens only; narrow rows label themselves). */}
        <Reveal className="hidden lg:block">
          <VStack className="lg:grid lg:grid-cols-12">
            <VStack className="lg:col-span-4" />
            <VStack className="lg:col-span-4" paddingInline={6} paddingBlock={6} vAlign="end">
              <Text type="label" color="secondary" weight="medium">
                {content.buyLabel}
              </Text>
            </VStack>
            <VStack className="rentcmp-head lg:col-span-4" paddingInline={6} paddingBlock={6}>
              <Text type="label" color="accent" weight="semibold">
                {rentLabel}
              </Text>
            </VStack>
          </VStack>
        </Reveal>

        <Stagger as="ol" gap={0.07} aria-label={`${content.buyLabel} compared with ${rentLabel}`}>
          {content.factors.map((f, i) => (
            <StaggerItem
              as="li"
              key={f.factor}
              className={`rentcmp-row lg:grid lg:grid-cols-12${i === last ? " rentcmp-row-last" : ""}`}
            >
              <VStack gap={2} paddingBlock={6} className="rentcmp-cell lg:col-span-4 lg:pe-6">
                <Text type="label" weight="semibold" hasTabularNumbers className="rentcmp-num">
                  {pad(i + 1)}
                </Text>
                <Heading level={3} type="display-3" textWrap="balance">
                  {f.factor}
                </Heading>
              </VStack>

              <HStack
                gap={3}
                vAlign="start"
                paddingBlockEnd={5}
                className="rentcmp-cell rentcmp-buy lg:col-span-4 lg:px-6 lg:py-8"
              >
                <Minus aria-hidden="true" className="rentcmp-icon rentcmp-icon-buy" />
                <VStack gap={1}>
                  <Text type="supporting" weight="medium" className="lg:hidden">
                    {content.buyLabel}
                  </Text>
                  <Text as="p" color="secondary" textWrap="pretty">
                    {f.buy}
                  </Text>
                </VStack>
              </HStack>

              <HStack
                gap={3}
                vAlign="start"
                padding={6}
                className="rentcmp-cell rentcmp-rent lg:col-span-4"
              >
                <Check aria-hidden="true" className="rentcmp-icon rentcmp-icon-rent" />
                <VStack gap={1.5}>
                  <Text type="supporting" color="accent" weight="semibold" className="lg:hidden">
                    {rentLabel}
                  </Text>
                  <Text as="p" type="large" weight="medium" textWrap="pretty">
                    {f.rent}
                  </Text>
                  <Text as="p" type="supporting" textWrap="pretty">
                    {f.detail}
                  </Text>
                </VStack>
              </HStack>
            </StaggerItem>
          ))}
        </Stagger>
      </VStack>

      <Reveal>
        <VStack gap={5} className="lg:flex-row lg:items-center lg:justify-between">
          <HStack gap={3} wrap="wrap">
            <Button
              label={content.primaryCta.label}
              href={content.primaryCta.href}
              variant="primary"
              size="lg"
            />
            <QuoteAction
              label={content.quoteCta}
              variant="secondary"
              size="lg"
              requirement="rental"
              formId="home-why-rent"
            />
          </HStack>
          <HStack gap={2} wrap="wrap" vAlign="center">
            <Text color="secondary">{content.salesNote.text}</Text>
            <ArrowLink href={content.salesNote.href}>{content.salesNote.label}</ArrowLink>
          </HStack>
        </VStack>
      </Reveal>
    </Band>
  );
}
