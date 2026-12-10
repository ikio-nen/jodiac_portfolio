import {
  allowRequest,
  clientIpHash,
  isHoneypotFilled,
  json,
  notifyLead,
  verifyTurnstile,
  type Env,
  type WaitUntil,
} from "../_lib/guard";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export async function onRequestPost(context: {
  request: Request;
  env: Env;
  waitUntil: WaitUntil;
}) {
  const { request, env, waitUntil } = context;

  if (!env.DB) {
    return json({ ok: false, error: "D1 database binding (DB) is not configured." }, 500);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "Invalid JSON payload." }, 400);
  }

  // Honeypot: answer like a success so bots learn nothing, but store nothing.
  if (isHoneypotFilled(body)) {
    return json({ ok: true, id: crypto.randomUUID() }, 201);
  }

  const ipHash = await clientIpHash(request);
  const allowed = await allowRequest(env, "leads", ipHash, 5, 15);
  if (!allowed) {
    return json(
      { ok: false, error: "Too many enquiries from this connection. Please try again in a few minutes." },
      429,
      { "Retry-After": "600" }
    );
  }

  if (!(await verifyTurnstile(env, request, body.turnstileToken))) {
    return json({ ok: false, error: "Spam check failed. Please reload the page and try again." }, 403);
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const projectType = typeof body.projectType === "string" ? body.projectType.trim() : null;
  const budget = typeof body.budget === "number" && Number.isFinite(body.budget)
    ? Math.round(body.budget)
    : null;
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 120) {
    return json({ ok: false, error: "Please provide your name (2–120 characters)." }, 400);
  }
  if (!EMAIL_RE.test(email)) {
    return json({ ok: false, error: "Please provide a valid email address." }, 400);
  }
  if (message.length < 10 || message.length > 4000) {
    return json({ ok: false, error: "Message must be between 10 and 4000 characters." }, 400);
  }

  const id = crypto.randomUUID();
  try {
    await env.DB.prepare(
      `INSERT INTO leads (id, name, email, project_type, budget, message, source, status)
       VALUES (?, ?, ?, ?, ?, ?, 'website', 'new')`
    )
      .bind(id, name, email, projectType, budget, message)
      .run();
  } catch {
    return json({ ok: false, error: "Could not save the enquiry. Please try again." }, 500);
  }

  notifyLead(env, waitUntil, { name, email, projectType, budget, message });

  return json({ ok: true, id }, 201);
}
