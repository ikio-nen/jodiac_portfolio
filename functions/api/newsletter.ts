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

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email)) {
    return json({ ok: false, error: "Please provide a valid email address." }, 400);
  }

  const id = crypto.randomUUID();
  await env.DB.prepare(
    `INSERT OR IGNORE INTO newsletter_subscribers (id, email, source)
     VALUES (?, ?, 'website')`
  )
    .bind(id, email)
    .run();

  return json({ ok: true }, 201);
}
