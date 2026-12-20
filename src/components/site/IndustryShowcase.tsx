"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { Divider } from "@astryxdesign/core/Divider";
import { industries, type Industry } from "@/config/industries";
import { getCategory } from "@/config/laptops";
import { Icon } from "@/components/ui/Icon";
import { ArrowLink } from "@/components/motion/ArrowLink";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { duration, ease, transition } from "@/components/motion/tokens";

const pad = (n: number) => String(n).padStart(2, "0");

/** The visual for one industry: what it needs, the laptop that fits, and the way in. */
function IndustryPreview({ ind, index }: { ind: Industry; index: number }) {
  const lead = getCategory(ind.recommended[0]!);
  const others = ind.recommended
    .map(getCategory)
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  return (
    <VStack gap={6}>
      <HStack gap={3} vAlign="center">
        <Icon name={ind.icon} className="industry-icon" strokeWidth={1.6} />
        <Text type="label" color="secondary" hasTabularNumbers>
          {pad(index + 1)} / {pad(industries.length)}
        </Text>
      </HStack>

      <Text as="p" type="large" textWrap="pretty">
        {ind.short}
      </Text>

      {lead && (
        <m.div
          className="industry-stage"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: duration.slow, ease: ease.out }}
        >
          <Image
            src={lead.image}
            alt={lead.imageAlt}
            width={1200}
            height={590}
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="h-auto w-full"
          />
        </m.div>
      )}

      <VStack gap={2}>
        <Text type="supporting" weight="medium">
          Laptops teams like this usually choose
        </Text>
        <Text color="secondary">{others.map((c) => c.name).join(" · ")}</Text>
      </VStack>

      <ArrowLink href={`/industries#${ind.id}`}>Explore {ind.name}</ArrowLink>
    </VStack>
  );
}

/** True on wide screens, where the sticky preview replaces the inline ones. */
function useIsWide() {
  const [isWide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return isWide;
}

/**
 * Numbered industry navigation. On wide screens the list sits beside a sticky
 * preview that follows hover, focus or click; the active row lifts forward and
 * the rest step back. On narrow screens each row opens and closes its own
 * preview in place; opening one never collapses another, so nothing above
 * the tapped row moves.
 */
export function IndustryShowcase() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<ReadonlySet<number>>(() => new Set([0]));
  const isWide = useIsWide();
  const uid = useId();
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  const panelId = `${uid}-preview`;
  const current = industries[active]!;

  return (
    <VStack className="lg:grid lg:grid-cols-12 lg:gap-x-16">
      <Stagger as="ol" className="lg:col-span-7" gap={0.05}>
        {industries.map((ind, i) => {
          const isActive = i === active;
          const isOpen = open.has(i);
          // Wide: the row is "expanded" when it drives the preview. Narrow: when its panel is open.
          const isExpanded = isWide ? isActive : isOpen;
          const isLit = isWide ? isActive : isOpen;
          const inlineId = `${uid}-${ind.id}`;
          return (
            <StaggerItem as="li" key={ind.id} className="relative">
              <Divider />
              <button
                type="button"
                className="industry-row"
                aria-expanded={isExpanded}
                aria-controls={isWide ? panelId : inlineId}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => {
                  setActive(i);
                  if (!isWide) toggle(i);
                }}
              >
                {isLit && (
                  <m.span
                    // One highlight slides between rows on wide screens; narrow rows each light up on their own.
                    layoutId={isWide ? `${uid}-highlight` : undefined}
                    initial={isWide ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="industry-highlight"
                    transition={transition.follow}
                    aria-hidden="true"
                  />
                )}
                <HStack gap={5} vAlign="center" paddingBlock={5} paddingInline={4} className="relative">
                  <m.span
                    animate={{ opacity: isLit ? 1 : 0.55 }}
                    transition={transition.state}
                  >
                    <Text
                      type="label"
                      weight="semibold"
                      color={isLit ? "accent" : "secondary"}
                      hasTabularNumbers
                    >
                      {pad(i + 1)}
                    </Text>
                  </m.span>
                  <m.span
                    className="grow"
                    animate={{ opacity: isLit ? 1 : 0.5, x: isLit ? 6 : 0 }}
                    transition={transition.state}
                  >
                    <Text type="display-3" textWrap="balance">
                      {ind.name}
                    </Text>
                  </m.span>
                  <m.span
                    className="industry-row-arrow"
                    animate={{
                      opacity: isLit ? 1 : isWide ? 0 : 0.35,
                      x: isLit || !isWide ? 0 : -8,
                      rotate: !isWide && isOpen ? 90 : 0,
                    }}
                    transition={transition.state}
                    aria-hidden="true"
                  >
                    <ArrowRight />
                  </m.span>
                </HStack>
              </button>

              {/* Narrow screens: the preview opens under its row. */}
              <AnimatePresence initial={false}>
                {!isWide && isOpen && (
                  <m.div
                    key="inline"
                    id={inlineId}
                    className="overflow-hidden lg:hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: duration.medium * 1.4, ease: ease.out }}
                  >
                    <VStack paddingInline={4} paddingBlockEnd={8} paddingBlockStart={2}>
                      <IndustryPreview ind={ind} index={i} />
                    </VStack>
                  </m.div>
                )}
              </AnimatePresence>
            </StaggerItem>
          );
        })}
        <li aria-hidden="true">
          <Divider />
        </li>
      </Stagger>

      {/* Wide screens: one sticky preview that follows the active row. */}
      <VStack
        id={panelId}
        className="hidden lg:col-span-5 lg:flex lg:sticky lg:top-28 lg:self-start"
      >
        <VStack padding={8} className="industry-panel">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, transition: { duration: duration.medium, ease: ease.out } }}
              exit={{ opacity: 0, y: -8, transition: transition.exit }}
            >
              <IndustryPreview ind={current} index={active} />
            </m.div>
          </AnimatePresence>
        </VStack>
      </VStack>
    </VStack>
  );
}
