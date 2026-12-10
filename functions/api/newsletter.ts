import {
  allowRequest,
  clientIpHash,
  isHoneypotFilled,
  json,
  verifyTurnstile,
  type Env,
} from "../_lib/guard";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export async function onRequestPost(context: { request: Request; env: Env }) {
  const { request, env } = context;

  if (!env.DB) {
    return json({ ok: false, error: "D1 database binding (DB) is not configured." }, 500);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "Invalid JSON payload." }, 400);
  }

  if (isHoneypotFilled(body)) {
    return json({ ok: true }, 201);
  }

  const ipHash = await clientIpHash(request);
  const allowed = await allowRequest(env, "newsletter", ipHash, 8, 15);
  if (!allowed) {
    return json(
      { ok: false, error: "Too many sign-ups from this connection. Please try again later." },
      429,
      { "Retry-After": "600" }
    );
  }

  if (!(await verifyTurnstile(env, request, body.turnstileToken))) {
    return json({ ok: false, error: "Spam check failed. Please reload the page and try again." }, 403);
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return json({ ok: false, error: "Please provide a valid email address." }, 400);
  }

  const id = crypto.randomUUID();
  try {
    await env.DB.prepare(
      `INSERT OR IGNORE INTO newsletter_subscribers (id, email, source)
       VALUES (?, ?, 'website')`
    )
      .bind(id, email)
      .run();
  } catch {
    return json({ ok: false, error: "Could not subscribe right now. Please try again." }, 500);
  }

  return json({ ok: true }, 201);
}
