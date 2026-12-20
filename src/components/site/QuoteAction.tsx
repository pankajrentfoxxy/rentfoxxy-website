"use client";

import { Button } from "@astryxdesign/core/Button";
import {
  useInquiry,
  type OpenInquiryOptions,
} from "@/components/inquiry/InquiryProvider";

/** An Astryx button that opens the shared quotation dialog. */
export function QuoteAction({
  label = "Get a Free Quote",
  variant = "primary",
  size = "lg",
  width,
  icon,
  isIconOnly,
  className,
  ...opts
}: {
  label?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  width?: string;
  /** With isIconOnly, the label becomes the accessible name. */
  icon?: React.ReactNode;
  isIconOnly?: boolean;
  className?: string;
} & OpenInquiryOptions) {
  const { open } = useInquiry();
  return (
    <Button
      label={label}
      variant={variant}
      size={size}
      width={width}
      icon={icon}
      isIconOnly={isIconOnly}
      className={className}
      aria-haspopup="dialog"
      onClick={() => open(opts)}
    />
  );
}
