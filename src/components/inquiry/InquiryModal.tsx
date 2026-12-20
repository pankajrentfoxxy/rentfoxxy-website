"use client";

import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { VStack } from "@astryxdesign/core/VStack";
import { LeadForm } from "@/components/forms/LeadForm";
import type { OpenInquiryOptions } from "./InquiryProvider";

const DEFAULT_TITLE = "Get a free laptop quote";
const DEFAULT_DESCRIPTION =
  "Share a few details and our team will send you a quotation that fits your requirement.";

/**
 * The quotation dialog (auto popup and every "Get a quote" button).
 * Astryx Dialog supplies focus trapping, Escape, scroll lock and focus return.
 */
export function InquiryModal({
  opts,
  onClose,
}: {
  opts: OpenInquiryOptions;
  onClose: () => void;
}) {
  return (
    <>
      <Dialog
        isOpen
        onOpenChange={(isOpen) => !isOpen && onClose()}
        purpose="form"
        width={540}
        maxHeight="92dvh"
      >
        <DialogHeader
          title={opts.title ?? DEFAULT_TITLE}
          subtitle={opts.description ?? DEFAULT_DESCRIPTION}
          onOpenChange={(isOpen) => !isOpen && onClose()}
        />
        <VStack paddingInline={4} paddingBlockStart={3} paddingBlockEnd={5}>
          <LeadForm
            formId={opts.formId ?? "quote-modal"}
            defaultRequirement={opts.requirement}
            defaultQuantity={opts.quantity}
            interest={opts.interest}
            submitLabel={opts.submitLabel ?? "Get My Free Quote"}
          />
        </VStack>
      </Dialog>
    </>
  );
}
