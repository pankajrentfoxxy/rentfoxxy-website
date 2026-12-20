"use client";

import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { VStack } from "@astryxdesign/core/VStack";
import { AstryxProviders } from "@/components/astryx/AstryxProviders";
import { QuickQuoteForm } from "@/components/forms/QuickQuoteForm";
import type { OpenInquiryOptions } from "./InquiryProvider";

const DEFAULT_TITLE = "Looking for Laptop Rental or Purchase Solutions?";
const DEFAULT_DESCRIPTION =
  "Tell us your requirements and our team will get back to you with the right quotation.";

/**
 * The quotation dialog (first-visit popup and every "Get a quote" button).
 * Astryx Dialog supplies focus trapping, Escape, scroll lock and focus return.
 */
export function InquiryModal({
  opts,
  onClose,
}: {
  opts: OpenInquiryOptions;
  onClose: () => void;
}) {
  // Themed here (not at the root) so inner pages awaiting redesign keep their own styles.
  return (
    <AstryxProviders>
      <Dialog
        isOpen
        onOpenChange={(isOpen) => !isOpen && onClose()}
        purpose="form"
        width={600}
        maxHeight="92dvh"
      >
        <DialogHeader
          title={opts.title ?? DEFAULT_TITLE}
          subtitle={opts.description ?? DEFAULT_DESCRIPTION}
          onOpenChange={(isOpen) => !isOpen && onClose()}
        />
        <VStack paddingInline={4} paddingBlockStart={2} paddingBlockEnd={6}>
          <QuickQuoteForm
            formId={opts.formId ?? "quote-modal"}
            defaultRequirement={opts.requirement}
            defaultQuantity={opts.quantity}
            interest={opts.interest}
            submitLabel={opts.submitLabel ?? "Get My Free Quote"}
          />
        </VStack>
      </Dialog>
    </AstryxProviders>
  );
}
