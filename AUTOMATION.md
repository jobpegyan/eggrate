# Egg rate automation — setup checklist

The pipeline: GitHub Actions (every 2 hours, 05:30–20:30 IST) and a daily
Vercel cron backup (09:30 IST) call `GET /api/cron/update-rates` on
www.egg-rate.today. That fetches the official NECC monthly sheet, backfills
every day of the month up to today, syncs main-city rates to sub-cities for
today and yesterday, and only then carries forward any still-missing city
(marked unverified). Failures return HTTP 500 and turn the workflow red.

## One-time steps after applying this patch

1. **Rotate the Supabase service role key** (Supabase dashboard → Settings →
   API). The old key was committed in `.env` in this public repo, so treat it
   as compromised. Deleting the file is not enough.
2. Remove `.env` from git and purge it from history, e.g.
   `git rm --cached .env` then rewrite history with `git filter-repo`
   (or accept history exposure once the key is rotated). `.gitignore` now
   blocks `.env*` except `.env.example`.
3. Set environment variables in **Vercel**: `SUPABASE_URL`,
   `SUPABASE_SERVICE_ROLE_KEY` (new key), `SUPABASE_PUBLISHABLE_KEY`,
   `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, and `CRON_SECRET`
   (any long random string).
4. Add the same `CRON_SECRET` as a **GitHub Actions secret**
   (repo → Settings → Secrets and variables → Actions).
5. Re-enable the workflow: repo → Actions → "Automatic Daily Egg Rate Sync"
   → Enable workflow. GitHub disables scheduled workflows in public repos
   after 60 days without repository activity, so also set up a free external
   cron (e.g. cron-job.org) hitting
   `https://www.egg-rate.today/api/cron/update-rates` with header
   `Authorization: Bearer <CRON_SECRET>` every 2 hours as a backup trigger.
6. Push, wait for the Vercel deploy, then trigger the workflow manually once
   (Actions → Run workflow). The first run backfills the current month from
   NECC, which fixes the wrong "yesterday / change" values.
7. Verify: the workflow log shows `"success":true` with real counts, and the
   homepage Delhi/Mumbai/Kolkata rates match https://www.e2necc.com/home/eggprice
   for today and yesterday.

## Notes

- Vercel cron is daily (`0 4 * * *` UTC) so it also works on the Hobby plan;
  the 2-hourly GitHub/external trigger does the frequent updates.
- If `CRON_SECRET` is not set, cron endpoints stay open (old behaviour).
  Set it in both Vercel and GitHub to lock them.
- Carried-forward rates are `is_verified: false` with a note saying which
  date they came from; fresh NECC data overwrites them on the next run.
