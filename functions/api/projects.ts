type D1Statement = {
  all: <T = Record<string, unknown>>() => Promise<{ results?: T[] }>;
};

type Env = {
  DB?: {
    prepare: (query: string) => D1Statement;
  };
};

export async function onRequestGet(context: { env: Env }) {
  const { env } = context;
  if (!env.DB) {
    return new Response(JSON.stringify({ projects: [] }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { results } = await env.DB.prepare(
    `SELECT id, slug, title, client, category, year, summary, image_url, featured, published, sort_order, created_at
     FROM projects
     WHERE published = 1
     ORDER BY sort_order ASC`
  ).all();

  return new Response(JSON.stringify({ projects: results ?? [] }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
