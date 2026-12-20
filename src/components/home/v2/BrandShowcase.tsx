"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { brands, brandSection } from "@/config/home-sample";
import { Band, BandIntro } from "@/components/site/Band";
import { QuoteAction } from "@/components/site/QuoteAction";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { duration, ease } from "@/components/motion/tokens";

/**
 * A brand stage, not a logo strip: the logos form a tab row that reveals one
 * by one; pointing at or choosing a brand brings it onto the stage with its
 * laptop and inquiry actions.
 */
export function BrandShowcase() {
  const [active, setActive] = useState(brands[0]!.id);
  const brand = brands.find((b) => b.id === active) ?? brands[0]!;

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = brands[(i + step + brands.length) % brands.length]!;
    setActive(next.id);
    document.getElementById(`brand-tab-${next.id}`)?.focus();
  };

  return (
    <Band id="brands" variant="muted" labelledBy="brands-title">
      <BandIntro
        id="brands-title"
        eyebrow={brandSection.eyebrow}
        title={brandSection.title}
        description={brandSection.description}
      />

      <VStack gap={8}>
        <Stagger
          gap={0.09}
          role="tablist"
          aria-label="Laptop brands"
          className="grid grid-cols-5 border-y border-(--color-border)"
        >
          {brands.map((b, i) => (
            <StaggerItem key={b.id} variant="fade">
              <button
                type="button"
                role="tab"
                id={`brand-tab-${b.id}`}
                aria-selected={b.id === active}
                aria-controls="brand-stage"
                tabIndex={b.id === active ? 0 : -1}
                className="brand-tab"
                onClick={() => setActive(b.id)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(b.id)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <Image src={b.logo} alt={b.name} width={96} height={96} className="brand-tab-logo" />
              </button>
            </StaggerItem>
          ))}
        </Stagger>

        <VStack
          id="brand-stage"
          role="tabpanel"
          aria-labelledby={`brand-tab-${brand.id}`}
          className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-12"
          gap={8}
        >
          <Reveal variant="settle" className="relative overflow-hidden rounded-2xl bg-(--color-background-surface) lg:col-span-7">
            <AnimatePresence mode="popLayout" initial={false}>
              <m.div
                key={brand.id}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0, transition: { duration: duration.slow, ease: ease.out } }}
                exit={{ opacity: 0, x: -24, transition: { duration: duration.medium, ease: ease.exit } }}
                className="p-8 sm:p-12"
              >
                <Image
                  src={brand.image.src}
                  alt={brand.image.alt}
                  width={1200}
                  height={590}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="h-auto w-full"
                />
              </m.div>
            </AnimatePresence>
          </Reveal>

          <VStack className="lg:col-span-5" gap={6}>
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={brand.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.out } }}
                exit={{ opacity: 0, transition: { duration: duration.fast } }}
              >
                <VStack gap={4}>
                  <Image src={brand.logo} alt="" width={56} height={56} className="size-12" />
                  <Heading level={3} type="display-2">
                    {brand.name}
                  </Heading>
                  <Text as="p" type="large" color="secondary" textWrap="pretty">
                    {brand.summary}
                  </Text>
                </VStack>
              </m.div>
            </AnimatePresence>
            <HStack gap={3} wrap="wrap">
              <QuoteAction
                label="Rental Inquiry"
                requirement="rental"
                interest={`brand:${brand.id}`}
                formId="home-brands"
                title={`Rent ${brand.name} laptops`}
              />
              <QuoteAction
                label="Purchase Inquiry"
                variant="secondary"
                requirement="purchase"
                interest={`brand:${brand.id}`}
                formId="home-brands"
                title={`Buy ${brand.name} laptops`}
              />
            </HStack>
            <Text as="p" type="supporting" color="secondary" textWrap="pretty">
              {brandSection.note}
            </Text>
          </VStack>
        </VStack>
      </VStack>
    </Band>
  );
}
