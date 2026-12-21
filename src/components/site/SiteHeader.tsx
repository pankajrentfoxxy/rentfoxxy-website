"use client";

import Image from "next/image";
import NextLink from "next/link";
import { useState } from "react";
import { m, useMotionValueEvent, useScroll } from "framer-motion";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { TopNav } from "@astryxdesign/core/TopNav";
import { HStack } from "@astryxdesign/core/HStack";
import { VStack } from "@astryxdesign/core/VStack";
import { Link } from "@astryxdesign/core/Link";
import { Button } from "@astryxdesign/core/Button";
import { MobileNav } from "@astryxdesign/core/MobileNav";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { QuoteAction } from "./QuoteAction";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { transition } from "@/components/motion/tokens";

function Brand({ isOnDark }: { isOnDark: boolean }) {
  return (
    <NextLink
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className="inline-flex shrink-0 items-center"
    >
      <Image
        src={isOnDark ? siteConfig.logo.srcOnDark : siteConfig.logo.src}
        alt={siteConfig.logo.alt}
        width={siteConfig.logo.width}
        height={siteConfig.logo.height}
        priority
        className="site-logo h-9 w-auto lg:h-10"
      />
    </NextLink>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));
  // The homepage hero is a dark photo: over it, the header uses light text.
  const isOverHero = pathname === "/" && !isScrolled && !isMenuOpen;
  const current = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined;

  return (
    <header
      className="site-header sticky top-0 z-50"
      data-scrolled={isScrolled}
      data-over-hero={isOverHero}
    >
      <a href="#main" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <VStack maxWidth={1240} width="100%" className="mx-auto">
        <TopNav
          label="Main"
          heading={<Brand isOnDark={isOverHero} />}
          centerContent={
            <HStack
              gap={10}
              className="hidden lg:flex"
              as="ul"
              onPointerLeave={() => setHovered(null)}
            >
              {mainNav.filter((item) => !item.isMobileOnly).map((item) => {
                const isCurrent = Boolean(current(item.href));
                const showIndicator = hovered ? hovered === item.href : isCurrent;
                return (
                <li
                  key={item.href}
                  className="relative"
                  onPointerEnter={() => setHovered(item.href)}
                >
                  <Link
                    href={item.href}
                    color="inherit"
                    aria-current={current(item.href)}
                    className="main-nav-link"
                  >
                    {item.label}
                  </Link>
                  {showIndicator && (
                    <m.span
                      layoutId="nav-indicator"
                      className="nav-indicator"
                      transition={transition.follow}
                      aria-hidden="true"
                    />
                  )}
                </li>
                );
              })}
            </HStack>
          }
          endContent={
            <HStack gap={2} vAlign="center">
              <QuoteAction
                label="Get a Quote"
                size="md"
                formId="site-header"
                className="btn-brand hidden lg:inline-flex"
              />
              <Button
                label="Open menu"
                isIconOnly
                variant="ghost"
                size="sm"
                icon={<Menu aria-hidden />}
                className="header-menu-btn lg:hidden"
                onClick={() => setMenuOpen(true)}
              />
            </HStack>
          }
        />
      </VStack>
      <MobileNav
        isOpen={isMenuOpen}
        onOpenChange={setMenuOpen}
        header="Menu"
        label="Main"
        side="end"
      >
        <Stagger onMount delay={0.08} gap={0.05}>
          <VStack gap={4} padding={4} as="ul">
          {mainNav.map((item) => (
            <StaggerItem as="li" key={item.href}>
              <Link
                href={item.href}
                color="primary"
                type="large"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            </StaggerItem>
          ))}
          </VStack>
        </Stagger>
      </MobileNav>
    </header>
  );
}
