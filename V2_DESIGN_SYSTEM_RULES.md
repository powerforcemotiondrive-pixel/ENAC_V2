# ENAC V2 — Gold Standard Design System & Engineering Rules

**Status:** Mandatory across all `ENAC_V2` projects (`GSEA_semester_1`, `GSEA_semester_2`, `GSEA_semester_3`, `GSEA_teachers`, `GSEA_studio`, `IENAC_1_aviation`, and all future modules).  
**Reference Implementation:** `GSEA_semester_1` (`V2.0.1`) & `GSEA_teachers`.  
**Policy:** Zero deviation. Every project must follow the exact same structure, typography, geometry, and `#009FE3` color scheme.

---

## 1. Unified ENAC Color Scheme

No per-module rainbow themes (no orange/emerald/indigo/amber module switching). Every track and every module uses the exact same ENAC institutional palette:

| Token / Role | Hex / Tailwind Class | Usage |
|---|---|---|
| **Primary Accent (ENAC Sky Blue)** | `#009FE3` (`bg-[#009FE3]`, `text-[#009FE3]`, `border-[#009FE3]`) | Active tab underlines, primary CTA buttons, sidebar active left border & index number, version badges, kickers, indicator squares |
| **Accent Hover / Accessible Text** | `#0284c7` (`hover:bg-[#0284c7]`, `text-[#0284c7]`) | Button hover states, inline sky-blue text links & badges on light surfaces |
| **Accent Active / Pressed** | `#0369a1` (`active:bg-[#0369a1]`) | Active button press state |
| **Soft Sky Tint** | `#f0f9ff` (`bg-sky-50`), `#e0f2fe`, `#bae6fd` (`border-sky-200`) | Active badges (`ACTIVE LESSON`, `Course Roadmap`, `FE Tip`), subtle highlight surfaces |
| **Dark Chassis** | `#1e293b` / `#374151` / `#1f2937` / `#0f172a` | Top header bar, navigation ribbon, bottom status footer |
| **Sidebar Surface** | `#f1f5f9` (`bg-slate-100`) | Left navigation directory |
| **Canvas & Content** | `#f1f5f9` (body) / `#ffffff` (deck & cards) / `#f8fafc` (`bg-slate-50/50` inner workspace) | Solid neutral backgrounds; **no** body dot-matrix pattern |
| **Borders** | `#cbd5e1` (`border-slate-300` outer frame), `#e2e8f0` (`border-slate-200` cards/dividers) | Crisp `1px` structural hairlines |
| **Text Hierarchy** | `#0f172a` (`text-slate-900`), `#334155` (`text-slate-700`), `#475569` (`text-slate-600`), `#64748b` (`text-slate-500`) | High-contrast neutral slate ink |

### Header Dot-Matrix Surface (Header & Footer Chassis Only)
```css
.textured-surface,
#deck-header {
  background-image: radial-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 0) !important;
  background-size: 16px 16px !important;
}
```
- **Prohibited:** Glossy inset bevels, spotlight radial gradients, or linear depth gradients on headers/footers.

---

## 2. Typography (Self-Hosted IBM Plex)

All projects must bundle the 7 `.woff2` font files in `./fonts/` for 100% offline/SCORM reliability:
- `ibm-plex-sans-latin-{400,500,600,700}-normal.woff2`
- `ibm-plex-mono-latin-{400,500,600}-normal.woff2`

### `src/input.css` `@theme` Block
```css
@theme {
  --font-sans: "IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
}
```
- Set `font-sans antialiased text-slate-900` on `<body>` across `src/template.html` and all standalone HTML pages (`portfolio.html`, `admin.html`, `immersion.html`, etc.).
- **Font Weight Discipline:**
  - Use `font-bold` (`700`) for primary headings (`<h1>`–`<h3>`) and `font-semibold` (`600`) for titles, buttons, active tabs, and labels.
  - **Prohibited:** `font-black` and `font-extrabold` anywhere in HTML or JS templates.
- **Monospace (`font-mono tabular-nums`):** Required for index prefixes (`00`, `01`), course codes (`LV101E`), kickers, timestamps, IPA transcriptions, and version badges (`V2.0.1`).

---

## 3. Sharp Geometry & Visual Restraint

