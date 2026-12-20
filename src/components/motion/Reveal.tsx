"use client";

import { m, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { stagger as staggerVariants, variants, viewport, type RevealVariant } from "./tokens";

/*
 * Shared reveal primitives. These are the only place on the site that renders
 * raw motion elements: everything else composes Astryx components inside them.
 *
 * Every wrapper carries `data-reveal`, so the <noscript> rule in the root
 * layout can show content when JavaScript never runs.
 */

const tags = { div: m.div, li: m.li, span: m.span, ul: m.ul, ol: m.ol } as const;
type Tag = keyof typeof tags;

type Common = {
  as?: Tag;
  className?: string;
  children?: ReactNode;
  id?: string;
  role?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
};

/** Start on mount (above the fold) instead of when scrolled into view. */
type Trigger = { onMount?: boolean };

const triggerProps = (onMount?: boolean) =>
  onMount
    ? { initial: "hidden", animate: "visible" }
    : { initial: "hidden", whileInView: "visible", viewport };

/** One element that fades and rises into place when it enters the viewport. */
export function Reveal({
  as = "div",
  variant = "fadeUp",
  delay = 0,
  onMount,
  ...rest
}: Common & Trigger & { variant?: RevealVariant; delay?: number }) {
  const Tag = tags[as] as typeof m.div;
  const v = variants[variant];
  const withDelay: Variants = delay
    ? {
        ...v,
        visible: {
          ...(v.visible as object),
          transition: { ...(v.visible as { transition: object }).transition, delay },
        },
      }
    : v;
  return <Tag data-reveal="" variants={withDelay} {...triggerProps(onMount)} {...rest} />;
}

/** A container whose <StaggerItem> children reveal one after another. */
export function Stagger({
  as = "div",
  delay = 0,
  gap,
  onMount,
  ...rest
}: Common & Trigger & { delay?: number; gap?: number }) {
  const Tag = tags[as] as typeof m.div;
  return <Tag variants={staggerVariants(delay, gap)} {...triggerProps(onMount)} {...rest} />;
}

/** A child of <Stagger>; inherits its timing. */
export function StaggerItem({
  as = "div",
  variant = "fadeUp",
  ...rest
}: Common & { variant?: RevealVariant }) {
  const Tag = tags[as] as typeof m.div;
  return <Tag data-reveal="" variants={variants[variant]} {...rest} />;
}
