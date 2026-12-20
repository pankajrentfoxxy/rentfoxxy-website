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
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";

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
        <Stagger onMount gap={0.09}>
        <VStack gap={5} hAlign="center" maxWidth={900}>
          <StaggerItem>
            <Text type="label" color="accent" weight="semibold">
              {homeHero.eyebrow}
            </Text>
          </StaggerItem>
          <Heading
            level={1}
            type="display-1"
            id="hero-title"
            justify="center"
            textWrap="balance"
          >
            <WordReveal text={homeHero.title} onMount delay={0.08} />
          </Heading>
          <StaggerItem>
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
          </StaggerItem>
          <StaggerItem>
          <HStack gap={3} wrap="wrap" justify="center">
            <QuoteAction label={homeHero.primaryCta} formId="home-hero" />
            <Button
              label={homeHero.secondaryCta}
              href="#solutions"
              variant="secondary"
              size="lg"
            />
          </HStack>
          </StaggerItem>
        </VStack>
        </Stagger>

        <Reveal onMount variant="settle" delay={0.35} className="w-full max-w-5xl">
          <Image
            src="/images/home/hero-laptop.svg"
            alt="An open business laptop"
            width={1200}
            height={590}
            priority
            className="h-auto w-full"
          />
        </Reveal>

        <VStack width="100%" gap={6}>
          <Reveal onMount variant="draw" delay={0.6} className="origin-left">
            <Divider />
          </Reveal>
          <Stagger onMount delay={0.75} gap={0.06}>
            <HStack
              as="ul"
              gap={8}
              wrap="wrap"
              justify="center"
              aria-label="What we offer"
            >
              {homeHero.capabilities.map((c) => (
                <StaggerItem as="li" key={c} variant="fade">
                  <Text type="supporting">{c}</Text>
                </StaggerItem>
              ))}
            </HStack>
          </Stagger>
        </VStack>
      </VStack>
    </Section>
  );
}
