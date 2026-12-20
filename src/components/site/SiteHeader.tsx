"use client";

import Image from "next/image";
import NextLink from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { TopNav } from "@astryxdesign/core/TopNav";
import { HStack } from "@astryxdesign/core/HStack";
import { VStack } from "@astryxdesign/core/VStack";
import { Link } from "@astryxdesign/core/Link";
import { Button } from "@astryxdesign/core/Button";
import { MobileNav } from "@astryxdesign/core/MobileNav";
import { Divider } from "@astryxdesign/core/Divider";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { QuoteAction } from "./QuoteAction";

function Brand() {
  return (
    <NextLink
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className="inline-flex shrink-0 items-center"
    >
      <Image
        src={siteConfig.logo.src}
        alt={siteConfig.logo.alt}
        width={siteConfig.logo.width}
        height={siteConfig.logo.height}
        priority
        className="h-8 w-auto"
      />
    </NextLink>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setMenuOpen] = useState(false);
  const current = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined;

  return (
    <header className="sticky top-0 z-50">
      <a href="#main" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <VStack maxWidth={1240} width="100%" className="mx-auto">
        <TopNav
          label="Main"
          heading={<Brand />}
          centerContent={
            <HStack gap={6} className="hidden lg:flex" as="ul">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    color={current(item.href) ? "accent" : "primary"}
                    type="supporting"
                    aria-current={current(item.href)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </HStack>
          }
          endContent={
            <HStack gap={2} vAlign="center">
              <QuoteAction
                label="Get a Free Quote"
                size="sm"
                formId="site-header"
              />
              <Button
                label="Open menu"
                isIconOnly
                variant="ghost"
                size="sm"
                icon={<Menu aria-hidden />}
                className="lg:hidden"
                onClick={() => setMenuOpen(true)}
              />
            </HStack>
          }
        />
      </VStack>
      <Divider />
      <MobileNav
        isOpen={isMenuOpen}
        onOpenChange={setMenuOpen}
        header="Menu"
        label="Main"
        side="end"
      >
        <VStack gap={4} padding={4} as="ul">
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                color="primary"
                type="large"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </VStack>
      </MobileNav>
    </header>
  );
}
