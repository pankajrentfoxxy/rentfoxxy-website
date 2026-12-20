"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import {
  fieldErrors,
  leadSchema,
  requirementLabels,
  requirementTypes,
  type RequirementType,
} from "@/lib/leads/schema";
import { cn } from "@/lib/utils";
import { siteConfig, telLink, whatsappLink } from "@/config/site";
import { Turnstile } from "./Turnstile";
import { markInquirySubmitted } from "@/components/inquiry/inquiry-storage";

type Status = "idle" | "submitting" | "success" | "error";

type Values = {
  fullName: string;
  companyName: string;
  mobile: string;
  email: string;
  requirementType: RequirementType | "";
  quantity: string;
  message: string;
};

export type InquiryFormProps = {
  /** Identifies the form in the lead record, e.g. "popup", "rental-page". */
  formId: string;
  defaultRequirement?: RequirementType;
  defaultQuantity?: number;
  /** Extra context such as a laptop category. */
  interest?: string;
  showMessage?: boolean;
  submitLabel?: string;
  /** Visual density. */
  compact?: boolean;
  onSuccess?: () => void;
  className?: string;
};

const empty = (req?: RequirementType, qty?: number): Values => ({
  fullName: "",
  companyName: "",
  mobile: "",
  email: "",
  requirementType: req ?? "",
  quantity: qty ? String(qty) : "",
  message: "",
});

