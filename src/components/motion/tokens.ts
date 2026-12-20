import type { Transition, Variants } from "framer-motion";

/**
 * The site's motion vocabulary. Every Framer Motion animation on the site
 * reads from here, so timing and feel stay consistent.
 *
 * Durations mirror the theme's motion tokens (src/themes/rentfoxxy, tempo 1.1):
 *   --duration-fast 125ms · --duration-medium 300ms · --duration-slow 700ms.
 * CSS transitions should use those `var(--duration-*)` / `var(--ease-*)`
 * tokens directly; JS animations use the numbers below.
 *
 * No springs with bounce, no loops, no parallax. Reduced Motion is handled
 * globally by <MotionConfig reducedMotion="user"> in MotionProvider: transforms
 * are dropped and only opacity changes remain.
 */
export const duration = {
  fast: 0.125,
  medium: 0.3,
  slow: 0.7,
} as const;

export const ease = {
  /** Decelerating ease-out for things arriving. Long, soft settle. */
  out: [0.22, 1, 0.36, 1],
  /** Theme's crisp ease (cubic-bezier(0, 0, 0.2, 1)) for state changes. */
  standard: [0, 0, 0.2, 1],
  /** Accelerating ease for things leaving. */
  exit: [0.3, 0, 0.6, 0.6],
} as const satisfies Record<string, [number, number, number, number]>;

/** Distance (px) content travels while revealing. Small on purpose. */
export const travel = 20;

/** Gap between staggered children (s). */
export const staggerGap = 0.07;

export const transition = {
  reveal: { duration: duration.slow, ease: ease.out },
  state: { duration: duration.medium, ease: ease.standard },
  exit: { duration: duration.fast, ease: ease.exit },
  /** Critically damped (no overshoot) spring for things that follow the pointer. */
  follow: { type: "spring", stiffness: 520, damping: 46, mass: 1 },
} as const satisfies Record<string, Transition>;

/**
 * Fire once, when the element's top edge is a little way into the screen.
 * "some" (not a fraction of the element's height) keeps very tall blocks,
 * like a long list stacked on a phone, from waiting forever.
 */
export const viewport = { once: true, amount: "some", margin: "0px 0px -12% 0px" } as const;

export const variants = {
  fadeUp: {
    hidden: { opacity: 0, y: travel },
    visible: { opacity: 1, y: 0, transition: transition.reveal },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: transition.reveal },
  },
  /** For visuals: settle from a hair larger, like a camera finding focus. */
  settle: {
    hidden: { opacity: 0, scale: 1.04 },
    visible: { opacity: 1, scale: 1, transition: { duration: duration.slow * 1.4, ease: ease.out } },
  },
  /** Horizontal rule drawing in from the start edge. */
  draw: {
    hidden: { scaleX: 0 },
    visible: { scaleX: 1, transition: { duration: duration.slow * 1.3, ease: ease.out } },
  },
  /** A panel uncovered from the start edge, for one highlighted element. */
  wipe: {
    hidden: { clipPath: "inset(0 100% 0 0)" },
    visible: { clipPath: "inset(0 0% 0 0)", transition: { duration: duration.slow * 1.2, ease: ease.out } },
  },
} as const satisfies Record<string, Variants>;

export type RevealVariant = keyof typeof variants;

export const stagger = (delayChildren = 0, gap = staggerGap): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: gap, delayChildren } },
});
