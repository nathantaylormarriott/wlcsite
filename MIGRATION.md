# Migration Guide: Replit → GitHub + Netlify + Supabase

This guide walks through moving the Saathi House app from Replit to GitHub + Netlify + Supabase. All existing data is preserved. Follow these steps in order.

---

## What you need before starting

- GitHub account (already set up)
- Supabase account — sign up free at https://supabase.com
- Netlify account — sign up free at https://netlify.com
- The `database-export.sql` file from this project (already generated — keep it safe, delete after importing)

---

## Step 1: Push the code to GitHub

1. In Replit, click the **Git** icon in the left sidebar (or go to Tools → Git)
2. Click **Connect to GitHub**
3. Create a new repository (e.g. `saathi-house-wlc`)
4. Push the code — make sure `database-export.sql` is **not** included (it is in `.gitignore`)

---

## Step 2: Set up Supabase (your new database)

1. Go to https://supabase.com and sign in
2. Click **New project** — give it a name like `saathi-house-wlc`
3. Choose a region close to your users (e.g. London/Europe)
4. Set a strong database password and save it somewhere safe
5. Wait for the project to be ready (takes ~2 minutes)

### Import your existing data

6. In Supabase, go to **SQL Editor** (left sidebar)
7. Click **New query**
8. Open the `database-export.sql` file from this project in a text editor
9. Copy the entire contents and paste it into the SQL Editor
10. Click **Run** — this creates all the tables and imports all your data

### Verify the import

11. Go to **Table Editor** in Supabase
12. You should see: `users`, `module_submissions`, `facilitator_module_completions`, `facilitator_feedback_forms`, `participant_feedback`
13. Click each table and confirm your data rows are there

### Get your database connection string

14. Go to **Project Settings → Database**
15. Scroll down to **Connection string** → select **URI** tab
16. Copy the connection string — it looks like:
    `postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres`
17. Replace `[YOUR-PASSWORD]` with the password you set in step 4

---

## Step 3: Set up Netlify

1. Go to https://netlify.com and sign in
2. Click **Add new site → Import an existing project**
3. Choose **GitHub** and authorise Netlify to access your repositories
4. Select your `saathi-house-wlc` repository

### Build settings (should auto-detect from `netlify.toml`)

- Build command: `npm run build`
- Publish directory: `dist/public`
- Functions directory: `netlify/functions`

5. Click **Deploy site** — the first deploy will fail because the database URL isn't set yet. That's fine.

### Add environment variables

6. Go to **Site configuration → Environment variables**
7. Add this variable:

| Key | Value |
|-----|-------|
| `DATABASE_URL` | Your Supabase connection string from Step 2 |

8. Go to **Deploys** and click **Trigger deploy → Deploy site**
9. Wait for the build to complete (usually 2–3 minutes)

---

## Step 4: Test the live site

Once deployed, Netlify gives you a URL like `https://your-site-name.netlify.app`.

Test these things:
- [ ] Home page loads
- [ ] Participant login works (try an existing user)
- [ ] Facilitator login works
- [ ] Admin login works
- [ ] Participant can view their modules and submissions
- [ ] Facilitator can view participants and feedback
- [ ] New submissions save correctly

---

## Step 5: Clean up

Once you have confirmed everything works on Netlify:

1. **Delete `database-export.sql`** from your local machine — it contains sensitive data
2. The file is already excluded from git via `.gitignore`, so it won't be committed
3. You can keep Replit running in parallel for a while as a backup, then stop it when confident

---

## Using Cursor for future development

Once the code is on GitHub:

1. Open Cursor
2. Clone your GitHub repository: `git clone https://github.com/your-username/saathi-house-wlc`
3. Create a `.env` file in the project root (this is gitignored):
   ```
   DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
   ```
4. Run `npm install` then `npm run dev` to start the development server locally
5. Changes pushed to GitHub will automatically redeploy on Netlify

---

## Troubleshooting

**Netlify build fails with "Cannot find module"**
- Check that `DATABASE_URL` is set in Netlify environment variables
- Redeploy after adding it

**Login doesn't work after migration**
- Verify the data import in Supabase's Table Editor — check the `users` table has rows
- Check Netlify's function logs: Site → Functions → api → View logs

**Data is missing**
- Re-run the SQL import in Supabase's SQL Editor
- Check for any error messages when running the SQL

**Local dev with Cursor isn't connecting to the database**
- Confirm `.env` file exists in the project root with the correct `DATABASE_URL`
- Make sure `npm run dev` is run from the project root
