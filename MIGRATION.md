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
   npx netlify link --id 757a276c-4581-4c3a-ac89-aaf761477ee7
   npx netlify init   # requires an interactive terminal: authorize GitHub and pick nathantaylormarriott/wlcsite
   ```

   **Note:** `wlcsite` is already connected to another Netlify site (`dreamy-lebkuchen-cf1d49`). Netlify allows multiple sites on one repo; each push can trigger both builds unless you disconnect the old site later. `updateSite` via API with the GitHub `installation_id` returned **422** in automation; use **Project configuration → Build & deploy → Link repository** for `women-leading-change-platform` if `netlify init` cannot be run interactively.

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

### Preferred: HTTP import API (Replit agent)

> **TEMPORARY** — `server/migration-import.ts` and routes under `/api/admin/migration-import` exist only on the migration branch. **Remove and revert after import**; do not merge to `main` without deleting this code.

1. In Netlify (**Project `women-leading-change-platform` → Environment variables**), set **`IMPORT_TOKEN`** (secret, production context). Do not commit it. While unset, the endpoint returns **404**.

2. Base URL: `https://women-leading-change-platform.netlify.app`

3. Auth on every request: `Authorization: Bearer <IMPORT_TOKEN>`

4. **Limits:** max **50 rows** per `POST`; keep total JSON body under **~4.5 MB** (Netlify function request cap).

5. **GET** `/api/admin/migration-import` — row `count` and `maxId` per table.

6. **POST** `/api/admin/migration-import` with body  
   `{"table":"users|module_submissions|participant_feedback|facilitator_feedback_forms|facilitator_module_completions","rows":[{...}],"final":false}`  
   Column names on each row must match production Postgres (`snake_case`: e.g. `user_id`, `leadership_growth`, `created_at`). JSONB fields are JSON objects/arrays; passwords copied as strings. Inserts use `ON CONFLICT (id) DO NOTHING` inside a transaction (retries are safe). Suggested order: `users` → `module_submissions` → `participant_feedback` → `facilitator_module_completions` → `facilitator_feedback_forms`.

7. **POST** `{"action":"reset-sequences"}` — runs `setval` on all five tables.

8. Replit agent: read `DATABASE_URL`, `SELECT` each table in batches, map columns to JSON, and `POST` to the Netlify URL. Example status check:

   ```bash
   curl -sS -H "Authorization: Bearer $IMPORT_TOKEN" \
     "https://women-leading-change-platform.netlify.app/api/admin/migration-import"
   ```

### Alternative: `pg_dump` pipe (needs Netlify write URL)

1. In Replit, copy **`DATABASE_URL`** for the live Postgres instance.

2. After the first Netlify deploy (so the database exists), get credentials:

   ```bash
   npx netlify link --id 757a276c-4581-4c3a-ac89-aaf761477ee7
   npx netlify database status --branch production --show-credentials
   ```

3. **Target URL (write access):** The Netlify CLI/API only exposes **read-only** connection strings to automation. For the one-time import, copy the **production write** connection string from the Netlify UI: **Project `women-leading-change-platform` → Storage → Database → production branch → Connection string** (never commit this value).

4. **Pipe (run on a host that can reach both databases):**

   ```bash
   export SOURCE_DATABASE_URL='postgresql://...from Replit Secrets / Women Leading Change MAIN...'
   export TARGET_DATABASE_URL='postgresql://...write URL from Netlify Database UI...'

   pg_dump -Fc --data-only "$SOURCE_DATABASE_URL" | pg_restore --no-owner --no-acl --dbname="$TARGET_DATABASE_URL"
   ```

   **Credentials Replit's agent needs:** `SOURCE_DATABASE_URL` (Replit production Postgres, already on the Replit app). `TARGET_DATABASE_URL` (Netlify production **write** string from the dashboard step above, pasted into the Replit session as a secret, not into git).

5. Reset sequences (same shell, still using write `TARGET_DATABASE_URL`, or use HTTP `{"action":"reset-sequences"}`):

   ```bash
   psql "$TARGET_DATABASE_URL" -v ON_ERROR_STOP=1 -c "
   SELECT setval(pg_get_serial_sequence('users', 'id'), COALESCE((SELECT MAX(id) FROM users), 1));
   SELECT setval(pg_get_serial_sequence('module_submissions', 'id'), COALESCE((SELECT MAX(id) FROM module_submissions), 1));
   SELECT setval(pg_get_serial_sequence('participant_feedback', 'id'), COALESCE((SELECT MAX(id) FROM participant_feedback), 1));
   SELECT setval(pg_get_serial_sequence('facilitator_feedback_forms', 'id'), COALESCE((SELECT MAX(id) FROM facilitator_feedback_forms), 1));
   SELECT setval(pg_get_serial_sequence('facilitator_module_completions', 'id'), COALESCE((SELECT MAX(id) FROM facilitator_module_completions), 1));
   "
   ```

6. Verify counts (read-only CLI is enough):

   ```bash
   npx netlify link --id 757a276c-4581-4c3a-ac89-aaf761477ee7
   npx netlify database status --branch production --json
   npx netlify database connect --query "
   SELECT 'users' AS t, COUNT(*)::int AS c FROM users
   UNION ALL SELECT 'module_submissions', COUNT(*)::int FROM module_submissions
   UNION ALL SELECT 'participant_feedback', COUNT(*)::int FROM participant_feedback
   UNION ALL SELECT 'facilitator_feedback_forms', COUNT(*)::int FROM facilitator_feedback_forms
   UNION ALL SELECT 'facilitator_module_completions', COUNT(*)::int FROM facilitator_module_completions;
   " --json
   ```

   Expected: `users` 21, `module_submissions` 300, `participant_feedback` 274, `facilitator_feedback_forms` 0, `facilitator_module_completions` 20.

7. Test participant login on https://women-leading-change-platform.netlify.app with a known account (passwords remain valid; bcrypt hashes are supported).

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