- **Zero Rounded Corners:** Use `rounded-none` on all Tailwind elements and `border-radius: 0;` in custom CSS (including scrollbars and `@media print`).
  - **Prohibited:** `rounded`, `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-full` in any `class="..."` or `.className`.
  - *(Exception: SVG attributes `stroke-linecap="round"` and `stroke-linejoin="round"` remain untouched.)*
- **Flat Surfaces:** Rely on crisp `1px` borders (`border-slate-200`, `border-slate-300`), never drop shadows or heavy elevation.
  - **Prohibited:** `shadow-2xs`, `shadow-xs`, `shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`, `shadow-inner`, `hover:shadow*` (only the outer `.moodle-deck-canvas` frame may carry `border border-slate-300 shadow-sm`).
- **Calm Interactions:** Use `transition-colors` (`150ms–200ms`).
  - **Prohibited:** `hover:-translate-y-*`, `active:translate-y-0`, `hover:translate-x-*`, `animate-pulse`, `backdrop-blur-*`, and glowing `boxShadow` halos.

---

## 4. Hub Geometry & Navigation Chrome

### Outer Frame Dimensions
- **Outer Wrapper:** `w-[98%] sm:w-[96%] max-w-[1440px] mx-auto px-2 sm:px-4 py-3 font-sans`
- **Deck Canvas (`.moodle-deck-canvas`):**
  - Mobile: flex column, auto height.
  - Desktop (`@media (min-width: 768px)`): `height: 690px; min-height: 690px; max-height: 690px;`
  - `.workspace-split`: flex row on desktop, `height: 100%;`

### Top Header (`#deck-header`)
- Single-row institutional bar (`px-4 sm:px-6 py-3`, `font-sans`):
  - **Left:** White plate (`bg-white px-2 py-1 rounded-none`) holding `images/enac_rf_logo.png` (`h-7 sm:h-8`), thin vertical divider (`border-l border-white/20 pl-3`), title in `IBM Plex Sans` (`text-base sm:text-lg font-semibold tracking-tight text-white`), and course code badge in `IBM Plex Mono` (`LV101E` / `LV121E`).
  - **Right:** Neutral module subtitle (`font-mono text-xs text-slate-300`).
  - **No top-right navigation controls** (`Previous`, `Next`, `1 of N` counter, and header Portfolio button are removed).

### Navigation Ribbon (`#flight-deck-ribbon`)
- **Left-grouped controls:** Track switcher (`AG` / `AT`) and Module switcher (`MOD 1` / `MOD 2` / `MOD 3`) grouped on the left, separated by a thin vertical divider (`border-l border-white/15 pl-2.5 sm:pl-4`).
- **Right:** Promotion / e-Campus link (`GSEA 26A ↗`).
- **Box-Free Underline Tabs:** No outer `bg-black/40 border` boxes around switchers. Active tab = white `font-semibold` text + `border-b-2 border-[#009FE3]`; inactive tab = `text-slate-400 hover:text-white border-b-2 border-transparent`.

### Left Sidebar (`.sidebar-menu`)
- Desktop width: `15rem` (`w-full md:w-60`), background `#f1f5f9` (`bg-slate-100`), right border `1px solid #e2e8f0`.
- Header: `px-3 py-2 text-[10px] font-mono uppercase tracking-wider text-slate-500 border-b border-slate-200 bg-slate-100` (`Contents Menu`).
- **Flat Menu Rows (`#deck-menu`):**
  - Flush full-width rows (`px-3 py-1.5 rounded-none flex items-baseline gap-2.5 text-[13px]`).
  - Bare monospace index prefix (`00`, `01`, …) — **no** pill/box border around numbers, **no** right-side chevron SVG.
  - Strip redundant `Session N - ` prefix from menu item labels (`page.title.replace(/^Session\s+\d+\s*[-–:]\s*/i, '')`).
  - Active row: `bg-white text-slate-900 font-semibold border-l-2 border-[#009FE3]` with `#009FE3` index number.
  - Inactive row: `border-l-2 border-transparent text-slate-700 hover:bg-slate-200/70 hover:text-slate-900` with `text-slate-400` index number.
  - Left-aligned mono section headers (`Core Lessons`, `Admin & Guides`, `Portfolio`) with `border-t border-slate-200/80`.
  - Dedicated **Portfolio** section & deck card (`isPortfolio: true`) at the bottom of each module.

