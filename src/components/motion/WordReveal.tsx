"use client";

import { m } from "framer-motion";
import { Fragment } from "react";
import { duration, ease } from "./tokens";

/**
 * Splits a heading's text into words that rise into place one after another.
 * Put it inside an Astryx <Heading>: the words stay real inline text, so
 * wrapping, balance, selection and screen readers are unaffected.
 */
export function WordReveal({
  text,
  delay = 0,
  onMount = false,
}: {
  text: string;
  delay?: number;
  onMount?: boolean;
}) {
  const words = text.split(" ");
  const trigger = onMount
    ? { initial: "hidden", animate: "visible" }
    : { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.6 } };
  return (
    <m.span
      {...trigger}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.045, delayChildren: delay } } }}
    >
      {words.map((w, i) => (
        <Fragment key={i}>
          <m.span
            data-reveal=""
            className="inline-block will-change-transform"
            variants={{
              hidden: { opacity: 0, y: "0.32em" },
              visible: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.out } },
            }}
          >
            {w}
          </m.span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </m.span>
  );
}
