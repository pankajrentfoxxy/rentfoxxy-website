"use client";

import { m } from "framer-motion";
import { useEffect } from "react";
import { duration, ease } from "@/components/motion/tokens";

/**
 * Page entrance. Next.js remounts a template on every navigation, so each new
 * route fades up into place. The very first page of a visit renders without
 * the animation, so server HTML paints immediately (no hidden LCP).
 * Only opacity and transform change: nothing shifts layout.
 */
let hasNavigated = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const animateIn = hasNavigated;
  useEffect(() => {
    hasNavigated = true;
  }, []);
  return (
    <m.div
      initial={animateIn ? { opacity: 0, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: duration.medium * 1.4, ease: ease.out }}
    >
      {children}
    </m.div>
  );
}
