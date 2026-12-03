# Landing Page Structure (`/`)

This document maps every visual section of the **Legit** (`Pohon Karier Hukum` MVP `v1.1.0`) landing page from top to bottom so you can easily reference any section when requesting edits or feedback.

- **Main page file:** `src/app/page.tsx`
- **Layout wrapper (Navbar, Footer, Cursor, Smooth Scroll, Paper Grain):** `src/app/layout.tsx`
- **All UI copy (ID / EN):** `src/data/i18n.ts`
- **16 Legal Professions & 5 Clusters Data:** `src/data/trees.ts`
- **Warm Botanical Editorial Illustrations (`04`-`06`):** `public/images/illustrations/`

---

## Quick Section Reference

| # | Section Name | Visible Tag / Headline (ID) | Source & Lines | Key Components & Assets |
|---|---|---|---|---|
| 0 | **Navbar** | `Legit` / `Pohon Karier`, `Peluang`, `Hasil Saya` (if saved) | `src/components/Navbar.tsx` | Continuous `0..1` scroll-scrubbed `--nav-dark` |
| - | **Global Background Stage & Film Grain** | Procedural WebGL2 4-layer silk curtains + whole-viewport Deep Forest veil + Band 3 subtle dot matrix + `72px` `.page-tex` grain | `src/app/page.tsx` (L286-310), `src/app/layout.tsx` (L53) | `WebGLHeroStage`, `.stage__shade`, `.stage__dots`, `.page-tex` |
| 1 | **Band 1: Hero Section** | `GRATIS UNTUK MAHASISWA FAKULTAS HUKUM` - *"Mulai karir legalmu sekarang"* | `src/app/page.tsx` (L312-430) | `SplitBlurText`, `ScrambleText`, `ScalesOfJusticeEmblem` |
| 2 | **Band 2: The Problem** | `MASALAH MAHASISWA HUKUM` - *"Pengen berkarir di hukum tapi gatau apa yang cocok?"* | `src/app/page.tsx` (L433-577) | `HairlineFrame`, `ProblemLawDiagram` (`01`-`03`) |
| 3 | **Band 3: 16 Legal Professions Hub & 4x4 Glass Grid** | `16 PROFESI HUKUM INDONESIA` - *"Enam belas profesi nyata, satu peta sebelum memilih."* | `src/app/page.tsx` (L580-680) | `HairlineFrame`, `CareerRadialHub` (2-ring 16 jobs), 4x4 dark glassmorphism grid |
| 4 | **Band 4: How Legit Works & Scroll Journey** | `CARA PAKAI LEGIT` + `ALUR SINGKATMU` (`01`-`04`) | `src/app/page.tsx` (L683-775) | `ScrollJourneyStage` |
| 5 | **Band 5: Audience Fit & Trust** | `COCOK BUAT KAMU?` - *"Dirancang buat kamu yang baru mulai atau mau pindah jalur."* | `src/app/page.tsx` (L778-912) | `HairlineFrame`, 3-tab accordion, `04`-`06` Warm Botanical illustrations (`4:3`) |
| 6 | **Band 6: Curated Opportunities Preview** | `PELUANG AKTIF MINGGU INI` - *"Contoh kegiatan aktif yang bisa langsung kamu ikuti."* | `src/app/page.tsx` (L915-954) | `OpportunityCard` (`variant="landing"`) |
| 7 | **Band 7: Closing CTA** | *"Mulai langkah hukummu dengan arah yang jelas hari ini."* | `src/app/page.tsx` (L956-1001) | Burgundy `#7D2E20` CTA + microcopy |
| 8 | **Footer** | Legit logo, `Navigasi`, `5 Kluster Hukum`, copyright + `Curator / Admin` | `src/components/Footer.tsx` | `PARENT_CLUSTER_ORDER`, `PARENT_CLUSTER_LABELS` |

---

## Global Persistent Layers

Rendered across the entire landing page behind or around the sections:

- **Smooth Scroll & Custom Cursor** (`src/app/layout.tsx`)
  - `SmoothScrollProvider` (Lenis synced with GSAP `ScrollTrigger`).
  - `CustomCursor` (pointer-tracked dot cursor on fine-pointer devices).
