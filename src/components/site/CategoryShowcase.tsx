"use client";

import Image from "next/image";
import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Link } from "@astryxdesign/core/Link";
import { Card } from "@astryxdesign/core/Card";
import { laptopCategories, type LaptopCategory } from "@/config/laptops";
import { Band, BandIntro } from "./Band";

/** Product-style laptop render on a muted stage. */
export function CategoryImage({
  c,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority,
  stage = "muted",
}: {
  c: LaptopCategory;
  sizes?: string;
  priority?: boolean;
  /** Use "default" (white) on muted bands so the stage stays visible. */
  stage?: "muted" | "default";
}) {
  return (
    <Card variant={stage} padding={6}>
      <Image
        src={c.image}
        alt={c.imageAlt}
        width={1200}
        height={590}
        sizes={sizes}
        priority={priority}
        className="h-auto w-full"
      />
    </Card>
  );
}

/** A row of laptop categories, each linking into the full catalog. */
export function CategoryShowcase({
  eyebrow = "Laptop categories",
  title,
  description,
  ids,
  variant = "section",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  ids?: string[];
  variant?: "section" | "muted";
}) {
  const items = ids
    ? laptopCategories.filter((c) => ids.includes(c.id))
    : laptopCategories;
  return (
    <Band
      variant={variant}
      labelledBy="categories-title"
      id="laptop-categories"
    >
      <BandIntro
        id="categories-title"
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
      <Grid
        columns={{ minWidth: 280, max: 3 }}
        columnGap={6}
        rowGap={10}
        role="list"
      >
        {items.map((c) => (
          <VStack key={c.id} gap={4} role="listitem">
            <CategoryImage
              c={c}
              stage={variant === "muted" ? "default" : "muted"}
            />
            <VStack gap={1}>
              <Heading level={3}>{c.name}</Heading>
              <Text as="p" color="secondary">
                {c.tagline}
              </Text>
            </VStack>
            <Link href={`/laptops#${c.id}`}>View specifications</Link>
          </VStack>
        ))}
      </Grid>
    </Band>
  );
}
