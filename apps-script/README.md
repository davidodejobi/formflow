# Google Sheet + Apps Script setup

Do this once. Takes about 10 minutes.

## 1. Create the Google Sheet

1. Go to <https://sheets.new> and name it `RCCG Wisdom Seed Parish — Worker Placement`.
2. Copy this header row into row 1 (paste into A1 — Sheets will split on tabs into 26 columns):

```
timestamp	full_name	phone	cur_evangelism	cur_follow_up	cur_prayer	cur_choir	cur_drama	cur_welfare	cur_sanctuary	cur_sunday_school	cur_house_fellowship	cur_admin	cur_holy_police	cur_ushering	cur_protocol	cur_sound	cur_media	cur_junior_church	cur_accounts	cur_maintenance	cur_none	choice_1	choice_2	choice_3	schema_version
```

3. Bold row 1 and freeze it: **View → Freeze → 1 row**.

## 2. Add the Apps Script

1. In the sheet: **Extensions → Apps Script**.
2. Replace the default `Code.gs` boilerplate with the contents of `apps-script/Code.gs` from this repo.
3. Save (⌘/Ctrl + S). Name the project `serve-form-intake`.

## 3. Deploy as Web App

1. Click **Deploy → New deployment**.
2. Click the gear icon → **Web app**.
3. Settings:
   - **Description:** `serve form intake v1`
   - **Execute as:** `Me (your account)`
   - **Who has access:** `Anyone`
4. Click **Deploy**. Authorize when prompted (Google will show an "unverified app" warning — click **Advanced → Go to serve-form-intake (unsafe) → Allow**. This is your own script writing to your own sheet; the warning is standard for personal Apps Scripts.)
5. Copy the **Web app URL**. It looks like `https://script.google.com/macros/s/AKfyc.../exec`.

## 4. Test it

In a browser, paste the Web app URL and hit enter. You should see:

```json
{ "ok": true, "service": "serve-form-intake" }
```

If you see Google's permission screen instead, the deployment isn't set to "Anyone" — go back to step 3.

## 5. Wire it into the frontend

In the `serve` repo, edit `.env`:

```
PUBLIC_APPS_SCRIPT_URL=<paste the Web app URL here>
```

Restart `pnpm dev` so the new env var is picked up. On Vercel, set the same variable under **Project Settings → Environment Variables**, then redeploy.

## When you change the schema

**Adding a new department:**

1. Edit `src/lib/departments.json`.
2. In the Google Sheet, add a new column with header `cur_<newid>` (matching the id in JSON).
3. Redeploy the frontend (Vercel auto-deploys on push to `main`).

The Apps Script does **not** need any change — it reads the sheet's header row each request.

**Renaming a column:** also update the corresponding key in `src/lib/submit.ts` (the `buildRow` function), or that column will stay blank.