- **Crisp Archival Film Grain (`.page-tex`)** (`src/app/layout.tsx` L53, `src/app/globals.css`)
  - Fixed `72px` repeating SVG `feTurbulence` grain overlay at `mix-blend-mode: soft-light` (`z-index: 45`, `pointer-events: none`) rendered above frosted glass layers so paper texture remains visible across Band 2 and below.
- **Fixed WebGL2 Background (`WebGLHeroStage`)** (`src/app/page.tsx`, L291)
  - Full-viewport fixed procedural WebGL2 4-layer 3D vertical-fiber silk-curtain canvas (upper-left whisper sage drape + three layered rose-sandstone/clay curtains) that stays calm on the Hero and transitions on scroll into a visibly drifting soft-focus bokeh stage behind Band 2+.
- **Whole-Viewport Deep Forest Atmosphere (`.stage__shade`)** (`src/app/page.tsx`, L293-302)
  - Fixed full-viewport radial Deep Forest veil (`z-[1]`, `#0f3d26 -> #092416 -> #06160e`) driven by deterministic cubic `smoothstep` scroll geometry (`L113-163`): fades smoothly as a whole from `0.00` (Bands 1-2) to `0.94` across Bands 3-4, then fades smoothly back to `0.00` entering Band 5 (`.showcase`). Runs independent of `prefers-reduced-motion`.
- **Whole-Viewport Whisper-Subtle Polka-Dot Matrix (`.stage__dots`)** (`src/app/page.tsx`, L304-315)
  - Fixed full-viewport `24px` fine dot grid (`z-[2]`, `rgba(255,255,255,0.07)` `1px` dot) that fades in as a whole slightly after `.stage__shade` enters Band 3 and fades out cleanly entering Band 4.

---

## Section-by-Section Breakdown

### 0. Navbar
- **File:** `src/components/Navbar.tsx`
- **Behavior:** Fixed `68px` top bar driven by continuous `0..1` scroll-scrubbed CSS custom properties (`data-dark-progress`, `--nav-brand`, `--nav-ink`, `--nav-muted`, `--nav-seal-bg`, zero scroll re-renders). On `/`, stays frameless transparent with a softly masked top-edge gradient feather + blur scrim (no box, no bottom border line) whose ink, emblem frosted circular seal, and feather scrub 1:1 in lockstep with `.stage__shade` across Band 2 <-> 3 <-> 4 <-> 5 (frosted glass backdrop appears only when `#legit-nav-drawer` is open). On product routes, smoothly scrubs between Deep Forest `#0f3d26` over full-bleed `[data-nav-surface="dark"]` top bands (`/result` Chapter 1 and `/quiz` Season Breaks) and Warm Paper `#f5efea` below. Hidden on mobile `< 640px` during `/quiz`.
- **Elements:**
  - **Left:** Legit emblem (`/images/legit-emblem.png` inside a continuous frosted circular seal on dark backgrounds) + `Legit` wordmark linking to `/`.
  - **Center:** Public student nav links (`Pohon Karier`, `Peluang`, `Hasil Saya` when logged in with a result). `Admin` is excluded from the public navbar and placed in the Footer. Collapses into a centered `=` trigger after `40px` scroll on `/`; labeled `Menu` on mobile.
  - **Right:** Auth / primary CTA (`Coba Pohon Karier` / first name + `Keluar`) and `ID / EN` toggle.

---

### 1. Band 1: Hero Section
- **File:** `src/app/page.tsx` (L312-430) | **Class:** `.hero`
- **Layout:** Full viewport height (`min-h-[100svh]`), framed by `1200px` vertical guide rails and animated extending center crosshair axes (`.hero__axis-v`, `.hero__axis-h`).
- **Elements:**
  - **Center Focal Stack (`.hero-focal-group`):**
    - Eyebrow label: `GRATIS UNTUK MAHASISWA FAKULTAS HUKUM` (`copy.hero.eyebrow`).
    - Single-line display headline (`h1`): *"Mulai karir legalmu **sekarang**"* with `SplitBlurText` + `ScrambleText`.
    - Centerpiece visual: Frosted `ScalesOfJusticeEmblem` (`variant="hero"`, `136px` desktop / `108px` mobile) with 6 radiating magnetic rays.
  - **Bottom Strip (`.hero-bottom-strip`):**
    - Left: Collaborative psychology + legal practitioner subtitle (`copy.hero.subtitle`).
    - Right: `ID / EN` language toggle (desktop) + dynamic underlined CTA link (`Mulai Pohon Karier Gratis ↗` / `Mulai Pohon Karier ↗` / `Buka Pohon Karier Saya ↗`).

