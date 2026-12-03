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

insert or ignore into projects (id, slug, title, client, category, year, summary, image_url, featured, published, sort_order)
values
  ('vot', 'vibe-on-top', 'Vibe On Top', 'VOT', 'E-commerce & brand', 2025,
   'A black-and-gold streetwear storefront, a poster system that behaves like a drop, and a shop built to sell out.',
   '/work/vot-site.jpg', 1, 1, 1),
  ('mess', 'mess', 'Mess', 'Mess', 'Accommodation booking app', 2025,
   'A 37-screen booking journey — from splash to voucher — for finding and reserving stays across Kolkata.',
   '/work/mess-cover.jpg', 0, 1, 2),
  ('urban-culture', 'urban-culture', 'Urban Culture', 'Urban Culture', 'Brand identity & website', 2024,
   'A city-first culture platform rebuilt around a bold editorial grid and a booking flow that actually converts.',
   '/work/urban-culture.jpg', 0, 1, 3),
  ('flamingo', 'the-flamingo', 'The Flamingo', 'The Flamingo', 'Campaign & art direction', 2024,
   'A launch campaign that took a single phrase — pretty in pink — and turned it into posters, motion and a teaser site.',
   '/work/flamingo.jpg', 0, 1, 4),
  ('bold-reports', 'bold-reports', 'Bold Reports', 'Bold Reports', 'Product UI & design system', 2023,
   'Forty screens of analytics UI reduced to a component library your engineers can actually ship.',
   '/work/bold-reports.jpg', 0, 1, 5);
