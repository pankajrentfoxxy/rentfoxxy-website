"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { FileText } from "lucide-react";
import { whatsappLink } from "@/config/site";
import { useInquiry } from "@/components/inquiry/InquiryProvider";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/** Sticky WhatsApp + "Get a Quote" buttons. WhatsApp renders only when a number is configured. */
export function FloatingActions() {
  const { open } = useInquiry();
  const [visible, setVisible] = useState(false);
  const wa = whatsappLink();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {visible && (
          <m.button
            key="quote"
            type="button"
            onClick={() => open({ formId: "floating-quote" })}
            aria-haspopup="dialog"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            className="pointer-events-auto inline-flex h-12 items-center gap-2 rounded-full bg-ink-950 px-5 text-sm font-semibold text-white shadow-lift ring-1 ring-white/10 transition hover:bg-ink-800"
          >
            <FileText className="size-4 text-brand-400" aria-hidden />
            Get a Quote
          </m.button>
        )}
      </AnimatePresence>
      {wa && (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with RentFoxxy on WhatsApp"
          className="pointer-events-auto group relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgb(37_211_102/0.7)] transition hover:scale-105"
        >
          <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20 [animation-duration:2.5s]" />
          <WhatsAppIcon className="relative size-7" />
        </a>
      )}
    </div>
  );
}
