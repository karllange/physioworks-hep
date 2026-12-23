# Agent workflow — PhysioWorks HEP Engine

Google Antigravity (lead repo execution agent), Gemini, Cursor Composer, and Claude work this repo. Read this file and `AI_HANDOFF.md` at the start of every session.

> **Ecosystem-Wide Grok / xAI Lockout:** Grok and xAI models (and legacy `grok/*` branches) are permanently locked out of all PhysioWorks repositories, including `physioworks-hep`. Do not use Grok/xAI tools, grant Grok access, or create `grok/*` branches on this repo.

> **Illustration exception (Karl, Dec 23 2026; agreed by Michael Kovach, PT):** Grok image generation may be used to make zero-PHI exercise line drawings from the prompts in `docs/asset_batches/` and `docs/drawing-brief.md`. Prompts and outputs must contain no patient data, no real person's likeness, and no photos of patients. Grok still gets no repo access, writes no code, and authors no branches or PRs: a person or an approved agent reviews each drawing and commits it on an approved branch. Everything else in the lockout stands.

## About this repo

PhysioWorks HEP Engine: an in-house, zero-PHI Home Exercise Program (HEP) builder and mobile patient viewer (per `README.md`), deployed via GitHub Pages from `main` to the custom domain `https://hep.physioworks.clinic/` (configured in `CNAME`).

- **Static UI:** `index.html` (clinician HEP builder, shared-computer convenience passcode gate `PW` + current year, e.g., `PW2026`, stored in `localStorage` key `pw_clinician_auth`) and `patient.html` (no gate; mobile patient viewer with local daily progress tracking and multi-language support).
- **Styling:** Compiled Tailwind CSS (`styles/tailwind.css`, rebuilt via `npm run build:css` from `styles/tailwind.input.css` + `tailwind.config.js`) and shared brand styles (`styles/brand.css`). Always commit rebuilt `styles/tailwind.css` so GitHub Pages requires no build step.
- **Clinical Data & Engine:** 289+ illustrated exercises in `exercises.json` (0 missing illustrations; goal: 400+ catalog), 89 protocol phases in `protocols.json` + source documents in `protocols/`, contraindication and safety engine in `hep-safety.js`, public clinic contact config in `clinics.js`, translations in `i18n/` (`es.js`, `ru.js`, `uk.js`), and helper/suggestion/scrubber/ingest scripts in `scripts/`.
- **Tests:** Automated unit/engine suite in `tests/run.js` (`node tests/run.js`), protocol conflict check in `scripts/check_protocol_conflicts.js`, and headless browser suite in `tests/browser.js`.
- **Agentic Web / GEO-First Discovery:** Root `llms.txt`, `robots.txt`, canonical links, meta descriptions, and strictly educational `Schema.org` JSON-LD in `index.html` and `patient.html`.
- **Default branch:** `main`. Per `README.md`, Karl Lange, PT leads core engine architecture and implementation, and Michael Kovach, PT leads clinical direction, protocol QA, and exercise review.

**Goals** (ongoing): expand toward a 400+ illustrated exercise catalog, continue surgeon protocol ingestion and clinician review of translations/protocols, maintain automated contraindication filters, and keep clinical line illustrations (navy-on-white) consistent.

## Cross-Platform Host & Workspace Conventions

