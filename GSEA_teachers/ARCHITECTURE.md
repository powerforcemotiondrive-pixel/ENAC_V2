# ENAC GSEA English Teachers Hub (`GSEA_teachers`) — System Architecture & Design Blueprint

## 1. Executive Summary & Identity
- **Repository Path**: `/Users/philparris/Documents/GSEA_teachers`
- **Application Type**: Standalone SCORM 1.2 Web Application, Universal Hybrid ISO, and Apple Mac DMG offline course administration portal.
- **Audience**: ENAC (École Nationale de l'Aviation Civile) English teaching team across the **Département Langues et Humanités (LH / LAN)**.
- **Core Purpose**: Central cockpit managing all four academic semesters (**S1, S2, S3, S4**) in a single dynamic interface: weekly teaching noticeboard, speaking warm-ups, curated cinema, VASAviation ATC debriefs, multi-semester syllabus calendars, Formative Evaluation (FE) tutorial rotas, student attendance/absence tracking, live grading calculations with Google Sheets cloud sync, and student learning portfolio analytics.

---

## 2. Layout & Visual Hierarchy (V2 Editorial Cockpit)

The application uses a **full-bleed Editorial Cockpit shell** (`min-h-screen flex flex-col`) pairing a micro-textured top header, a fixed left navigation rail (`md:w-56 bg-slate-100`), and a flat, high-legibility main workspace (`bg-slate-50/70`, `max-w-7xl mx-auto`).

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1. COCKPIT HEADER (.cockpit-header-surface): [ENAC] Title | S1•GSEA26A ↗     │
│                                              [S1][S2][S3][S4] [Print] [FS]   │
├──────────────────┬───────────────────────────────────────────────────────────┤
│ 2. LEFT SIDEBAR  │ 3. MAIN WORKSPACE (bg-slate-50/70, max-w-7xl mx-auto)     │
│  (md:w-56        │                                                           │
│   bg-slate-100)  │  - Tab 00: Overview (Clean White Editorial Header,         │
│                  │    4-col KPI strip, 3x3 Noticeboard/Cinema, Live Traffic) │
│  00 Overview     │  - Tab 01: Programme (Unified getTabHeaderHtml() + grid)  │
│  01 Programme    │  - Tab 02: Tutorial Rotas (FE 30m pair/trio slots)        │
│  02 Rotas        │  - Tab 03: Groups & Absences (Rosters + Absence Logger)   │
│  03 Groups       │  - Tab 04: Evaluation (20-pt grading + criteria rubrics)  │
│  04 Evaluation   │  - Tab 05: Portfolios (Reflections, keywords, compliance) │
│  05 Portfolios   │                                                           │
│                  │                                                           │
│ [ACTIVE SEM W49] │                                                           │
│ [QUICK LINKS]    │                                                           │
│  All Sites (13)→ │                                                           │
│ ←/→ sem  | Print │                                                           │
├──────────────────┴───────────────────────────────────────────────────────────┤
│ 4. SLIM FOOTER: GSEA Teachers Hub • Semester X      Phil PARRIS (LH/LAN)     │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Zone Breakdown:

#### Zone 1: Full-Bleed Cockpit Header (`#portal-header`)
- **Surface**: `.cockpit-header-surface` (`#1e293b` with subtle `16px` dot-matrix micro-texture and `border-b border-[#0f172a]`).
- **Left Side**: ENAC République Française logo (`images/enac_rf_logo.png`), `GSEA Teachers Hub` title, and active cohort eCampus pill (`#header-ecampus-link`, e.g., `S1 • GSEA26A ↗`).
- **Right Side**:
  - Segmented `S1`–`S4` semester switcher (`#semester-selector-group`) with ENAC Sky Blue (`#009FE3`) active state.
  - `Print` button and `Fullscreen` toggle (`#portal-fullscreen-btn`, hidden on mobile).

#### Zone 2: Fixed Left Sidebar (`<aside>`)
- **Surface & Responsiveness**: `w-full md:w-56 bg-slate-100 border-b md:border-b-0 md:border-r border-slate-200` on desktop; collapses to a horizontal scrollable tab strip (`flex-row overflow-x-auto`) on mobile.
- **Numbered Workspace Tabs (`#main-nav-tabs`)**: `00 Overview`, `01 Programme`, `02 Tutorial Rotas`, `03 Groups & Absences`, `04 Evaluation`, `05 Portfolios`. Active tabs use `bg-white text-slate-900 font-semibold border-l-2 border-[#009FE3] shadow-2xs`.
- **Active Semester Card (`#sidebar-semester-snapshot`)**: Compact white specification card (`bg-white border border-slate-200`) displaying dynamic ISO week (`#sidebar-current-week`, e.g., `W49`) and single-row key-value metadata (`Promotion`, `Cohort`, `Tracks`, `Milestone`).
- **Quick Links**: Direct links to `ENAC eCampus`, `Listening / Live Traffic`, `Past Articles Archive`, `Past Films Archive`, `BBC News`, `BBC Travel`, `SKYbrary Aviation`, and `All Curated Sites (13) →` (opens `#web-directory-modal`).
- **Pinned Utility Strip**: `←/→ semester` keyboard shortcut hint and `Print view` action.

#### Zone 3: Main Workspace (`#portal-main-scroll` / `#portal-content`)
Renders the active tab dynamically inside `max-w-7xl mx-auto space-y-4` on a flat `bg-slate-50/70` canvas:
- **Unified Tab Headers (`01`–`05`)**: `getTabHeaderHtml()` renders a consistent uppercase `font-mono` kicker, `text-2xl sm:text-3xl` title, 1-line subtitle, and right-aligned primary action (`Print Programme`, `Print A4 Rota Sheet`, `Absence Report (PDF)`, `Student Grade Reports (PDF)`, `Compliance Report (PDF)`).
- **Tab `00` Overview**:
  - *Clean White Editorial Header*: Banner-free white title bar (`ENAC • DÉPARTEMENT LANGUES (LH/LAN)`, `GSEA English Teachers Hub`, semester/track subtitle, and `Open Semester X on eCampus ↗` CTA), attached flush to the 4-column Telemetry KPI strip (`ACTIVE PROMOTION`, `COHORT HEADCOUNT`, `NEXT MILESTONE`, `PORTFOLIO SUBMISSIONS`).
  - *Weekly Noticeboard & Culture / Media (`WEEKLY_NOTICEBOARD_DATA`)*: Light-canvas typographic header with `Past Articles` / `Past Films` archive modals, single-line Listening Hub callout, and an aligned 2-column CSS Grid (`lg:grid-cols-2`) pairing 3 BBC articles with 3 IMDb films using `w-12 h-14` monochrome vector/monogram tiles.
  - *Recent Aviation Live Traffic & ATC Debriefs*: Compact 2-column side-by-side layout (`lg:grid-cols-2`) featuring `max-w-md` `youtube.com/embed/...` players (`referrerpolicy="no-referrer-when-downgrade"`) above Operational Incident Debrief notes for Case 01 (DFW Runway Evacuation) and Case 02 (Taxiway Collision).
- **Tab `01` Programme**, **Tab `02` Tutorial Rotas**, **Tab `03` Groups & Absences**, **Tab `04` Evaluation**, and **Tab `05` Portfolios**: Render inside flat `bg-white border border-slate-200 rounded-none` panels with `rounded-sm` status badges and `rounded-md` controls.

#### Zone 4: Slim Footer (`<footer>`)
- Displays `#footer-status` (`GSEA Teachers Hub • Semester X • Promotion`) on the left and `Phil PARRIS (LH/LAN)` on the right.

---

## 3. Technical Architecture & Modular Source Setup

To prevent codebase bloat, `GSEA_teachers` is organized into a **clean modular source tree (`src/`)** compiled automatically via `scripts/build-html.js`:

```
GSEA_teachers/
├── src/
│   ├── template.html              # V2 full-bleed shell, left sidebar, modals (#media-archive-modal, #web-directory-modal), print rules
│   ├── input.css                  # Tailwind CSS v4 source input & .cockpit-header-surface micro-texture
│   └── js/
│       ├── 01-auth-engine.js      # Authorship token, student pseudonymization mapping, escapeHtml
│       ├── 02-config-semesters.js # Multi-semester dataset (SEMESTERS_DATA for S1–S4)
│       ├── 03-core-deck.js         # Navigation state, semester switching, getCurrentIsoWeek(), getTabHeaderHtml(), view dispatcher
│       ├── 04-tab-overview.js     # Noticeboard (WEEKLY_NOTICEBOARD_DATA), cinema, live traffic
│       ├── 05-tab-evaluations.js  # Grading calculator, rubrics, Google Sheets sync
│       ├── 06-tab-calendar-rotas.js # Weekly calendar syllabi and FE tutorial rotas
│       ├── 07-tab-groups-absences.js # Student groups, absence logger, attendance dossiers
│       ├── 08-portfolio-data.js   # Embedded student reflection matrices (PORTFOLIO_DATA_S1..S4)
│       ├── 09-tab-portfolio.js    # Portfolio reflection views, compliance, dossiers
│       ├── 10-media-archive.js    # Media archive dataset, CURATED_WEB_DIRECTORY (13 sites), & modal handlers (#media-archive-modal, #web-directory-modal)
│       └── 11-footer-init.js      # DOMContentLoaded initialization hook
├── scripts/
│   ├── build-html.js              # Compiles src/template.html + src/js/*.js -> index.html
│   ├── validate-syntax.js         # AST & syntax validator using Node.js vm.Script
│   ├── update-media.js            # Ingests media-latest.csv and updates src/js/04 & 10
│   ├── update-portfolio.js        # Ingests portfolio CSV and updates src/js/08
│   ├── package-scorm.js           # Packages dist/GSEA_Teachers_SCORM.zip
│   ├── package-iso.js             # Generates Universal ISO & Apple Mac DMG
│   └── backup.js                  # Automated dated backup bundler
├── data/
│   ├── media-latest.csv           # Git-ignored weekly media curation input
│   ├── portfolio-s1-latest.csv    # Git-ignored student reflection CSV
│   └── portfolio-s1.json          # Anonymized parsed student reflection dataset
├── imsmanifest.xml                # SCORM 1.2 package manifest
├── package.json                   # Build and packaging scripts
└── index.html                     # Automated compiled distribution artifact (DO NOT EDIT DIRECTLY)
```

---

## 4. Build, Validation & Packaging Pipeline

### ⚠️ Invariant Rule: NEVER Edit `index.html` Directly!
`index.html` is an automated build artifact. All human-editable source code resides in `src/template.html` and `src/js/*.js`. Any manual edits made directly to `index.html` **will be overwritten** during the next build!

### Core Runbook Commands:
1. **`npm run build:html`**:
   - Runs `scripts/build-html.js`.
   - Validates that every HTML tag attribute opened with `="` has a matching closing `"` before `>`.
   - Runs pre-flight `node -c` syntax validation on each JS module in `src/js/`.
   - Concatenates modules and injects them into `<!-- INLINE_APP_SCRIPTS -->` in `src/template.html`, prepending the DO NOT EDIT warning banner, generating `index.html`.
2. **`npm run build:css`**:
   - Compiles Tailwind CSS v4 minified into `output.css` using `npx @tailwindcss/cli`.
3. **`npm run build`**:
   - Runs `build:html` followed by `build:css`.
4. **`npm test`**:
   - Runs `scripts/validate-syntax.js`, compiling inline `<script>` blocks inside isolated Node.js `vm.Script` contexts to guarantee 0 AST or syntax errors exist before release.
5. **`npm run package`**:
   - Executes `npm run build` + `npm test`.
   - Validates asset integrity against `imsmanifest.xml`.
   - Signs all assets with cryptographic SHA-256 tokens (`CHECKSUMS.sha256`).
   - Injects real student names strictly into temporary staging files from local `students.private.json`.
   - Bundles `dist/GSEA_Teachers_SCORM.zip` (2.16 MB).
   - Generates Universal Hybrid ISO (`dist/GSEA_Teachers_Offline.iso` — 3.72 MB).
   - Generates Native Apple Mac DMG (`dist/GSEA_Teachers_Mac.dmg` — 2.18 MB).

---

## 5. Security & Student Privacy Invariants (PII Rules)

- **100% Anonymized Git Codebase**:
  - The Git codebase (`src/`, `index.html`, and `data/`) contains **zero real student names**.
  - All students are identified by anonymous IDs (`GRPA001`–`GRPA010`, `GRPB001`–`GRPB009`).
- **Private Identity Isolation**:
  - Real student names reside exclusively in `students.private.json` and raw CSV files on the instructor's local machine.
  - `students.private.json` and raw `*.csv` files are permanently ignored by `.gitignore`.
- **Packaging Injection Only**:
  - Real student names are only injected into staged files during the packaging step (`package-scorm.js` and `package-iso.js`), leaving the Git working tree completely anonymous.
- **Strict Prohibition of the Term "Faculty"**:
  - The word `"faculty"` is strictly prohibited across UI copy, headings, and labels per the global style guidelines; human-friendly terms (`Teachers`, `Teaching Team`, `Teacher Notes`) are used instead.
