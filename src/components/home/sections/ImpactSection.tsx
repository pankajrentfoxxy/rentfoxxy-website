"use client";

import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Divider } from "@astryxdesign/core/Divider";
import { homeImpact } from "@/config/home";
import { HomeBand, BandIntro } from "../HomeBand";

/**
 * Visual storytelling without icons: each outcome is told as a short
 * before-and-after, read left to right, one chapter at a time.
 */
export function ImpactSection() {
  return (
    <HomeBand variant="muted" labelledBy="impact-title">
      <BandIntro
        id="impact-title"
        eyebrow={homeImpact.eyebrow}
        title={homeImpact.title}
        description={homeImpact.description}
      />

      <VStack as="ol" gap={0}>
        {homeImpact.stories.map((s, i) => (
          <li key={s.title}>
            <Divider variant={i === 0 ? "strong" : "subtle"} />
            <VStack paddingBlock={10}>
              <Grid
                columns={{ minWidth: 280, max: 3 }}
                columnGap={8}
                rowGap={4}
              >
                <Heading level={3} type="display-3" textWrap="balance">
                  {s.title}
                </Heading>
                <VStack gap={2}>
                  <Text type="supporting" weight="medium">
                    {homeImpact.before}
                  </Text>
                  <Text as="p" color="secondary" textWrap="pretty">
                    {s.before}
                  </Text>
                </VStack>
                <VStack gap={2}>
                  <Text type="supporting" weight="semibold" color="accent">
                    {homeImpact.after}
                  </Text>
                  <Text as="p" type="large" textWrap="pretty">
                    {s.after}
                  </Text>
                </VStack>
              </Grid>
            </VStack>
          </li>
        ))}
      </VStack>
    </HomeBand>
  );
}
