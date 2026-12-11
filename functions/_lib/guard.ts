/**
 * Shared helpers for the Pages Functions API routes.
 * Files under `functions/_lib` are not routed by Cloudflare Pages.
 */

export type D1Prepared = {
  bind: (...values: unknown[]) => D1Prepared;
  run: () => Promise<unknown>;
  all: <T = Record<string, unknown>>() => Promise<{ results?: T[] }>;
};

export type D1Database = {
  prepare: (query: string) => D1Prepared;
};

export type Env = {
  DB?: D1Database;
  /** Optional: Cloudflare Turnstile secret key. When set, tokens are required. */
  TURNSTILE_SECRET?: string;
  /** Optional: any webhook URL (Slack, Zapier, Discord...) that accepts JSON. */
  LEAD_WEBHOOK_URL?: string;
  /** Optional: Resend API key for email alerts. */
  RESEND_API_KEY?: string;
  /** Optional: where alert emails go (comma separated). */
  LEAD_NOTIFY_TO?: string;
  /** Optional: verified sender for Resend, e.g. "Jodiac <alerts@jodiac.design>". */
  LEAD_NOTIFY_FROM?: string;
};

export type WaitUntil = (promise: Promise<unknown>) => void;

export function json(data: unknown, status = 200, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      ...headers,
    },
  });
}

/** Client IP, hashed so the raw address never reaches the database. */
export async function clientIpHash(request: Request): Promise<string> {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = request.headers.get("cf-connecting-ip") || forwarded || "unknown";
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`jodiac:${ip}`));
  return Array.from(new Uint8Array(bytes))
    .slice(0, 16)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Sliding-window rate limit stored in D1 (`request_log`).
 * Returns `true` when the request may continue.
 */
export async function allowRequest(
  env: Env,
  scope: string,
  ipHash: string,
  limit: number,
  windowMinutes: number
): Promise<boolean> {
  if (!env.DB) return true;

  const since = new Date(Date.now() - windowMinutes * 60_000)
    .toISOString()
    .replace("T", " ")
    .slice(0, 19);

  try {
    const { results } = await env.DB.prepare(
      "SELECT COUNT(*) AS hits FROM request_log WHERE scope = ? AND ip_hash = ? AND created_at >= ?"
    )
      .bind(scope, ipHash, since)
      .all<{ hits: number | string }>();

    const hits = Number(results?.[0]?.hits ?? 0);
    if (hits >= limit) return false;

    await env.DB.prepare("INSERT INTO request_log (id, scope, ip_hash) VALUES (?, ?, ?)")
      .bind(crypto.randomUUID(), scope, ipHash)
      .run();

    // Cheap housekeeping so the table never grows without bound.
    if (Math.random() < 0.05) {
      await env.DB.prepare("DELETE FROM request_log WHERE created_at < datetime('now', '-1 day')").run();
    }

    return true;
  } catch {
    // Auto-create request_log if remote D1 is still on an earlier schema, then fail open.
    try {
      await env.DB.prepare(
        "CREATE TABLE IF NOT EXISTS request_log (id text primary key, scope text not null, ip_hash text not null, created_at text not null default (datetime('now')))"
      ).run();
    } catch {
      // Ignore DDL failure so submissions are not blocked by telemetry.
    }
    return true;
  }
}

/** A filled honeypot means a bot: the caller should answer with a fake success. */
export function isHoneypotFilled(body: Record<string, unknown>): boolean {
  const trap = body.company ?? body.website ?? body.hp;
  return typeof trap === "string" && trap.trim().length > 0;
}

/** Turnstile is optional: skipped entirely when `TURNSTILE_SECRET` is unset. */
export async function verifyTurnstile(
  env: Env,
  request: Request,
  token: unknown
): Promise<boolean> {
  if (!env.TURNSTILE_SECRET) return true;
  if (typeof token !== "string" || token.length === 0) return false;

  const form = new FormData();
  form.append("secret", env.TURNSTILE_SECRET);
  form.append("response", token);
  const ip = request.headers.get("cf-connecting-ip");
  if (ip) form.append("remoteip", ip);

  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Fire-and-forget lead alert. Works with no configuration: it simply does
 * nothing until `LEAD_WEBHOOK_URL` or `RESEND_API_KEY` + `LEAD_NOTIFY_TO` exist.
 */
export function notifyLead(
  env: Env,
  waitUntil: WaitUntil,
  lead: { name: string; email: string; projectType: string | null; budget: number | null; message: string }
): void {
  if (env.LEAD_WEBHOOK_URL) {
    waitUntil(
      fetch(env.LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: "lead.created", ...lead }),
      }).catch(() => undefined)
    );
  }

  if (env.RESEND_API_KEY && env.LEAD_NOTIFY_TO) {
    const budget = lead.budget === null ? "not set" : `₹${lead.budget.toLocaleString("en-IN")}`;
    const text = [
      `New enquiry from ${lead.name} <${lead.email}>`,
      `Project: ${lead.projectType ?? "not set"}`,
      `Budget: ${budget}`,
      "",
      lead.message,
    ].join("\n");

    waitUntil(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: env.LEAD_NOTIFY_FROM || "Jodiac <onboarding@resend.dev>",
          to: env.LEAD_NOTIFY_TO.split(",").map((address) => address.trim()),
          subject: `New enquiry — ${lead.name}`,
          text,
          html: `<pre style="font:14px/1.5 ui-monospace,monospace">${escapeHtml(text)}</pre>`,
        }),
      }).catch(() => undefined)
    );
  }
}