### Bottom Status Footer
- **No** green status dot (`bg-emerald-400`) on the left.
- Left: `font-mono text-xs text-slate-200` status text.
- Center: Fullscreen toggle button (`w-7 h-7 rounded-none`).
- Right: Curriculum label + Phil PARRIS `(LH/LAN)` + version badge (`font-mono text-[#009FE3] font-semibold bg-black/40 px-1.5 py-0.5 rounded-none border border-white/10 text-[10px]`, format `V2.x.x`) + white ENAC logo.

---

## 5. Content & Inline Workspace Architecture

### Noticeboard (`Card 00`)
- Compact arrival banner: `h-36 sm:h-44 md:h-48`, `p-4 sm:p-5`, `#38bdf8` mono kicker.
- Course Roadmap card: clean white card with `border border-slate-200 border-t-2 border-t-[#009FE3]` (no pastel gradients).

### Session Briefing Card (`#deck-card-view`)
- Asymmetric **`8 / 4` grid** (`grid-cols-1 md:grid-cols-12`):
  - Left briefing card: `md:col-span-8`.
  - Right photo (`#image-container`): `md:col-span-4 aspect-[4/3] min-h-[200px] max-h-[260px] rounded-none border border-slate-200`.

### Inline Workspaces (No Slide-Over Drawers)
- Resource Workspace (`#deck-resource-modal`) and Portfolio Workspace (`#deck-portfolio-modal`) render **inline inside `.content-panel`** — never as fixed right-hand slide-over drawers with dimmed backdrops or duplicate dark headers/footers.
- Sticky white editorial sub-bar (`sticky top-0 z-20 bg-white border-b border-slate-200`):
  - Top row: `← Back` (`text-xs font-medium text-slate-600 hover:text-[#009FE3]`) `|` mono context tag (`#modal-tag`) + subtle `Esc to return` hint.
  - Bottom row: Flat `#009FE3` underline tabs (`pb-2 border-b-2`).
- Clicking any item in the left sidebar immediately closes any open inline workspace and displays the selected card.
- **No "My Notes" (`notepad`) tab:** Removed from all lesson workspaces.

### Lesson Content Headers
- **Prohibited:** Full-width overlaid-text photo banners, `DIGITAL WORKSHEET` summary boxes, and dark `How to Use This Platform` bars.
- **Required:** White editorial header (`flex flex-col sm:flex-row items-stretch justify-between bg-white`) with:
  - **Left:** `#009FE3` mono kicker, `font-bold tracking-tight text-slate-900` title, `text-slate-600` subtitle, and inline **Lesson Worksheet (PDF)** (`bg-[#009FE3] hover:bg-[#0284c7] text-white`) or **Print / Save Lesson PDF** button.
  - **Right:** Compact `4:3` photo (`w-full sm:w-48 md:w-52 aspect-[4/3] border-t sm:border-t-0 sm:border-l border-slate-200`).

---

## 6. Print, Build & SCORM Packaging Checklist

Every project release must satisfy all of the following before committing or exporting:

1. **Manifest & Assets:**
   - All 7 `.woff2` files in `fonts/` and `images/enac_rf_logo.png` are listed in `imsmanifest.xml`.
   - `'fonts'` is included in `package-scorm.js`, `package-moodle.js`, `package-iso.js`, `package-esoleau.js`, and `generate-checksums.js`.
2. **Version Parity:**
   - `package.json`, `src/template.html` footer, `src/js/02-config.js` `footerDesc`, `portfolio.html`, `admin.html`, and `11-admin-hub.js` all match the same `V2.x.x` version string.
3. **Build & Automated Checks:**
   - `npm run build` exits `0` (`validate-sessions.js` passes all sessions with 0 `undefined`, `build-html.js` passes `node -c` and `validateHtmlAttributes()`, Tailwind v4 compiles `output.css`).
   - Zero `rounded-(3xl|2xl|xl|lg|md|sm|full)` tokens remain in `class="..."` or `.className`.
   - Zero `DIGITAL WORKSHEET`, `How to Use This Platform`, or `My Notes` (`modal-tab-notepad`) references remain.
   - `package:scorm` and `package:moodle` verify 100% of `imsmanifest.xml` files on disk and sign `CHECKSUMS.sha256`.
