import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import type { StoredLead } from "./schema";
import { customerTypeLabels, requirementLabels } from "./schema";

/**
 * Lead persistence.
 *
 * Configure one or more destinations with environment variables:
 *
 *   CRM_API_URL       → POST the lead as JSON to your CRM / webhook endpoint
 *   CRM_API_KEY       → sent as `Authorization: Bearer <key>` (or CRM_API_KEY_HEADER)
 *   DATABASE_URL      → store the lead in PostgreSQL (table auto-created)
 *   SMTP_HOST         → email each lead to LEAD_EMAIL_TO (default sales@rentfoxxy.com)
 *                       via SMTP_PORT / SMTP_USER / SMTP_PASS / SMTP_SECURE / LEAD_EMAIL_FROM
 *   LEAD_STORE=file   → append to ./data/leads.ndjson (local copy / backup)
 *
 * A submission is reported as successful only if at least one configured
 * destination accepted the lead. If none is configured, or all fail, the API
 * returns an error — the UI never shows a fake success.
 */

type SinkResult = { sink: string; ok: boolean; error?: string };

function crmConfigured() {
  return Boolean(process.env.CRM_API_URL);
}
function dbConfigured() {
  return Boolean(process.env.DATABASE_URL);
}
function emailConfigured() {
  return Boolean(process.env.SMTP_HOST);
}
function fileConfigured() {
  return process.env.LEAD_STORE === "file";
}

export function anyLeadSinkConfigured() {
  return crmConfigured() || dbConfigured() || emailConfigured() || fileConfigured();
}

async function sendToCrm(lead: StoredLead): Promise<SinkResult> {
  const url = process.env.CRM_API_URL!;
  const headerName = process.env.CRM_API_KEY_HEADER || "Authorization";
  const key = process.env.CRM_API_KEY;
  const headers: Record<string, string> = { "Content-Type": "application/json", Accept: "application/json" };
  if (key) headers[headerName] = headerName.toLowerCase() === "authorization" ? `Bearer ${key}` : key;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({
        ...lead,
        requirementLabel: requirementLabels[lead.requirementType],
        customerTypeLabel: customerTypeLabels[lead.customerType],
      }),
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) return { sink: "crm", ok: false, error: `HTTP ${res.status}` };
    return { sink: "crm", ok: true };
  } catch (err) {
    return { sink: "crm", ok: false, error: err instanceof Error ? err.message : "unknown" };
  } finally {
    clearTimeout(timeout);
  }
}

// Lazily created, reused across invocations in the same process.
let sqlClient: import("postgres").Sql | null = null;
let tableReady: Promise<unknown> | null = null;

async function saveToDatabase(lead: StoredLead): Promise<SinkResult> {
  try {
    if (!sqlClient) {
      const postgres = (await import("postgres")).default;
      sqlClient = postgres(process.env.DATABASE_URL!, {
        max: 3,
        idle_timeout: 20,
        connect_timeout: 8,
        ssl: process.env.DATABASE_SSL === "false" ? false : "require",
      });
    }
    const sql = sqlClient;
    tableReady ??= sql`
      CREATE TABLE IF NOT EXISTS leads (
        id               TEXT PRIMARY KEY,
        full_name        TEXT NOT NULL,
        customer_type    TEXT NOT NULL DEFAULT 'company',
        company_name     TEXT,
        mobile           TEXT NOT NULL,
        email            TEXT,
        requirement_type TEXT NOT NULL,
        quantity         INTEGER,
        message          TEXT,
        interest         TEXT,
        source           TEXT,
        form_id          TEXT,
        user_agent       TEXT,
        submitted_at     TIMESTAMPTZ NOT NULL DEFAULT now()
      )`.then(() =>
      // Upgrade tables created before individual enquiries existed.
      sql.begin((tx) => [
        tx`ALTER TABLE leads ADD COLUMN IF NOT EXISTS customer_type TEXT NOT NULL DEFAULT 'company'`,
        tx`ALTER TABLE leads ALTER COLUMN company_name DROP NOT NULL`,
      ]),
    );
    await tableReady;
    // Tagged template = parameterised query (no SQL injection).
    await sql`
      INSERT INTO leads (id, full_name, customer_type, company_name, mobile, email, requirement_type, quantity,
                         message, interest, source, form_id, user_agent, submitted_at)
      VALUES (${lead.id}, ${lead.fullName}, ${lead.customerType}, ${lead.companyName ?? null}, ${lead.mobile}, ${lead.email ?? null},
              ${lead.requirementType}, ${lead.quantity ?? null}, ${lead.message ?? null},
              ${lead.interest ?? null}, ${lead.source}, ${lead.formId}, ${lead.userAgent ?? null},
              ${lead.submittedAt})`;
    return { sink: "database", ok: true };
  } catch (err) {
    tableReady = null;
    return { sink: "database", ok: false, error: err instanceof Error ? err.message : "unknown" };
  }
}

