# Migration: Replit → GitHub + Netlify + Netlify Database

This guide moves Women Leading Change from Replit to Netlify hosting with **Netlify Database** (managed Postgres). **Do not** commit database dumps or spreadsheets to git.

---

## Prerequisites

- GitHub repo: `nathantaylormarriott/wlcsite`
- Netlify team: `nathantaylormarriott` (Pro)
- Netlify CLI 26+ (`npx netlify-cli`)
- `pg_dump` / `pg_restore` (PostgreSQL client tools) for the one-time data copy

---

## 1. Netlify site and Git CD

1. Create a **new** site (do not reuse Stanchion Press or taylor-marriott.com):

   ```bash
   npx netlify sites:create --name women-leading-change-platform --account-slug nathantaylormarriott
   ```

2. Link the repo and enable continuous deployment:

   ```bash
   npx netlify link --id <SITE_ID>
   npx netlify init   # connect GitHub → wlcsite, build from netlify.toml
   ```

3. Build settings come from `netlify.toml` (`npm run build`, publish `dist/public`, functions `netlify/functions`).

4. Installing `@netlify/database` in `package.json` triggers database provisioning on deploy. Migrations in `netlify/database/migrations/` apply automatically.

---

## 2. Environment variables (Netlify UI or CLI)

| Key | Purpose |
|-----|---------|
| `NODE_ENV` | `production` (usually set by Netlify) |
| `INTEREST_REGISTRATION_CLOSING_DATE` | Optional `YYYY-MM-DD`; omit to keep the form open |
| `SESSION_SECRET` | Optional future use if server sessions are enabled |

`NETLIFY_DB_URL` is injected automatically when Netlify Database is enabled. For local dev, use `DATABASE_URL` pointing at a dev database.

---

## 3. One-time production data import (Replit → Netlify Database)

**Source of truth:** Replit app `Women Leading Change MAIN` (not any export file in this repo; July exports are stale).

Expected row counts after import:

| Table | Rows |
|-------|------|
| users | 21 |
| module_submissions | 300 |
| participant_feedback | 274 |
| facilitator_feedback_forms | 0 |
| facilitator_module_completions | 20 |

### Steps (run on a secure machine; do not save dumps in git)

1. In Replit (or from a secret only Nathan can view), copy **`DATABASE_URL`** for the live Postgres instance.

2. After the first Netlify deploy (so the database exists), get the **production** branch connection string:

   ```bash
   npx netlify link --id <SITE_ID>
   npx netlify database status --branch production --show-credentials
   ```

3. Pipe data only (schema already exists from migrations):

   ```bash
   export SOURCE_DATABASE_URL='postgresql://...replit...'
   export TARGET_DATABASE_URL='postgresql://...netlify production...'

   pg_dump -Fc --data-only "$SOURCE_DATABASE_URL" | pg_restore --no-owner --no-acl --dbname="$TARGET_DATABASE_URL"
   ```

4. Reset sequences so new rows do not collide with imported ids:

   ```bash
   npx netlify database connect --branch production --query "
   SELECT setval(pg_get_serial_sequence('users', 'id'), COALESCE((SELECT MAX(id) FROM users), 1));
   SELECT setval(pg_get_serial_sequence('module_submissions', 'id'), COALESCE((SELECT MAX(id) FROM module_submissions), 1));
   SELECT setval(pg_get_serial_sequence('participant_feedback', 'id'), COALESCE((SELECT MAX(id) FROM participant_feedback), 1));
   SELECT setval(pg_get_serial_sequence('facilitator_feedback_forms', 'id'), COALESCE((SELECT MAX(id) FROM facilitator_feedback_forms), 1));
   SELECT setval(pg_get_serial_sequence('facilitator_module_completions', 'id'), COALESCE((SELECT MAX(id) FROM facilitator_module_completions), 1));
   "
   ```

5. Verify counts:

   ```bash
   npx netlify database connect --branch production --query "
   SELECT 'users' AS t, COUNT(*) FROM users
   UNION ALL SELECT 'module_submissions', COUNT(*) FROM module_submissions
   UNION ALL SELECT 'participant_feedback', COUNT(*) FROM participant_feedback
   UNION ALL SELECT 'facilitator_feedback_forms', COUNT(*) FROM facilitator_feedback_forms
   UNION ALL SELECT 'facilitator_module_completions', COUNT(*) FROM facilitator_module_completions;
   " --json
   ```

6. Test participant login on the **deploy preview** URL with a known account (passwords remain valid; bcrypt hashes are supported).

---

## 4. Replit branch `replit-live`

When `replit-live` is pushed, merge it into `main` and reconcile campaign assets and routes so nothing on the live site is lost. Until then, compare pages against https://www.womenleadingchange.co.uk manually.

---

## 5. DNS cutover (later)

Do **not** change GoDaddy until the Netlify preview is verified. Then add the custom domain in Netlify (Domain management) and follow Netlify DNS instructions for apex + www. See the migration report for the exact `netlify` custom-domain command output.

---

## 6. Local development

```bash
cp .env.example .env   # DATABASE_URL=...
npm install
npm run dev
```

Use `npx netlify dev` to emulate Netlify locally once linked.

---

## 7. Removed sensitive files

Plain-text password CSVs, SQL/xlsx exports, and campaign zip exports were removed from the working tree. They may still exist in **git history**; rewriting history requires an explicit owner decision.