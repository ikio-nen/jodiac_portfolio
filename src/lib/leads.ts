export type LeadInput = {
  name: string;
  email: string;
  projectType: string;
  budget: number;
  message: string;
};

export type StoredLead = LeadInput & {
  id: string;
  source: string;
  status: "new" | "contacted" | "won" | "lost";
  createdAt: string;
};

export type ProjectRow = {
  id: string;
  slug: string;
  title: string;
  client: string | null;
  category: string;
  year: number;
  summary: string | null;
  image_url: string | null;
  featured: boolean;
  published: boolean;
  sort_order: number;
  created_at: string;
};

export type Result =
  | { ok: true; mode: "d1" | "demo" }
  | { ok: false; error: string };

const DEMO_LEADS_KEY = "jodiac_demo_leads";
const DEMO_NEWSLETTER_KEY = "jodiac_demo_newsletter";

function readDemoList<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function writeDemoList<T>(key: string, items: T[]): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore storage quota / private-mode errors in demo mode.
  }
}

function saveLeadDemo(input: LeadInput): Result {
  const existing = readDemoList<StoredLead>(DEMO_LEADS_KEY);
  const record: StoredLead = {
    id: typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : String(Date.now()),
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    projectType: input.projectType,
    budget: input.budget,
    message: input.message.trim(),
    source: "website-demo",
    status: "new",
    createdAt: new Date().toISOString(),
  };
  writeDemoList(DEMO_LEADS_KEY, [record, ...existing]);
  return { ok: true, mode: "demo" };
}

function saveNewsletterDemo(email: string): Result {
  const clean = email.trim().toLowerCase();
  const existing = readDemoList<{ email: string; createdAt: string }>(DEMO_NEWSLETTER_KEY);
  if (!existing.some((item) => item.email === clean)) {
    writeDemoList(DEMO_NEWSLETTER_KEY, [
      { email: clean, createdAt: new Date().toISOString() },
      ...existing,
    ]);
  }
  return { ok: true, mode: "demo" };
}

/**
 * Submits an enquiry to `/api/leads` (Cloudflare Pages Functions + D1).
 * When running locally with plain `vite dev` (no Pages Functions), falls back
 * to the browser's demo local DB in `localStorage`.
 */
export async function submitLead(input: LeadInput, honeypot = ""): Promise<Result> {
  try {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: input.name.trim(),
        email: input.email.trim().toLowerCase(),
        projectType: input.projectType,
        budget: input.budget,
        message: input.message.trim(),
        // Hidden field: humans never fill it, bots usually do.
        company: honeypot,
      }),
    });

    if (res.status === 404 || res.status === 405) {
      return saveLeadDemo(input);
    }

    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (!res.ok || data.ok === false) {
      return { ok: false, error: data.error || "Could not save enquiry." };
    }
    return { ok: true, mode: "d1" };
  } catch {
    return saveLeadDemo(input);
  }
}

/**
 * Subscribes an email to `/api/newsletter` (Cloudflare Pages Functions + D1),
 * falling back to the demo local DB when running without Pages Functions.
 */
export async function subscribeToNewsletter(email: string, honeypot = ""): Promise<Result> {
  try {
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim().toLowerCase(), company: honeypot }),
    });

    if (res.status === 404 || res.status === 405) {
      return saveNewsletterDemo(email);
    }

    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (!res.ok || data.ok === false) {
      return { ok: false, error: data.error || "Could not subscribe." };
    }
    return { ok: true, mode: "d1" };
  } catch {
    return saveNewsletterDemo(email);
  }
}

/** Reads published projects from `/api/projects` (D1) when available. */
export async function getPublishedProjects(): Promise<ProjectRow[]> {
  try {
    const res = await fetch("/api/projects");
    if (!res.ok) return [];
    const data = (await res.json().catch(() => ({}))) as { projects?: ProjectRow[] };
    return Array.isArray(data.projects) ? data.projects : [];
  } catch {
    return [];
  }
}
