"use client";

import { ArrowRight } from "lucide-react";
import { Link } from "@astryxdesign/core/Link";
import { HStack } from "@astryxdesign/core/HStack";

/**
 * A text link with a trailing arrow that nudges forward on hover and focus.
 * The motion is CSS (see `.arrow-link` in globals.css) on the theme's tokens.
 */
export function ArrowLink({
  href,
  children,
  color = "accent",
  type,
}: {
  href: string;
  children: React.ReactNode;
  color?: "accent" | "primary" | "secondary";
  type?: "body" | "large" | "supporting";
}) {
  return (
    <Link href={href} color={color} type={type} className="arrow-link">
      <HStack as="span" gap={1.5} vAlign="center">
        {children}
        <ArrowRight aria-hidden="true" className="arrow-link-icon" />
      </HStack>
    </Link>
  );
}
