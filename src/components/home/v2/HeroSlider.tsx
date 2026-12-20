"use client";

import Image from "next/image";
import { AnimatePresence, m, useReducedMotion, type Variants } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Theme } from "@astryxdesign/core/theme";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { themes } from "@/astryx-themes";
import { heroSlides } from "@/config/home-sample";
import { QuoteAction } from "@/components/site/QuoteAction";
import { duration, ease } from "@/components/motion/tokens";

/*
 * Full-bleed hero carousel.
 *
 * - Auto-advances (timing is the CSS progress bar: see `.hero-progress` in
 *   globals.css, 7s), pausing on hover, keyboard focus, a hidden tab, or the
 *   pause button. With Reduce Motion it never auto-advances.
 * - New content enters from the right; the headline, copy and actions animate
 *   independently. Backgrounds crossfade with a slow settle and a CSS
 *   scroll-linked parallax.
 * - Swipe on touch, arrow keys, previous/next and the indicators all navigate.
 * - Runs inside a scoped dark Astryx theme so every component reads correctly
 *   on the photography.
 */

const SWIPE_PX = 48;

const content: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: 72 * dir }),
  center: {
    opacity: 1,
    x: 0,
    transition: { staggerChildren: 0.11, delayChildren: 0.05, duration: duration.slow, ease: ease.out },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: -36 * dir,
    transition: { duration: duration.medium, ease: ease.exit },
  }),
};

const line: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: 56 * dir }),
  center: { opacity: 1, x: 0, transition: { duration: duration.slow * 1.15, ease: ease.out } },
  exit: { opacity: 0, transition: { duration: duration.fast } },
};

