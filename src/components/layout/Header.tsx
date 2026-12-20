"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { mainNav } from "@/config/navigation";
import { siteConfig, telLink } from "@/config/site";
import { cn } from "@/lib/utils";
import { QuoteButton } from "@/components/inquiry/QuoteButton";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const phone = telLink();

  // Close the mobile menu on navigation.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Every page opens with a dark hero, so the bar is light-on-dark until scrolled.
  const onDark = !scrolled && !menuOpen;
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink-950 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          menuOpen
            ? "border-b border-ink-100 bg-white"
            : scrolled
            ? "border-b border-ink-100/80 bg-white/80 shadow-[0_1px_0_rgb(15_22_48/0.03)] backdrop-blur-xl backdrop-saturate-150"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-6 lg:h-[72px] lg:px-8">
          <Logo priority dark={onDark} />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 text-[14.5px] font-medium transition-colors",
                      onDark
                        ? isActive(item.href)
                          ? "text-white"
                          : "text-ink-300 hover:text-white"
                        : isActive(item.href)
                          ? "text-ink-950"
                          : "text-ink-500 hover:text-ink-950",
                    )}
                  >
                    {item.label}
                    {isActive(item.href) && (
                      <m.span
                        layoutId="nav-active"
                        className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-brand-500"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {phone && (
              <a
                href={phone}
                className={cn(
                  "hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition xl:inline-flex",
                  onDark ? "text-ink-200 hover:text-white" : "text-ink-600 hover:text-ink-950",
                )}
              >
                <Phone className="size-4" aria-hidden />
                {siteConfig.contact.phone}
              </a>
            )}
            <QuoteButton size="sm" className="hidden sm:inline-flex" formId="header" />
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className={cn(
                "grid size-10 place-items-center rounded-full transition lg:hidden",
                onDark ? "text-white hover:bg-white/10" : "text-ink-800 hover:bg-ink-100",
              )}
            >
              {menuOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <m.nav
              id="mobile-menu"
              aria-label="Mobile"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "calc(100dvh - 4rem)" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-y-auto border-t border-ink-100 bg-white lg:hidden"
            >
              <ul className="space-y-1 px-5 py-5">
                {mainNav.map((item, i) => (
                  <m.li
                    key={item.href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * i }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-2xl px-4 py-3.5 transition",
                        isActive(item.href) ? "bg-brand-50 text-brand-700" : "text-ink-800 hover:bg-ink-50",
                      )}
                    >
                      <span>
                        <span className="block text-base font-semibold">{item.label}</span>
                        {item.description && <span className="block text-sm text-ink-400">{item.description}</span>}
                      </span>
                      <ArrowRight className="size-4 opacity-40" aria-hidden />
                    </Link>
                  </m.li>
                ))}
              </ul>
              <div className="space-y-3 border-t border-ink-100 px-5 py-6">
                <QuoteButton className="w-full" size="lg" formId="mobile-menu" />
                {phone && (
                  <a href={phone} className="flex h-12 items-center justify-center gap-2 rounded-full border border-ink-200 font-medium text-ink-800">
                    <Phone className="size-4" aria-hidden /> Talk to Our Team
                  </a>
                )}
              </div>
            </m.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