---

### 2. Band 2: The Problem ("MASALAH MAHASISWA HUKUM")
- **File:** `src/app/page.tsx` (L433-577) + `src/components/ProblemLawDiagram.tsx`
- **Header:**
  - Frosted tag pill: `MASALAH MAHASISWA HUKUM`
  - Headline (`h2`): *"Pengen berkarir di hukum"* / *"tapi gatau apa yang cocok?"* (accent terracotta italic).
- **Content & Viewport-Center Focus (`.pcard.is-dim`):** 3 stacked alternating 2-column frosted cards (`HairlineFrame corners="brackets"`, `max-w-[940px]`):
  - **`01`** - *Terlalu banyak jalur tanpa kompas nyata* -> `ProblemLawDiagram` **Five-Path Legal Compass**.
  - **`02`** - *Saran karier yang tidak terukur* -> `ProblemLawDiagram` **Calibrated Scales of Justice**.
  - **`03`** - *Info lomba & sertifikasi tenggelam di feed media sosial* -> `ProblemLawDiagram` **Statute Folio & Drifting Opportunity Tags**, paired with `Terdengar familier? Kita bisa bantu petakan.` + underlined CTA link.

---

### 3. Band 3: 16 Legal Professions Hub & 4x4 Glassmorphism Grid ("16 PROFESI HUKUM INDONESIA")
- **File:** `src/app/page.tsx` (L580-680) + `src/components/CareerRadialHub.tsx` | **Class:** `.solutions-hub` | **Data:** `src/data/trees.ts`
- **Visual Atmosphere:** Transparent section (`bg-transparent`) floating cleanly over the unified whole-viewport Deep Forest `.stage__shade` (`0.94` peak) and fixed whisper-subtle `.stage__dots` (`24px`, `7%` white dot grid), framed by crisp translucent white `1200px` outer rails (`border-white/16`).
- **L-Bracket Header Box:** Framed in `<HairlineFrame dark corners="brackets">` with `16 PROFESI HUKUM INDONESIA`, white/blush-rose headline *"Enam belas profesi nyata, satu peta sebelum memilih."*, and concise interactive subtitle.
- **Monumental 16-Job Radial Hub (`CareerRadialHub`):**
  - `680px` / `740px` desktop stage with twin rising luminous `.sd__orbit` domes scrubbing opposite mouse/scroll depth, 3 white intersecting axes, glowing hexagonal Legit Scales centerpiece, staggered **2-ring orbital constellation (6 inner + 10 outer compact bordered pills `01`..`16`)**, 16 radial spokes, and outward glowing `data-sd-runner` light beads.
  - Mobile (`md:hidden`): compact 16-spoke dark visual hub (`h-48`) directly above the responsive glass grid.
- **Ultra-Minimal 4x4 Dark Glassmorphism Grid:**
  - `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` (`16` cards) in frosted dark glass (`border-white/14 bg-[#06180F]/48 backdrop-blur-md`, warm rose-emerald luminous highlight on active/hovered card).
  - Each card displays strictly 3 clean elements: `01`..`16` mono index, Profession Title (`Newsreader`), and 1-line role summary (`oneLineRole`).
  - Synced 2-way on hover, focus, and click with the 16-Job Radial Hub above (no modal bloat).
- **Footer Note:** Concise research-grounded note (`copy.tracksSection.assumptionNote`).

---

### 4. Band 4: How Legit Works & Scroll Journey ("CARA PAKAI LEGIT")
- **File:** `src/app/page.tsx` (L683-775) + `src/components/ScrollJourneyStage.tsx` | **Class:** `.solutions`
- **Visual Treatment:** Transparent section (`bg-transparent`) sharing the continuous whole-viewport Deep Forest `.stage__shade` as `.stage__dots` fades out cleanly, accented by two warm terracotta and amber radial glows.
- **4-Step Grid (`01`-`04`) + Interactive Scroll Ruler (`ALUR SINGKATMU`):**
  - `01` **Daftar 1 Menit**
  - `02` **Jawab 45 Skenario**
  - `03` **Baca Pohon Kariermu**
  - `04` **Ambil Aksi Pertama**

---

