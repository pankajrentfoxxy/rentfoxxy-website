"use client";

import { m } from "framer-motion";
import { Section } from "@astryxdesign/core/Section";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { homeHero as content } from "@/config/homepage";
import { QuoteAction } from "@/components/site/QuoteAction";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";
import { HomeIcon } from "@/components/home/homeIcons";
import { ease } from "@/components/motion/tokens";

/** Rises into place after `delay` seconds, on first paint (above the fold). */
const rise = (delay: number, y = 24) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: ease.out, delay } },
});

/**
 * Split hero. Left: headline, starting price, one line, the bulk-quote CTA and
 * the minimum order. Right: the Buy vs Rent panel. The BUY card arrives, then
 * the RENT card; its ₹799 picks up a pink glow, the SMARTER CHOICE badge pops
 * and the growth arrow climbs. The four service indicators follow, one by one.
 * Everything fits the first desktop screen.
 */
export function HeroSplit() {
  const { buy, rent, tagline } = content.comparison;
  return (
    <Section aria-labelledby="hero-title" className="hs">
      <Grid
        columns={{ minWidth: 340, max: 2 }}
        columnGap={10}
        rowGap={10}
        align="center"
        className="hs-grid mx-auto w-full max-w-310"
      >
        {/* Copy */}
        <Stagger onMount delay={0.05} gap={0.1}>
          <VStack gap={6} hAlign="start">
            <StaggerItem>
              <Text type="label" weight="semibold" className="hs-eyebrow">
                {content.eyebrow}
              </Text>
            </StaggerItem>
            <Heading level={1} id="hero-title" textWrap="balance" className="hs-title">
              <WordReveal text={content.title} onMount delay={0.1} />
            </Heading>
            <StaggerItem>
              <HStack gap={3} wrap="wrap" className="hs-price">
                <Text className="hs-price-lead">{content.price.lead}</Text>
                <Text className="hs-price-amount">{content.price.amount}</Text>
                <Text className="hs-price-unit">{content.price.unit}</Text>
              </HStack>
            </StaggerItem>
            <StaggerItem>
              <Text as="p" type="large" color="secondary" textWrap="pretty" className="max-w-xl">
                {content.description}
              </Text>
            </StaggerItem>
            <StaggerItem>
              <VStack gap={3} hAlign="start">
                <QuoteAction
                  label={content.cta}
                  formId="home-hero"
                  requirement="rental"
                  title="Get a bulk rental quote"
                  className="btn-brand"
                />
                <Text type="supporting" color="secondary" className="hs-min">
                  {content.minimumOrder}
                </Text>
              </VStack>
            </StaggerItem>
          </VStack>
        </Stagger>

        {/* Buy vs Rent panel */}
        <VStack gap={5} className="cmp" aria-label="Buying versus renting a laptop">
          <Grid columns={2} columnGap={4} className="cmp-cards">
            <m.div {...rise(0.35)} className="cmp-card cmp-buy">
              <VStack gap={2}>
                <Text type="label" weight="semibold" className="cmp-label">{buy.label}</Text>
                <Text className="cmp-amount">{buy.amount}</Text>
                <Text type="supporting" color="secondary">{buy.detail}</Text>
                <Text type="label" className="cmp-tag cmp-tag-buy">{buy.tag}</Text>
              </VStack>
            </m.div>

            <m.div {...rise(0.75)} className="cmp-card cmp-rent">
              <m.div
                className="cmp-growth"
                aria-hidden="true"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.9, ease: ease.out, delay: 1.35 } }}
              >
                <HomeIcon name="trending-up" className="cmp-growth-svg" />
              </m.div>
              <VStack gap={2}>
                <Text type="label" weight="semibold" className="cmp-label cmp-label-rent">{rent.label}</Text>
                <Text className="cmp-amount cmp-amount-rent">{rent.amount}</Text>
                <Text type="supporting" className="cmp-rent-detail">{rent.detail}</Text>
                <m.span
                  className="cmp-tag cmp-tag-rent"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1, transition: { type: "spring", stiffness: 420, damping: 18, delay: 1.15 } }}
                >
                  {rent.tag}
                </m.span>
              </VStack>
            </m.div>
            <m.span
              className="cmp-vs"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: 0.4, delay: 0.65 } }}
            >
              vs
            </m.span>
          </Grid>

          <m.p {...rise(1.5, 10)} className="cmp-tagline">
            {tagline}
          </m.p>

          <Stagger onMount delay={1.7} gap={0.12}>
            <Grid role="list" columns={{ minWidth: 115, max: 4 }} columnGap={3} rowGap={3} aria-label="Service highlights">
              {content.indicators.map((item) => (
                <StaggerItem role="listitem" key={item.label} className="cmp-ind">
                  <VStack gap={1}>
                    <HomeIcon name={item.icon} className="cmp-ind-icon" />
                    <Text weight="semibold" className="cmp-ind-value">{item.value}</Text>
                    <Text type="supporting" color="secondary" className="cmp-ind-label">{item.label}</Text>
                  </VStack>
                </StaggerItem>
              ))}
            </Grid>
          </Stagger>
        </VStack>
      </Grid>
    </Section>
  );
}
