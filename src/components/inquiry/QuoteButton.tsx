"use client";

import { ArrowRight } from "lucide-react";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";
import { useInquiry, type OpenInquiryOptions } from "./InquiryProvider";

/** Any CTA that should open the quotation form. */
export function QuoteButton({
  children = "Get a Free Quote",
  variant = "primary",
  size = "md",
  className,
  arrow = true,
  ...opts
}: {
  children?: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  arrow?: boolean;
} & OpenInquiryOptions) {
  const { open } = useInquiry();
  return (
    <button
      type="button"
      onClick={() => open(opts)}
      aria-haspopup="dialog"
      className={buttonClasses(variant, size, className)}
    >
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" aria-hidden />}
    </button>
  );
}
