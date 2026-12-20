import "server-only";

/**
 * Fixed-window rate limiter.
 *
 * - If UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN are set, counts are
 *   kept in Redis (works across serverless instances).
 * - Otherwise an in-memory map is used (fine for a single Node server; on
 *   serverless it is per-instance — configure Upstash for production).
 */

type Result = { ok: boolean; remaining: number; resetAt: number };

const memory = new Map<string, { count: number; resetAt: number }>();

function memoryLimit(key: string, limit: number, windowMs: number): Result {
  const now = Date.now();
  if (memory.size > 10_000) {
    for (const [k, v] of memory) if (v.resetAt < now) memory.delete(k);
  }
  const entry = memory.get(key);
  if (!entry || entry.resetAt < now) {
    memory.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1, resetAt: now + windowMs };
  }
  entry.count += 1;
  return { ok: entry.count <= limit, remaining: Math.max(0, limit - entry.count), resetAt: entry.resetAt };
}

async function upstashLimit(key: string, limit: number, windowMs: number): Promise<Result> {
  const url = process.env.UPSTASH_REDIS_REST_URL!;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN!;
  const windowSec = Math.ceil(windowMs / 1000);
  const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify([
      ["INCR", key],
      ["EXPIRE", key, String(windowSec), "NX"],
      ["PTTL", key],
    ]),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Upstash ${res.status}`);
  const [incr, , pttl] = (await res.json()) as { result: number }[];
  const count = incr?.result ?? 1;
  const ttl = pttl?.result && pttl.result > 0 ? pttl.result : windowMs;
  return { ok: count <= limit, remaining: Math.max(0, limit - count), resetAt: Date.now() + ttl };
}

export async function rateLimit(key: string, limit: number, windowMs: number): Promise<Result> {
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    try {
      return await upstashLimit(`rl:${key}`, limit, windowMs);
    } catch (err) {
      console.error("[rate-limit] Upstash unavailable, falling back to memory", err);
    }
  }
  return memoryLimit(key, limit, windowMs);
}
