# AI handoff clipboard — PhysioWorks HEP Engine
- **Last Updated:** 2026-12-30 PST
- **Canonical Paths:** Dell Windows `C:\Development\physioworks-hep` (PowerShell) | Mac Mini `~/Development/physioworks-hep` (zsh; current local checkout also verified at `~/Projects/physioworks-hep`) — Strict OneDrive Ban; `PHI_Vault` isolated outside repos.
- **Production Base (`main`):** `75b1d69a` (`75b1d69a1a8e2b862220ec6f7c91354dac5d4736`, PR #15 merged 2026-12-27; live on **Cloudflare Pages** at `https://hep.physioworks.clinic/`, migrated from GitHub Pages on 2026-12-22 per `docs/database_plan.md`)
- **Active Branch:** `docs/sync-ai-handoff-2026-12-30` (docs-only `AI_HANDOFF.md` sync PR off `main` `75b1d69a`; no open feature/code PRs on `karllange/physioworks-hep`.)
- **Working Tree:** Local Mac Mini checkout (`~/Projects/physioworks-hep`) synced on `docs/sync-ai-handoff-2026-12-30`; return to `main` with `git pull --ff-only` after merge.
- **Fork branch (2026-12-14):** `claude/wizardly-ptolemy-dyx4fx` on `clinicdirector-code/physioworks-hep-mk` — **merged into `karllange/physioworks-hep` `main` via PR #13 (`4b487175`, 2026-12-23).**

Shared state for every agent in `AGENTS.md`. Newest entry first in each section. Never paste PHI, secrets, or personal information; if any shows up, record only its location.

## Recent Git Commits (Last 3 on `main`)
1. `75b1d69a` | 2026-12-27 | karllange — `Merge pull request #15 from karllange/cursor/all-388-exercise-drawings` (647/647 illustrations complete + 168px QR fix)
2. `27b8c924` | 2026-12-27 | Karl Lange — `fix(print): restore 168px QR code with 4px quiet zone`
3. `efa1945a` | 2026-12-23 | Karl Lange — `Add all 388 missing and redrawn exercise illustrations (647/647 complete)`

*(Earlier key merges: PR #13 `4b487175` on 2026-12-23 [December 2026 clinical review, KV-only codes, review list, Grok drawings-only exception]; PR #12 head `fed32652` on 2026-12-18 [Cloudflare KV endpoints]; PR #11 head `ba2b7228` on 2026-12-17 [Antigravity workflow, Grok lockout, GEO metadata]; Draft PR #14 closed/superseded by PR #15.)*

## Current Project Status
- **Production Branch (`main`, `75b1d69a`):** Live on **Cloudflare Pages** at `https://hep.physioworks.clinic/` (migrated from GitHub Pages on 2026-12-22). Includes **647 active illustrated exercises** (`exercises.json`, **0 missing illustrations**, **31 retired duplicates** kept for ID lookup/remapping), **89 protocol phases** (`protocols.json`, **0 blocked, 50 caution**), clinical safety & contraindication engine (`hep-safety.js`, **39/39** unit/engine tests passing in `tests/run.js`), **168px printed QR code with 4px quiet zone** (`27b8c924`), Cloudflare KV cross-device access codes (`functions/api/hep.js`, `functions/api/hep/[code].js`, `HEP_KV`, 180-day TTL, SHA-256 edit-token lock), Supabase `review_flags` table + weekly Apps Script email (`docs/weekly-review-email.gs`), PhysioWorks brand pass (`styles/tailwind.css` via `npm run build:css`, `styles/brand.css`), clinician passcode gate (`PW2026`), patient daily Done persistence, Spanish/Russian/Ukrainian packs (`i18n/`), and Agentic Web / GEO-First metadata (`JSON-LD`, canonical/meta tags, `llms.txt`, `robots.txt`).
- **PR State:** All PRs #6–#13 and #15 are merged (`0` open PRs prior to this docs sync PR; Draft PR #14 closed/superseded by #15). A follow-up **77-drawing polish pass** noted in PR #15 remains pending locally.
- **Grok Policy:** Ecosystem-wide Grok/xAI lockout remains enforced for repo access, code, branches, and PRs; **zero-PHI exercise line drawings only** permitted per `AGENTS.md` / `docs/drawing-brief.md` (PR #13, `c403639c`).

## Completed Today

### 2026-12-30 (AI_HANDOFF.md sync against `main` `75b1d69a`)
- **Refreshed stale clipboard:** Earlier header, commits, status, and Pending Tasks were frozen at `2026-12-23` / `main` `6358215` (289 exercises, open `antigravity/protocol-geo-standardization` and PR #7–#10/#13 items, GitHub Pages hosting). Updated to match verified GitHub & Mac Mini state (`main` `75b1d69a`, PR #15 merged 2026-12-27, 647/647 active illustrations, 0 missing, Cloudflare Pages hosting per `docs/database_plan.md`, `0` open PRs).
- **Antigravity Remote Control check:** Read-only verification from iPhone 15 Pro (`dannys-mac-mini-local-glowing-pulsar`) confirmed local Mac Mini `~/Projects/physioworks-hep` is at `main` `75b1d69a` and flagged this stale handoff file.
- **Cleanup:** Removed duplicate stale `Next Immediate Micro-Step` section (`47062ec`) and marked merged/resolved PR and asset items closed. No code, catalog, UI, or clinical files were modified.

### 2026-12-27 (PR #15 merged: 647/647 illustrations + 168px QR fix, [PR #15](https://github.com/karllange/physioworks-hep/pull/15))
- **All 388 missing/redrawn drawings wired (`efa1945a`):** Converted 388 PNGs (6 redraws + 382 new) to 800×800 `.webp` in `assets/` via `scripts/optimize_assets.py` (383 new files, 5 redraw files replaced: `shld-403`, `hand-101`, `hand-102`, `seated-internal-rotation-external-rotation`, `rolling-patterns`; 0 orphaned, 0 errors). Updated `exercises.json` (`photos`, `image_url`, `image_status: "active"` for all 647 active exercises), regenerated `assets/drawing-fit.js` (662 drawings measured), and updated `docs/drawing-brief.md` (388 done, 0 remaining), `docs/asset_gaps.md` (647/647 illustrated, 0 missing), and `missing-illustrations-queue.json` (`missing_count: 0`).
- **Print QR fix (`27b8c924`):** Restored `168px` QR code with `4px` quiet zone in `index.html` (`+5/-5`).
- **Verification & PR hygiene:** `node tests/run.js` **39/39 passed**; `node scripts/check_protocol_conflicts.js` **0 blocked, 50 caution across 89 protocol phases**. Draft PR #14 closed/superseded by PR #15. PR #15 merged to `main` at `75b1d69a`. Note: 77 drawings flagged during generation are slated for an optional follow-up polish PR.

### 2026-12-23 (access codes on Cloudflare KV only, Karl's PR #13 checklist, [PR #13](https://github.com/karllange/physioworks-hep/pull/13))

- **Access codes: Cloudflare KV only** (Karl's request, clinic director agreed). `scripts/cloud-sync.js` `save`/`load` call `/api/hep`; no Supabase `save_program`/`get_program` calls remain. Builder Open box and patient page: this browser, then KV. Codes save on print or Patient view after the safety check; Karl's autosave POST was removed. Stored value is `{ compact }` (the QR payload); older full-program values still open.
- **Edit token in `functions/api/hep.js`** (Karl's server code, needs his review): SHA-256 of the first saver's token kept under `token:<code>`, 180-day TTL; mismatched or missing token on an owned code returns 409.
- **Supabase** stays for `review_flags` and the Monday email only. `docs/supabase_setup.sql` marked retired; keep `get_program` for the UptimeRobot monitor.
- **Docs:** `docs/database_plan.md` rewritten for Cloudflare Pages; `docs/for-karl-dec-2026.md` answers checklist items 1 to 3. Item 4 applied after the clinic director agreed: `AGENTS.md` has a Grok illustration exception (zero-PHI drawings only; no repo access, code, branches, or PRs), and `docs/drawing-brief.md` matches.
- **Tests:** `tests/run.js` now waits for async tests; new tests run both Cloudflare functions against an in-memory KV. 39/39; protocol conflicts 0 blocked, 50 caution; browser 12/13 (QR CDN blocked in sandbox). Builder and patient flows re-run against a stand-in `/api/hep`: save, stale status, lookup on a new phone, "Code in use elsewhere" on a second computer, no saves during autosave, older full-program code opens.

### 2026-12-23 (merged with Karl's main, ready for Karl, [fork PR #1](https://github.com/clinicdirector-code/physioworks-hep-mk/pull/1))

- **Merged `karllange/physioworks-hep` `main` at `1a48902`** (Cloudflare KV codes, Antigravity workflow and Grok lockout, GEO metadata, CRLF-safe classify check) into this branch. Conflicts in `index.html`, `patient.html`, `AGENTS.md`, and `AI_HANDOFF.md` resolved keeping both sides: code lookup tries this browser, then Supabase, then `/api/hep`; autosave keeps Karl's scrubbed KV post plus the Supabase stale check.
- **Grok lockout:** the drawing brief is now `docs/drawing-brief.md` and tool-neutral; it says Grok/xAI tools must not be used.
- **Test:** `tests/browser.js` ignores 404 from `/api/hep` on a static server (Karl's `main` failed the same way, 11/13). Now 12/13 (QR CDN blocked in the sandbox). `tests/run.js` 38/38; protocol conflicts 0 blocked, 50 caution. Cloud and review-list flows re-run after the merge: pass.
- **For Karl:** `docs/for-karl-dec-2026.md` (summary, safety changes signed off by Michael, decisions: Supabase vs Cloudflare KV, hosting, drawings, Gemini review).

### 2026-12-23 (review list, same branch, [fork PR #1](https://github.com/clinicdirector-code/physioworks-hep-mk/pull/1))

- **In-app review list instead of GitHub issues** (clinic director's call). "Flag for review" in every exercise's detail view, "Review list" in the header with an open count, "Add a general note", "Mark done" or "Reopen", "Show done", and "Download CSV". Notes are scrubbed for patient identifiers before saving. Open flags drive the "Needs review" tag, detail-view note, and filter. The `reviewNote` field was removed from `exercises.json`; its three notes are seeded by the SQL.
- **Supabase:** new `docs/supabase_review_flags.sql` (`review_flags` table, RLS on with no policies, `add_review_flag`, `list_review_flags`, `set_review_flag_status`, 300 per hour guard). **Pending: the clinic director must run it in the SQL Editor.** Tested against a stand-in; not yet live.
- **AGENTS.md:** review notes go in the app's review list, not GitHub issues (the earlier issue rule was reverted before merge).
- **Weekly email:** `docs/weekly-review-email.gs` is a Google Apps Script for the clinic's Google account. Every Monday 9 to 10 AM Pacific it reads open review flags from Supabase and emails clinic.director@physioworks.clinic a summary with the table link. Tested against the live database with stand-ins for Google's mail and date services; the clinic director pastes it into script.google.com and runs createMondayTrigger once. The `review_flags` SQL is live (3 open flags). The earlier Claude weekly task is paused.

### 2026-12-23 (clinician decisions on the audit, same branch, [fork PR #1](https://github.com/clinicdirector-code/physioworks-hep-mk/pull/1))

- **Decisions recorded** at the top of `docs/audit-decisions-2026-12.md`. Pull-Ups phase 7; Push-Ups stays 4; Split Squat Isometric Holds 4; Eccentric Shuttle Press 2; NuStep 1; Bird Dog on Foam Roll new cues and phase 4; Cross Symmetry Walk Outs new cues (arms still); back extensions open chain. Bikes stay closed chain (open chain made the engine block the bike in ACL phase 1).
- **Safety engine (`hep-safety.js`), signed off by the clinic director (PT); Karl approves the merge:** (1) a non-weight-bearing order gives a caution, not a block, for weight-bearing open-chain exercises (standing work with the working leg free; 13 exercises), and (2) a multi-direction isometric gets a caution naming the direction to skip when a restriction names only some of its directions. Standing Hamstring Curl is weight-bearing again and Doorway Isometrics carry all four directions; protocol conflicts 0 blocked, 50 caution.
- **Builder:** phase filter now shows that phase and easier, with an "Only this phase" box (phase_max no longer filters the library). New `reviewNote` field with a "Needs review" tag, detail-view note, and filter (3 exercises). New Functional exercise type (12 exercises).
- **Checks:** `tests/run.js` 37/37 (new: free-leg caution, partial isometric caution). Browser suite 12/13 (QR library blocked by the sandbox).

### 2026-12-23 (clinical audit applied, same branch, [fork PR #1](https://github.com/clinicdirector-code/physioworks-hep-mk/pull/1))

- **Staff clinical audit applied** (Exercise Library Clinical Audit, December 22, 2026). All 2,101 field changes matched the current library before applying. 574 exercises changed (139 stage moves, motions, joints, weight-bearing, chain, impact, isometric, types, doses, frequencies, 18 names, 27 cue sets, aliases, tags). Profile fields go through `scripts/catalog_overrides_2026_12.json` so `classify_catalog.js --check` stays clean; one pinned name in the classifier (Upright Stationary Bike) is overridden there.
- **New exercises:** 69 from the staff audit (hand therapy and OT, wrist and elbow, push-up progression, spine, lower body, balance, work rehab, running) and Reactive Multidirectional Step from the AI review. Library 608 to 647 active. Stage totals 151, 176, 137, 103, 29, 40, 11.
- **Retired:** 31 duplicates stay in `exercises.json` with `retired: true` and `replaced_by`. The builder hides them (library, search, dictation, Round Out) but `addToProgram` maps a retired id to its replacement, and `allExerciseData` keeps them for lookups. Protocols were remapped (53 references).
- **Precautions:** new clinician-only `precautions` field on 164 exercises (staff Section D, new exercises, three AI safety notes). Shown in the detail view and as a "Check precautions" tag on library cards. Not on handouts or the patient page.
- **Safety engine (`hep-safety.js`, needs Karl's 1-tap):** abduction and adduction restrictions now also match `*_horizontal_abduction` and `*_horizontal_adduction`, which the audit introduced. Conservative; tests added.
- **Held (protocol conflicts):** Standing Pendulum motions, Shoulder Doorway Isometrics motions (kept as shoulder_isometric), and Standing Hamstring Curl weight-bearing stay at their old values, because the staff values made the safety engine drop them from RCR phases 1 and 2 and MPFL and tibial plateau phase 1. `check_protocol_conflicts.js`: 0 blocked, 47 caution. See section 0 of the decisions doc.
- **Not applied:** `needsReview` on changed records (it would hide them from Round Out and add cautions), hold_sec to seconds (S5), schema proposals S1 to S10 beyond the new motion values and precautions.
- **Decisions for the clinician:** `docs/audit-decisions-2026-12.md` (11 staff vs AI disagreements, staff open questions, app decisions).
- **Translations:** 353 new or changed strings in es, ru, uk. **Drawings:** 70 new prompts in `docs/asset_batches/batch_22_dec_2026_clinical_audit.md`; brief, gaps, and queue updated (387 active exercises need drawings).
- **Checks:** `tests/run.js` 36/36. Browser suite 12/13 (QR library blocked by the sandbox). The AI workbook was a first-pass triage (74 rows); the audit brief PDF holds instructions only.

### 2026-12-23 (pre-testing review, same branch, [fork PR #1](https://github.com/clinicdirector-code/physioworks-hep-mk/pull/1))

- **Drawing brief.** New `docs/drawing-brief.md`: 325 drawings (6 redraws, 319 new) in priority order (redraws, protocol or Starter 50 exercises, phases 1 to 3, phases 4 to 7) with style rules, file names, delivery steps, and which batch file holds each prompt.
- **Drawing import fix (`scripts/optimize_assets.py`).** It matched new drawings to exercises only by exercise name, so 239 of the 324 missing drawings named by exercise id would never have reached the site, and it never set `image_status`. It now matches by id first (then by name as before) and sets `image_url` and `image_status: "active"`. Tested in a scratch copy with a single image and a start/finish pair; nothing else in the catalog changed.
- **Review findings (not changed yet).** Protocol precautions go to the patient's "From your therapist" box as written (clinician terms such as DVT and scar tissue mobilization, plus "Dosing:" lines that can contradict the exercise cards). The builder on a phone is usable but cramped. The QR on the handout could not be checked here (the sandbox blocks the QR library).

### 2026-12-16

- **Protocol & Agent Standardization (`AGENTS.md`, `AI_HANDOFF.md`):** Replaced legacy Nov 1 Grok-centered workflow and `grok/*` branch instructions with **Google Antigravity** (lead repo execution agent), Gemini, Cursor Composer, and Claude on `antigravity/*` and approved feature branches (`feat/*`, `fix/*`, `docs/*`, `cursor/*`). Explicitly codified the ecosystem-wide Grok/xAI lockout across PhysioWorks repositories, cross-platform Dell (`C:\Development\physioworks-hep`, PowerShell) & Mac Mini (`~/Development/physioworks-hep`, zsh) conventions, Strict OneDrive Ban, and `PHI_Vault` isolation while preserving 100% of Karl's Hybrid Auto-Merge boundaries, Pre-Production PHI Lockout Gate, Secrets Hygiene, and HEP safety guardrails.
- **Environment & Secrets Audit (read-only across `index.html`, `patient.html`, `clinics.js`, `hep-safety.js`, `scripts/*`, `tests/*`):** Confirmed **zero secrets or API keys exposed** in tracked files. Because the deployed app is pure static client-side HTML/JS, **no runtime `.env` or `.env.example` is needed** (`.env` remains listed in `.gitignore`). Documented non-secret items verified: public clinic phones in `clinics.js`, client-side convenience screen lock (`PW` + current year) in `index.html`, public Google Apps Script endpoint URL in `scripts/reasoning-ui.js` (receives only `scrubPHI`-redacted text; Gemini API key remains server-side), and optional local test runner overrides (`PUPPETEER_CORE_DIR`, `CHROME_PATH`) in `tests/browser.js`.
- **Agentic Web / GEO-First Additions (`index.html`, `patient.html`, `llms.txt`, `robots.txt`):**
  - Added `<meta name="description">`, `<link rel="canonical">`, and validated `Schema.org` JSON-LD (`Organization` + `WebApplication`) to `index.html` (`https://hep.physioworks.clinic/`) and `patient.html` (`https://hep.physioworks.clinic/patient.html`) with strictly educational, non-diagnostic wording (zero treat/cure/diagnose/prevent claims; zero body, CSS, JS, or passcode-gate changes).
  - Created root `llms.txt` (served at `https://hep.physioworks.clinic/llms.txt`) and `robots.txt` (`User-agent: *`, `Allow: /`) for public AI/search discovery.
- **Cross-Platform Test Fix (`scripts/classify_catalog.js`):** Normalized CRLF (`\r\n`) to LF (`\n`) during `--check` comparison so `node tests/run.js` passes identically on Windows Dell (`core.autocrlf=true`) and Mac Mini without altering `exercises.json` or `protocols.json`.
- **Verification:** `node tests/run.js` **22/22 passed**; `node scripts/check_protocol_conflicts.js` **0 blocked, 43 caution item(s) across 89 protocol phases**; JSON-LD blocks in `index.html` and `patient.html`, `llms.txt`, and `robots.txt` parsed and validated with zero prohibited claims and zero PHI. (`/home/box/tools/gemini_review.py` is not present on this Dell Windows host.) PR opened from `antigravity/protocol-geo-standardization` -> `main` (left open for Karl's 1-tap approval).

### 2026-12-15 (eighth round, same branch, [fork PR #1](https://github.com/clinicdirector-code/physioworks-hep-mk/pull/1))

- **Live database verified.** New personal environment "PhysioWorks HEP" allows `tqxlzokoraybawwkstyy.supabase.co`. Against the live project: save, update with the same token, refusal with another token, lookup, code-format check, and the table refusing direct reads all behave as designed. The full browser flow (print saves online, fresh phone opens the code, second computer gets "Code in use elsewhere") passes live. Test rows left in the table: PW-ZTEST1, PW-3X6FUG, and a few from automated browser runs before online sync was turned off on localhost (no patient data); clear at launch with `delete from public.programs;`. `scripts/cloud-sync.js` now skips the database on localhost and file: unless localStorage `PW_CLOUD_DEV` is "1".
- **Keep-alive.** `docs/database_plan.md` has a tested GET address for UptimeRobot (key in the URL, returns null). Clinician to create the monitor.
- **Patient page COMEBACK card.** "Your COMEBACK phase" with a 7-step C-O-M-E-B-A-C tracker (past, current, ahead), "Phase N of 7", the goals list, and "Learn about the 7 COMEBACK phases" (intro plus a plain-language description of each phase, current one marked "You are here"). Translated es, ru, uk.
- **K for Keep it up.** The patient COMEBACK card now has 8 letters, C-O-M-E-B-A-C-K. K ("Keep it up", gold) is life after discharge and appears in the tracker and the explainer; it is `PWPhases.KEEP` in `scripts/phases.js`, outside `PHASES`, so exercise phases, filters, and Round Out stay 1-7. "Learn what COMEBACK means" replaces "Learn about the 7 COMEBACK phases". Translated es, ru, uk. Four older em dashes in `i18n/ru.js` and `i18n/uk.js` (including the patient-page brand line) replaced.
- **Protocols by body part.** Protocols tab groups by Knee, Shoulder, Hip, Foot and ankle, Back and pelvis, Neck, with body-part chips (counts) and each protocol tagged Dr. Carson or Clinic standard. In `protocols.json`, 33 meniscus, MPFL, and tibial plateau entries changed region from General to Knee.

### 2026-12-15 (seventh round, same branch, [fork PR #1](https://github.com/clinicdirector-code/physioworks-hep-mk/pull/1))

- **Supabase table created.** The clinician ran `docs/supabase_setup.sql` in the SQL Editor (Success, no rows returned). No further Supabase setup is needed after the merge; the project URL and publishable key ship in `scripts/cloud-sync.js`. Free plan pauses after about a week idle (restore in the dashboard). Optional at launch: `delete from public.programs;` to clear test programs.
- **Library.** Area and Phase rows stay visible; Common, Type and Contraction, and More fold behind "More filters". Removable chips cover only the folded filters.
- **Program panel.** Protocol preset menu hidden (the Protocols tab replaces it; the select stays in the DOM for code paths). Clinic and Language are one compact row. Precautions and directives, Instructions for the patient, and Phase and goals are folding sections with one-line summaries. Action bar is one row (Copy EMR Note, Print Handout, Patient View, and a "⋯" button for Save as Template and Export Templates JSON).
- **Checks.** `tests/run.js` 34/34. Browser suite 12/13 (QR test blocked by the sandbox). Cloud flow re-run against a fake Supabase in the new layout: save, stale status, lookup on a fresh phone, not-found, and edit lock all pass. Not yet confirmed against the live project (sandbox blocks supabase.co).

### 2026-12-15 (sixth round, same branch, [fork PR #1](https://github.com/clinicdirector-code/physioworks-hep-mk/pull/1))

- **Shared access codes (Supabase).** New `scripts/cloud-sync.js` (project URL and publishable key, both public by design) and `docs/supabase_setup.sql` (programs table with RLS on and no policies, `get_program`, and `save_program` with a per-code edit token so only the computer that first saved a code can update it). The builder saves the scrubbed share payload when printing or opening Patient view, after `confirmSafeToShare`. A status next to the code shows Saved online, Changed (print or view to update), Code in use elsewhere, or Not saved online. The builder Open box and the patient code box look a code up online when it is not in the browser; a code already on the phone refreshes from the online copy in the background. New codes are 6 characters. (SQL was run later the same day; see the seventh round.) Not tested against the live project: this sandbox blocks `*.supabase.co`; flows were tested against a fake that follows the same SQL rules.
- **Library panel cleanup.** Exercises and Protocols tabs. Filters (Common, Area, Type, Contraction, More, Phase) fold behind a Filters button, closed by default and remembered per browser; active filters show as removable chips with Clear all. The Protocols tab lists every protocol by group with each phase's COMEBACK badge, exercise count, and Load; Ingest MD Protocol is there too. The Program panel's preset menu is unchanged.
- **Em dashes removed from UI text** in protocol group names ("Dr. Carson: ACL Reconstruction"), the clinician notes label, and the dictation title.
- **Checks.** `tests/run.js` 34/34. Browser suite 12/13 (QR test blocked by the sandbox, as before).

### 2026-12-15 (fifth round, same branch, [fork PR #1](https://github.com/clinicdirector-code/physioworks-hep-mk/pull/1))

- **Every exercise has a type.** New `exerciseType` in `exercises.json`: Passive ROM 11, Assisted ROM 21, Active ROM 52, Stretch 80, Resistance 293, Balance 25, Plyometric and agility 67, Gait and cardio 12, Vestibular 47. New `contraction` for every Resistance exercise: isometric 48, concentric 234, eccentric 11; 8 deceleration and landing drills are Plyometric and agility with contraction eccentric. Assigned from the movement profile, tags, and names, then hand-checked for edge cases (core marches are Resistance, bikes are Gait and cardio, tandem walking is Balance). The fields sit before `movementType`, so `classify_catalog.js --check` stays clean. Tags now include "concentric" or "eccentric" for search.
- **Builder filters.** New Type row (All types, the 9 types) and Contraction chips (Isometric, Concentric, Eccentric), one at a time, combined with body area, phase, and search. "More filters" opens focus chips that stack: Pain management, No equipment, Band, Weights, Non-weight-bearing, Weight-bearing, Open chain, Closed chain, Impact. Library cards and the detail view show the type, such as "Resistance · Eccentric".
- **Docs.** `docs/exercise_phases.md` Type column now shows `exerciseType` and `contraction` for review.
- **Checks.** `tests/run.js` 33/33 (new: every exercise has a valid type, every Resistance exercise has a contraction). Browser suite 12/13 (QR test blocked by the sandbox). No exercises were added.

### 2026-12-15 (fourth round, same branch, [fork PR #1](https://github.com/clinicdirector-code/physioworks-hep-mk/pull/1))

- **Patient goals in plain words.** Each Dr. Carson protocol phase with criteria (76 of 77; Achilles phase 1 has none) now has `criteria_patient` in `protocols.json`: one goal per line, no clinician shorthand, with headings such as "Before you start jogging:". Loading a protocol fills the "To move to" box with these goals for the chosen phase, and the goals follow the phase picker. The clinician sees the source ("From the ACL Reconstruction protocol" or "Default COMEBACK goals"), and a warning shows when edited text was written for a different phase. The "Use the protocol's criteria" button is gone; "Use the ... goals for Phase N" resets the text.
- **Phase mapping fix.** `PWSuggest.detectLevel` now maps a named protocol phase by its name, not its number: Meniscectomy phases 1 to 5 are COMEBACK 3 to 7, TKA phases 1 to 4 are 2 to 5, Rotator Cuff Repair and Shoulder Labrum "Deceleration" and "Return to Sport" are 6 and 7. Before this, those programs showed the wrong phase badge and next-phase text.
- **Patient page.** The phase card shows "Your goals to reach Phase N" with the next phase's colored chip and the goals as a checklist, plus "Your therapist checks these with you at your visits." Each Done tap gives a small burst of bubbles and a button pop (and a short vibration on phones that allow it). Finishing every exercise shows an "All done for today!" card under the last exercise with a confetti shower, a day streak, and a 7-day row. Done days are stored on the phone only (dates per access code, no health data). Motion is skipped when the phone asks for reduced motion. The printed handout lists the goals with check boxes.
- **Translations.** 7 new UI strings and 125 goal lines in es, ru, uk.
- **Database plan.** `docs/database_plan.md` has a new section for staying on GitHub Pages: Supabase setup steps and SQL (programs table with RLS on and no policies, `get_program` and `save_program` functions). Nothing is built; needs a Supabase project and Karl's 1-tap for the code change.
- **Checks.** `tests/run.js` 32/32 (new: named phase mapping, every protocol phase has translated patient goals with no shorthand, goal splitting). Browser suite 12/13 (QR test blocked by the sandbox, as before). Gemini review not available here.

### 2026-12-15 (third round, same branch, [fork PR #1](https://github.com/clinicdirector-code/physioworks-hep-mk/pull/1))

- **Phase 7 across every body area.** 38 new phase 7 exercises (catalog 570 to 608): shoulder (pull-ups, 90/90 plyo throws, reverse catch, overhead sport swing progression, one-arm overhead throw), elbow and wrist (wrist flick throws, leverage bar rotations, swing implement progression, forearm snap passes), hand (reactive one-hand catch, catch and squeeze, supported hang, finger band snaps, max towel wring), neck (partner perturbation, heavy band 4-way, reaction drill, quadruped reach), back and core (trap bar deadlift, max rotational throw, landmine rotation, carry medley, hanging knee raise), hip, knee, and ankle (single-leg box jump, lateral bound to sprint, single-leg broad jump, heavy hip thrust, depth jump, multidirectional and repeated lateral hops, acceleration starts, perturbed landings, single-leg sport task), and vestibular (catch while turning, head turns while running, cutting to visual targets, backpedal with head turns, dribble and scan). 56 exercises now start in phase 7 (was 18) and 144 fit phase 7. Stretch `phase_max` narrowed to the later of the Dr. Carson phase or start plus 3 (76 exercises), so the phase 7 list is no longer padded with early stretches.
- **Builder UI (`index.html`, `styles/brand.css`).** The whole library card opens the detail view, with a View button too. Cards already in the program show "In program" and the button reads "Add again". Quick condition chips above the filters (low back pain, neck pain, knee OA, TKA, ACL, rotator cuff, impingement, tennis elbow, ankle sprain, plantar fasciitis, SI joint, sciatica, vertigo, fall prevention, return to sport). With a phase filter on, exercises that start in that phase sort first and the count shows "fit" and "start there". Program cards always list the instructions with an Edit button (pencil icon in the card header too); Save, Cancel, and Reset to library wording. The detail view has "Add and edit instructions". One type label per card; Hold hidden when it is 0.
- **Checks.** `tests/run.js` 29/29. Browser suite 12/13 (the QR test fails only because this sandbox blocks the QR library CDN, same as before). `classify_catalog.js --check` up to date. Protocol conflicts: 0 blocked, 44 caution. gemini_review.py is not available in this environment, so the Gemini pass did not run.
- **Docs.** `docs/exercise_phases.md` regenerated. `docs/asset_batches/batch_21_dec_2026_phase7.md` has prompts for the 38 new exercises; `docs/asset_gaps.md` and `missing-illustrations-queue.json` updated (324 of 608 still need drawings).

### 2026-12-14 (second round, same branch, [fork PR #1](https://github.com/clinicdirector-code/physioworks-hep-mk/pull/1))

- **Phases now follow Dr. Carson's protocols.** For every exercise in a Dr. Carson protocol, `phase` is the earliest protocol phase it appears in (66 of the first round's judgment calls were reverted to the protocol phase, for example Supine Passive External Rotation is now phase 4, Push Ups phase 7). New `phase_max` gives the last phase each exercise fits; the phase filter and Round Out use the whole range, so phase 7 now lists 182 exercises instead of about 5.
- **Clinic exercise list imported.** All 366 unique names in the clinician's list are in the library: names that match an existing exercise are added to its `aliases` (searchable), and variants are new exercises. 213 new exercises (catalog 357 to 570), including 42 vestibular (gaze stabilization, smooth pursuit, saccades, VOR cancellation, habituation, self-Epley and Semont maneuvers, balance with head movement) and about 50 more phase 4 to 7 exercises across shoulder, elbow, hand, neck, back, hip, knee, and ankle (plyometrics, throwing, hop tests, agility).
- **Body areas and tags.** New `regions` (an exercise can count for several areas, for example hops count for knee, ankle, hip, and balance) and `tags` (type, equipment, position, condition such as low back pain, SI joint, rotator cuff, BPPV, and the Dr. Carson protocols that use it). Library filters use `regions`; search matches names, other names, tags, body areas, and several words at once. New Vestibular filter.
- **Builder changes (`index.html`, `scripts/reasoning-ui.js`).** Precautions and Ingest MD Protocol moved into the Clinical Reasoning card (visible when collapsed). Dictate is a small mic button next to search. The protocol safety banner is removed; blocked exercises are hidden while browsing ("N hidden by your precautions. Show"), still shown and marked Blocked when searched by name, and still refused without an override. Clicking an exercise name or picture opens a detail view (large drawing, phase range, body areas, instructions, tags, other names). Dose preset dropdown removed from program cards. Each program card has "Instructions (tap to edit for this patient)"; edited instructions go to the handout, the share link, and the patient page, and the EMR note lists which were edited.
- **Phase and next step.** New box in program setup: phase 1 to 7 (read from the title, notes, or protocol, or estimated from the exercises; the clinician can set it) and editable "To move to Phase N" text. Default wording comes from the COMEBACK pass criteria in plain language (`scripts/progression.js`: a leg version and a general version). "Use the protocol's criteria" copies Dr. Carson's criteria when a protocol is loaded. Shown on the handout and patient page unless unchecked; added to the EMR note.
- **Share link format.** Optional fields for edited instructions (per exercise) and for phase and next step (`hep-safety.js`); older links decode unchanged. The QR drops these first when it gets too long; the printed sheet always has them.
- **Round Out.** Uses `phase_max`, multi-area `regions`, a vestibular focus area, and never offers the BPPV maneuvers unless the notes name BPPV.
- **Database plan.** `docs/database_plan.md`: recommends Netlify (GitHub-connected hosting with a preview link per PR) plus Netlify Functions and Blobs for shared access codes. Not built; Karl's decision.
- **Translations.** 786 new strings and the new patient labels in Spanish, Russian, and Ukrainian (AI-drafted, need fluent review).
- **Checks:** `node tests/run.js` 29/29 (new: tags and ranges on every exercise, share-link round trip, progression defaults translated, maneuvers gated). Browser suite 12/13 (QR CDN blocked in this sandbox, as before; the banner test now checks that blocked exercises are hidden). `check_protocol_conflicts.js`: 0 blocked, 44 caution (was 40: two Dr. Carson phases that limit standing now caution Single-Leg Stance and TKE, whose new aliases say "standing"). No gemini-3.5-flash pass (script not on this machine).

- **Clinical review round (fork `clinicdirector-code/physioworks-hep-mk`, branch `claude/wizardly-ptolemy-dyx4fx`).** Source: a clinician's change list and the COMEBACK Phase Program guide (7 clinical phases). No PHI in either.
  - **Wording from the change list.** Rewrote cues for Quad Set, SLR, patellar glides (renamed Seated Patellar Glides, towel roll, all directions), TKE, Heel Slide, LAQ (no "pull kneecap up"), Side-Lying Hip Abduction ("prevent the hips from rolling back"), Half-Kneeling Hip Flexor Stretch, Prone Press-Up, Bird Dog ("keep your hips level"), Pelvic Tilt (no "nodding"), Open Book (head follows the arm), Chin Tuck, both Levator stretches (turn toward a shoulder, chin to pocket), both horizontal abduction band exercises (palms down), Band ER at 0 (door anchor, towel roll, forearm parallel), Sleeper Stretch, Serratus Wall Slide, Wand Flexion (renamed Supine Shoulder Flexion with Dowel, palms down), Wrist Extensor Stretch, Eccentric Wrist Extension, Pronation/Supination (renamed "with Hammer or Weight"), Tendon Glides (5 positions), First Web Space Stretch renamed Finger Spread, 4-Way Ankle (band around the ball of the foot).
  - **Flexion/Abduction/Scaption split into three.** `flexion-abduction-scapation` is now Standing Shoulder Abduction with Dumbbells (its drawing shows abduction); new `shoulder-flexion-dumbbell`; scaption is the existing `standing-scaption-full-can`. Both protocol phases that listed the combo (RCR phase 5, Shoulder Labrum phase 5) now list all three with the same dose.
  - **Generic cues replaced.** 183 exercises still had the template "Set up for X in a comfortable position" cues. All now have specific cues written against their drawings. Clearer names where the old one was shorthand (for example "Inv Isometric" is Ankle Inversion and Eversion Isometrics, "TM Walking" is Treadmill Walking). Every old name is kept in `aliases`, so dictation and saved programs still match. 14 categories corrected (for example DB RDL hip, Nu-step knee, Ball Squeezes hand, carries core). Defaults for the rewritten non-Starter exercises follow the COMEBACK dosing by phase.
  - **68 new exercises (catalog 289 to 357).** AROM plus band and dumbbell (or isometric for the neck) options so every motion of the shoulder, elbow, forearm, wrist, hand, hip, knee, ankle, neck, and back has range of motion and resistance work; plus the COMEBACK benchmark lifts and tests (Goblet Squat, Forward Lunge, Arnold Press, Single-Leg Squat to Box, SL hops in place, snap-downs, jog-walk, countermovement jump, SL hop, triple hop).
  - **COMEBACK phase on every exercise.** New `phase` field (1-7) in `exercises.json`. Earliest surgeon-protocol phase where the exercise is used, with 99 set by clinical judgment where that was protocol-specific or missing; review sheet in `docs/exercise_phases.md`. New `scripts/phases.js` (names, colors, badge). Builder: numbered color badge on every library card and program card, Phase filter row (All, 1-7). Not shown to patients.
  - **Round Out uses the 7 phases** (`scripts/program-suggest.js`): phase picker 1-7, reads "Phase 6", "phase IV", or COMEBACK names from notes, suggests nothing above the chosen phase, and strength or balance work no more than 2 phases below it.
  - **Access codes.** Codes live only in the browser that saved them (no server), so a code typed on another phone or computer finds nothing. The patient code screen and the not-found message now say to scan the QR or open the link first (all 4 languages). The builder's Open box says the code is stored only in the browser that made it. Not fixed: cross-device lookup needs shared storage (Karl's decision).
  - **Safety fields.** 92 profiles pinned in new `scripts/catalog_overrides_2026_12.json` (loaded by `classify_catalog.js`) so clearer names did not change a safety field by accident (for example the arm bike stayed non-weight-bearing). `node scripts/check_protocol_conflicts.js`: 0 blocked, 40 caution (was 43).
  - **Drawings.** 68 new exercises have no drawing yet and show the labeled placeholder. 5 drawings were removed because they showed the wrong movement (Sleeper Stretch, Tendon Glides, both seated hip rotation exercises showed a shoulder band drill, Rolling Patterns showed a standing twist). Prompts for all 73 plus a Finger Spread redraw: `docs/asset_batches/batch_19_dec_2026_review.md`. Queue: `missing-illustrations-queue.json` (73 missing).
  - **Translations.** 917 new or changed names and cues added to `i18n/es.js`, `i18n/ru.js`, `i18n/uk.js`. Drafted with AI assistance; need fluent clinician review like the rest of the packs.
  - **Also fixed:** library cards showed time holds as "10 mins"; they use the shared hold formatter now.
  - **Checks:** `node tests/run.js` 25/25 (3 new tests: every exercise has a phase 1-7, Round Out phases, every joint has ROM and resisted options). Browser suite 12/13; the QR test fails because this sandbox blocks the QR library CDN, as before. Spanish patient link with new exercises renders with no console errors. Gemini review script is not on this machine, so no gemini-3.5-flash pass was run.

### 2026-12-08

- **Passcode card polish (`index.html`).** The clinician gate card uses 32px padding. The logo is centered at 48px tall with space above the title. The title is "Clinician Builder", and the title and subtitle are centered. The card keeps a 1px border and the existing soft modal shadow. Checked in the browser: logo inset is about 33px from the top and 123px on each side, and it does not touch the card edge.

- **Precautions field layout (`index.html`).** The label is Precautions, and the placeholder is `Precautions (e.g., 'no lifting > loaf of bread')`. The field and mic sit on their own full-width row under Dictate or Paste Plan, Custom Exercise, and Ingest MD Protocol. The shorthand translator and mic behavior are unchanged. The mic button is 40px wide because `w-10` is not in the compiled stylesheet. Checked in the browser: the row matches the button row width, the icon sits inside the button, and "loaf of bread" still becomes "No lifting > 2 lbs."

- **Clinician passcode gate (`index.html` only).** The builder asks for `PW` plus the current year (`PW2026` in 2026), matched without case sensitivity. A correct code stores `pw_clinician_auth = "true"` and that browser stays unlocked in later years until someone clicks Lock. Lock removes the key and hides the builder immediately. `patient.html` has no gate. `tests/browser.js` sets the key before opening the builder so the existing suite still runs. Checked in the browser: a wrong code stays locked, `pw2026` unlocks and survives reload, Lock clears the key, and the patient page opens straight to the access-code screen.

- **Patient Done checks persist for the local day (`patient.html`).** Each program stores only booleans under `hep_done_${accessCode}_${YYYY-MM-DD}`. Reload restores today's checks. The next local date starts empty. Older keys for that code are removed. No names or notes are stored in that key.
- **Medication wording (`index.html`, `hep-safety.js`, `i18n/es.js`, `i18n/ru.js`, `i18n/uk.js`).** The OTC NSAID chip text is now "Take any prescribed or over-the-counter medications strictly as directed by your physician or pharmacist." The chip label is Medications. The id stays `nsaid` so existing share links pick up the new sentence. A saved program that still has the old sentence is rewritten when it is shown. `protocols.json` does not contain that sentence.
- **Protocol phase load no longer copies clinician metadata onto the handout (`index.html`).** "Instructions for the Patient" receives `precautions` only. Phase (for example "0-2 Weeks") and "Criteria to progress" (including "often patient has not even come into the clinic") stay in a clinician-only box and are added to the EMR note. Dictated protocol plans use the same split.
- **MD Precautions quick-add (`index.html`).** A compact field and mic sit next to Dictate or Paste Plan. Enter, or stopping the mic, runs a local normalizer and appends bullets to Precautions. Mappings: loaf of bread, coffee cup, gallon of milk, no BLT, no weight / stay off it, toe touch / touch down, keep it dry / no soaking. Unmatched text is capitalized and appended as its own bullet. Chrome mic consent is unchanged.
- **Print spacing (`index.html`).** Header, QR block, and precaution box use less vertical padding. In print emulation, a 3-exercise handout measured about 929px of content against a 1056px letter page.
- **Checks:** `node tests/run.js` 22/22. Browser: Achilles phase 1 notes stayed precautions-only; MD shorthand via Enter added the two expected bullets; patient reload restored 1 of 2 Done checks; yesterday's key was not restored. Gemini review script is not on this machine, so no gemini-3.5-flash pass was run. [PR #7](https://github.com/karllange/physioworks-hep/pull/7) waits for Karl.

### 2026-12-03

- **TKA towel-roll precaution reworded (`protocols.json`, fork branch).** Clinic clarification: a towel roll under the knee is fine during quad sets; the precaution is not to sleep or rest with a pillow or towel roll under the knee. `tka-phase-1` and `tka-phase-2` now read "Do not sleep or rest with a pillow or towel roll under the knee; keep the knee straight at rest to promote extension. A towel roll under the knee during quad sets is fine." (`tka-phase-1` also fixes the run-on into "Passive extension overpressure."). `tka-phase-3` already said "Avoid sleeping with pillow under knee." The safety engine correctly never blocked Quad Set with Towel Roll; the earlier note calling that a gap was wrong and is removed. Safety verdicts across the catalog are identical for the old and new wording; `node scripts/check_protocol_conflicts.js` still reports 0 blocked, 43 caution. Regression test added in `tests/run.js` (22/22).

### 2026-12-02

- **Round 2 on 2026-12-02 (fork branch, commits `a8846ca`, `ac7c149`, and the translation commit).**
  - Round Out Program lists 14 to 30 options grouped by joint, nothing pre-checked, Select all per group.
  - Dictation never creates custom exercises. Unmatched phrases appear under "Not in the library" in the plan box with a library picker (closest matches first) and are skipped unless one is chosen. Swap Match no longer offers Keep as Custom.
  - Dictation builds a full program from a request (`PWSuggest.buildPlan` in `scripts/program-suggest.js`): a sentence naming a surgery uses the matching protocol from `protocols.json` (exercises, doses, precautions into the notes, side), default Phase 1; a body-area request ("low back pain program") builds 6 to 8 balanced exercises favoring the Starter 50. Skipped when 3+ exercises are named. Protocol precautions are applied before any top-up. Clinical Reasoning results under 6 exercises are topped up the same way.
  - Patient translations: Spanish, Russian, Ukrainian (`scripts/i18n.js`, `i18n/es.js`, `i18n/ru.js`, `i18n/uk.js`, loaded on demand). Covers every catalog exercise name and cue, the 7 directive presets, dose labels and frequencies, and all patient page and handout text. "Patient Language" select in the builder is saved with the program, added to the share link (`&lang=`), and used for the printed handout. Patients can switch language on their page; the choice is remembered. Therapist free text, protocol titles, and protocol notes stay as written (labelled). The packs were drafted with AI assistance and **need review by a fluent clinician before patient use**.
  - Tests: `node tests/run.js` 22/22 (adds plan builder and translation coverage tests); browser suite 13/13 with the QR library served locally.
- **Feedback round on the fork's GitHub Pages build (`claude/upbeat-planck-k7ogpo`, fork `clinicdirector-code/physioworks-hep-mk` only; no PR).**
  - Clinic phones in `clinics.js`: Silverdale (360) 516-1210, Kent (253) 850-9780. Patient view shows a "Questions about your exercises?" card with a tap-to-call button and the number in the footer; the handout prints "Questions? Call ..." in the header and footer. Follows the selected clinic.
  - Safety panel reworded: lists the restrictions found, says how many library exercises are blocked, and explains Override plainly. Engine logic unchanged.
  - Dictate and Paste merged into one "Dictate or Paste Plan" box. The mic starts and stops as often as needed; each finished phrase is appended to editable text; a live preview lists exercise names, side, dose, and directives; nothing is added until "Add to Program". The consent prompt before first mic use is kept. Spoken numbers ("three sets of ten") are converted to digits before parsing.
  - New "Round Out Program" (`scripts/program-suggest.js`, button in the Program header). Suggests from the catalog: range of motion, flexibility, and strength for the focus area, the joint above and below, and trunk and balance at higher levels. Level (Gentle, Building, Advanced) comes from the phase in notes or protocol and can be changed. Every suggestion runs through `evaluateSafety`; blocked exercises are never offered and the count is shown. The clinician checks what to add. Opens automatically after Clinical Reasoning (Gemini) adds exercises. 4 new engine tests.
  - Tests: `node tests/run.js` 18/18; browser suite 13/13 (QR library served locally); simulated-mic dictation test passes; axe 0 violations on builder, plan box, Round Out, patient views.

### 2026-12-01

- **Brand pass, round 3 (`claude/upbeat-planck-k7ogpo`, fork only).**
  - Every catalog entry lists the same drawing twice (`photos[0] == photos[1]` for all 289), and each drawing already shows start and end positions, so cards showed one image twice at half size. `ownedDrawingFrames()` in both pages now drops duplicates. `exercises.json` is unchanged.
  - New `scripts/build_drawing_fit.py` writes `assets/drawing-fit.js` (vertical extent of the figure in each of 279 drawings). New `scripts/figure-fit.js` uses it to crop the empty space above and below a figure in 4:3 frames (`object-fit: cover` plus `object-position`), and falls back to `object-contain` when cropping would cut the figure. Rerun the script after adding or replacing drawings.
  - Builder layout: the library panel stays in view (sticky) while the program column scrolls with the page; the program action buttons are pinned to the bottom of the screen on desktop. Search has its own row. Program setup reordered (title first). Program cards are more compact (side and dose preset on one row; dose fields 2 columns on phones).
  - Larger type and controls throughout the builder; bigger library thumbnails (128x96).
  - Printed handout redesigned: logo header, "Home Exercise Program" title, access code beside the QR, a dose table per exercise, one 4:3 drawing per exercise. The old "Scan for mobile video clips" line was replaced because no exercise has a video.
  - Accessibility: labels on every dose field and preset select, `aria-pressed` on side buttons, page-level headings, image alt text on exercise drawings.
  - QC: six screenshot passes (1440, 1024, 768, and 390 px; patient view at 390 and 820 px; print). axe-core reports 0 violations on the builder (empty and filled), patient code entry, and patient program. 0 console errors, 0 broken images. `node tests/run.js` 14/14; browser suite 13/13 with the QR library served locally.
- **Brand pass, round 2 (`claude/upbeat-planck-k7ogpo`, pushed to the fork `clinicdirector-code/physioworks-hep-mk` only; not on `karllange/physioworks-hep`, no PR).**
  - Tailwind Play CDN removed. `tailwind.config.js`, `package.json` (`npm run build:css`), and `styles/tailwind.input.css` compile `styles/tailwind.css` (about 25 KB, committed so GitHub Pages needs no build). Rerun `npm run build:css` after adding Tailwind classes. `brand.css` moved to `styles/brand.css`.
  - Clinical Reasoning panel starts collapsed; the whole header toggles it, and the choice is kept in `localStorage` key `PW_UI_REASONING_OPEN` (UI preference only).
  - Exercise library: skeleton cards while `exercises.json` loads, a live exercise count, a no-results state with Clear search and Add custom exercise, larger thumbnails (one frame on phones).
  - New `clinics.js` (`PW_CLINICS`, `pwClinicContact`) feeds a clinic footer on `patient.html` and the printed handout. Address, phone, and hours are empty and hidden until Karl fills them in.
  - Patient view headings use Plus Jakarta Sans (Google Fonts); body text stays Inter.
  - `tests/browser.js` now waits for more than 250 exercises (was 300; catalog is 289). Results: `node tests/run.js` 14/14; browser suite 12/13 in the sandbox, 13/13 when the QR library is served locally (the sandbox blocks cdnjs).
- **PhysioWorks brand pass on `claude/upbeat-planck-k7ogpo` (not merged; UI change, waits for Karl's 1-tap).** Separate branch only, per Karl's request. No PR opened.
  - New `brand.css` (shared by `index.html` and `patient.html`): color tokens sampled from the logo (blue `#0527AA`, red `#C80513`, ink `#0B1433`), shadows, radii, directive chips, safety tags, icon buttons, modal and focus styles. Red is accent only; it is not used for buttons because red marks safety blocks and clinical holds.
  - New `assets/brand/`: `physioworks-logo.png` (transparent, from the supplied logo), `physioworks-mark.png` (figure mark only), `favicon-32.png`, `apple-touch-icon.png`.
  - Both pages: inline `tailwind.config` remaps the Tailwind `blue` scale to the brand blue and adds `pw-*` colors. Guarded with `window.tailwind = window.tailwind || {}` so a blocked CDN does not throw.
  - `index.html`: logo header with "HEP Builder" label, sentence-case panel titles, pill filters, lighter catalog meta and dose line, one primary footer action (Print Handout), SVG icons replace emoji and glyph buttons, logo on the printed handout, branded empty state.
  - `scripts/reasoning-ui.js`: Clinical Reasoning panel restyled as a white card; Approve button is brand blue (was red); the collapse button now works; clinical hold banner uses a text tag instead of an emoji.
  - `patient.html`: logo header, code chip hidden until a program loads, redesigned code entry, larger dose numbers, pill Done toggle, dedicated precautions box. Sets, reps, and frequency are now HTML-escaped (they come from the share link).
  - Directive strings are unchanged in storage and share links (they still start with the legacy pictograph so `HEPSafety.DIRECTIVE_PRESETS` matching keeps working). A new `displayDirective()` strips the pictograph when chips, the print sheet, the protocol preview, the EMR note, and the patient view show it.
  - Tests: `node tests/run.js` 14/14. `tests/browser.js` times out on `main` as well because it waits for `catalogData.length > 300` and the catalog has 289. With that threshold lowered in a throwaway copy, 12/13 passed; the QR test failed because the sandbox blocks the qrcodejs CDN.

### 2026-11-24

- **Resolved all 4 RCR protocol precaution conflicts (`protocols.json`, committed in `c6a3433`):** Removed conflicting exercises (`shld-402` and `scapular-plane-shoulder-elevation-90` from `rotator-cuff-repair-phase-1` ["No AROM"]; `scapular-rowing-off-of-table` from `rotator-cuff-repair-phase-2` ["No extension"]; `rotator-cuff-series` from `rotator-cuff-repair-phase-3` ["No active IR"]). `node scripts/check_protocol_conflicts.js` now reports **0 blocked, 43 caution item(s) across 89 protocol phases**.
- **Triaged all 6 retained review IDs (`scripts/classify_catalog.js`, `scripts/catalog_removals.json`, `exercises.json`, `protocols.json`, committed in `c6a3433`):**
  - Merged `1-2-kneeling-hip` -> `hip-104` (*Half-Kneeling Hip Flexor Stretch*) in `MERGED` and updated `hip-labral-repair-phase-2` automatically (`289` active exercises kept).
  - Kept `sl-holds` and `flexion-on-step` (valid illustrated exercises) and cleared `needsReview`.
  - Added `more-aggressive-prom`, `aggressive-prom-stretching-to-achieve`, and `initiate-wb-with-crutches-in-the-boot` to `scripts/catalog_removals.json` (and removed stale override from `classify_catalog.js`).
- **Cleaned stale exercise IDs across asset docs and prompt generator:**
  - `docs/asset_gaps.md`: Removed 25 stale/removed IDs; updated to reflect 289 active exercises and **0 missing illustrations**.
  - `scripts/batch_asset_prompts.py`: Removed 32 stale IDs from `PINNED`, filtered pending generation strictly against `exercises.json` / `catalog_removals.json`, and removed the obsolete hardcoded `266` exit check.
  - `docs/asset_batches/`: Deleted `batch_18_programming_notes.md` (14/14 removed notes) and pruned/renumbered stale IDs across 17 batch files (0 remaining stale IDs).
- **Read-only `assets/` audit:** Found **503** total files in `assets/` (**289** referenced by `exercises.json` / HTML; **214** unreferenced totaling **6.55 MB**, including legacy numbered `.jpg`/`.webp` variants and 8 removed/merged exercise `.webp` files). No files deleted pending Karl's decision.
- **EMR-grade clinical UI polish (`index.html`, `patient.html`):** Replaced sky-blue header gradients, SVG speed-lines, rainbow wordmark, and playful emojis with clean neutral `#F8FAFC` surfaces, crisp white/navy (`#1E3A5F`) clinical hierarchy, subtle slate borders, and preserved worker momentum mechanics (added live `Today's Progress` completion bar + `Session Complete` badge in `patient.html`). Zero PHI on share links/handouts preserved.

### 2026-11-02

- Posterior-view `assets/standing-hip-rotations-on-stool.webp` from `e9bb3d8` on `feat/reasoning-engine` is merged to `main`. 800×800. The cleared illustration queue is unchanged (0 missing, 290 illustrated).
- Standing Hamstring Curl category is `knee` (was `shoulder`). Karl kept Scapular Retraction and Depression (`cerv-304`) as `cervical`. The five hip-titled rows that were tagged `knee` are now `hip`.
- Hamstring Curls, Hamstring Ball Curls, and Prone Hamstring Curls are catalog category `knee` (was `ankle`). The Swap Match tag and the Knee filter both read that field from `exercises.json`.
- Karl approved the merge. `main` is `47062ec` (fast-forward of `feat/reasoning-engine`) and is pushed to origin. GitHub Pages publishes `main`. Standing-hip drawing remains the `bdc07d5` file. `missing-illustrations-queue.json` remains the cleared `e928221` queue (0 missing, 290 illustrated). `.DS_Store` is now in `.gitignore`.
- Dictate Plan / Paste now best-guesses a library exercise instead of dropping straight to "Custom Clinic Movement". Cue clauses ("as you…", "making sure to…", "holding for…", "on the edge of…") leave the title and land on the card as spoken cues. A non-exact match loads the top library exercise (real start/end images) and shows a Swap Match / Options picker: top alternatives, a library search box, and Keep as Custom with the cleaned dictated name. Exact titles and voice aliases stay exact and do not show the picker. Lives in `index.html`. Checked in the browser with "Hamstring stretch in seated position as you lean forward from the hips holding for 30 seconds" (best guess Seated Hamstring Stretch, alternatives are the other hamstring exercises, hold 30s, cues preserved through swap and Keep as Custom). Rare clinical words outrank a generic word such as "stretch". A phrase that shares no muscle, movement, position, or equipment word, and fewer than two title words, stays a custom card under the full cleaned name. UI change, waits for Karl's tap.
- Resolved all merge conflicts on `feat/reasoning-engine` with `origin/main`.
- Staged and committed a clean resolution:
  - **`exercises.json`**: Resolved conflict by retaining our active/illustrated list, then ran `node scripts/classify_catalog.js` to process safety metadata and protocol references, producing a compliant, valid **290-exercise database**.
  - **`index.html`**: Handled all 5 conflict blocks including safety card rendering, gating custom exercises, and knee-106 voice aliases.
  - **`tests/run.js`**: Updated tests to match the cleaned catalog. Verified all 14/14 clinical safety/reasoning engine tests pass.

### 2026-11-01

- Phase 1 code PR opened (grok/phase1-contraindication-engine), waiting for Karl's tap; not merged. Adds `hep-safety.js` (block-and-warn contraindication engine with negation, PROM-only, surgery/phase I–VII/side detection), structured `movementType`/joint fields on every exercise, removal of 24 junk/duplicate catalog rows, a compact PHI-scrubbed share link with a 160 px QR and code fallback, dictation off by default, and "No patient names or DOBs" warnings. Tests: `node tests/run.js --browser`.
- Read-only deep audit completed; roadmap added under Pending Tasks (PR grok/audit-roadmap). No code changed.
- Master Project Blueprint Manager installed: `AGENTS.md` and `AI_HANDOFF.md` created (PR grok/blueprint-manager).

## Pending Tasks

### Open
- **77-drawing polish pass (follow-up to PR #15):** Review and replace the 77 drawings flagged during generation in a follow-up PR.
- **Clinician review of phases & exercise types:** Check `docs/exercise_phases.md` (`phase`, `phase_max`, and Type column).
- **Clinician review of patient goals:** Confirm `criteria_patient` wording in `protocols.json` matches Dr. Carson's tests.
- **Protocol precautions wording:** Loading a protocol still puts clinician jargon (e.g., DVT, scar tissue mobilization, "Dosing:" lines) into "From your therapist" / "Instructions for the patient". Consider patient-friendly copy in `protocols.json`.
- **Translation review:** Have fluent clinicians review `i18n/es.js`, `i18n/ru.js`, and `i18n/uk.js` (including round 3 strings) before patient distribution.
- **Phase 7 depth is uneven:** elbow/wrist, hand, neck, and vestibular have 4 to 5 phase 7 starters each versus 23 to 25 for hip, knee, and ankle. Add sport-specific entries as needed.
- **Clinic contact details:** Phones are in `clinics.js`; Silverdale and Kent addresses and hours are still empty.
- **UptimeRobot keep-alive:** Confirm daily ping monitor is active for Supabase `review_flags` keep-alive (address in `docs/database_plan.md`; retain `get_program` RPC).
- **214 unreferenced files (6.55 MB) in `assets/`:** Decide whether to archive or delete legacy duplicates/removed-ID files (check against current post-PR #15 `assets/`).
- **Printed handout free-text notes:** Handout displays therapist notes as typed; only share link, QR, and KV payloads are scrubbed.
- **Live post-deploy verification:** Confirm `https://hep.physioworks.clinic/llms.txt`, `https://hep.physioworks.clinic/robots.txt`, JSON-LD, and mobile scan of the restored `168px` QR code (`27b8c924`).
- **Mobile builder UX:** Builder on phones is usable but cramped (noted in 2026-12-23 pre-testing review).

### Resolved (Closed — Do Not Re-Flag)
- ~~**324 drawings needed / 289 active catalog:**~~ **Done 2026-12-27 (PR #15, `75b1d69a`) — 647/647 active exercises illustrated, 0 missing.**
- ~~**Cross-device access codes (`localStorage` only):**~~ **Done (PR #12 & PR #13) — Cloudflare KV via `/api/hep` with 180-day TTL and edit-token lock.**
- ~~**Fork to upstream (`clinicdirector-code/physioworks-hep-mk`):**~~ **Done 2026-12-23 (PR #13 merged into `main`).**
- ~~**PR #6–#11 reviews & `antigravity/protocol-geo-standardization`:**~~ **All merged into `main`.** Draft PR #14 closed/superseded by PR #15.
- ~~**Audit decisions:**~~ **Answered 2026-12-23** (bikes remain closed chain; recorded in `docs/audit-decisions-2026-12.md`).

## Next Immediate Micro-Step

- `[Mac/PC Deep Build]` After this docs PR merges, run `git checkout main && git pull --ff-only` in `~/Projects/physioworks-hep` (and Dell `C:\Development\physioworks-hep`).
- `[Phone-Friendly]` Test a live printed handout QR scan from `https://hep.physioworks.clinic/` (`168px` QR, `4px` quiet zone) and verify `https://hep.physioworks.clinic/llms.txt` + `robots.txt`.
- `[Phone-Friendly]` Have fluent clinicians review `i18n/es.js`, `i18n/ru.js`, and `i18n/uk.js`, and fill in Silverdale/Kent addresses and hours in `clinics.js`.
- `[Mac/PC Deep Build]` Review the local 77-drawing polish pass and open a follow-up PR when ready.
- `[Phone-Friendly]` Confirm UptimeRobot Supabase keep-alive monitor is running (`docs/database_plan.md`).

### Audit roadmap — 2026-11-01 (read-only audit, no code changed)

Evidence from a fresh clone and headless-browser runs. Line numbers refer to `main` at 3510e72.

**Catalog and illustrations**
- `exercises.json` (368 entries) has no contraindication, precaution, tag, phase, equipment or position fields. `type` is only `strength` (333) or `stretch` (35).
- 254 entries (69%) use external placeholder images. No entry has a video. 259 entries use the templated cue "Set up for … in a comfortable position" (`scripts/ingest_protocol.py` `default_cues`).
- About 20 entries are not exercises; they came from protocol parsing ("Add Weight", "Active Knee", "Double Leg", "4 Exercises Performed In Succession", …). There are 2 near-duplicates: lat-pull-down/lat-pulldown and the two slantboard squats.
- Thin regions: thoracic 3, hand 3, balance 5, elbow/wrist 8, cervical 10.
- Category comes from the protocol region, so Achilles return-to-sport drills are all "ankle".
- 68 files in `assets/` are not used.

**Contraindications and clinical reasoning**
- Filtering is already instant: category plus synonym search runs in about 2 ms (`index.html` 797–822, 1078–1104). Speed is not the problem; safety is.
- There is no contraindication engine. Weight-bearing and ROM restrictions are pulled out as text only (`index.html` 2512–2573), and exercises are never checked against them.
- The parser ignores negation. "Ankle pumps not allowed" still adds Ankle Pumps, and adds it twice.
- `detectSurgery` (2447–2472) knows 6 surgery types; `protocols.json` has 13. `detectProtocolPhase` (2474–2487) reads phases I–IV only, but protocols go to phase 7.
- `detectOperativeSide` returns "Bilateral" when the text mentions both sides (for example "Left TKA. Right knee …").
- Phase week windows overlap in protocols (for example ACL phase 3 is weeks 6–12 and phase 4 is weeks 8–16).

**Protocols, print, share and PHI**
- The whole program is base64-encoded into the share URL (`index.html` 1611–1642). The QR is 72 px at level M (1659–1669).
- 20 exercises made the print step crash because the QR overflowed. At 5–12 exercises the QR is very dense.
- The patient "code" (PW-XXXX) works only on the same device, because it is stored in localStorage. The on-screen copy says "6-character".
- PHI exposure: free text (title, notes, custom names, pasted protocol, dictation) goes into the share URL and localStorage, and nothing scrubs it. Chrome dictation sends audio to Google's servers. Camera photos are stored in localStorage.

**Next micro-steps**
1. [Mac/PC Deep Build] Add `contraindications`/`precautions` fields and a block-and-warn check against parsed restrictions, including negation. Code PR; waits for Karl's tap.
2. [Phone-Friendly] Karl and Michael mark the ~20 non-exercise entries and the 2 near-duplicates to remove. Catalog JSON only.
3. [Mac/PC Deep Build] Fix the QR: encode only exercise ids and doses, enlarge the QR, and fall back to a link when the payload is too big. Code PR.
4. [Mac/PC Deep Build] Extend surgery, phase (to VII) and side detection to all 13 protocols, with a wrong-side warning. Code PR.
5. [Phone-Friendly] Decide the dictation policy: warn first or turn cloud dictation off. Then add a "no names, dates or identifiers" warning next to the free-text fields.

**Gemini second opinion (gemini-3.5-flash), adopted:** ship the negation fix and phase I–VII before any catalog growth. Get explicit consent before cloud dictation, or turn it off. Add a payload size limit with a link fallback for the QR. Correction to Gemini: the negation bug is in the browser parser (`index.html` `parseSurgeonProtocolText`), not in `ingest_protocol.py`.

## Gemini Review Log

Newest entry first. Each entry: date, PR, verdict, applied fixes, skipped suggestions and why.

### 2026-12-30 — Docs-only sync (`docs/sync-ai-handoff-2026-12-30`)

- Scope: `AI_HANDOFF.md` only (synced to `main` `75b1d69a` / PR #15 / Cloudflare Pages). PHI: none. Secrets: none. Code/UI/clinical logic: untouched.
- `/home/box/tools/gemini_review.py` is not available in this session; verified commit SHAs, PR merge states, `missing-illustrations-queue.json`, `docs/asset_gaps.md`, `docs/drawing-brief.md`, and `docs/database_plan.md` directly against GitHub and Mac Mini `~/Projects/physioworks-hep`.
- Eligible for Hybrid Auto-Merge (`AI_HANDOFF.md`-only PR per `AGENTS.md`).

### 2026-11-01 — Gemini Clinical Safety Check Approved (gemini-3.5-flash)

- Scope: grok/phase1-contraindication-engine, code PR. Reviewed as a clinical-safety code reviewer on a condensed summary: full `hep-safety.js` plus the `index.html` safety gate. PHI: none.
- Verdict: pass, 0 issues. Nothing to apply or skip.
- Before the review, a report-only run of every protocol's own precautions against its exercises found 39 over-blocks. Fixed: angle-limited rules ("No ER > 30°") and duration-limited avoidance now warn; motion-specific "no resisted" applies to those motions only; mid-sentence "without" no longer negates; scapular-only drills warn under shoulder limits. 4 genuine conflicts are left for clinician review (Pending Tasks).
- Not merged: code PR, waits for Karl's tap.

### 2026-11-01 — Gemini Clinical Safety Check Approved (gemini-3.5-flash)

- Scope: grok/audit-roadmap, docs-only (`AI_HANDOFF.md`). Read-only audit roadmap. PHI: none.
- Verdict: pass, 0 compliance issues. The only note: this is internal docs, not marketing copy.
- Architecture second opinion on the audit draft: adopted points are labeled in the roadmap above. Corrected: the negation bug is in the browser parser, not in the ingest script.
- Merged under Hybrid Auto-Merge (docs only).

### 2026-11-01 — Gemini Clinical Safety Check Approved (gemini-3.5-flash)

- Scope: PR #2, docs-only (`AGENTS.md`, `AI_HANDOFF.md`). Master Project Blueprint Manager install. PHI: none.
- Verdict: pass, 0 compliance issues, 0 conversion notes. Run with `gemini_review.py`; no exercise or clinical content changed in this PR.
- Merged under Hybrid Auto-Merge (docs only).
