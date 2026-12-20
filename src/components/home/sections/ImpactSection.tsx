"use client";

import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Divider } from "@astryxdesign/core/Divider";
import { homeImpact } from "@/config/home";
import { Band, BandIntro } from "@/components/site/Band";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

/**
 * Visual storytelling without icons: each outcome is told as a short
 * before-and-after, read left to right, one chapter at a time.
 */
export function ImpactSection() {
  return (
    <Band variant="muted" labelledBy="impact-title">
      <BandIntro
        id="impact-title"
        eyebrow={homeImpact.eyebrow}
        title={homeImpact.title}
        description={homeImpact.description}
      />

      <VStack as="ol" gap={0}>
        {homeImpact.stories.map((s, i) => (
          <li key={s.title}>
            <Reveal variant="draw" className="origin-left">
              <Divider variant={i === 0 ? "strong" : "subtle"} />
            </Reveal>
            {/* Read as a story: the outcome, then before, then after. */}
            <Stagger gap={0.14}>
            <VStack paddingBlock={10}>
              <Grid
                columns={{ minWidth: 280, max: 3 }}
                columnGap={8}
                rowGap={4}
              >
                <StaggerItem>
                <Heading level={3} type="display-3" textWrap="balance">
                  {s.title}
                </Heading>
                </StaggerItem>
                <StaggerItem>
                <VStack gap={2}>
                  <Text type="supporting" weight="medium">
                    {homeImpact.before}
                  </Text>
                  <Text as="p" color="secondary" textWrap="pretty">
                    {s.before}
                  </Text>
                </VStack>
                </StaggerItem>
                <StaggerItem>
                <VStack gap={2}>
                  <Text type="supporting" weight="semibold" color="accent">
                    {homeImpact.after}
                  </Text>
                  <Text as="p" type="large" textWrap="pretty">
                    {s.after}
                  </Text>
                </VStack>
                </StaggerItem>
              </Grid>
            </VStack>
            </Stagger>
          </li>
        ))}
      </VStack>
    </Band>
  );
}
