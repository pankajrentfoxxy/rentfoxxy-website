"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { homeCategories as content, homeHero } from "@/config/home";
import { useInquiry } from "@/components/inquiry/InquiryProvider";
import { Band, BandIntro } from "@/components/site/Band";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

/**
 * "Business Laptops Available on Rent": six series, three across on desktop.
 * Each card is one button that opens the bulk-rental enquiry with that series
 * noted on the lead. No prices, specifications, carts or stock claims.
 */
export function CategoriesSection() {
  const { open } = useInquiry();
  return (
    <Band labelledBy="categories-title">
      <BandIntro
        id="categories-title"
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
        align="center"
      />
      <Stagger gap={0.07}>
        <Grid role="list" columns={{ minWidth: 300, max: 3 }} columnGap={6} rowGap={6}>
          {content.items.map((item) => (
            <StaggerItem key={item.id} role="listitem">
              <button
                type="button"
                className="cat-card"
                aria-haspopup="dialog"
                onClick={() =>
                  open({
                    formId: "home-categories",
                    requirement: "rental",
                    interest: `series:${item.id}`,
                    quantity: homeHero.minimumOrder.quantity,
                    title: `Rent ${item.title} laptops in bulk`,
                  })
                }
              >
                <Image
                  src={item.image}
                  alt=""
                  width={768}
                  height={576}
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                  className="cat-art"
                />
                <VStack gap={2} padding={6} hAlign="start">
                  <Heading level={3} className="cat-title">
                    {item.title}
                  </Heading>
                  <Text as="p" color="secondary" textWrap="pretty" justify="start">
                    {item.description}
                  </Text>
                  <HStack gap={2} vAlign="center" className="cat-cta">
                    <Text type="supporting" weight="semibold" color="accent">
                      {content.cta}
                    </Text>
                    <ArrowRight aria-hidden="true" className="cat-arrow" />
                  </HStack>
                </VStack>
              </button>
            </StaggerItem>
          ))}
        </Grid>
      </Stagger>
      <Reveal>
        <Text as="p" type="supporting" color="secondary" justify="center" textWrap="pretty">
          {content.note}
        </Text>
      </Reveal>
    </Band>
  );
}
