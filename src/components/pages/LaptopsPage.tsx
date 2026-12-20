"use client";

import { useMemo, useState } from "react";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { Divider } from "@astryxdesign/core/Divider";
import { ToggleButton } from "@astryxdesign/core/ToggleButton";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@astryxdesign/core/SegmentedControl";
import {
  laptopCategories,
  useCaseTags,
  type Availability,
  type LaptopCategory,
  type UseCaseTag,
} from "@/config/laptops";
import { PageIntro } from "@/components/site/PageIntro";
import { Band } from "@/components/site/Band";
import { QuoteAction } from "@/components/site/QuoteAction";
import { CategoryImage } from "@/components/site/CategoryShowcase";
import { FinalCtaSection } from "@/components/home/sections/FinalCtaSection";

type Filter = "all" | Availability;

function CategoryEntry({ c, index }: { c: LaptopCategory; index: number }) {
  return (
    <VStack
      as="article"
      id={c.id}
      gap={0}
     
      aria-labelledby={`${c.id}-title`}
    >
      <Divider variant="subtle" />
      <VStack paddingBlock={10}>
        <Grid
          columns={{ minWidth: 340, max: 2 }}
          columnGap={10}
          rowGap={6}
          align="start"
        >
          <CategoryImage
            c={c}
            stage="default"
            priority={index === 0}
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <VStack gap={5}>
            <VStack gap={2}>
              <Heading level={2} type="display-3" id={`${c.id}-title`}>
                {c.name}
              </Heading>
              <Text as="p" type="large" color="secondary">
                {c.tagline}
              </Text>
            </VStack>
            <Text as="p" textWrap="pretty">
              {c.description}
            </Text>
            <VStack as="ul" gap={0} aria-label="Typical specifications">
              {c.specs.map((s) => (
                <VStack as="li" key={s.label} gap={0}>
                  <Divider variant="subtle" />
                  <HStack gap={4} paddingBlock={2} hAlign="between">
                    <Text color="secondary">{s.label}</Text>
                    <Text weight="medium" justify="end">
                      {s.value}
                    </Text>
                  </HStack>
                </VStack>
              ))}
            </VStack>
            <VStack gap={2}>
              <Text type="label" color="secondary" weight="semibold">
                Typical use
              </Text>
              <Text as="p">{c.useCases.join(" · ")}</Text>
            </VStack>
            <HStack gap={3} wrap="wrap">
              {c.availability.includes("rent") && (
                <QuoteAction
                  label="Rent this category"
                  size="md"
                  requirement="rental"
                  interest={`laptops:${c.id}`}
                  formId="catalog"
                  title={`Rental quote: ${c.name}`}
                />
              )}
              {c.availability.includes("buy") && (
                <QuoteAction
                  label="Buy this category"
                  variant="secondary"
                  size="md"
                  requirement="purchase"
                  interest={`laptops:${c.id}`}
                  formId="catalog"
                  title={`Purchase quote: ${c.name}`}
                />
              )}
            </HStack>
            <Text type="supporting" color="secondary">
              Models &amp; availability confirmed in your quotation.
            </Text>
          </VStack>
        </Grid>
      </VStack>
    </VStack>
  );
}

export function LaptopsPage() {
  const [availability, setAvailability] = useState<Filter>("all");
  const [tags, setTags] = useState<UseCaseTag[]>([]);

  const shown = useMemo(
    () =>
      laptopCategories.filter(
        (c) =>
          (availability === "all" || c.availability.includes(availability)) &&
          (tags.length === 0 || tags.some((t) => c.tags.includes(t))),
      ),
    [availability, tags],
  );

  const reset = () => {
    setAvailability("all");
    setTags([]);
  };

  return (
    <>
      <PageIntro
        crumbs={[{ name: "Laptops", href: "/laptops" }]}
        eyebrow="Laptop Categories"
        title="The right laptop for every role in your business"
        description="Browse laptop categories by use case and availability. Every category can be rented or purchased — share your requirement and we'll recommend exact models and configurations in your quotation."
        actions={
          <>
            <QuoteAction
              label="Get a Recommendation"
              formId="laptops-hero"
              title="Not sure which laptop fits?"
            />
            <Button
              label="Rental Plans"
              variant="secondary"
              size="lg"
              href="/laptop-rental#rental-plans"
            />
          </>
        }
      />

      <Band id="catalog" labelledBy="catalog-title" variant="muted">
        <VStack gap={5}>
          <Heading level={2} id="catalog-title" className="sr-only">
            Laptop catalog
          </Heading>
          <HStack gap={4} wrap="wrap" vAlign="center" hAlign="between">
            <SegmentedControl
              label="Availability"
              value={availability}
              onChange={(v) => setAvailability(v as Filter)}
            >
              <SegmentedControlItem value="all" label="All" />
              <SegmentedControlItem value="rent" label="For Rent" />
              <SegmentedControlItem value="buy" label="For Purchase" />
            </SegmentedControl>
            <Text color="secondary" hasTabularNumbers aria-live="polite">
              Showing {shown.length} of {laptopCategories.length} categories
            </Text>
          </HStack>
          <HStack
            gap={2}
            wrap="wrap"
            role="group"
            aria-label="Filter by use case"
          >
            {useCaseTags.map((t) => (
              <ToggleButton
                key={t}
                label={t}
                size="sm"
                isPressed={tags.includes(t)}
                onPressedChange={(on) =>
                  setTags((cur) =>
                    on ? [...cur, t] : cur.filter((x) => x !== t),
                  )
                }
              >
                {t}
              </ToggleButton>
            ))}
          </HStack>
        </VStack>

        {shown.length > 0 ? (
          <VStack gap={0}>
            {shown.map((c, i) => (
              <CategoryEntry key={c.id} c={c} index={i} />
            ))}
          </VStack>
        ) : (
          <VStack gap={4} hAlign="start" paddingBlock={10}>
            <Text as="p" type="large">
              No category matches these filters.
            </Text>
            <Button label="Reset filters" variant="secondary" onClick={reset} />
          </VStack>
        )}
      </Band>

      <FinalCtaSection
        title="Need a mix of configurations for different teams?"
        description="We can combine business, developer and MacBook laptops in a single rental or purchase quotation."
        cta="Request Bulk Laptop Pricing"
        requirement="both"
        formId="laptops-final"
        variant="section"
      />
    </>
  );
}
