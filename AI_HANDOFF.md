# AI handoff clipboard — PhysioWorks HEP Engine
- **Last Updated:** 2026-12-08 PST
- **Unified Path:** `/Users/karllange/Projects/physioworks-hep`
- **Active Branch:** `grok/passcode-card` ([PR #10](https://github.com/karllange/physioworks-hep/pull/10), stacked on [PR #9](https://github.com/karllange/physioworks-hep/pull/9); passcode card padding, centered logo, and "Clinician Builder" title in `index.html`. Waits for Karl's 1-tap. Not pushed to `main`.)
- **Working Tree:** Clean on `grok/clinician-passcode` after the year-based builder lock. PR #7's handout work is the parent branch.

Shared state for every agent in `AGENTS.md`. Newest entry first in each section. Never paste PHI, secrets, or personal information; if any shows up, record only its location.

## Recent Git Commits (Last 3)
1. `c6a3433` | 2026-11-24 | Karl Lange — `fix(protocols,catalog): resolve RCR precaution conflicts and clean 6 review IDs`
2. `e9f1bd2` | 2026-11-04 | Karl Lange — `docs: update AI_HANDOFF.md with latest 3 commits and status via Gemini Spark`
3. `f541d7b` | 2026-11-02 | Karl Lange — `Note the posterior standing hip rotations illustration is on main.`

## Current Project Status
- **Production Branch (`main`):** Live on GitHub Pages.
- **Feature Branch (`cursor/rcr-conflicts-and-catalog-review`):** Validated **289-exercise illustrated database** (`exercises.json`, **0 missing illustrations**, **0 blocked** protocol conflicts across 89 phases), clinical safety & contraindication engine (`hep-safety.js`, **14/14** tests passing in `tests/run.js`), cleaned `docs/asset_gaps.md` / `scripts/batch_asset_prompts.py` / `docs/asset_batches/`, and EMR-grade clinical UI polish in `index.html` and `patient.html`. Waits for Karl's 1-tap approval/merge to `main` (touches `scripts/`, `index.html`, `patient.html`).

## Completed Today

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

- **Translation review:** have fluent clinicians review `i18n/es.js`, `i18n/ru.js`, `i18n/uk.js` before giving translated handouts to patients.
- **Protocol notes are clinician jargon:** loading a protocol fills "Instructions for the patient" with its precautions as written (for example "WBAT w/ AD"). Consider patient-friendly wording in `protocols.json`.
- **Karl's 1-tap review of the brand pass (`claude/upbeat-planck-k7ogpo`):** touches `index.html`, `patient.html`, `scripts/reasoning-ui.js`, and new CSS. Not merged and no PR yet.
- **Clinic contact details:** phones are in `clinics.js`; addresses and hours are still empty.
- **Karl's 1-tap review & merge (`cursor/rcr-conflicts-and-catalog-review` -> `main`):** Required per `AGENTS.md` because `scripts/`, `index.html`, and `patient.html` changed (`main` publishes GitHub Pages).
- **Unreferenced `assets/` cleanup decision:** 214 unreferenced files (6.55 MB) identified in `assets/` — awaiting Karl's approval to archive or remove.
- **Catalog expansion:** 289 active illustrated exercises; goal is 400+ (thin regions: thoracic, hand, balance, elbow/wrist, cervical).
- The printed paper handout shows the therapist notes as typed; only the share link and QR are scrubbed.
- The access code still works only on the device that created it (localStorage).

## Next Immediate Micro-Step

- `[Phone-Friendly]` Review [PR #10](https://github.com/karllange/physioworks-hep/pull/10) (`grok/passcode-card`) after [PR #9](https://github.com/karllange/physioworks-hep/pull/9). 1-tap required (`index.html`). Not pushed to `main`.
- `[Phone-Friendly]` Review [PR #9](https://github.com/karllange/physioworks-hep/pull/9) (`grok/precautions-row`) after [PR #8](https://github.com/karllange/physioworks-hep/pull/8). 1-tap required (`index.html`).
- `[Phone-Friendly]` Review [PR #8](https://github.com/karllange/physioworks-hep/pull/8) (`grok/clinician-passcode`) after [PR #7](https://github.com/karllange/physioworks-hep/pull/7). 1-tap required (`index.html`).
- `[Phone-Friendly]` Review [PR #7](https://github.com/karllange/physioworks-hep/pull/7) (`grok/patient-done-and-precautions`): Done checks, medication wording, clinician-only phase notes, MD Precautions, and the tighter print header. 1-tap required (`index.html`, `patient.html`, `hep-safety.js`).
- `[Phone-Friendly]` Open `index.html` and `patient.html` from `claude/upbeat-planck-k7ogpo` on GitHub Pages or locally and decide whether the brand pass goes forward as a PR.
- `[Mac/PC Deep Build]` Commit the remaining `cursor/rcr-conflicts-and-catalog-review` changes (stale-ID cleanup, EMR UI polish, `AI_HANDOFF.md`), visually inspect `index.html` and `patient.html` in the browser, and open/approve PR into `main` (GitHub Pages).
- `[Phone-Friendly]` Decide whether to archive or delete the 214 unreferenced files (6.55 MB) in `assets/` (mostly legacy numbered `.jpg`/`.webp` duplicates and 8 removed-ID `.webp` files).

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

## Next Immediate Micro-Step

- [Phone-Friendly] Karl checks the live Dictate Plan matcher at karllange.github.io/physioworks-hep/ after GitHub Pages finishes building `47062ec`.

## Gemini Review Log

Newest entry first. Each entry: date, PR, verdict, applied fixes, skipped suggestions and why.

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