export function HeroSlider() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pointerStart = useRef<number | null>(null);
  const count = heroSlides.length;
  const slide = heroSlides[index]!;

  const go = useCallback(
    (next: number, direction?: number) => {
      const target = (next + count) % count;
      setDir(direction ?? (target > index || (index === count - 1 && target === 0) ? 1 : -1));
      setIndex(target);
    },
    [count, index],
  );
  const next = useCallback(() => go(index + 1, 1), [go, index]);
  const prev = useCallback(() => go(index - 1, -1), [go, index]);

  useEffect(() => {
    const onVis = () => setHidden(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const autoplay = !reduce && !userPaused;
  const paused = !autoplay || hovered || focused || hidden;

  return (
    <Theme theme={themes.rentfoxxy} mode="dark">
      <VStack
        as="section"
        aria-roledescription="carousel"
        aria-label="Supply India highlights"
        className="hero relative isolate touch-pan-y overflow-hidden bg-black lg:h-svh lg:max-h-240"
        data-paused={paused ? "" : undefined}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
        }}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") pointerStart.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (pointerStart.current === null) return;
          const dx = e.clientX - pointerStart.current;
          pointerStart.current = null;
          if (dx <= -SWIPE_PX) next();
          else if (dx >= SWIPE_PX) prev();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") next();
          if (e.key === "ArrowLeft") prev();
        }}
      >
        <Heading level={1} className="sr-only">
          Laptop rental and laptop sales for businesses in India
        </Heading>

        {/* Backgrounds: crossfade, slow settle, scroll parallax (CSS). */}
        <VStack
          className="hero-parallax relative aspect-4/3 w-full sm:aspect-video lg:absolute lg:inset-0 lg:-z-10 lg:aspect-auto"
          aria-hidden="true"
        >
          <AnimatePresence initial={false}>
            <m.div
              key={slide.id}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{
                opacity: 1,
                scale: 1,
                transition: {
                  opacity: { duration: 1.2, ease: ease.standard },
                  scale: { duration: 9, ease: ease.out },
                },
              }}
              exit={{ opacity: 0, transition: { duration: 1.2, ease: ease.standard } }}
            >
              <Image
                src={slide.image.src}
                alt=""
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover object-right lg:object-center"
              />
            </m.div>
          </AnimatePresence>
          {/* Readability: a left wash on wide screens, a bottom wash on narrow ones. */}
          <VStack className="absolute inset-0 bg-linear-to-t from-black via-black/20 via-35% to-black/0 lg:bg-linear-to-r lg:from-black/85 lg:from-0% lg:via-black/40 lg:via-45% lg:to-transparent" />
        </VStack>

        <VStack
          maxWidth={1180}
          width="100%"
          className="relative mx-auto -mt-10 flex-1 px-5 pb-32 sm:px-8 lg:mt-0 lg:justify-center lg:px-12 lg:pb-28 lg:pt-28"
        >
          <VStack
            aria-live={paused ? "polite" : "off"}
            aria-atomic="true"
            className="max-w-xl lg:max-w-2xl"
          >
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <m.div
                key={slide.id}
                custom={dir}
                variants={content}
                initial="enter"
                animate="center"
                exit="exit"
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${count}`}
              >
                <VStack gap={6}>
                  <m.div variants={line} custom={dir}>
                    <Text type="label" color="accent" weight="semibold" hasTabularNumbers>
                      {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                    </Text>
                  </m.div>
                  <m.div variants={line} custom={dir}>
                    <Heading level={2} type="display-1" textWrap="balance">
                      {slide.headline}
                    </Heading>
                  </m.div>
                  <m.div variants={line} custom={dir}>
                    <Text as="p" type="large" color="secondary" textWrap="pretty">
                      {slide.description}
                    </Text>
                  </m.div>
                  <m.div variants={line} custom={dir}>
                    <HStack gap={3} wrap="wrap">
                      {slide.cta.quote ? (
                        <QuoteAction label={slide.cta.label} formId={`hero-${slide.id}`} />
                      ) : (
                        <>
                          <Button label={slide.cta.label} variant="primary" size="lg" href={slide.cta.href} />
                          <QuoteAction label="Get a Free Quote" variant="secondary" formId={`hero-${slide.id}`} />
                        </>
                      )}
                    </HStack>
                  </m.div>
                </VStack>
              </m.div>
            </AnimatePresence>
          </VStack>
        </VStack>

        {/* Controls */}
        <VStack className="absolute inset-x-0 bottom-0 z-10">
          <HStack
            maxWidth={1180}
            width="100%"
            gap={4}
            vAlign="center"
            hAlign="between"
            className="mx-auto px-5 pb-8 sm:px-8 lg:px-12 lg:pb-12"
          >
            <HStack as="ul" gap={2} aria-label="Choose a slide" className="flex-1 sm:flex-none">
              {heroSlides.map((s, i) => (
                <HStack as="li" key={s.id} className="flex-1 sm:flex-none">
                  <button
                    type="button"
                    className="hero-dot group"
                    aria-label={`Show slide ${i + 1} of ${count}: ${s.headline}`}
                    aria-current={i === index ? "true" : undefined}
                    onClick={() => go(i)}
                  >
                    <span className="hero-dot-track">
                      {i === index && (
                        <span
                          key={`${s.id}-${index}`}
                          className={autoplay ? "hero-progress" : "hero-progress is-static"}
                          onAnimationEnd={next}
                        />
                      )}
                    </span>
                  </button>
                </HStack>
              ))}
            </HStack>
            <HStack gap={2}>
              <Button
                label="Previous slide"
                isIconOnly
                icon={<ChevronLeft aria-hidden="true" />}
                variant="secondary"
                onClick={prev}
                className="max-sm:hidden"
              />
              <Button
                label="Next slide"
                isIconOnly
                icon={<ChevronRight aria-hidden="true" />}
                variant="secondary"
                onClick={next}
                className="max-sm:hidden"
              />
              {!reduce && (
                <Button
                  label={userPaused ? "Play slideshow" : "Pause slideshow"}
                  isIconOnly
                  icon={userPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
                  variant="secondary"
                  onClick={() => setUserPaused((p) => !p)}
                />
              )}
            </HStack>
          </HStack>
        </VStack>
      </VStack>
    </Theme>
  );
}
