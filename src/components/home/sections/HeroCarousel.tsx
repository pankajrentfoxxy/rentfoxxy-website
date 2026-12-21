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
import { homeHeroCarousel as content } from "@/config/homepage";
import { QuoteAction } from "@/components/site/QuoteAction";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";
import { duration, ease } from "@/components/motion/tokens";

const AUTOPLAY_MS = 6000;

/**
 * Full-width hero: photo slides cross-fade behind a dark gradient, each
 * settling with a slow, one-off zoom. The headline stays put (one stable H1);
 * only the small caption changes with the slide. It runs up under the
 * transparent header, which switches to light text while over it.
 *
 * Autoplay pauses on hover, on keyboard focus and in a hidden tab, and is off
 * for visitors who ask for reduced motion.
 */
export function HeroCarousel() {
  const { slides } = content;
  const [index, setIndex] = useState(0);
  const slide = slides[index]!;
  const go = (i: number) => setIndex((i + slides.length) % slides.length);
  const captionId = useId();
  const reduceMotion = useReducedMotion();
  const [isHeld, setIsHeld] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const isPlaying = !reduceMotion && !isHeld && !isHidden;

  useEffect(() => {
    const onVisibility = () => setIsHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [isPlaying, index, slides.length]);

  return (
    <Section
      aria-labelledby="hero-title"
      aria-roledescription="carousel"
      className="hx"
      onPointerEnter={() => setIsHeld(true)}
      onPointerLeave={() => setIsHeld(false)}
      onFocus={() => setIsHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setIsHeld(false);
      }}
    >
      {/* Slides */}
      <AnimatePresence initial={false}>
        <m.div
          key={slide.id}
          className="hx-slide"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: duration.slow * 1.6, ease: ease.out } }}
          exit={{ opacity: 0, transition: { duration: duration.slow * 1.6, ease: ease.out } }}
        >
          <m.div
            className="hx-slide-media"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1, transition: { duration: AUTOPLAY_MS / 1000 + 1.5, ease: "linear" } }}
          >
            <Image
              src={slide.image.src}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
            />
          </m.div>
        </m.div>
      </AnimatePresence>
      <VStack className="hx-shade" aria-hidden="true" />

      <VStack maxWidth={1240} width="100%" className="hx-inner mx-auto" justify="center">
        <Stagger onMount delay={0.1} gap={0.12}>
          <VStack gap={6} hAlign="start" maxWidth={760}>
            <StaggerItem>
              <HStack gap={2} vAlign="center" className="hx-chip" id={captionId} aria-live={isPlaying ? "off" : "polite"}>
                <AnimatePresence mode="wait" initial={false}>
                  <m.span
                    key={slide.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: duration.medium } }}
                    exit={{ opacity: 0, y: -6, transition: { duration: duration.fast } }}
                  >
                    {slide.caption}
                  </m.span>
                </AnimatePresence>
              </HStack>
            </StaggerItem>
            <Heading level={1} id="hero-title" textWrap="balance" className="hx-title">
              <WordReveal text={content.title} onMount delay={0.15} />
            </Heading>
            <StaggerItem>
              <Text as="p" type="large" textWrap="pretty" className="hx-lead">
                {content.description}
              </Text>
            </StaggerItem>
            <StaggerItem>
              <HStack gap={4} wrap="wrap" vAlign="center">
                <Button
                  label={content.primary.label}
                  href={content.primary.href}
                  size="lg"
                  className="btn-brand"
                />
                <QuoteAction
                  label={content.quoteCta}
                  formId="home-hero"
                  requirement="rental"
                  variant="secondary"
                  className="btn-glass"
                />
              </HStack>
            </StaggerItem>
          </VStack>
        </Stagger>

        {/* Price badge */}
        <Reveal onMount variant="settle" delay={0.6} className="hx-price-wrap">
          <VStack gap={0} hAlign="center" justify="center" className="hx-price">
            <Text type="label" className="hx-price-lead">{content.price.lead}</Text>
            <Text className="hx-price-amount">{content.price.amount}</Text>
            <Text type="label" className="hx-price-unit">{content.price.unit}</Text>
          </VStack>
        </Reveal>

        {/* Slide controls */}
        <HStack gap={3} vAlign="center" className="hx-controls" aria-controls={captionId}>
          <Button
            label="Previous slide"
            isIconOnly
            variant="ghost"
            size="sm"
            className="hx-arrow"
            icon={<ChevronLeft aria-hidden="true" />}
            onClick={() => go(index - 1)}
          />
          <HStack as="ul" gap={2} vAlign="center" aria-label="Choose a slide">
            {slides.map((s, i) => (
              <li key={s.id} className="flex">
                <button
                  type="button"
                  className="hx-dot"
                  data-active={i === index}
                  data-playing={isPlaying}
                  aria-label={`Show slide ${i + 1}: ${s.caption}`}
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
            className="hx-arrow"
            icon={<ChevronRight aria-hidden="true" />}
            onClick={() => go(index + 1)}
          />
        </HStack>
      </VStack>
    </Section>
  );
}
