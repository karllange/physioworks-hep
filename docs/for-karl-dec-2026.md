# For Karl: December 2026 clinical review branch

From Michael (clinic director, PT). Branch `claude/wizardly-ptolemy-dyx4fx` on `clinicdirector-code/physioworks-hep-mk` ([PR #13](https://github.com/karllange/physioworks-hep/pull/13)), merged with your `main` at `1a48902` (Cloudflare KV codes, Antigravity workflow, GEO metadata). Updated 2026-12-23 for your checklist: access codes now use Cloudflare KV only.

This touches gated files (`index.html`, `patient.html`, `hep-safety.js`, `scripts/`, `tests/`), so it needs your 1-tap per AGENTS.md. The branch name predates the new `antigravity/*` and `feat/*` rule; rename it on your side if you want.

## What is in it

**Exercise library (289 to 647 active exercises)**
- Every exercise has a COMEBACK phase (1 to 7, color coded) with a phase range, set from Dr. Carson's protocols where they use it. Patient-facing K ("Keep it up") follows phase 7 on the patient page only.
- The December 22 staff clinical audit applied: 574 exercises corrected (stages, joint motions, weight-bearing, chain, doses, names, cues, tags), 70 added (hand therapy, OT, work rehab, push-up progression, running), 31 duplicates retired but kept in the file so old links and saved programs still open. Decisions on staff vs AI disagreements are in `docs/audit-decisions-2026-12.md`.
- Exercise types (Passive, Assisted, Active ROM, Stretch, Resistance, Balance, Plyometric and agility, Gait and cardio, Vestibular, Functional) and contraction (isometric, concentric, eccentric).
- Clinician-only precautions on 164 exercises (never on handouts).
- Spanish, Russian, and Ukrainian for all new text (needs a fluent clinician's review).

**Builder**
- Exercises and Protocols tabs; protocols grouped by body part; filters for area, phase (that phase and easier, or only that phase), type, contraction, and more.
- Folding program setup (precautions, patient instructions, phase and goals).
- Plain-language patient goals for every Dr. Carson protocol phase; phase badge and goals follow the phase picker.
- "Flag for review" on every exercise and a Review list (open count, mark done, CSV).

**Patient page**
- COMEBACK card: C-O-M-E-B-A-C-K tracker, the patient's goals to reach the next phase, and "Learn what COMEBACK means".
- Check-off animation, all-done celebration, and day streak (stored on the phone only).

## Safety engine changes (`hep-safety.js`), signed off by Michael (PT)

1. Abduction and adduction restrictions also cover horizontal abduction and adduction, which the audit's corrected tags use (push-ups, pull-aparts). Can only block more.
2. Under a non-weight-bearing order, a weight-bearing open-chain exercise (standing hip or hamstring work with the working leg free) gets a caution, "only if the patient stands on the other leg, with support", instead of a block. 13 exercises.
3. A multi-direction isometric (doorway isometrics) gets a caution naming the direction to skip when a restriction names only some of its directions.

Tests cover all three. `node tests/run.js`: 39/39. `node scripts/check_protocol_conflicts.js`: 0 blocked, 50 caution.

## Your PR #13 checklist

1. **Hosting:** done. `docs/database_plan.md` and this file now describe Cloudflare Pages.
2. **Access codes on Cloudflare KV only:** done. No Supabase save or lookup for codes is left; `scripts/cloud-sync.js` calls `/api/hep`, with this browser's copy first. Three changes to how codes are saved, please review:
   - **Saved on print or Patient view, not on every autosave.** The patient never sees half-finished edits or an exercise the safety check has not cleared, and the free KV plan's daily write limit (about 1,000) is not used up by autosave. The autosave POST in `index.html` is removed.
   - **What is stored is the compact share payload** (`{ "compact": "..." }`), the same scrubbed text the QR code carries, so a code opens exactly like the QR, COMEBACK goals card included. Codes your first version saved (a full program) still open.
   - **Edit token in `functions/api/hep.js`.** Without it, anyone could overwrite a patient's code with different exercises. The first save sends a random token, KV keeps a SHA-256 hash under `token:<code>` (same 180-day TTL), and a later save without the matching token gets 409, which the builder shows as "Code in use elsewhere". Token keys cannot be read through the GET endpoint (it only accepts `PW-` codes). This is your server code, so check it closely. `tests/run.js` runs both functions against an in-memory KV.
3. **Review list and Monday email on Supabase:** unchanged.
4. **Grok for illustrations:** done, as an exception at the top of `AGENTS.md` (Michael agreed): Grok may generate zero-PHI exercise drawings from the repo's prompts, with no repo access, code, branches, or PRs; a person or approved agent reviews and commits each drawing. The rest of your lockout is unchanged. `docs/drawing-brief.md` says the same.

## Other notes

- **Gemini review.** `/home/box/tools/gemini_review.py` was not available in the environment that built this branch, so that step did not run.
- **Supabase `programs` table.** Retired, only test rows. Leave the table and `get_program` in place: the UptimeRobot keep-awake monitor calls `get_program`.

## Test change

`tests/browser.js` ignores a 404 from `/api/hep` on a plain local server, since that endpoint only exists on Cloudflare Pages. `tests/run.js` now waits for async tests (needed for the Cloudflare function tests). Your `main` failed this test the same way (11/13). With the change the suite is 12/13; the remaining failure is the QR test, which cannot load its library in a sandbox without CDN access.

## Outside the repo

- Cloudflare Pages with a KV namespace bound as `HEP_KV` (yours).
- Supabase project `tqxlzokoraybawwkstyy` (free plan): `review_flags` is live. The publishable key in `scripts/cloud-sync.js` is public by design; the table has row level security with no policies and is reached only through functions. An UptimeRobot monitor keeps it awake.
- `docs/weekly-review-email.gs`: a Google Apps Script Michael runs in the clinic Google account to email himself the open review flags every Monday.
