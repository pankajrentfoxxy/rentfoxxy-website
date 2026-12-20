"use client";

import Image from "next/image";
import { Section } from "@astryxdesign/core/Section";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { Divider } from "@astryxdesign/core/Divider";
import { homeHero } from "@/config/home";
import { QuoteAction } from "@/components/site/QuoteAction";

export function HeroSection() {
  return (
    <Section aria-labelledby="hero-title">
      <VStack
        maxWidth={1180}
        width="100%"
        className="mx-auto"
        gap={10}
        hAlign="center"
      >
        <VStack gap={5} hAlign="center" maxWidth={900}>
          <Text type="label" color="accent" weight="semibold">
            {homeHero.eyebrow}
          </Text>
          <Heading
            level={1}
            type="display-1"
            id="hero-title"
            justify="center"
            textWrap="balance"
          >
            {homeHero.title}
          </Heading>
          <Text
            as="p"
            type="large"
            color="secondary"
            justify="center"
            textWrap="pretty"
            className="max-w-2xl"
          >
            {homeHero.description}
          </Text>
          <HStack gap={3} wrap="wrap" justify="center">
            <QuoteAction label={homeHero.primaryCta} formId="home-hero" />
            <Button
              label={homeHero.secondaryCta}
              href="#solutions"
              variant="secondary"
              size="lg"
            />
          </HStack>
        </VStack>

        <Image
          src="/images/home/hero-laptop.svg"
          alt="An open business laptop"
          width={1200}
          height={590}
          priority
          className="h-auto w-full max-w-5xl"
        />

        <VStack width="100%" gap={6}>
          <Divider />
          <HStack
            as="ul"
            gap={8}
            wrap="wrap"
            justify="center"
            aria-label="What we offer"
          >
            {homeHero.capabilities.map((c) => (
              <li key={c}>
                <Text type="supporting">{c}</Text>
              </li>
            ))}
          </HStack>
        </VStack>
      </VStack>
    </Section>
  );
}
