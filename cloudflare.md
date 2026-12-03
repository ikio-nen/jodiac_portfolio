# Jodiac — Cloudflare Pages + D1 Deployment Guide

This guide covers running Jodiac locally (with demo local DB or local D1) and deploying it to **Cloudflare Pages** with a **Cloudflare D1** SQLite database (matching the `Merlin_pvt` setup).

---

## 1. Prerequisites

- **Node.js 18+** (or 20+/22+)
- **Cloudflare account** (free tier works for Pages + D1)
- **Wrangler CLI** (used via `npx wrangler` — no global install required)

Install dependencies first:

```powershell
cd "E:\paidx agent fold\jodiac_portfolio"
npm install
```

---

## 2. Local Development (Demo Local DB vs Local D1)

### Option A: Fast UI Dev (`vite dev` + Demo Local DB)
```powershell
npm run dev
```
- Opens `http://127.0.0.1:5173` (and `/lab`).
- Form enquiries (`Book a Gig`) and newsletter sign-ups automatically fall back to the browser's `localStorage` (`jodiac_demo_leads`, `jodiac_demo_newsletter`), so everything works offline with zero setup.

### Option B: Full Cloudflare Pages + Local D1
1. Build the production bundle:
   ```powershell
   npm run build
   ```
2. Apply the D1 schema to your **local** Wrangler D1 emulator:
   ```powershell
   npx wrangler d1 execute jodiac-db --local --file=./d1/schema.sql
   ```
3. Run Pages + Functions + D1 locally:
   ```powershell
   npx wrangler pages dev dist --d1 DB=jodiac-db
   ```
   (Or `npm run cf:dev`.)

---

## 3. Create & Bind the Cloudflare D1 Database

### Step 1: Log in to Cloudflare
```powershell
npx wrangler login
```

### Step 2: Create the D1 Database
```powershell
npx wrangler d1 create jodiac-db
```

Wrangler prints a block like:
```jsonc
{
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "jodiac-db",
      "database_id": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
    }
  ]
}
```

### Step 3: Update `wrangler.jsonc`
Open `wrangler.jsonc` and replace `REPLACE_WITH_YOUR_D1_DATABASE_ID` with the `database_id` printed above:

```jsonc
{
  "$schema": "https://raw.githubusercontent.com/cloudflare/workers-sdk/main/packages/wrangler/config-schema.json",
  "name": "jodiac",
  "compatibility_date": "2025-09-01",
  "pages_build_output_dir": "./dist",
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "jodiac-db",
      "database_id": "YOUR_ACTUAL_DATABASE_ID"
    }
  ]
}
```

### Step 4: Apply the Schema to Remote Production D1
```powershell
npx wrangler d1 execute jodiac-db --remote --file=./d1/schema.sql
```

### Step 5: Verify Tables in Remote D1
```powershell
npx wrangler d1 execute jodiac-db --remote --command="SELECT name FROM sqlite_master WHERE type='table' ORDER BY name;"
```

You should see:
- `leads`
- `newsletter_subscribers`
- `projects`

---

## 4. Deploy to Cloudflare Pages

### Option A: Direct CLI Deploy (Fastest)
```powershell
npm run build
npx wrangler pages deploy dist --project-name jodiac
```
- When prompted to create the Pages project, press **Enter** (`Yes`).
- Your site will be live at `https://jodiac.pages.dev`.
- Cloudflare Pages automatically picks up `functions/api/leads.ts`, `functions/api/newsletter.ts`, and `functions/api/projects.ts` and binds `DB` from `wrangler.jsonc`.

### Option B: Automatic GitHub Deploys (Recommended for Teams)
1. Push this folder to GitHub:
   ```powershell
   cd "E:\paidx agent fold\jodiac_portfolio"
   git init
   git add .
   git commit -m "Initial Jodiac portfolio with Cloudflare Pages + D1"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Select your repository and configure:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. After the first deploy, go to **Project Settings → Bindings → Add → D1 database**:
   - **Variable name**: `DB`
   - **D1 database**: `jodiac-db`
5. Trigger a redeploy (or push a commit) so the `DB` binding is active on production.

---

## 5. Useful D1 Commands After Launch

View latest enquiries:
```powershell
npx wrangler d1 execute jodiac-db --remote --command="SELECT name, email, project_type, budget, status, created_at FROM leads ORDER BY created_at DESC LIMIT 20;"
```

View newsletter subscribers:
```powershell
npx wrangler d1 execute jodiac-db --remote --command="SELECT email, created_at FROM newsletter_subscribers ORDER BY created_at DESC LIMIT 50;"
```
