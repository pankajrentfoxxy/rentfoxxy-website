"use client";

import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Link } from "@astryxdesign/core/Link";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { TextArea } from "@astryxdesign/core/TextArea";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@astryxdesign/core/SegmentedControl";
import { Banner } from "@astryxdesign/core/Banner";
import {
  customerTypeLabels,
  customerTypes,
  requirementTypes,
  type CustomerType,
  type RequirementType,
} from "@/lib/leads/schema";
import { siteConfig, telLink, whatsappLink } from "@/config/site";
import { Turnstile } from "./Turnstile";
import { useLeadForm } from "./useLeadForm";

export type LeadFormProps = {
  formId: string;
  defaultRequirement?: RequirementType;
  defaultQuantity?: number;
  interest?: string;
  submitLabel?: string;
  /** Adds the optional email field (inline forms; the popup stays short). */
  hasEmail?: boolean;
  /** Adds the optional free-text message field. */
  hasMessage?: boolean;
};

/** Short labels keep the three choices on one row, even on a phone. */
const shortLabels: Record<RequirementType, string> = {
  rental: "Rent",
  purchase: "Buy",
  both: "Both",
};

const errorStatus = (message?: string) =>
  message ? { type: "error" as const, message } : undefined;

/**
 * Every lead form on the site, in Astryx components. The requirement choice
 * comes first (pre-set to Rent, so it never blocks submission), then the
 * contact fields. The popup uses the short version; page forms add email and
 * a message. Submission, validation and spam signals live
 * in useLeadForm → /api/leads.
 */
