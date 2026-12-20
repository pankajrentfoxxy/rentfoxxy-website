"use client";

import NextLink from "next/link";
import { Theme } from "@astryxdesign/core/theme";
import { LinkProvider } from "@astryxdesign/core/Link";
import { themes, defaultThemeSlug, themeModes } from "@/astryx-themes";

/** Astryx theme + Next.js client-side routing for every Astryx link. Wraps the whole site. */
export function AstryxProviders({ children }: { children: React.ReactNode }) {
  return (
    <Theme theme={themes[defaultThemeSlug]} mode={themeModes[defaultThemeSlug] ?? "system"}>
      <LinkProvider component={NextLink}>{children}</LinkProvider>
    </Theme>
  );
}
