"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { fieldErrors, leadSchema, type CustomerType, type RequirementType } from "@/lib/leads/schema";
import { markInquirySubmitted } from "@/components/inquiry/inquiry-storage";

export type LeadStatus = "idle" | "submitting" | "success" | "error";

export type LeadValues = {
  customerType: CustomerType;
  fullName: string;
  companyName: string;
  mobile: string;
  email: string;
  requirementType: RequirementType | "";
  quantity: string;
  message: string;
};

export type UseLeadFormOptions = {
  formId: string;
  /** Ignored: the site takes rental enquiries only, so every lead is sent as "rental". */
  defaultRequirement?: RequirementType;
  defaultQuantity?: number;
  interest?: string;
  onSuccess?: () => void;
};

const empty = (qty?: number): LeadValues => ({
  customerType: "company",
  fullName: "",
  companyName: "",
  mobile: "",
  email: "",
  requirementType: "rental",
  quantity: qty ? String(qty) : "",
  message: "",
});

const ALL_TOUCHED = {
  customerType: true,
  fullName: true,
  companyName: true,
  mobile: true,
  email: true,
  requirementType: true,
  quantity: true,
  message: true,
};

/**
 * Validation, spam signals and submission to /api/leads, shared by every lead
 * form. A success state is shown only when the API confirms the lead was saved.
 */
export function useLeadForm({ formId, defaultQuantity, interest, onSuccess }: UseLeadFormOptions) {
  const uid = useId();
  const pathname = usePathname();
  const [values, setValues] = useState<LeadValues>(() => empty(defaultQuantity));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<LeadStatus>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string>();
  const startedAt = useRef<number>(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const toPayload = (v: LeadValues) => ({
    customerType: v.customerType,
    fullName: v.fullName,
    // Kept in state while hidden, so switching back restores it, but only sent for companies.
    companyName: v.customerType === "company" ? v.companyName || undefined : undefined,
    mobile: v.mobile,
    email: v.email || undefined,
    requirementType: v.requirementType || undefined,
    quantity: v.quantity || undefined,
    message: v.message || undefined,
    interest,
  });

  const validate = (v: LeadValues) => {
    const parsed = leadSchema.safeParse(toPayload(v));
    const errs = parsed.success ? {} : fieldErrors(parsed.error);
    // The schema's company-name rule runs only once every other field passes;
    // check it here too so it shows alongside the rest.
    if (v.customerType === "company" && !v.companyName.trim() && !errs.companyName) {
      errs.companyName = "Company name is required";
    }
    return errs;
  };

  const update = (key: keyof LeadValues, value: string) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (touched[key] || errors[key]) setErrors(validate(next));
  };

  /** Marks a field touched (e.g. a radio choice) and updates it. */
  const touchAndUpdate = (key: keyof LeadValues, value: string) => {
    setTouched((x) => ({ ...x, [key]: true }));
    update(key, value);
  };

  // Empty fields are not flagged on blur (only on submit) — this avoids layout
  // shifts that would make a tap on the submit button miss.
  const blur = (key: keyof LeadValues) => {
    if (!values[key].trim() && !touched[key]) return;
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validate(values));
  };

  /** The visible error for a field, once it has been touched. */
  const errorFor = (key: keyof LeadValues) => (touched[key] && errors[key] ? errors[key] : undefined);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    const errs = validate(values);
    setErrors(errs);
    setTouched(ALL_TOUCHED);
    if (Object.keys(errs).length > 0) {
      requestAnimationFrame(() => {
        const el = document.querySelector<HTMLElement>(`[data-form="${uid}"] [aria-invalid="true"]`);
        el?.focus();
      });
      return;
    }

    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...toPayload(values),
          source: pathname,
          formId,
          website: honeypot.current?.value ?? "",
          startedAt: startedAt.current,
          turnstileToken,
        }),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok: boolean; message?: string; errors?: Record<string, string> }
        | null;

      if (res.ok && data?.ok) {
        setStatus("success");
        markInquirySubmitted();
        onSuccess?.();
        return;
      }
      if (data?.errors) setErrors(data.errors);
      setServerMessage(data?.message ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setServerMessage("Network error — please check your connection and try again.");
      setStatus("error");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  return {
    uid,
    values,
    errors,
    touched,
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
  };
}