let mailer: import("nodemailer").Transporter | null = null;

const escapeHtml = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function sendEmail(lead: StoredLead): Promise<SinkResult> {
  try {
    if (!mailer) {
      const nodemailer = (await import("nodemailer")).default;
      const port = Number(process.env.SMTP_PORT || 587);
      mailer = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
        auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 15_000,
      });
    }

    const rows: [string, string | number | undefined][] = [
      ["Name", lead.fullName],
      ["Customer type", customerTypeLabels[lead.customerType]],
      ["Company", lead.companyName],
      ["Mobile", lead.mobile],
      ["Email", lead.email],
      ["Requirement", requirementLabels[lead.requirementType]],
      ["Quantity", lead.quantity],
      ["Interest", lead.interest],
      ["Message", lead.message],
      ["Page", lead.source],
      ["Form", lead.formId],
      ["Submitted", lead.submittedAt],
      ["Lead ID", lead.id],
    ];
    const filled = rows.filter(([, v]) => v !== undefined && v !== null && String(v) !== "");
    const text = filled.map(([k, v]) => `${k}: ${v}`).join("\n");
    const html =
      `<table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">` +
      filled
        .map(([k, v]) => `<tr><td style="color:#666"><b>${k}</b></td><td>${escapeHtml(String(v))}</td></tr>`)
        .join("") +
      `</table>`;

    const who = lead.companyName ? `${lead.fullName} (${lead.companyName})` : lead.fullName;
    await mailer.sendMail({
      from: process.env.LEAD_EMAIL_FROM || process.env.SMTP_USER,
      to: process.env.LEAD_EMAIL_TO || "sales@rentfoxxy.com",
      replyTo: lead.email || undefined,
      subject: `New lead: ${requirementLabels[lead.requirementType]} – ${who}`,
      text,
      html,
    });
    return { sink: "email", ok: true };
  } catch (err) {
    mailer = null;
    return { sink: "email", ok: false, error: err instanceof Error ? err.message : "unknown" };
  }
}

async function saveToFile(lead: StoredLead): Promise<SinkResult> {
  try {
    const dir = path.join(process.cwd(), "data");
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(path.join(dir, "leads.ndjson"), JSON.stringify(lead) + "\n", "utf8");
    return { sink: "file", ok: true };
  } catch (err) {
    return { sink: "file", ok: false, error: err instanceof Error ? err.message : "unknown" };
  }
}

export async function saveLead(lead: StoredLead): Promise<{ ok: boolean; results: SinkResult[] }> {
  const tasks: Promise<SinkResult>[] = [];
  if (crmConfigured()) tasks.push(sendToCrm(lead));
  if (dbConfigured()) tasks.push(saveToDatabase(lead));
  if (emailConfigured()) tasks.push(sendEmail(lead));
  if (fileConfigured()) tasks.push(saveToFile(lead));

  if (tasks.length === 0) return { ok: false, results: [] };

  const results = await Promise.all(tasks);
  for (const r of results.filter((r) => !r.ok)) {
    console.error(`[leads] ${r.sink} failed for ${lead.id}: ${r.error}`);
  }
  return { ok: results.some((r) => r.ok), results };
}
