"use client";

import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Divider } from "@astryxdesign/core/Divider";
import { homeSteps } from "@/config/home";
import { Band, BandIntro } from "@/components/site/Band";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

/** Four steps: a row on wide screens, a column on narrow ones (the grid reflows). */
export function StepsSection({
  title = homeSteps.title,
  variant = "section",
}: {
  title?: string;
  variant?: "section" | "muted";
} = {}) {
  return (
    <Band labelledBy="steps-title" variant={variant}>
      <BandIntro
        id="steps-title"
        eyebrow={homeSteps.eyebrow}
        title={title}
      />
      <Stagger gap={0.1}>
      <Grid
        role="list"
        columns={{ minWidth: 220, max: 4 }}
        columnGap={8}
        rowGap={8}
      >
        {homeSteps.steps.map((s, i) => (
          <StaggerItem role="listitem" key={s.title}>
          <VStack gap={4}>
            <StaggerItem variant="draw" className="origin-left">
              <Divider variant="strong" />
            </StaggerItem>
            <Text type="display-3" color="accent" hasTabularNumbers>
              {i + 1}
            </Text>
            <Heading level={3}>{s.title}</Heading>
            <Text as="p" color="secondary" textWrap="pretty">
              {s.description}
            </Text>
          </VStack>
          </StaggerItem>
        ))}
      </Grid>
      </Stagger>
    </Band>
  );
}