export function InquiryForm({
  formId,
  defaultRequirement,
  defaultQuantity,
  interest,
  showMessage,
  submitLabel = "Get My Free Quote",
  compact,
  onSuccess,
  className,
}: InquiryFormProps) {
  const uid = useId();
  const pathname = usePathname();
  const [values, setValues] = useState<Values>(() => empty(defaultRequirement, defaultQuantity));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string>();
  const startedAt = useRef<number>(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const toPayload = (v: Values) => ({
    fullName: v.fullName,
    companyName: v.companyName,
    mobile: v.mobile,
    email: v.email || undefined,
    requirementType: v.requirementType || undefined,
    quantity: v.quantity || undefined,
    message: showMessage ? v.message || undefined : undefined,
    interest,
  });

  const validate = (v: Values) => {
    const parsed = leadSchema.safeParse(toPayload(v));
    return parsed.success ? {} : fieldErrors(parsed.error);
  };

  const update = (key: keyof Values, value: string) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (touched[key] || errors[key]) setErrors(validate(next));
  };

  // Empty fields are not flagged on blur (only on submit) — this avoids layout
  // shifts that would make a tap on the submit button miss.
  const blur = (key: keyof Values) => {
    if (!values[key].trim() && !touched[key]) return;
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validate(values));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    const errs = validate(values);
    setErrors(errs);
    setTouched({ fullName: true, companyName: true, mobile: true, email: true, requirementType: true, quantity: true, message: true });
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

  const phone = telLink();
  const wa = whatsappLink();

  if (status === "success") {
    return (
      <m.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        role="status"
        aria-live="polite"
        className={cn("flex flex-col items-center py-8 text-center", className)}
      >
        <span className="grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/60">
          <CircleCheck className="size-8" aria-hidden />
        </span>
        <h3 className="mt-6 text-xl font-semibold text-ink-950">Thank you, {values.fullName.split(" ")[0]}!</h3>
        <p className="mt-2 max-w-sm text-ink-500">
          Your requirement has been received. Our team will get back to you shortly with the right quotation for{" "}
          <span className="font-medium text-ink-800">{values.companyName}</span>.
        </p>
        {wa && (
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 text-sm font-medium text-brand-600 underline-offset-4 hover:underline"
          >
            Need it faster? Message us on WhatsApp
          </a>
        )}
      </m.div>
    );
  }

  const field = (key: keyof Values) => ({
    id: `${uid}-${key}`,
    name: key,
    value: values[key],
    "aria-invalid": touched[key] && errors[key] ? true : undefined,
    "aria-describedby": touched[key] && errors[key] ? `${uid}-${key}-error` : undefined,
    onBlur: () => blur(key),
  });

  const inputCls = (key: keyof Values) =>
    cn(
      "block w-full rounded-xl border bg-white px-3.5 text-[15px] text-ink-950 shadow-[inset_0_1px_1px_rgb(15_22_48/0.04)] outline-none transition placeholder:text-ink-300",
      "focus:border-brand-400 focus:ring-4 focus:ring-brand-500/15",
      compact ? "h-11" : "h-12",
      touched[key] && errors[key] ? "border-red-400 focus:border-red-400 focus:ring-red-500/15" : "border-ink-200",
    );

  const renderErr = (k: keyof Values) =>
    touched[k] && errors[k] ? (
      <p id={`${uid}-${k}-error`} className="mt-1.5 flex items-center gap-1 text-[13px] text-red-600">
        <CircleAlert className="size-3.5 shrink-0" aria-hidden />
        {errors[k]}
      </p>
    ) : null;

  const renderLabel = (k: keyof Values, children: React.ReactNode, optional?: boolean) => (
    <label htmlFor={`${uid}-${k}`} className="mb-1.5 flex items-baseline justify-between text-[13px] font-medium text-ink-700">
      <span>
        {children}
        {!optional && <span className="text-brand-600"> *</span>}
      </span>
      {optional && <span className="text-xs font-normal text-ink-400">Optional</span>}
    </label>
  );

  return (
    <form noValidate onSubmit={onSubmit} data-form={uid} className={cn("relative", className)} aria-label="Quotation request form">
      {/* Honeypot — hidden from humans and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input ref={honeypot} id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={cn("grid gap-4 sm:grid-cols-2", compact && "gap-3.5")}>
        <div>
          {renderLabel("fullName", "Full Name")}
          <input
            {...field("fullName")}
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            className={inputCls("fullName")}
            onChange={(e) => update("fullName", e.target.value)}
            maxLength={80}
          />
          {renderErr("fullName")}
        </div>
        <div>
          {renderLabel("companyName", "Company Name")}
          <input
            {...field("companyName")}
            type="text"
            autoComplete="organization"
            placeholder="Company / organisation"
            className={inputCls("companyName")}
            onChange={(e) => update("companyName", e.target.value)}
            maxLength={120}
          />
          {renderErr("companyName")}
        </div>
        <div>
          {renderLabel("mobile", "Mobile Number")}
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-[15px] text-ink-400">
              +91
            </span>
            <input
              {...field("mobile")}
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="98765 43210"
              className={cn(inputCls("mobile"), "pl-12")}
              onChange={(e) => update("mobile", e.target.value.replace(/[^\d+\s-]/g, ""))}
              maxLength={16}
            />
          </div>
          {renderErr("mobile")}
        </div>
        <div>
          {renderLabel("email", "Email Address", true)}
          <input
            {...field("email")}
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className={inputCls("email")}
            onChange={(e) => update("email", e.target.value)}
            maxLength={160}
          />
          {renderErr("email")}
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="mb-1.5 text-[13px] font-medium text-ink-700">
            Requirement Type <span className="text-brand-600">*</span>
          </legend>
          <div
            className="grid grid-cols-3 gap-2"
            role="radiogroup"
            aria-invalid={touched.requirementType && errors.requirementType ? true : undefined}
            aria-describedby={touched.requirementType && errors.requirementType ? `${uid}-requirementType-error` : undefined}
          >
            {requirementTypes.map((t) => {
              const active = values.requirementType === t;
              return (
                <label
                  key={t}
                  className={cn(
                    "relative flex cursor-pointer items-center justify-center rounded-xl border px-2 text-center text-[13px] font-medium transition sm:text-sm",
                    compact ? "h-11" : "h-12",
                    active
                      ? "border-brand-500 bg-brand-50 text-brand-700 ring-4 ring-brand-500/10"
                      : "border-ink-200 bg-white text-ink-600 hover:border-ink-300",
                    "has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand-500/25",
                  )}
                >
                  <input
                    type="radio"
                    name={`${uid}-requirementType`}
                    value={t}
                    checked={active}
                    onChange={() => {
                      setTouched((x) => ({ ...x, requirementType: true }));
                      update("requirementType", t);
                    }}
                    className="sr-only"
                  />
                  {requirementLabels[t]}
                </label>
              );
            })}
          </div>
          {renderErr("requirementType")}
        </fieldset>

        <div className="sm:col-span-2">
          {renderLabel("quantity", "Number of Laptops", true)}
          <input
            {...field("quantity")}
            type="number"
            inputMode="numeric"
            min={1}
            placeholder="e.g. 25"
            className={inputCls("quantity")}
            onChange={(e) => update("quantity", e.target.value.replace(/\D/g, "").slice(0, 6))}
          />
          {renderErr("quantity")}
        </div>

        {showMessage && (
          <div className="sm:col-span-2">
            {renderLabel("message", "Tell us more", true)}
            <textarea
              {...field("message")}
              rows={4}
              placeholder="Configuration, tenure, delivery city or anything else we should know"
              className={cn(inputCls("message"), "h-auto py-3")}
              onChange={(e) => update("message", e.target.value)}
              maxLength={1000}
            />
            {renderErr("message")}
          </div>
        )}
      </div>

      <Turnstile onToken={setTurnstileToken} />

      <AnimatePresence>
        {status === "error" && serverMessage && (
          <m.div
            ref={statusRef}
            tabIndex={-1}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 flex gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700 outline-none"
          >
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
            <div>
              <p>{serverMessage}</p>
              {(phone || wa) && (
                <p className="mt-1 text-red-600/90">
                  {phone && (
                    <a href={phone} className="font-medium underline underline-offset-2">
                      Call {siteConfig.contact.phone}
                    </a>
                  )}
                  {phone && wa && " · "}
                  {wa && (
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-2">
                      WhatsApp us
                    </a>
                  )}
                </p>
              )}
            </div>
          </m.div>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={status === "submitting"}
        className={cn(
          "group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 font-semibold text-white shadow-brand transition hover:bg-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 disabled:cursor-wait disabled:opacity-80",
          compact ? "h-12 text-[15px]" : "h-13 text-base",
        )}
      >
        {status === "submitting" ? (
          <>
            <LoaderCircle className="size-5 animate-spin" aria-hidden />
            Submitting…
          </>
        ) : (
          <>
            {submitLabel}
            <ArrowRight className="size-4.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </>
        )}
      </button>
      <p className="mt-3 text-center text-xs text-ink-400">
        No spam. Your details are used only to respond to your requirement.
      </p>
    </form>
  );
}
