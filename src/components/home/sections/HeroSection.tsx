"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { Section } from "@astryxdesign/core/Section";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { homeHero } from "@/config/home";
import { QuoteAction } from "@/components/site/QuoteAction";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

/**
 * Homepage hero: a split-screen B2B pitch for bulk laptop rental.
 *
 * Left: who it is for, the headline, the starting price (the loudest thing
 * after the headline), a short description, one enquiry button and the
 * minimum order. Right: a corporate workspace photo with a small price tag
 * pinned to its corner. There is no cart, no product picker and no carousel:
 * the only action is to ask for a bulk quotation.
 *
 * The copy renders straight from the server HTML; only the entrance is
 * animated, and it is skipped for visitors who ask for reduced motion.
 */
export function HeroSection() {
  const { price, minimumOrder, image } = homeHero;
  return (
    <Section aria-labelledby="hero-title" className="hero">
      <VStack maxWidth={1180} width="100%" className="hero-inner mx-auto">
        <VStack gap={10} className="hero-grid grow">
          <Stagger onMount gap={0.08}>
            <VStack gap={6} hAlign="start">
              <StaggerItem>
                <Text type="label" color="accent" weight="semibold">
                  {homeHero.eyebrow}
                </Text>
              </StaggerItem>
              <StaggerItem>
                <Heading level={1} id="hero-title" textWrap="balance" className="hero-title">
                  {homeHero.title}
                </Heading>
              </StaggerItem>
              <StaggerItem>
                <VStack gap={1} className="hero-price">
                  <Text as="p" weight="semibold" className="hero-price-label">
                    {price.label}
                  </Text>
                  <Text as="p" hasTabularNumbers className="hero-price-amount">
                    {price.amount}
                  </Text>
                </VStack>
              </StaggerItem>
              <StaggerItem>
                <Text as="p" type="large" color="secondary" textWrap="pretty" className="max-w-xl">
                  {homeHero.description}
                </Text>
              </StaggerItem>
              <StaggerItem>
                <VStack gap={3} hAlign="start">
                  <QuoteAction
                    label={homeHero.cta}
                    formId="home-hero"
                    requirement="rental"
                    quantity={minimumOrder.quantity}
                    className="hero-btn hero-btn-solid"
                  />
                  <Text as="p" type="supporting" weight="semibold">
                    {minimumOrder.label}
                  </Text>
                  <Text as="p" type="supporting" color="secondary">
                    {price.note}
                  </Text>
                </VStack>
              </StaggerItem>
            </VStack>
          </Stagger>

          <Reveal onMount variant="settle" delay={0.1} className="hero-visual">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
              className="hero-photo"
            />
            <VStack gap={0} className="hero-tag" aria-hidden="true">
              <Text type="supporting" color="secondary">
                Rentals from
              </Text>
              <Text hasTabularNumbers className="hero-tag-amount">
                {price.amount}
              </Text>
            </VStack>
          </Reveal>
        </VStack>

        <HStack as="ul" gap={6} wrap="wrap" className="hero-audiences" aria-label="Who we rent to">
          {homeHero.audiences.map((a) => (
            <HStack as="li" key={a} gap={2} vAlign="center">
              <Check aria-hidden="true" className="hero-check" />
              <Text type="supporting" color="secondary">
                {a}
              </Text>
            </HStack>
          ))}
        </HStack>
      </VStack>
    </Section>
  );
}
