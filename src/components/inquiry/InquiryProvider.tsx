"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { RequirementType } from "@/lib/leads/schema";
import { shouldShowPopup } from "./inquiry-storage";

// The modal (and its form) is only downloaded when it is first opened.
const InquiryModal = dynamic(() => import("./InquiryModal").then((m) => m.InquiryModal), { ssr: false });

export type OpenInquiryOptions = {
  title?: string;
  description?: string;
  requirement?: RequirementType;
  interest?: string;
  quantity?: number;
  formId?: string;
  submitLabel?: string;
};

type Ctx = { open: (opts?: OpenInquiryOptions) => void };
const InquiryContext = createContext<Ctx | null>(null);

/** Delay after page load before the popup appears (ms). */
const AUTO_POPUP_DELAY_MS = 3000;
/** Pages where the popup should never auto-open (they already have a form up front). */
const NO_POPUP_PATHS = ["/contact-us"];

export function InquiryProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [state, setState] = useState<{ open: boolean; opts: OpenInquiryOptions; auto: boolean }>({
    open: false,
    opts: {},
    auto: false,
  });

  const open = useCallback((opts: OpenInquiryOptions = {}) => {
    setState({ open: true, opts, auto: false });
  }, []);

  const close = useCallback(() => {
    setState((s) => ({ ...s, open: false }));
  }, []);

  // Auto popup: once per page load (reload / fresh visit), not on in-app navigation.
  useEffect(() => {
    if (NO_POPUP_PATHS.includes(pathname)) return;
    if (!shouldShowPopup()) return;
    const t = window.setTimeout(() => {
      if (!shouldShowPopup()) return;
      setState((s) => (s.open ? s : { open: true, auto: true, opts: { formId: "auto-popup" } }));
    }, AUTO_POPUP_DELAY_MS);
    return () => window.clearTimeout(t);
    // Run once per mount; pathname only gates the very first page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <InquiryContext.Provider value={value}>
      {children}
      {state.open && <InquiryModal opts={state.opts} onClose={close} />}
    </InquiryContext.Provider>
  );
}

export function useInquiry() {
  const ctx = useContext(InquiryContext);
  if (!ctx) throw new Error("useInquiry must be used inside <InquiryProvider>");
  return ctx;
}
