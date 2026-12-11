-- ============================================================
--  Jodiac · Cloudflare D1 (SQLite) Schema
--  Apply locally:
--    npx wrangler d1 execute jodiac-db --local --file=./d1/schema.sql
--  Apply to production:
--    npx wrangler d1 execute jodiac-db --remote --file=./d1/schema.sql
-- ============================================================

create table if not exists leads (
  id text primary key,
  name text not null,
  email text not null,
  company text,
  project_type text,
  budget integer,
  message text not null,
  source text not null default 'website',
  status text not null default 'new' check (status in ('new', 'contacted', 'won', 'lost')),
  created_at text not null default (datetime('now'))
);

create index if not exists leads_created_at_idx on leads (created_at desc);

-- Sliding-window rate limit log for the public API routes.
-- Holds a hashed IP only; pruned automatically after one day.
create table if not exists request_log (
  id text primary key,
  scope text not null,
  ip_hash text not null,
  created_at text not null default (datetime('now'))
);

create index if not exists request_log_lookup_idx on request_log (ip_hash, scope, created_at desc);

create table if not exists newsletter_subscribers (
  id text primary key,
  email text not null unique,
  source text not null default 'website',
  created_at text not null default (datetime('now'))
);

create table if not exists projects (
  id text primary key,
  slug text not null unique,
  title text not null,
  client text,
  category text not null default 'Website',
  year integer not null,
  summary text,
  image_url text,
  featured integer not null default 0,
  published integer not null default 0,
  sort_order integer not null default 0,
  created_at text not null default (datetime('now'))
);

delete from projects where id in ('urban-culture', 'flamingo', 'bold-reports');

insert into projects (id, slug, title, client, category, year, summary, image_url, featured, published, sort_order)
values
  ('vot', 'vibe-on-top', 'Vibe On Top', 'VOT', 'Ecommerce', 2025,
   'A black-and-gold streetwear storefront, mobile drop experience, and a poster system built to sell out.',
   '/work/vot-phones.webp', 1, 1, 1),
  ('jodiac', 'jodiac', 'Jodiac', 'Jodiac', 'Web Services', 2025,
   'Our studio identity, proposal deck, and web services system.',
   '/work/jodiac-showcase.webp', 0, 1, 2),
  ('grey-to-green', 'grey-to-green', 'Grey to Green', 'Grey to Green', 'Environment', 2023,
   'An environmental restoration platform uniting 295+ global reforestation projects around the trillion-tree mission.',
   '/work/grey-to-green.webp', 0, 1, 3),
  ('dattatreya', 'dattatreya', 'Dattatreya', 'Dattatreya', 'Tech & Business', 2023,
   'A startup-founder and investor community platform connecting 3,000+ early-stage ideas with mentorship and capital.',
   '/work/dattatreya.webp', 0, 1, 4),
  ('mess', 'mess', 'Mess', 'Mess', 'Accommodation App', 2025,
   'A 37-screen booking journey — from splash to voucher — for finding and reserving stays across Kolkata.',
   '/work/mess-cover.webp', 0, 1, 5)
on conflict(id) do update set
  slug = excluded.slug,
  title = excluded.title,
  client = excluded.client,
  category = excluded.category,
  year = excluded.year,
  summary = excluded.summary,
  image_url = excluded.image_url,
  featured = excluded.featured,
  published = excluded.published,
  sort_order = excluded.sort_order;
