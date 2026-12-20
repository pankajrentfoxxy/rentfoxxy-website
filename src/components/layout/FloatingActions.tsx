"use client";

import { useEffect, useState } from "react";
import { VStack } from "@astryxdesign/core/VStack";
import { Button } from "@astryxdesign/core/Button";
import { whatsappLink } from "@/config/site";
import { useInquiry } from "@/components/inquiry/InquiryProvider";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/**
 * Floating "Get a Quote" (after the first screen) and WhatsApp buttons.
 * WhatsApp renders only when a number is configured.
 */
export function FloatingActions() {
  const { open } = useInquiry();
  const [isVisible, setVisible] = useState(false);
  const wa = whatsappLink();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!isVisible && !wa) return null;

  return (
    <VStack gap={3} hAlign="end" className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      {isVisible && (
        <Button
          label="Get a Quote"
          variant="primary"
          elevation="med"
          aria-haspopup="dialog"
          onClick={() => open({ formId: "floating-quote" })}
        />
      )}
      {wa && (
        <Button
          label="Chat with Supply India on WhatsApp"
          isIconOnly
          variant="secondary"
          size="lg"
          elevation="med"
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          icon={<WhatsAppIcon />}
        />
      )}
    </VStack>
  );
}