- **Dell Windows (Primary Execution Host):** `C:\Development\physioworks-hep` using PowerShell (`;` command chaining and `$LASTEXITCODE` checks; avoid assuming bash-only `&&`/`||` or POSIX tools).
- **Mac Mini (macOS):** `~/Development/physioworks-hep` using `zsh`.
- **Strict OneDrive Ban:** NEVER store, clone, build, or sync repositories, scripts, or workspaces inside OneDrive, iCloud Drive, or any cloud-synced desktop/documents folder. Work exclusively inside `C:\Development\` (Dell) or `~/Development/` (Mac Mini).
- **`PHI_Vault` Isolation:** Real clinical or patient documents live strictly in local isolated `PHI_Vault` storage outside git repositories. NEVER copy, reference, link, or commit anything from `PHI_Vault` into `physioworks-hep` or any public/cloud repository.

## Master Project Blueprint Manager

Every agent that works in `physioworks-hep` (Google Antigravity, Gemini, Cursor Composer, Claude) follows the same loop:

1. **Start of session:** read `AGENTS.md`, then `AI_HANDOFF.md`, before touching anything. Verify local `main` against `origin/main` cleanly before branching.
2. **During the session:** work ONLY on an `antigravity/*` branch (or an approved feature branch: `feat/*`, `fix/*`, `docs/*`, `cursor/*`; legacy `grok/*` is retired) and open a pull request against `main`. Never push directly to `main`. Never force-push.
3. **End of session:** update `AI_HANDOFF.md`: Completed Today (dated), Pending Tasks, the Next Immediate Micro-Step (tagged `[Phone-Friendly]` or `[Mac/PC Deep Build]`), and the Gemini Review Log when a review ran. Record facts only: what changed, which PR or commit, verification results, and what is still open.

## Agents

- **Google Antigravity — Lead Repo Execution Agent.** Owns cross-repo maintenance, protocol/GEO standardization, test verification, branch hygiene (`antigravity/*`), and PR submission.
- **Gemini — Lead Architect & Clinical Safety Reviewer.** Owns architecture decisions, clinical safety review (`gemini-3.5-flash` where configured), and task queue guidance.
- **Cursor Composer — Local Builder.** Implements scoped features and UI/catalog updates on feature branches (`cursor/*`, `feat/*`, `fix/*`) from the current plan.
- **Claude — Clinical UI & Content Collaborator.** Assists with UI polish, documentation, and scoped branch contributions under the same zero-PHI and PR review rules.
- **Grok / xAI — LOCKED OUT.** Permanently prohibited from accessing, editing, or authoring branches/PRs on PhysioWorks repositories. Only exception: generating zero-PHI exercise drawings, as described at the top of this file.

## Hybrid Auto-Merge (Karl, Oct 31 2026 — Updated for `antigravity/*`)

1. **Auto-merge permitted (no need to wait for Karl).** Once clinical safety verification passes (including `gemini-3.5-flash` review when available) and fixes following Karl's rules are applied, the agent may open the PR, Squash & Merge it, and delete the branch itself, for any PR that ONLY touches:
   - exercise catalog JSON (`exercises.json`) content edits
   - illustrations and exercise images in `assets/`
   - protocol drafts (`protocols.json`, files in `protocols/`)
   - `AGENTS.md`, `AI_HANDOFF.md`, `docs/`, and README files

   After merging, send Karl a brief summary.
2. **Manual approval required (Karl's 1-tap).** Any PR that changes any of the following stays open until Karl approves it:
   - core filter engine code (`hep-safety.js`, contraindication filters, program-building logic)
   - UI and served pages (`index.html`, `patient.html`, any CSS/JS, `clinics.js`, `i18n/`, `llms.txt`, `robots.txt`)
   - `scripts/` and any build, deploy, or workflow config
3. **Mixed PRs wait.** If a PR touches both allowed and gated files, the whole PR waits for Karl.
4. Work ONLY on `antigravity/*` or approved feature branches (`feat/*`, `fix/*`, `docs/*`, `cursor/*`). Legacy `grok/*` branches are retired and prohibited. Never push directly to `main`/`master`. Never force-push.

## gemini-3.5-flash API Audit

1. When running in an environment with `/home/box/tools/gemini_review.py`, save the PR diff to a file and run `python3 /home/box/tools/gemini_review.py <diff-file> gemini-3.5-flash`. (If that helper is unavailable on the current host, run all local unit/conflict/schema validations and note the unavailability in `AI_HANDOFF.md`.)
2. Apply only the fixes that follow Karl's rules in this file. Do not add prices, guarantees, refund terms, discounts, or clinical claims because a reviewer suggested them. Those are Karl's decisions.
3. If the review flags a real compliance or safety issue that cannot be fixed within these rules, leave the PR open and tell Karl why.
4. Log the result in `AI_HANDOFF.md` (Gemini Review Log) as **"Gemini Clinical Safety Check Approved (gemini-3.5-flash)"** with the date, the PR, the verdict, what was applied, and what was skipped and why.

## Pre-Production PHI Lockout Gate (Final-Stage Security Gate)

- **Ecosystem-Wide Grok Lockout:** Grok/xAI models are permanently barred from all PhysioWorks repositories, regardless of phase. The illustration exception at the top of this file covers image generation only, never PHI, and never once the PHI lockout gate applies.
- **HALT condition.** Before any clinical or local Gemma project moves from synthetic test data to live clinical or PHI integration, or connects to any `@physioworks.clinic` BAA endpoint, all non-BAA agents must **stop work** and have Karl verify access revocations and Fine-Grained Token boundaries excluding that repo. No agent continues on that repo until Karl confirms the access change.
- **Zero-PHI, always.** No protected health information and no patient-identifiable data in the repo, commits, branches, issues, pull requests, logs, test fixtures, screenshots, or handoff notes. That includes names, dates of birth, contact details, record or claim numbers, referral documents, and diagnoses tied to a person. Use synthetic or placeholder data only.
- If PHI is found: stop immediately. Do not copy it anywhere. Record only its location (file path or URL) in `AI_HANDOFF.md` and tell Karl.

## Secrets Hygiene

- Never commit, paste, or log secrets: Stripe secret or restricted keys, `GEMINI_API_KEY`, GitHub or other access tokens, private keys, passwords, or webhook URLs/secrets.
- Secrets live in environment variables or a secret store, never in the repo or in `AI_HANDOFF.md`.
- Keep `.env` in `.gitignore`. This site is pure static HTML/JS with no runtime secrets in the client repo; do not create spurious `.env` files unless a local tool requires one (and never commit it).
- If a secret is found, report the file path only and recommend rotating it. Never paste the value.

## Review list (clinic director, Dec 23 2026)

- Anything that needs a clinician decision about an exercise goes in the app's review list: "Flag for review" in the exercise detail view, or "Add a general note" in Review list. Notes are stored in Supabase (`docs/supabase_review_flags.sql`). Do not open GitHub issues for these; the clinic director works through the list in batches.
- Notes are about exercises, never patients. The app strips identifiers before saving.

## PhysioWorks HEP Engine Guardrails

- **Strict Zero-PHI.** This is a public repo. No patient names, programs assigned to a real person, screenshots of a patient's HEP, or referral documents. Example programs use synthetic data only.
- **Strict Clinical Copy Rules.** Exercise content, page metadata, `llms.txt`, and structured data (`JSON-LD`) are strictly educational. Cues and descriptions must NOT claim to treat, cure, diagnose, or prevent any condition. A licensed clinician selects and doses exercises for each patient.
- **Clinical line illustrations:** navy-on-white, consistent style, no real patient likeness.
- **Protocol drafts:** mark protocol drafts clearly until a clinician has reviewed them.
- **Safety-critical engine:** Contraindication filter logic (`hep-safety.js`), print layout, and clinician passcode gate (`PW2026` / `pw_clinician_auth`) must remain intact and pass `node tests/run.js` and `node scripts/check_protocol_conflicts.js`; code/UI PRs are always Karl's 1-tap, never auto-merged.
