"use client";

import { useEffect, useRef } from "react";
import { m } from "framer-motion";
import { Check, X } from "lucide-react";
import { InquiryForm } from "@/components/forms/InquiryForm";
import type { OpenInquiryOptions } from "./InquiryProvider";

const DEFAULT_TITLE = "Looking for Laptop Rental or Purchase Solutions?";
const DEFAULT_DESCRIPTION = "Tell us your requirements and our team will get back to you with the right quotation.";

const perks = ["Rental, purchase or both", "Business-ready configurations", "Bulk & corporate requirements", "Dedicated support"];

export function InquiryModal({ opts, onClose }: { opts: OpenInquiryOptions; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);

  // Scroll lock, Escape to close, focus trap, focus restore.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

    const focusables = () =>
      Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), textarea, select, [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);

    const t = window.setTimeout(() => {
      const first = dialogRef.current?.querySelector<HTMLElement>("input:not([tabindex='-1'])");
      first?.focus({ preventScroll: true });
    }, 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const els = focusables();
      if (els.length === 0) return;
      const first = els[0]!;
      const last = els[els.length - 1]!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  const title = opts.title ?? DEFAULT_TITLE;
  const description = opts.description ?? DEFAULT_DESCRIPTION;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
      <m.div
        aria-hidden
        className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
      />
      <m.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-title"
        aria-describedby="inquiry-desc"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", damping: 28, stiffness: 320 }}
        className="relative grid max-h-[94dvh] w-full max-w-4xl overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl md:grid-cols-[0.85fr_1.15fr]"
      >
        {/* Brand panel */}
        <div className="relative hidden overflow-hidden bg-ink-950 p-8 text-white md:block">
          <div aria-hidden className="absolute inset-0 bg-grid-dark mask-radial opacity-60" />
          <div aria-hidden className="absolute -left-20 -top-24 size-72 rounded-full bg-brand-500/40 blur-3xl" />
          <div aria-hidden className="absolute -bottom-24 -right-16 size-64 rounded-full bg-glow/25 blur-3xl" />
          <div className="relative flex h-full flex-col">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-300">Free quotation</p>
            <p className="mt-4 text-2xl font-semibold leading-snug">
              The right laptops for your team — <span className="text-gradient">on rent or purchase.</span>
            </p>
            <ul className="mt-8 space-y-3.5">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm text-ink-200">
                  <span className="grid size-6 place-items-center rounded-full bg-brand-500/20 text-brand-300">
                    <Check className="size-3.5" aria-hidden />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-ink-300 backdrop-blur">
                Share a few details — it takes under a minute. Our team reviews every requirement personally.
              </div>
            </div>
          </div>
        </div>

        {/* Form panel */}
        <div className="overflow-y-auto overscroll-contain p-6 sm:p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry form"
            className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full text-ink-400 transition hover:bg-ink-100 hover:text-ink-900"
          >
            <X className="size-5" aria-hidden />
          </button>
          <div aria-hidden className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-ink-200 sm:hidden" />
          <h2 id="inquiry-title" className="pr-10 text-2xl font-semibold leading-tight text-ink-950">
            {title}
          </h2>
          <p id="inquiry-desc" className="mt-2 text-[15px] text-ink-500">
            {description}
          </p>
          <InquiryForm
            className="mt-6"
            compact
            formId={opts.formId ?? "quote-modal"}
            defaultRequirement={opts.requirement}
            interest={opts.interest}
            defaultQuantity={opts.quantity}
            submitLabel={opts.submitLabel ?? "Get My Free Quote"}
          />
        </div>
      </m.div>
    </div>
  );
}