### 5. Band 5: Audience Fit & Trust ("COCOK BUAT KAMU?")
- **File:** `src/app/page.tsx` (L778-912) | **Class:** `.showcase`
- **Header:** `COCOK BUAT KAMU?` - *"Dirancang buat kamu yang baru mulai atau mau pindah jalur."*
- **Split 12-Column Layout:**
  - **Left (`lg:col-span-6`) - 3-Tab Accordion (`role="tablist"`):**
    - `01` **Mahasiswa Baru Hukum (Maba)** -> `public/images/illustrations/04-maba-fresh-start.jpg` (`4:3`)
    - `02` **Mau Pindah ke Dunia Hukum** -> `public/images/illustrations/05-career-shifter-bridge.jpg` (`4:3`)
    - `03` **Gratis, Bebas Jeda & Transparan** -> `public/images/illustrations/06-free-honest-reflection.jpg` (`4:3`)
  - **Right (`lg:col-span-6`) - Frosted Illustration Preview Frame (`HairlineFrame corners="brackets"`):** Swaps the `4:3` Warm Botanical Editorial illustration cleanly per active tab with `.blur-step-enter`.

---

### 6. Band 6: Curated Opportunities Preview ("PELUANG AKTIF MINGGU INI")
- **File:** `src/app/page.tsx` (L915-954) + `src/components/OpportunityCard.tsx` (`variant="landing"`) | **Data:** `src/data/opportunities.ts`
- **Content:** 3-column grid displaying up to **3 active (non-archived, non-expired)** `OpportunityCard` items in the restored frosted architectural L-bracket frame (`HairlineFrame corners="brackets"`, `bg-surface/88 backdrop-blur-md`).

---

### 7. Band 7: Closing CTA
- **File:** `src/app/page.tsx` (L956-1001) | **Class:** `.cta`
- **Elements:** Centered display headline (*"Mulai langkah hukummu dengan arah yang jelas hari ini."*), 1-line microcopy (`Gratis, 12 menit, dan hasil 16 Pohon Kariermu langsung tersimpan di akun.`), and solid Burgundy-Rose (`#7D2E20`) CTA button.

---

### 8. Footer
- **File:** `src/components/Footer.tsx`
- **Layout:** Warm paper-alt surface (`bg-paper-alt border-t border-hairline`) with 12-column grid: framed Legit full logo + inclusive platform note (Maba FH & career shifters), `Navigasi`, `5 Kluster Hukum` (`01`-`05`), copyright, `Peta Karier Hukum Indonesia`, and discreet `Curator / Admin` link (`/admin`).

---

## Connected Product Routes (`v1.1.0` Pohon Karier Hukum)

| Route | Source File | Purpose & Key Sections |
|---|---|---|
| `/auth` | `src/app/auth/page.tsx` | Friendly Student & Career Shifter Sign Up (`Latar Belakang Saat Ini` dropdown + optional `Kampus / Instansi`), async dual-adapter auth (`localRepo.ts` / `supabaseRepo.ts`), `?next=` redirect. |
| `/quiz` | `src/app/quiz/page.tsx` | 45-event 3-season narrative assessment (`Akar`, `Batang`, `Daun`) with `RULE-5` reflection notice, auto-save & Resume gate, Desktop 40/60 Deep Forest/Paper split, `60px` mobile bar, blind `A`-`D` options (`RULE-6`), and full-bleed Deep Forest Season Breaks (`data-nav-surface="dark"`). |
| `/result` | `src/app/result/page.tsx` | Full-bleed Deep Forest Chapter 1 (`data-nav-surface="dark"`, scrubbing navbar to Warm Paper on Chapter 2), 12-dimension z-score + Pearson `r` profile, Top 3 + 4-16 ranks, 2 Neighbors, Licensing Roadmap, matched cluster opportunities (`OpportunityCard` `variant="dossier"`), and 5-cluster 16-Tree Forest Gallery + Specimen Sheet modal. |
| `/opportunities` | `src/app/opportunities/page.tsx` | Public filterable directory (search, Category, 5 Parent Legal Clusters, closed-deadline toggle, empty state with `Reset Filter`) rendering `OpportunityCard` (`variant="dossier"`). |
| `/admin` | `src/app/admin/page.tsx` | Curator-only opportunity manager gated by account role (`profiles.role = 'admin'`), bilingual ID/EN form with `https://` URL validation, 5-cluster assignment, and active/archived/expired controls. |
