"use client";

import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Link } from "@astryxdesign/core/Link";
import { Button } from "@astryxdesign/core/Button";
import { Divider } from "@astryxdesign/core/Divider";
import { about, whyChoose } from "@/config/content";
import { verifiedStats } from "@/config/site";
import { PageIntro } from "@/components/site/PageIntro";
import { Band, BandIntro } from "@/components/site/Band";
import { QuoteAction } from "@/components/site/QuoteAction";
import { FinalCtaSection } from "@/components/home/sections/FinalCtaSection";

export function AboutPage() {
  const stats = verifiedStats();
  return (
    <>
      <PageIntro
        crumbs={[{ name: "About Us", href: "/about-us" }]}
        eyebrow="About Supply India"
        title="Technology that works for your business — not the other way round"
        description={about.intro}
        actions={
          <>
            <QuoteAction formId="about-hero" />
            <Button label="Contact Us" variant="secondary" size="lg" href="/contact-us" />
          </>
        }
      />

      <Band labelledBy="who-title" variant="muted">
        <Grid columns={{ minWidth: 340, max: 2 }} columnGap={10} rowGap={6} align="start">
          <BandIntro id="who-title" eyebrow="Who we are" title="A laptop partner that starts with your requirement" />
          <VStack gap={4}>
            <Text as="p" type="large" textWrap="pretty">
              {about.introSecondary}
            </Text>
            <Text as="p" color="secondary" textWrap="pretty">
              Some teams need <Link href="/laptop-rental">laptop rental</Link> for flexibility, others need{" "}
              <Link href="/laptop-sales">laptop sales</Link> for permanent roles — and many need both. We support
              either, in a single quotation.
            </Text>
          </VStack>
        </Grid>
      </Band>

      <Band labelledBy="vision-title">
        <Grid columns={{ minWidth: 340, max: 2 }} columnGap={10} rowGap={10}>
          <VStack gap={4}>
            <Divider variant="strong" />
            <Text type="label" color="accent" weight="semibold" id="vision-title">
              Our vision
            </Text>
            <Text as="p" type="display-3" textWrap="pretty">
              {about.vision}
            </Text>
          </VStack>
          <VStack gap={4}>
            <Divider variant="strong" />
            <Text type="label" color="accent" weight="semibold">
              Our mission
            </Text>
            <Text as="p" type="display-3" textWrap="pretty">
              {about.mission}
            </Text>
          </VStack>
        </Grid>
      </Band>

      <Band labelledBy="approach-title" variant="muted">
        <BandIntro id="approach-title" eyebrow="Our approach" title="How we work with every client" />
        <Grid role="list" columns={{ minWidth: 220, max: 4 }} columnGap={8} rowGap={8}>
          {about.approach.map((a, i) => (
            <VStack role="listitem" key={a.title} gap={3}>
              <Text type="display-3" color="accent" hasTabularNumbers>
                {i + 1}
              </Text>
              <Heading level={3}>{a.title}</Heading>
              <Text as="p" color="secondary" textWrap="pretty">
                {a.description}
              </Text>
            </VStack>
          ))}
        </Grid>
      </Band>

      {stats.length > 0 && (
        <Band labelledBy="stats-title">
          <Heading level={2} id="stats-title" className="sr-only">
            Supply India in numbers
          </Heading>
          <Grid role="list" columns={{ minWidth: 200, max: 4 }} columnGap={8} rowGap={8}>
            {stats.map((s) => (
              <VStack role="listitem" key={s.label} gap={1}>
                <Text type="display-2" hasTabularNumbers>
                  {s.value.toLocaleString("en-IN")}
                  {s.suffix}
                </Text>
                <Text color="secondary">{s.label}</Text>
              </VStack>
            ))}
          </Grid>
        </Band>
      )}

      <Band labelledBy="why-title" variant={stats.length > 0 ? "muted" : "section"}>
        <BandIntro id="why-title" eyebrow="Why Supply India" title="What you can expect from us" />
        <VStack as="ul" gap={0}>
          {whyChoose.map((w) => (
            <VStack as="li" key={w.title} gap={0}>
              <Divider variant="subtle" />
              <Grid columns={{ minWidth: 300, max: 2 }} columnGap={10} rowGap={2}>
                <HStack paddingBlock={5}>
                  <Heading level={3}>{w.title}</Heading>
                </HStack>
                <HStack paddingBlock={5}>
                  <Text as="p" color="secondary" textWrap="pretty">
                    {w.description}
                  </Text>
                </HStack>
              </Grid>
            </VStack>
          ))}
        </VStack>
      </Band>

      <FinalCtaSection variant={stats.length > 0 ? "section" : "muted"} formId="about-final" />
    </>
  );
}
