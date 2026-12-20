"use client";

import Image from "next/image";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Divider } from "@astryxdesign/core/Divider";
import { whyRent, type Media } from "@/config/home-sample";
import { Band, BandIntro } from "@/components/site/Band";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

type Benefit = (typeof whyRent.benefits)[number];

const num = (i: number) => String(i + 1).padStart(2, "0");

/** A framed photo that settles into view and zooms a touch on hover. */
function Photo({ media, className, sizes }: { media: Media; className: string; sizes: string }) {
  return (
    <Reveal variant="settle" className={`media-zoom relative overflow-hidden rounded-2xl bg-black ${className}`}>
      <Image src={media.src} alt={media.alt} fill sizes={sizes} className="object-cover" />
    </Reveal>
  );
}

/**
 * Six benefits in three different compositions: a lead statement beside a
 * tall photo, a three-column run divided by hairlines, and a wide photo with
 * the last two benefits set over it.
 */
export function WhyRentSection() {
  // The layout is designed for exactly six benefits.
  const [b1, b2, b3, b4, b5, b6] = whyRent.benefits as [Benefit, Benefit, Benefit, Benefit, Benefit, Benefit];
  return (
    <Band id="why-rent" labelledBy="why-rent-title">
      <BandIntro
        id="why-rent-title"
        eyebrow={whyRent.eyebrow}
        title={whyRent.title}
        description={whyRent.description}
      />

      {/* 1 + 2: lead statement beside a tall photo */}
      <VStack className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-12" gap={8}>
        <Photo
          media={whyRent.images.lead}
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="aspect-4/3 lg:col-span-7 lg:aspect-4/5"
        />
        <Stagger className="lg:col-span-5">
          <VStack gap={8}>
            <StaggerItem>
              <VStack gap={3}>
                <Text type="label" color="accent" weight="semibold" hasTabularNumbers>
                  {num(0)}
                </Text>
                <Heading level={3} type="display-2" textWrap="balance">
                  {b1.title}
                </Heading>
                <Text as="p" type="large" color="secondary" textWrap="pretty">
                  {b1.description}
                </Text>
              </VStack>
            </StaggerItem>
            <StaggerItem>
              <VStack gap={3}>
                <Divider variant="subtle" />
                <Text type="label" color="accent" weight="semibold" hasTabularNumbers>
                  {num(1)}
                </Text>
                <Heading level={3} type="display-3">
                  {b2.title}
                </Heading>
                <Text as="p" color="secondary" textWrap="pretty">
                  {b2.description}
                </Text>
              </VStack>
            </StaggerItem>
          </VStack>
        </Stagger>
      </VStack>

      {/* 3, 4, 5: a run of three, divided by hairlines */}
      <Stagger as="ol" className="grid gap-10 md:grid-cols-3 md:gap-0">
        {[b3, b4, b5].map((b, i) => (
          <StaggerItem
            as="li"
            key={b.title}
            className="md:border-l md:border-(--color-border) md:px-8 md:first:border-l-0 md:first:pl-0"
          >
            <VStack gap={3}>
              <Text type="display-3" color="accent" hasTabularNumbers>
                {num(i + 2)}
              </Text>
              <Heading level={3}>{b.title}</Heading>
              <Text as="p" color="secondary" textWrap="pretty">
                {b.description}
              </Text>
            </VStack>
          </StaggerItem>
        ))}
      </Stagger>

      {/* 6: a wide photo with the closing benefit set over it */}
      <VStack className="relative">
        <Photo
          media={whyRent.images.fleet}
          sizes="100vw"
          className="aspect-4/5 sm:aspect-video lg:aspect-21/9"
        />
        <VStack className="pointer-events-none absolute inset-0 justify-end rounded-2xl bg-linear-to-t from-black/85 via-black/30 to-transparent p-6 sm:p-10 lg:bg-linear-to-r lg:justify-center">
          <Reveal className="max-w-md">
            <VStack gap={3}>
              <Text type="label" weight="semibold" hasTabularNumbers className="text-white/70">
                {num(5)}
              </Text>
              <Heading level={3} type="display-2" className="text-white" textWrap="balance">
                {b6.title}
              </Heading>
              <Text as="p" type="large" className="text-white/80" textWrap="pretty">
                {b6.description}
              </Text>
            </VStack>
          </Reveal>
        </VStack>
      </VStack>
    </Band>
  );
}
