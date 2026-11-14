# AGENTS.md — physioworks-hep (PhysioWorks HEP Engine)

Shared operational guardrails for **Google Antigravity**, **Cursor (Local / Cloud)**, **Gemini**, and **Claude** agents working in `physioworks-hep` (in-house, Zero-PHI Home Exercise Program builder and mobile patient viewer led by **Karl Lange, PT** and **Michael Kovach, PT**).

Read this file and `AI_HANDOFF.md` at the start of every session before editing files or running scripts. Update `AI_HANDOFF.md` at the end of every session with the date, agent runtime, host machine (`[Dell Windows]` or `[Mac Mini macOS]`), and factual summary of changes.

---

## 1. Master Project Blueprint Manager Loop

1. **Start of session:** Read `AGENTS.md`, then `AI_HANDOFF.md`, before modifying code, schemas (`exercises.json`, `protocols.json`), or assets (`assets/`).
2. **During the session:** Work on a feature/docs/fix branch (`feature/*`, `feat/*`, `fix/*`, `docs/*`) and open a pull request. **Never push directly to `main`. Never force-push.**
3. **End of session:** Update `AI_HANDOFF.md` (Completed Today, Pending Tasks, Next Immediate Micro-Step tagged `[Phone-Friendly]` or `[Mac/PC Deep Build]`, and Contemporaneous Two-Track Billing / IRC §41 R&D Log).

---

## 2. Cross-Platform Dell (Windows) & Mac Mini (macOS) Conventions

Development and asset ingestion alternate between Karl's **Dell workstation (Windows / PowerShell)** and **Mac Mini (macOS / zsh)**:

| Convention | Dell (Windows) | Mac Mini (macOS) |
| :--- | :--- | :--- |
| **Canonical Repo Path** | `C:\Development\physioworks-hep` | `~/Development/physioworks-hep` (`/Users/karllange/Development/physioworks-hep`) |
| **Python Script Interpreter (`scripts/`)** | `venv\Scripts\python.exe` (or `.venv\Scripts\python.exe`) | `.venv/bin/python` (or `venv/bin/python`) |
| **Shell Default** | PowerShell (`pwsh` / Windows PowerShell) | `zsh` / `bash` |
| **Static Preview** | Local static HTTP server (`index.html` clinician builder, `patient.html` mobile viewer) | Local static HTTP server (`index.html`, `patient.html`) |

### Strict OneDrive Ban & Local `PHI_Vault` Isolation

- **Strict Ban on OneDrive Paths:** **NEVER** clone, sync, link, or run this repository, asset batches, or Python virtual environments inside `OneDrive` (`C:\Users\karll\OneDrive\...`).
- **`PHI_Vault` Isolation:** Any raw clinic reference photographs, clinician camera-roll captures, or patient-adjacent media on authorized local hardware must stay strictly isolated in `PHI_Vault` **outside** `C:\Development` and `~/Development`. Raw clinic photos must never be copied into `assets/`, `docs/`, or `scripts/`.

---

## 3. Strict Zero-PHI Boundary & HEP Illustration / Photo Metadata Rules

`physioworks-hep` is strictly **Zero-PHI by architecture** — patient exercise handouts and URLs carry anonymous exercise selections/parameters only, never patient identities.

### Zero-PHI Code, URL & Storage Rules

- Never store, serialize, log, or commit real patient names, dates of birth, medical record numbers, WA L&I / insurance claim numbers, phone numbers, emails, clinical chart notes, or diagnoses tied to an individual in `index.html`, `patient.html`, URL query/hash state, `localStorage`, `exercises.json`, `protocols.json`, `protocols/`, commits, PRs, or `AI_HANDOFF.md`.
- Use only generic clinical protocol names and synthetic placeholder strings in tests and previews.

### Strict HEP Photo, Illustration & Metadata Rules (`assets/` & `scripts/`)

- **Zero Identifiable Patient Faces or Clinic Charts:** Committed exercise visuals in `assets/` must contain **zero identifiable patient or staff faces, name badges, tattoos/unique identifiers, clinic wall schedules, whiteboards, or chart screens**.
- **Strip All EXIF / XMP / Camera Metadata:** Every `.webp` / `.png` / `.jpg` asset ingested into `assets/` must have all EXIF, GPS, device serial, timestamp, and author metadata stripped before commit, and must use clean slug filenames matching `exercises.json` IDs (never camera roll or patient-derived filenames).
- **Standard Illustration Spec:** Navy-blue clinical line art on a solid `#FFFFFF` white background, high contrast for black-and-white printing, `800x800` square `.webp` composition, no watermarks or embedded patient labels.
- **No Raw Clinic Photos to Non-BAA Cloud Models:** Never upload raw clinic photographs containing patients or clinic interiors to external cloud image/vision APIs.
- **Emergency PHI Halt Protocol:** If any identifiable face, chart fragment, or PHI metadata is discovered in `assets/` or tracked files, **STOP IMMEDIATELY**. Do not duplicate the file or paste details into logs/PRs; record **only the file path** in `AI_HANDOFF.md` and alert Karl.
- **Pre-Production PHI Lockout Gate:** Before integrating `physioworks-hep` with any live EHR (`TheraOffice`), patient portal, or `@physioworks.clinic` BAA endpoint, all agents must **HALT** until Karl confirms HIPAA BAA hosting and security sign-off.

---

## 4. Model Guardrail (Grok Clinical & Workspace Lockout)

**Do NOT use any Grok / xAI model** (Grok Bot, Grok 4+, API calls, subagents, or model config strings) to write, review, or modify PhysioWorks clinical code (`index.html`, `patient.html`, `exercises.json`, `protocols.json`, `protocols/`, `scripts/`) or any Google Workspace clinic integration.

*(Note: While `docs/asset_gaps.md` contains legacy text prompts for generic anonymous line-art drawings, Grok agents/APIs are strictly barred from clinical codebase execution, clinical protocol logic, and Workspace integrations, and may never receive clinic reference photos.)*

---

## 5. Secrets Hygiene

- Never commit API keys (`GEMINI_API_KEY`, image-generation keys, GitHub tokens) in `scripts/` or tracked files. Read keys exclusively from environment variables or gitignored `.env` files.
