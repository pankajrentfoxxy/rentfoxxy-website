"use client";

import { Section } from "@astryxdesign/core/Section";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Breadcrumbs, BreadcrumbItem } from "@astryxdesign/core/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";

export type Crumb = { name: string; href: string };

/**
 * Opening band of an inner page: breadcrumb trail (with BreadcrumbList
 * structured data), eyebrow, display title, lead and actions; an optional
 * visual sits beside the text on wide screens.
 */
export function PageIntro({
  crumbs,
  eyebrow,
  title,
  description,
  actions,
  visual,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
  visual?: React.ReactNode;
}) {
  const all = [{ name: "Home", href: "/" }, ...crumbs];
  const text = (
    <Stagger onMount gap={0.08}>
    <VStack gap={5} maxWidth={760}>
      <StaggerItem variant="fade">
      <Breadcrumbs variant="supporting">
        {all.map((c, i) =>
          i === all.length - 1 ? (
            <BreadcrumbItem key={c.href} isCurrent>
              {c.name}
            </BreadcrumbItem>
          ) : (
            <BreadcrumbItem key={c.href} href={c.href}>
              {c.name}
            </BreadcrumbItem>
          ),
        )}
      </Breadcrumbs>
      </StaggerItem>
      <StaggerItem>
      <Text type="label" color="accent" weight="semibold">
        {eyebrow}
      </Text>
      </StaggerItem>
      <Heading level={1} type="display-1" textWrap="balance">
        <WordReveal text={title} onMount delay={0.12} />
      </Heading>
      <StaggerItem>
      <Text as="p" type="large" color="secondary" textWrap="pretty">
        {description}
      </Text>
      </StaggerItem>
      {actions && (
        <StaggerItem>
        <HStack gap={3} wrap="wrap">
          {actions}
        </HStack>
        </StaggerItem>
      )}
    </VStack>
    </Stagger>
  );

  return (
    <Section>
      <JsonLd data={breadcrumbSchema(all)} />
      <VStack maxWidth={1180} width="100%" className="mx-auto">
        {visual ? (
          <Grid
            columns={{ minWidth: 380, max: 2 }}
            columnGap={10}
            rowGap={8}
            align="center"
          >
            {text}
            <Reveal onMount variant="settle" delay={0.3}>
              {visual}
            </Reveal>
          </Grid>
        ) : (
          text
        )}
      </VStack>
    </Section>
  );
}