export function LeadForm({
  formId,
  defaultRequirement,
  defaultQuantity,
  interest,
  submitLabel = "Get My Free Quote",
  hasEmail,
  hasMessage,
}: LeadFormProps) {
  const {
    uid,
    values,
    status,
    serverMessage,
    honeypot,
    statusRef,
    setTurnstileToken,
    update,
    touchAndUpdate,
    blur,
    errorFor,
    submit,
  } = useLeadForm({
    formId,
    defaultRequirement: defaultRequirement ?? "rental",
    defaultQuantity,
    interest,
    showMessage: hasMessage,
  });
  const phone = telLink();
  const wa = whatsappLink();

  if (status === "success") {
    return (
      <VStack
        gap={3}
        paddingBlock={6}
        hAlign="center"
        role="status"
        aria-live="polite"
      >
        <Heading level={3} justify="center">
          Thank you, {values.fullName.split(" ")[0]}.
        </Heading>
        <Text as="p" color="secondary" justify="center" textWrap="pretty">
          Your requirement has been received. Our team will get back to you
          shortly with the right quotation
          {values.customerType === "company" && values.companyName
            ? ` for ${values.companyName}`
            : ""}
          .
        </Text>
        {wa && (
          <Link href={wa} isExternalLink>
            Need it faster? Message us on WhatsApp
          </Link>
        )}
      </VStack>
    );
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      data-form={uid}
      aria-label="Quotation request form"
    >
      {/* Honeypot — hidden from people and assistive tech; bots fill it in. */}
      <label aria-hidden="true" className="sr-only">
        Website
        <input
          ref={honeypot}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </label>

      <VStack gap={5}>
        <VStack gap={2}>
          <Text type="label" color="secondary">
            Requesting as
          </Text>
          <SegmentedControl
            label="Requesting as"
            value={values.customerType}
            onChange={(v) => touchAndUpdate("customerType", v as CustomerType)}
            layout="fill"
            size="lg"
          >
            {customerTypes.map((t) => (
              <SegmentedControlItem
                key={t}
                value={t}
                label={customerTypeLabels[t]}
              />
            ))}
          </SegmentedControl>
        </VStack>

        <VStack gap={2}>
          <Text type="label" color="secondary">
            What do you need?
          </Text>
          <SegmentedControl
            label="What do you need?"
            value={values.requirementType || "rental"}
            onChange={(v) =>
              touchAndUpdate("requirementType", v as RequirementType)
            }
            layout="fill"
            size="lg"
          >
            {requirementTypes.map((t) => (
              <SegmentedControlItem key={t} value={t} label={shortLabels[t]} />
            ))}
          </SegmentedControl>
        </VStack>

        <Grid columns={{ minWidth: 200, max: 2 }} gap={4}>
          <TextInput
            label="Name"
            value={values.fullName}
            onChange={(v) => update("fullName", v)}
            onBlur={() => blur("fullName")}
            autoComplete="name"
            placeholder="Full name"
            isRequired
            status={errorStatus(errorFor("fullName"))}
            htmlName="fullName"
          />
          {values.customerType === "company" && (
            <TextInput
              label="Company"
              value={values.companyName}
              onChange={(v) => update("companyName", v)}
              onBlur={() => blur("companyName")}
              autoComplete="organization"
              placeholder="Company or organisation"
              isRequired
              status={errorStatus(errorFor("companyName"))}
              htmlName="companyName"
            />
          )}
          <TextInput
            label="Mobile"
            type="tel"
            inputMode="tel"
            value={values.mobile}
            onChange={(v) =>
              update("mobile", v.replace(/[^\d+\s-]/g, "").slice(0, 16))
            }
            onBlur={() => blur("mobile")}
            autoComplete="tel-national"
            placeholder="98765 43210"
            startIcon={<Text color="secondary">+91</Text>}
            isRequired
            status={errorStatus(errorFor("mobile"))}
            htmlName="mobile"
          />
          {hasEmail && (
            <TextInput
              label={values.customerType === "company" ? "Work email" : "Email"}
              type="email"
              inputMode="email"
              value={values.email}
              onChange={(v) => update("email", v)}
              onBlur={() => blur("email")}
              autoComplete="email"
              placeholder={
                values.customerType === "company"
                  ? "you@company.com"
                  : "you@example.com"
              }
              isOptional
              status={errorStatus(errorFor("email"))}
              htmlName="email"
            />
          )}
          <TextInput
            label="Laptops needed"
            inputMode="numeric"
            value={values.quantity}
            onChange={(v) =>
              update("quantity", v.replace(/\D/g, "").slice(0, 6))
            }
            onBlur={() => blur("quantity")}
            placeholder="e.g. 25"
            isOptional
            status={errorStatus(errorFor("quantity"))}
            htmlName="quantity"
          />
        </Grid>

        {hasMessage && (
          <TextArea
            label="Tell us more"
            value={values.message}
            onChange={(v) => update("message", v.slice(0, 1000))}
            onBlur={() => blur("message")}
            placeholder="Configuration, tenure, delivery city or anything else we should know"
            isOptional
            status={errorStatus(errorFor("message"))}
          />
        )}

        <Turnstile onToken={setTurnstileToken} />

        {status === "error" && serverMessage && (
          <VStack
            ref={statusRef}
            tabIndex={-1}
            role="alert"
            className="outline-none"
          >
            <Banner
              status="error"
              title={serverMessage}
              collapsible={false}
              description={
                phone || wa ? (
                  <HStack gap={3} wrap="wrap">
                    {phone && (
                      <Link href={phone}>Call {siteConfig.contact.phone}</Link>
                    )}
                    {wa && (
                      <Link href={wa} isExternalLink>
                        WhatsApp us
                      </Link>
                    )}
                  </HStack>
                ) : undefined
              }
            />
          </VStack>
        )}

        <VStack gap={3}>
          <Button
            type="submit"
            label={status === "submitting" ? "Submitting…" : submitLabel}
            variant="primary"
            size="lg"
            width="100%"
            isLoading={status === "submitting"}
          />
          <Text as="p" type="supporting" justify="center" textWrap="pretty">
            No spam. We use your details only to reply to this request.
          </Text>
        </VStack>
      </VStack>
    </form>
  );
}
