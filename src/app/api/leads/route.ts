import { NextResponse, type NextRequest } from "next/server";
import { randomUUID } from "node:crypto";
import { fieldErrors, leadSchema, submissionMetaSchema, type StoredLead } from "@/lib/leads/schema";
import { anyLeadSinkConfigured, saveLead } from "@/lib/leads/store";
import { rateLimit } from "@/lib/rate-limit";
import { checkSpam } from "@/lib/spam";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 10_000;
const LIMIT_PER_WINDOW = Number(process.env.LEAD_RATE_LIMIT || 5);
const WINDOW_MS = 10 * 60 * 1000;

const json = (body: unknown, status = 200, headers?: Record<string, string>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

function clientIp(req: NextRequest) {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] ?? req.headers.get("x-real-ip") ?? "unknown").trim();
}

/** Reject cross-site posts: Origin must match this host (or the configured site URL). */
function sameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    const o = new URL(origin);
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    if (host && o.host === host) return true;
    const site = process.env.NEXT_PUBLIC_SITE_URL;
    return Boolean(site && new URL(site).host === o.host);
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return json({ ok: false, message: "Forbidden" }, 403);

  if (!req.headers.get("content-type")?.includes("application/json")) {
    return json({ ok: false, message: "Unsupported content type" }, 415);
  }

  const ip = clientIp(req);
  const rl = await rateLimit(`lead:${ip}`, LIMIT_PER_WINDOW, WINDOW_MS);
  if (!rl.ok) {
    const retry = Math.max(1, Math.ceil((rl.resetAt - Date.now()) / 1000));
    return json(
      { ok: false, message: "Too many submissions. Please try again in a few minutes or contact us directly." },
      429,
      { "Retry-After": String(retry) },
    );
  }

  let raw: unknown;
  try {
    const textBody = await req.text();
    if (textBody.length > MAX_BODY_BYTES) return json({ ok: false, message: "Request too large" }, 413);
    raw = JSON.parse(textBody);
  } catch {
    return json({ ok: false, message: "Invalid request" }, 400);
  }

  const meta = submissionMetaSchema.safeParse(raw);
  const lead = leadSchema.safeParse(raw);
  if (!lead.success) {
    return json({ ok: false, message: "Please correct the highlighted fields.", errors: fieldErrors(lead.error) }, 422);
  }
  if (!meta.success) return json({ ok: false, message: "Invalid request" }, 400);

  const spam = await checkSpam({
    honeypot: meta.data.website,
    startedAt: meta.data.startedAt,
    turnstileToken: meta.data.turnstileToken,
    ip,
    text: [lead.data.fullName, lead.data.companyName ?? "", lead.data.message ?? ""].join(" "),
  });
  if (spam.spam) {
    console.warn(`[leads] blocked submission (${spam.reason}) from ${ip}`);
    // Honeypot hits get a generic response so bots can't tell they were caught.
    if (spam.silent) return json({ ok: true, id: "accepted" });
    return json(
      { ok: false, message: "We couldn't verify this submission. Please try again or contact us directly." },
      400,
    );
  }

  if (!anyLeadSinkConfigured()) {
    console.error("[leads] No lead destination configured. Set SMTP_HOST, CRM_API_URL, DATABASE_URL or LEAD_STORE=file.");
    return json(
      { ok: false, message: "Our inquiry system is temporarily unavailable. Please call or WhatsApp us instead." },
      503,
    );
  }

  const stored: StoredLead = {
    ...lead.data,
    id: randomUUID(),
    source: meta.data.source,
    formId: meta.data.formId,
    submittedAt: new Date().toISOString(),
    userAgent: req.headers.get("user-agent")?.slice(0, 300) ?? undefined,
  };

  const result = await saveLead(stored);
  if (!result.ok) {
    return json(
      { ok: false, message: "We couldn't submit your request right now. Please try again shortly or contact us directly." },
      502,
    );
  }

  return json({ ok: true, id: stored.id });
}

export function GET() {
  return json({ ok: false, message: "Method not allowed" }, 405, { Allow: "POST" });
}
