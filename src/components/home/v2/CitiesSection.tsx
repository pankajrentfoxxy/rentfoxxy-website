"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { cities, citySection, type City } from "@/config/home-sample";
import { Band, BandIntro } from "@/components/site/Band";
import { QuoteAction } from "@/components/site/QuoteAction";
import { Reveal } from "@/components/motion/Reveal";
import { duration, ease } from "@/components/motion/tokens";

/*
 * The map image (/images/home/india-dots.svg, 612×696) is Mercator between
 * these bounds, so a city's latitude and longitude place its marker.
 */
const MAP = { w: 612, h: 696, west: 68.1, east: 97.4, north: 37.1, south: 6.75 };
const mercY = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
/** Rounded so server and browser render identical attributes. */
const round = (v: number) => Math.round(v * 10) / 10;
const project = (c: City) => ({
  x: round(((c.lng - MAP.west) / (MAP.east - MAP.west)) * MAP.w),
  y: round(((mercY(MAP.north) - mercY(c.lat)) / (mercY(MAP.north) - mercY(MAP.south))) * MAP.h),
});

export function CitiesSection() {
  const [active, setActive] = useState(cities[0]!.id);
  const city = cities.find((c) => c.id === active) ?? cities[0]!;

  return (
    <Band id="cities" labelledBy="cities-title">
      <BandIntro
        id="cities-title"
        eyebrow={citySection.eyebrow}
        title={citySection.title}
        description={citySection.description}
      />

      <VStack className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-12" gap={10}>
        {/* City list: the accessible control. Pointing at a city previews it. */}
        <VStack className="lg:col-span-5" gap={8}>
          <VStack as="ul" aria-label="Cities" className="grid grid-cols-2 gap-x-6 lg:grid-cols-1">
            {cities.map((c) => (
              <VStack as="li" key={c.id}>
                <button
                  type="button"
                  className="city-option"
                  aria-pressed={c.id === active}
                  onClick={() => setActive(c.id)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(c.id)}
                  onFocus={() => setActive(c.id)}
                >
                  {c.name}
                </button>
              </VStack>
            ))}
          </VStack>
        </VStack>

        <VStack className="lg:col-span-7" gap={6}>
          <Reveal variant="settle" className="relative mx-auto w-full max-w-xl">
            <svg
              viewBox={`0 0 ${MAP.w} ${MAP.h}`}
              className="h-auto w-full"
              role="img"
              aria-label={`Map of India with ${city.name} highlighted`}
            >
              <image href="/images/home/india-dots.svg" width={MAP.w} height={MAP.h} />
              {cities.map((c) => {
                const p = project(c);
                const on = c.id === active;
                return (
                  <g
                    key={c.id}
                    className="city-marker"
                    data-active={on ? "" : undefined}
                    onClick={() => setActive(c.id)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setActive(c.id)}
                    aria-hidden="true"
                  >
                    {on && <circle className="city-pulse" cx={p.x} cy={p.y} r={9} />}
                    <circle cx={p.x} cy={p.y} r={18} className="city-hit" />
                    <circle cx={p.x} cy={p.y} r={on ? 7 : 4.5} className="city-dot" />
                    {on && (
                      <text x={p.x + 14} y={p.y + 5} className="city-label">
                        {c.name}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
            <Text as="p" type="supporting" color="secondary" justify="center">
              Illustrative map. Map data: svg-maps/india, CC BY 4.0.
            </Text>
          </Reveal>
        </VStack>
      </VStack>

      <VStack className="border-t border-(--color-border) pt-8 lg:grid lg:grid-cols-12 lg:gap-12" gap={6}>
        <VStack className="min-h-40 lg:col-span-7" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={city.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0, transition: { duration: duration.slow, ease: ease.out } }}
              exit={{ opacity: 0, x: -12, transition: { duration: duration.fast } }}
            >
              <VStack gap={3}>
                <Heading level={3} type="display-3">
                  {city.name}
                </Heading>
                <Text as="p" type="large" color="secondary" textWrap="pretty">
                  {city.description}
                </Text>
              </VStack>
            </m.div>
          </AnimatePresence>
        </VStack>
        <VStack className="lg:col-span-5 lg:items-start" gap={3}>
          <QuoteAction
            label={`Enquire for ${city.name}`}
            interest={`city:${city.id}`}
            formId="home-cities"
            title={`Laptop quotation for ${city.name}`}
          />
          <Text as="p" type="supporting" color="secondary" textWrap="pretty">
            {citySection.note}
          </Text>
        </VStack>
      </VStack>
    </Band>
  );
}
