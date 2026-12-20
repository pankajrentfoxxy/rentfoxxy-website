import { z } from "zod";

/**
 * Shared lead schema — used by the browser forms AND the API route, so
 * validation rules can never drift apart.
 */

export const requirementTypes = ["rental", "purchase", "both"] as const;
export type RequirementType = (typeof requirementTypes)[number];

/** Who the quotation is for. Older forms that don't send it are treated as companies. */
export const customerTypes = ["company", "individual"] as const;
export type CustomerType = (typeof customerTypes)[number];

export const customerTypeLabels: Record<CustomerType, string> = {
  company: "Company",
  individual: "Individual",
};

export const requirementLabels: Record<RequirementType, string> = {
  rental: "Laptop Rental",
  purchase: "Laptop Purchase",
  both: "Both",
};

/** Strip control characters and angle brackets; collapse whitespace. */
const clean = (s: string) =>
  s
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim();

const text = (min: number, max: number, label: string) =>
  z
    .string({ error: `${label} is required` })
    .transform(clean)
    .pipe(
      z
        .string()
        .min(1, `${label} is required`)
        .min(min, `${label} must be at least ${min} characters`)
        .max(max, `${label} must be under ${max} characters`),
    );

/** Indian mobile: 10 digits starting 6–9, optionally prefixed by +91 / 91 / 0. */
export const normaliseMobile = (raw: string) => {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
};

export const leadSchema = z
  .object({
    customerType: z.enum(customerTypes).optional().default("company"),
    fullName: text(2, 80, "Full name").refine(
      (v) => /^[\p{L}][\p{L}\p{M} .'-]*$/u.test(v),
      {
        message: "Please enter a valid name",
      },
    ),
    /** Required for companies (checked below); optional for individuals. */
    companyName: z
      .string()
      .optional()
      .transform((v) => (v ? clean(v) : undefined))
      .pipe(
        z
          .string()
          .max(120, "Company name must be under 120 characters")
          .optional(),
      ),
    mobile: z
      .string({ error: "Mobile number is required" })
      .transform(normaliseMobile)
      .pipe(
        z
          .string()
          .min(1, "Mobile number is required")
          .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
      ),
    email: z
      .string()
      .trim()
      .max(160)
      .optional()
      .transform((v) => (v ? v.toLowerCase() : undefined))
      .pipe(z.email("Enter a valid email address").optional()),
    requirementType: z.enum(requirementTypes, {
      error: "Select a requirement type",
    }),
    quantity: z
      .union([z.string(), z.number()])
      .optional()
      .transform((v) => (v === undefined || v === "" ? undefined : Number(v)))
      .pipe(
        z
          .number()
          .int("Enter a whole number")
          .min(1, "Minimum 1 laptop")
          .max(100000, "Please contact us directly for this quantity")
          .optional(),
      ),
    message: z
      .string()
      .optional()
      .transform((v) => (v ? clean(v) : undefined))
      .pipe(
        z
          .string()
          .max(1000, "Message must be under 1000 characters")
          .optional(),
      ),
    /** Category / page context, e.g. "laptops:developer". */
    interest: z
      .string()
      .optional()
      .transform((v) => (v ? clean(v).slice(0, 80) : undefined)),
  })
  .superRefine((lead, ctx) => {
    if (lead.customerType !== "company") return;
    const name = lead.companyName ?? "";
    if (name.length === 0)
      ctx.addIssue({
        code: "custom",
        path: ["companyName"],
        message: "Company name is required",
      });
    else if (name.length < 2)
      ctx.addIssue({
        code: "custom",
        path: ["companyName"],
        message: "Company name must be at least 2 characters",
      });
  });

export type LeadInput = z.input<typeof leadSchema>;
export type LeadData = z.output<typeof leadSchema>;

/** Fields the API expects in addition to the lead itself (spam + context). */
export const submissionMetaSchema = z.object({
  source: z
    .string()
    .max(200)
    .optional()
    .transform((v) => (v ? clean(v) : "unknown")),
  formId: z
    .string()
    .max(40)
    .optional()
    .transform((v) => (v ? clean(v) : "unknown")),
  /** Honeypot — real users never fill this. */
  website: z.string().max(200).optional(),
  /** ms timestamp when the form was rendered. */
  startedAt: z.number().optional(),
  turnstileToken: z.string().max(4096).optional(),
});

export type StoredLead = LeadData & {
  id: string;
  source: string;
  formId: string;
  submittedAt: string;
  userAgent?: string;
};

/** Flatten zod errors into { field: message } for the UI. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
