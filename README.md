# Jodiac — design & web studio site

Single-page portfolio and lead-generation site for Jodiac. Black canvas, electric yellow, condensed display type, script logotype, custom lagging cursor, interactive project sliders, and Cloudflare Pages + D1 backend (with an automatic local browser demo DB fallback when running `vite dev`).

## Run locally

```bash
npm install
npm run dev      # http://127.0.0.1:5173 (uses local browser demo DB)
npm run build    # typecheck + production build
```

## Deploy to Cloudflare Pages + D1

See **[cloudflare.md](./cloudflare.md)** for the full step-by-step guide (D1 creation, migrations, local `wrangler pages dev` testing, and Cloudflare Pages deployment).

## Where to edit content

| What | File |
| --- | --- |
| Email, address, social handles | `src/data/site.ts` → `STUDIO` |
| Nav links | `src/data/site.ts` → `NAV_LINKS` |
| Client names | `src/data/site.ts` → `CLIENTS` |
| Projects & case studies | `src/data/site.ts` → `PROJECTS` |
| Services | `src/data/site.ts` → `SERVICES` |
| FAQ | `src/data/site.ts` → `FAQS` |
| Budget range | `src/data/site.ts` → `BUDGET` |
| Colours, type, spacing | `src/styles.css` (`:root`) |
