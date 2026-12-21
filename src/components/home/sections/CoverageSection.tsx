"use client";

import Image from "next/image";
import { m } from "framer-motion";
import { MapPin } from "lucide-react";
import { Section } from "@astryxdesign/core/Section";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Text } from "@astryxdesign/core/Text";
import { homeCoverage as content, type City } from "@/config/homepage";
import { QuoteAction } from "@/components/site/QuoteAction";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/home/SectionHead";
import { ease, viewport } from "@/components/motion/tokens";

/*
 * /images/home/india-map.svg is a Web Mercator map (viewBox 612 × 696).
 * These constants place a latitude / longitude on it; they were fitted to
 * known city locations on the same file.
 */
const MAP = { width: 612, height: 696, xScale: 21.0712, xOffset: -1439.778, yScale: 1206.305, yOffset: 839.681 };

function position(city: City) {
  const x = MAP.xScale * city.lon + MAP.xOffset;
  const lat = (city.lat * Math.PI) / 180;
  const y = MAP.yOffset - MAP.yScale * Math.log(Math.tan(Math.PI / 4 + lat / 2));
  return { left: `${(x / MAP.width) * 100}%`, top: `${(y / MAP.height) * 100}%` };
}

/** The India map with a pin per city. Pins drop in one by one, hubs first. */
export function IndiaMap({ cities = content.cities }: { cities?: City[] }) {
  const ordered = [...cities].sort((a, b) => Number(Boolean(b.isHub)) - Number(Boolean(a.isHub)));
  return (
    <Reveal variant="fade" className="map">
      <Image
        src="/images/home/india-map.svg"
        alt={`Map of India marking ${cities.map((c) => c.name).join(", ")}`}
        width={MAP.width}
        height={MAP.height}
        className="map-img"
      />
      <m.ul
        className="map-pins"
        aria-hidden="true"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06, delayChildren: 0.3 } } }}
      >
        {ordered.map((city) => (
          <m.li
            key={city.name}
            className="map-pin"
            data-hub={Boolean(city.isHub)}
            data-label={city.labelSide ?? "top"}
            style={position(city)}
            variants={{
              hidden: { opacity: 0, scale: 0.4 },
              visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: ease.out } },
            }}
          >
            <Text type="label" className="map-pin-label">
              {city.name}
            </Text>
          </m.li>
        ))}
      </m.ul>
    </Reveal>
  );
}

/** Copy and city list beside the map. Used on the homepage and /locations. */
export function CoverageSection() {
  return (
    <Section aria-labelledby="coverage-title" className="coverage">
      <VStack maxWidth={1240} width="100%" className="mx-auto">
        <Grid columns={{ minWidth: 340, max: 2 }} columnGap={10} rowGap={10} align="center">
          <VStack gap={8}>
            <SectionHead
              id="coverage-title"
              eyebrow={content.eyebrow}
              title={content.title}
              description={content.description}
              align="start"
            />
            <Stagger gap={0.04}>
              <HStack as="ul" gap={2} wrap="wrap" aria-label="Cities we deliver to">
                {content.cities.map((city) => (
                  <StaggerItem as="li" key={city.name}>
                    <HStack gap={2} vAlign="center" className="city-chip" data-hub={Boolean(city.isHub)}>
                      <MapPin aria-hidden="true" className="city-chip-icon" />
                      <Text type="label">{city.name}</Text>
                    </HStack>
                  </StaggerItem>
                ))}
              </HStack>
            </Stagger>
            <Reveal>
              <VStack gap={4} hAlign="start">
                <Text as="p" color="secondary">
                  {content.note}
                </Text>
                <QuoteAction label={content.cta} formId="coverage" requirement="rental" className="btn-brand" />
              </VStack>
            </Reveal>
          </VStack>
          <IndiaMap />
        </Grid>
      </VStack>
    </Section>
  );
}
