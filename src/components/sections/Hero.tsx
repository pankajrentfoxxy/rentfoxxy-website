import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import { trustIndicators } from "@/config/content";
import { telLink } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { QuoteButton } from "@/components/inquiry/QuoteButton";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  const phone = telLink();
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink-950 pb-16 pt-28 text-white sm:pt-32 lg:pb-24 lg:pt-40">
      {/* background layers */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid-dark mask-fade-b" />
      <div aria-hidden className="absolute -left-40 -top-40 -z-10 size-[36rem] rounded-full bg-brand-500/20 blur-[120px]" />
      <div aria-hidden className="absolute right-0 top-1/3 -z-10 size-[28rem] rounded-full bg-[#3b2bff]/10 blur-[120px]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div className="max-w-2xl">
            <Link
              href="/laptop-rental"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1 pl-1 pr-3 text-[13px] text-ink-200 backdrop-blur transition hover:border-white/20 hover:bg-white/10"
            >
              <span className="rounded-full bg-brand-500 px-2 py-0.5 text-[11px] font-semibold text-white">For Business</span>
              Laptop rental &amp; sales across India
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>

            <h1 id="hero-title" className="mt-7 text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-6xl lg:text-[4.1rem]">
              Power Your Business with <span className="text-gradient">Smart Laptop Rentals</span> &amp; Sales
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-300">
              Flexible laptop rental and purchase solutions for businesses of every size. Get the right technology,
              reduce IT costs, and scale your workforce without limitations.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <QuoteButton size="lg" formId="hero">
                Get a Free Quote
              </QuoteButton>
              <ButtonLink href="/laptops" variant="outline-light" size="lg">
                Explore Laptop Solutions
              </ButtonLink>
            </div>
            <div className="mt-5">
              {phone ? (
                <a href={phone} className="inline-flex items-center gap-2 text-sm font-medium text-ink-300 transition hover:text-white">
                  <Phone className="size-4 text-brand-400" aria-hidden /> Talk to Our Team
                </a>
              ) : (
                <Link href="/contact-us" className="inline-flex items-center gap-2 text-sm font-medium text-ink-300 transition hover:text-white">
                  <Phone className="size-4 text-brand-400" aria-hidden /> Talk to Our Team
                </Link>
              )}
            </div>
          </div>

          <HeroVisual />
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-3 lg:mt-20 lg:grid-cols-4" aria-label="Why businesses choose RentFoxxy">
          {trustIndicators.map((t) => (
            <li
              key={t.label}
              className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-4 backdrop-blur transition hover:border-white/15 hover:bg-white/[0.05]"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500/25 to-brand-500/5 text-brand-300 ring-1 ring-inset ring-brand-400/20">
                <Icon name={t.icon} className="size-5" />
              </span>
              <span className="text-sm font-medium text-ink-100 sm:text-[15px]">{t.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
