# Database and hosting plan

Updated 2026-12-23. Karl moved hep.physioworks.clinic from GitHub Pages to **Cloudflare Pages** on 2026-12-22. The earlier options in this file (Netlify, or staying on GitHub Pages with Supabase for codes) are no longer the plan.

## What lives where

| What | Where | Why |
| --- | --- | --- |
| The site (`index.html`, `patient.html`, `exercises.json`, drawings) | Cloudflare Pages, built from `main` | Karl's choice. Also runs the small server functions in `functions/`. |
| Patient access codes (PW-XXXXXX) | Cloudflare KV, through `/api/hep` (`functions/api/hep.js`, `functions/api/hep/[code].js`) | Never pauses when idle, codes expire on their own after 180 days, no database key in the browser. |
| Review list (Flag for review) | Supabase table `review_flags` (`docs/supabase_review_flags.sql`) | Already built and live. Can move to Cloudflare later if the free-plan pause becomes a problem. |
| Weekly review email | Google Apps Script in the clinic Google account (`docs/weekly-review-email.gs`) | Reads the review list from Supabase every Monday. |

Do you need online codes at all? Only for typing an access code on a phone that never opened the QR code or link. The QR code and share link already carry the whole program.

## Access codes (Cloudflare KV)

- **When a code is saved.** When the clinician prints the handout or opens Patient view, after the safety check. Editing in the builder (autosave) stays in that browser only, so a patient never sees half-finished changes, and the free plan's daily write limit is not used up by autosave.
- **What is saved.** The compact share payload, the same scrubbed text the QR code and share link carry (exercise ids, doses, edited instructions, phase, goals, scrubbed notes). No patient fields.
- **Who can change a code.** The first computer to save a code sends a random edit token; Cloudflare keeps only a hash of it. Later saves must send the same token. Another computer that opens the code sees "Code in use elsewhere" when it shares; tap Generate New Code there.
- **Expiry.** Codes and their edit tokens expire 180 days after the last save.
- **Older codes.** Codes saved by the first version of Karl's endpoint (a full program, saved on every autosave) still open on the patient page and in the builder's Open box.
- **Setup on Cloudflare.** The Pages project needs a KV namespace bound as `HEP_KV` (Karl has done this). No secret keys are involved.
- **Local testing.** The code lookup is off on localhost unless `localStorage.PW_CLOUD_DEV = "1"`, so tests never write live data. `/api/hep` only exists on Cloudflare; a plain local server returns 404 for it.

## Review list (Supabase)

- Project `tqxlzokoraybawwkstyy`. The URL and publishable key in `scripts/cloud-sync.js` are meant to be public: the table has row level security on with no policies, so the browser can only call the three review list functions.
- `docs/supabase_review_flags.sql` creates the table and functions. It has been run.
- Notes are about exercises, never patients. The builder strips identifiers before saving.

### Keeping the free project awake

Free Supabase projects pause after about a week with no activity. An UptimeRobot monitor calls this address once a day (it runs one small lookup and returns `null`):

```
https://tqxlzokoraybawwkstyy.supabase.co/rest/v1/rpc/get_program?p_code=PW-KEEPAL&apikey=sb_publishable_DrAYfDoW8mop-G8Mzgs51w_QBE9wjjc
```

`get_program` is left over from when codes lived in Supabase. Keep that function in the database so the monitor keeps working. Supabase does not promise that pings count as activity, so check now and then that the project is not paused. The paid plan never pauses.

### Retired: the `programs` table

Access codes no longer use Supabase. The `programs` table (`docs/supabase_setup.sql`) only holds test rows. It can be emptied with `delete from public.programs;`. Leave the table and `get_program` in place for the keep-awake monitor.

## Weekly review email

`docs/weekly-review-email.gs` runs in the clinic's Google account. Every Monday morning it emails clinic.director@physioworks.clinic the open review flags (new ones listed) and a link to the table. Setup steps are at the top of the file.

## Zero PHI

Neither Cloudflare KV nor the Supabase free plan comes with a BAA, so neither may ever hold patient names, dates of birth, or anything identifying. The scrubber catches common patterns in free text, but clinicians still need to keep names out of notes. Moving to any `@physioworks.clinic` BAA endpoint triggers the PHI lockout gate in `AGENTS.md`.
