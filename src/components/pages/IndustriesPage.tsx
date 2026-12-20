"use client";

import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Link } from "@astryxdesign/core/Link";
import { Section } from "@astryxdesign/core/Section";
import { industries } from "@/config/industries";
import { getCategory } from "@/config/laptops";
import { PageIntro } from "@/components/site/PageIntro";
import { QuoteAction } from "@/components/site/QuoteAction";
import { StepsSection } from "@/components/home/sections/StepsSection";
import { FinalCtaSection } from "@/components/home/sections/FinalCtaSection";
import { Reveal } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";

export function IndustriesPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ name: "Industries", href: "/industries" }]}
        eyebrow="Industries We Serve"
        title="Laptop solutions built for your industry"
        description="Every industry uses laptops differently — different volumes, configurations and timelines. Here's how Supply India supports each one with laptop rental and purchase solutions."
        actions={
          <VStack as="nav" aria-label="Industries on this page" gap={3}>
            <Text type="label" color="secondary" weight="semibold">
              Jump to
            </Text>
            <HStack as="ul" gap={4} wrap="wrap">
              {industries.map((ind) => (
                <HStack as="li" key={ind.id}>
                  <Link href={`#${ind.id}`}>{ind.name}</Link>
                </HStack>
              ))}
            </HStack>
          </VStack>
        }
      />

      {industries.map((ind, i) => {
        const recommended = ind.recommended
          .map(getCategory)
          .filter((c): c is NonNullable<typeof c> => Boolean(c));
        return (
          <Section
            key={ind.id}
            id={ind.id}
            variant={i % 2 === 0 ? "muted" : "section"}
            aria-labelledby={`${ind.id}-title`}
           
          >
            <VStack maxWidth={1180} width="100%" className="mx-auto">
              <Grid columns={{ minWidth: 340, max: 2 }} columnGap={10} rowGap={8} align="start">
                <Reveal>
                <VStack gap={4}>
                  <Text type="label" color="accent" weight="semibold" hasTabularNumbers>
                    {String(i + 1).padStart(2, "0")}
                  </Text>
                  <Heading level={2} type="display-2" id={`${ind.id}-title`} textWrap="balance">
                    <WordReveal text={ind.name} delay={0.06} />
                  </Heading>
                  <Text as="p" type="large" color="secondary" textWrap="pretty">
                    {ind.short}
                  </Text>
                  <Text as="p" textWrap="pretty">
                    {ind.challenge}
                  </Text>
                </VStack>
                </Reveal>
                <Reveal delay={0.15}>
                <VStack gap={6}>
                  <VStack gap={3}>
                    <Heading level={3}>How we help</Heading>
                    <VStack as="ul" gap={3}>
                      {ind.howWeHelp.map((h) => (
                        <HStack as="li" key={h} gap={3} vAlign="start">
                          <Text color="accent" weight="semibold" aria-hidden>
                            —
                          </Text>
                          <Text textWrap="pretty">{h}</Text>
                        </HStack>
                      ))}
                    </VStack>
                  </VStack>
                  {recommended.length > 0 && (
                    <VStack gap={2}>
                      <Text type="label" color="secondary" weight="semibold">
                        Recommended laptops
                      </Text>
                      <HStack as="ul" gap={4} wrap="wrap">
                        {recommended.map((c) => (
                          <HStack as="li" key={c.id}>
                            <Link href={`/laptops#${c.id}`}>{c.name}</Link>
                          </HStack>
                        ))}
                      </HStack>
                    </VStack>
                  )}
                  <HStack>
                    <QuoteAction
                      label="Get a quote for your team"
                      size="md"
                      formId={`industry-${ind.id}`}
                      interest={`industry:${ind.id}`}
                      title={`Laptop quote for ${ind.name}`}
                    />
                  </HStack>
                </VStack>
                </Reveal>
              </Grid>
            </VStack>
          </Section>
        );
      })}

      <StepsSection variant={industries.length % 2 === 0 ? "muted" : "section"} />

      <FinalCtaSection
        variant={industries.length % 2 === 0 ? "section" : "muted"}
        title="Tell us about your industry's laptop requirements"
        cta="Submit Your Requirement"
        formId="industries-final"
      />
    </>
  );
}
