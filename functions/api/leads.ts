type D1Prepared = {
  bind: (...values: unknown[]) => {
    run: () => Promise<unknown>;
  };
};

type Env = {
  DB?: {
    prepare: (query: string) => D1Prepared;
  };
};

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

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
  await env.DB.prepare(
    `INSERT INTO leads (id, name, email, project_type, budget, message, source, status)
     VALUES (?, ?, ?, ?, ?, ?, 'website', 'new')`
  )
    .bind(id, name, email, projectType, budget, message)
    .run();

  return json({ ok: true, id }, 201);
}
