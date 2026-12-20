"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Section } from "@astryxdesign/core/Section";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { homeHero } from "@/config/home";
import { QuoteAction } from "@/components/site/QuoteAction";
import { Reveal } from "@/components/motion/Reveal";
import { duration, ease, transition } from "@/components/motion/tokens";

/**
 * Two soft, overlapping organic shapes behind the laptop, white fading to a
 * very light grey; they bleed off the top and right edges, running behind the
 * transparent header. They turn a few
 * degrees when the slide changes, the only movement in the backdrop.
 */
function HeroBlobs({ index }: { index: number }) {
  const gid = useId().replace(/:/g, "");
  return (
    <m.svg
      className="hero-blobs"
      viewBox="0 0 900 760"
      aria-hidden="true"
      focusable="false"
      animate={{ rotate: index * 4 }}
      transition={{ duration: duration.slow * 1.6, ease: ease.out }}
    >
      <defs>
        <linearGradient id={`${gid}-a`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" className="hero-blob-stop-grey" />
          <stop offset="1" className="hero-blob-stop-white" />
        </linearGradient>
        <linearGradient id={`${gid}-b`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" className="hero-blob-stop-grey" />
          <stop offset="1" className="hero-blob-stop-white" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gid}-a)`}
        d="M468 46c128-30 290 22 362 132 74 112 50 268-28 370-80 104-214 164-344 150-134-14-262-96-318-214C82 370 118 214 214 132 290 68 380 66 468 46Z"
      />
      <path
        fill={`url(#${gid}-b)`}
        opacity="0.85"
        d="M610 214c108 6 214 82 250 186 36 106-8 226-96 292-90 68-218 82-322 40-106-42-182-150-178-262 4-108 84-196 176-234 58-24 110-26 170-22Z"
      />
    </m.svg>
  );
}

/**
 * Homepage hero: copy on the left (about 45%), a large front-facing laptop
 * over soft shapes on the right (about 55%), slide controls bottom right.
 * Fills the rest of the first screen on wide displays.
 *
 * The first slide renders immediately with no entrance animation, so the
 * headline paints straight from the server HTML. Slides advance on their own
 * every few seconds; autoplay pauses while the pointer or keyboard focus is in
 * the hero and while the tab is hidden, and is off
 * entirely for visitors who ask for reduced motion. Using the controls restarts
 * the timer.
 */
const AUTOPLAY_MS = 6000;

export function HeroSection() {
  const { slides } = homeHero;
  const [index, setIndex] = useState(0);
  const slide = slides[index]!;
  const go = (i: number) => setIndex((i + slides.length) % slides.length);
  const liveId = useId();
  const reduceMotion = useReducedMotion();
  const [isHeld, setIsHeld] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const isPlaying = !reduceMotion && !isHeld && !isHidden;

  useEffect(() => {
    const onVisibility = () => setIsHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Re-armed on every slide change, so manual navigation restarts the timer.
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(
      () => setIndex((i) => (i + 1) % slides.length),
      AUTOPLAY_MS,
    );
    return () => window.clearTimeout(timer);
  }, [isPlaying, index, slides.length]);

  return (
    <Section
      aria-labelledby="hero-title"
      aria-roledescription="carousel"
      className="hero"
      onPointerEnter={() => setIsHeld(true)}
      onPointerLeave={() => setIsHeld(false)}
      onFocus={() => setIsHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setIsHeld(false);
      }}
    >
      <HeroBlobs index={index} />

      <VStack maxWidth={1180} width="100%" className="hero-inner mx-auto" gap={10}>
        <VStack gap={10} className="hero-grid grow">
          {/* Copy */}
          <VStack id={liveId} aria-live={isPlaying ? "off" : "polite"}>
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={slide.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0, transition: { duration: duration.medium * 1.6, ease: ease.out } }}
                exit={{ opacity: 0, y: -8, transition: transition.exit }}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${slides.length}`}
              >
                <VStack gap={6} hAlign="start">
                  <Heading level={1} id="hero-title" textWrap="pretty" className="hero-title">
                    {slide.title}
                  </Heading>
                  <Text as="p" type="large" color="secondary" textWrap="pretty" className="max-w-xl">
                    {slide.description}
                  </Text>
                  <HStack gap={3} wrap="wrap" className="hero-actions">
                    <Button
                      label={slide.secondary.label}
                      href={slide.secondary.href}
                      variant="secondary"
                      size="lg"
                      className="hero-btn hero-btn-outline"
                    />
                    <QuoteAction
                      label={homeHero.primaryCta}
                      formId={`home-hero-${slide.id}`}
                      requirement={slide.requirement}
                      className="hero-btn hero-btn-solid"
                    />
                  </HStack>
                </VStack>
              </m.div>
            </AnimatePresence>
          </VStack>

          {/* Laptop */}
          <Reveal onMount variant="settle" delay={0.1} className="hero-visual relative">
            <Image
              src={homeHero.laptop.src}
              alt={homeHero.laptop.alt}
              width={homeHero.laptop.width}
              height={homeHero.laptop.height}
              sizes="(min-width: 1024px) 55vw, 100vw"
              priority
              className="hero-laptop h-auto w-full"
            />
          </Reveal>
        </VStack>

        {/* Slide controls */}
        <HStack gap={4} vAlign="center" justify="end" aria-controls={liveId}>
          <Button
            label="Previous slide"
            isIconOnly
            variant="ghost"
            size="sm"
            icon={<ChevronLeft aria-hidden="true" />}
            onClick={() => go(index - 1)}
          />
          <HStack as="ul" gap={3} vAlign="center" aria-label="Choose a slide">
            {slides.map((s, i) => (
              <li key={s.id} className="flex">
                <button
                  type="button"
                  className="hero-dot"
                  data-active={i === index}
                  aria-label={`Show slide ${i + 1}: ${s.title}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => go(i)}
                />
              </li>
            ))}
          </HStack>
          <Button
            label="Next slide"
            isIconOnly
            variant="ghost"
            size="sm"
            icon={<ChevronRight aria-hidden="true" />}
            onClick={() => go(index + 1)}
          />
        </HStack>
      </VStack>
    </Section>
  );
}
