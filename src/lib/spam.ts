import "server-only";

/** Minimum time a human plausibly needs to fill the form (ms). */
const MIN_FILL_MS = 1500;
/** Forms older than this are treated as stale replays (ms). */
const MAX_FORM_AGE_MS = 1000 * 60 * 60 * 24;

export type SpamVerdict = { spam: false } | { spam: true; reason: string; silent: boolean };

export async function checkSpam(opts: {
  honeypot?: string;
  startedAt?: number;
  turnstileToken?: string;
  ip: string;
  text: string;
}): Promise<SpamVerdict> {
  // 1. Honeypot: bots fill every field. Respond "silently" so bots learn nothing.
  if (opts.honeypot && opts.honeypot.trim() !== "") {
    return { spam: true, reason: "honeypot", silent: true };
  }

  // 2. Timing: submitted implausibly fast, or a stale/forged timestamp.
  if (typeof opts.startedAt !== "number") {
    return { spam: true, reason: "missing-timestamp", silent: false };
  }
  const elapsed = Date.now() - opts.startedAt;
  if (elapsed < MIN_FILL_MS || elapsed > MAX_FORM_AGE_MS) {
    return { spam: true, reason: "timing", silent: false };
  }

  // 3. Links in free-text fields are a strong spam signal on a quote form.
  if (/(https?:\/\/|www\.)\S+/i.test(opts.text) || /\[url=|<a\s/i.test(opts.text)) {
    return { spam: true, reason: "links", silent: false };
  }

  // 4. Optional Cloudflare Turnstile (enabled when the secret is configured).
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (secret) {
    if (!opts.turnstileToken) return { spam: true, reason: "turnstile-missing", silent: false };
    try {
      const body = new URLSearchParams({ secret, response: opts.turnstileToken, remoteip: opts.ip });
      const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        body,
        cache: "no-store",
      });
      const data = (await res.json()) as { success?: boolean };
      if (!data.success) return { spam: true, reason: "turnstile-failed", silent: false };
    } catch {
      return { spam: true, reason: "turnstile-unreachable", silent: false };
    }
  }

  return { spam: false };
}
