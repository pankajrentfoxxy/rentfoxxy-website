"use client";

import { Headset, Layers, PiggyBank, Truck, type LucideIcon } from "lucide-react";
import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { homeWhy } from "@/config/home";
import { Band, BandIntro } from "@/components/site/Band";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

const icons: Record<(typeof homeWhy.points)[number]["icon"], LucideIcon> = {
  investment: PiggyBank,
  bulk: Layers,
  delivery: Truck,
  support: Headset,
};

/** Four short benefit cards: icon, title, one line. */
export function WhySection() {
  return (
    <Band variant="muted" labelledBy="why-title">
      <BandIntro
        id="why-title"
        eyebrow={homeWhy.eyebrow}
        title={homeWhy.title}
        description={homeWhy.description}
        align="center"
      />
      <Stagger gap={0.08}>
        <Grid role="list" columns={{ minWidth: 240, max: 4 }} columnGap={6} rowGap={6}>
          {homeWhy.points.map((p, i) => {
            const Icon = icons[p.icon];
            return (
              <StaggerItem key={p.title} role="listitem">
                <VStack gap={5} padding={6} className="why-card">
                  <VStack hAlign="center" vAlign="center" className="why-icon">
                    <Icon aria-hidden="true" />
                  </VStack>
                  <VStack gap={2}>
                    <Text type="label" color="accent" weight="semibold" hasTabularNumbers>
                      {String(i + 1).padStart(2, "0")}
                    </Text>
                    <Heading level={3} className="why-title">
                      {p.title}
                    </Heading>
                    <Text as="p" color="secondary" textWrap="pretty">
                      {p.description}
                    </Text>
                  </VStack>
                </VStack>
              </StaggerItem>
            );
          })}
        </Grid>
      </Stagger>
    </Band>
  );
}
