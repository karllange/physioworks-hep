# AI Handoff Clipboard — physioworks-hep (PhysioWorks HEP Engine)

Shared session clipboard for **Google Antigravity**, **Cursor**, **Gemini**, and **Claude** working in `physioworks-hep`. Newest entry in each section goes first.

> **STRICT ZERO-PHI, PHOTO METADATA & GROK LOCKOUT:** Zero patient identifiers anywhere in code, URLs, or handoff notes, and **zero identifiable patient faces, clinic charts, or EXIF metadata** in `assets/`. Raw reference photos stay isolated in local `PHI_Vault`. Grok models are barred from clinical code/protocols and Workspace integrations.

---

## Section 0: Blueprint Manager Shared State (All Authorized Agents)

### Completed Today

#### 2026-11-14 — Google Antigravity `[Dell Windows]`

- **Dell Workspace Migration & OneDrive Removal:** Verified repository migration to `C:\Development\physioworks-hep` (paired with `~/Development/physioworks-hep` on the Mac Mini) and removed all `OneDrive` path dependencies.
- **`PHI_Vault` Isolation:** Enforced strict local `PHI_Vault` isolation outside all Git trees so raw clinic reference photos never enter `C:\Development\physioworks-hep` or cloud endpoints.
- **Fast-Forwarded Local `main` Safely:** Fast-forwarded local `main` (`e1c1450` -> `c84799d`, *map 21 clinical photo assets into exercises schema*) to match `origin/main` without disturbing active feature branch `feature/hep-asset-ingest-knee-progression-batch` (`9f9562b`).
- **Standardized `AGENTS.md` & `AI_HANDOFF.md`:** Created root `AGENTS.md` and `AI_HANDOFF.md` on branch `docs/standardize-agents-handoff` (branched off `main` at `c84799d`), codifying Zero-PHI rules, zero-face/zero-EXIF HEP photo & illustration standards, Grok clinical lockout, and Dell Windows (`venv\Scripts\python.exe`) vs. Mac Mini (`.venv/bin/python`) conventions.

### Pending Tasks

- Review and merge `docs/standardize-agents-handoff` into `main`.
- Review/merge open asset batch branch `feature/hep-asset-ingest-knee-progression-batch` (`9f9562b`, synced with `origin`) and verify `feature/hep-asset-ingest-ankle-foot-priority` (`7749511`) merge status against `main`.
- Run EXIF/metadata verification across ingested `.webp` files in `assets/` and continue closing remaining illustration gaps in `docs/asset_gaps.md` with Michael Kovach, PT's clinical QA sign-off.

### Next Immediate Micro-Step

- `[Phone-Friendly]` Review PRs for `docs/standardize-agents-handoff` and `feature/hep-asset-ingest-knee-progression-batch`.
- `[Mac/PC Deep Build]` Rebase or merge `main` (`c84799d` + standardized `AGENTS.md`) into active asset ingestion workflow and batch-generate the next priority ankle/spine/shoulder `.webp` line-art illustrations.

---

### Contemporaneous R&D & Two-Track Billing Log — Realistic Solutions, Inc.

Record entries contemporaneously when work occurs (facts only; no retrospective estimates).

#### Track 1: Danny / Rehab Expert & Consulting LLC

| Date | Hours | Work | Billing Status |
| :--- | :--- | :--- | :--- |
| | | | |

#### Track 2: IRC §41 Four-Pillar R&D Log

| Date | Permitted Purpose | Technological in Nature | Elimination of Uncertainty | Process of Experimentation | Evidence (Branch / Commit / PR) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 2026-11-14 | Cross-platform Zero-PHI & HEP asset metadata governance (`AGENTS.md`, `AI_HANDOFF.md`). Setup record only. | — | — | — | `docs/standardize-agents-handoff` |

---

## Section 1: Active Blueprint Status (Antigravity + Gemini + Cursor)

- **2026-11-14 — Google Antigravity `[Dell Windows]`**
  - **Blueprint:** Zero-PHI static clinician builder (`index.html`) + mobile patient viewer (`patient.html`) backed by `exercises.json`, `protocols.json`, `protocols/`, and `800x800` `.webp` clinical line illustrations (`assets/`).
  - **Decisions:** Local `main` synced to `origin/main` (`c84799d`); `feature/hep-asset-ingest-knee-progression-batch` preserved untouched at `9f9562b`; strict zero-identifiable-face / zero-EXIF rule codified in `AGENTS.md`.
  - **Queue:** Merge `docs/standardize-agents-handoff` -> finalize knee progression batch PR -> continue `docs/asset_gaps.md` batch ingestion.

---

## Section 2: QA, Asset & Privacy Verification Notes

- **2026-11-14 — Google Antigravity `[Dell Windows]`**
  - Verified clean working tree across `feature/hep-asset-ingest-knee-progression-batch` (`9f9562b`) and fast-forwarded `main` (`c84799d`).
