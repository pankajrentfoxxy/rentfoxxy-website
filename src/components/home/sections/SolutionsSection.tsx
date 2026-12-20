"use client";

import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { Divider } from "@astryxdesign/core/Divider";
import { Card } from "@astryxdesign/core/Card";
import { homeSolutions } from "@/config/home";
import { rentalSolutions, salesSolutions } from "@/config/solutions";
import { Band, BandIntro } from "@/components/site/Band";
import { QuoteAction } from "@/components/site/QuoteAction";
import { ArrowLink } from "@/components/motion/ArrowLink";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

function SolutionLinks({
  items,
  base,
}: {
  items: { id: string; title: string }[];
  base: string;
}) {
  return items.map((s) => (
    <StaggerItem role="listitem" key={s.id}>
      <Divider />
      <HStack paddingBlock={3}>
        <ArrowLink href={`${base}#${s.id}`} color="primary">
          {s.title}
        </ArrowLink>
      </HStack>
    </StaggerItem>
  ));
}

/**
 * Rentals and Sales as one asymmetric spread: rentals take the wide open
 * column with a two-column index; sales sit in a quieter white panel beside it.
 */
export function SolutionsSection() {
  const { rental, sales } = homeSolutions;
  return (
    <Band id="solutions" variant="muted" labelledBy="solutions-title">
      <BandIntro
        id="solutions-title"
        eyebrow={homeSolutions.eyebrow}
        title={homeSolutions.title}
        description={homeSolutions.description}
      />

      <VStack gap={10} className="lg:grid lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
        <VStack gap={5}>
          <Text type="label" color="secondary">
            01 — Rent
          </Text>
          <Heading level={3} type="display-3">
            {rental.title}
          </Heading>
          <Text as="p" type="large">
            {rental.lead}
          </Text>
          <Text as="p" color="secondary" textWrap="pretty">
            {rental.body}
          </Text>
          <Stagger gap={0.04}>
            <Grid columns={{ minWidth: 240, max: 2 }} columnGap={6} role="list">
              <SolutionLinks items={rentalSolutions} base={rental.href} />
            </Grid>
          </Stagger>
          <HStack gap={3} wrap="wrap">
            <Button label={rental.cta} href={rental.href} variant="primary" />
            <QuoteAction
              label="Get a rental quote"
              variant="ghost"
              size="md"
              requirement="rental"
              formId="home-solutions-rental"
            />
          </HStack>
        </VStack>
        </Reveal>

        <Reveal className="lg:col-span-5" delay={0.12}>
          <Card padding={8}>
            <VStack gap={5}>
              <Text type="label" color="secondary">
                02 — Buy
              </Text>
              <Heading level={3} type="display-3">
                {sales.title}
              </Heading>
              <Text as="p" type="large">
                {sales.lead}
              </Text>
              <Text as="p" color="secondary" textWrap="pretty">
                {sales.body}
              </Text>
              <Stagger role="list" gap={0.04}>
                <SolutionLinks items={salesSolutions} base={sales.href} />
              </Stagger>
              <HStack gap={3} wrap="wrap">
                <Button
                  label={sales.cta}
                  href={sales.href}
                  variant="secondary"
                />
                <QuoteAction
                  label="Get a purchase quote"
                  variant="ghost"
                  size="md"
                  requirement="purchase"
                  formId="home-solutions-sales"
                />
              </HStack>
            </VStack>
          </Card>
        </Reveal>
      </VStack>
    </Band>
  );
}
