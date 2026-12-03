---
name: Legit Warm Dossier & Deep Forest
description: Unified Indonesian legal career discovery visual system anchored on Legit's live Hero-to-Footer Warm Dossier and Deep Forest palette, Newsreader + Plus Jakarta Sans + IBM Plex Mono typography, and anti-slop 3-chapter botanical field-guide structure.
status: final
updated: "2026-12-02"
colors:
  paper: '#f5efea'
  paper-alt: '#ede5dd'
  surface: '#ffffff'
  ink: '#161a17'
  ink-muted: '#323d36'
  brand: '#0f3d26'
  brand-hover: '#0a2b1b'
  brand-mid: '#1f5c3e'
  brand-ink: '#ffffff'
  brand-ink-muted: '#f7ded8'
  foliage-wash: '#e1ebe4'
  foliage-wash-deep: '#cfe0d4'
  accent: '#7d2e20'
  accent-hover: '#632318'
  accent-wash: '#f4e3de'
  hairline: '#d7cfc7'
  hairline-strong: '#b6aaa0'
  border-control: '#6b645e'
  bar-secondary: '#4d695a'
  dark-rule: '#b8d0c2'
typography:
  display-xl:
    fontFamily: Newsreader, Georgia, serif
    fontSize: clamp(38px, 5vw, 56px)
    fontWeight: '500'
    lineHeight: '1.08'
    letterSpacing: -0.025em
  display-lg:
    fontFamily: Newsreader, Georgia, serif
    fontSize: clamp(30px, 3.8vw, 42px)
    fontWeight: '500'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Newsreader, Georgia, serif
    fontSize: clamp(23px, 2.5vw, 28px)
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Newsreader, Georgia, serif
    fontSize: clamp(19px, 2vw, 22px)
    fontWeight: '500'
    lineHeight: '1.25'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Plus Jakarta Sans, system-ui, sans-serif
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.65'
  body-md:
    fontFamily: Plus Jakarta Sans, system-ui, sans-serif
    fontSize: 15px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Plus Jakarta Sans, system-ui, sans-serif
    fontSize: 13.5px
    fontWeight: '400'
    lineHeight: '1.5'
  mono-tabular:
    fontFamily: IBM Plex Mono, ui-monospace, monospace
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.35'
    letterSpacing: 0.04em
rounded:
  none: 0px
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-tablet: 32px
  margin-desktop: 64px
  chapter-gap-mobile: 40px
  chapter-gap-desktop: 72px
components:
  button-primary:
    background: '{colors.accent}'
    hoverBackground: '{colors.accent-hover}'
    color: '{colors.brand-ink}'
    radius: '{rounded.DEFAULT}'
  button-brand:
    background: '{colors.brand}'
    hoverBackground: '{colors.brand-hover}'
    color: '{colors.brand-ink}'
    radius: '{rounded.DEFAULT}'
  button-secondary:
    background: '{colors.surface}'
    color: '{colors.ink}'
    borderColor: '{colors.border-control}'
    radius: '{rounded.DEFAULT}'
  button-cream-on-forest:
    background: '{colors.brand-ink-muted}'
    color: '{colors.brand}'
    radius: '{rounded.DEFAULT}'
  botanical-plate:
    darkGround: '{colors.brand}'
    darkInk: '{colors.brand-ink-muted}'
    darkRule: '{colors.dark-rule}'
    lightGround: '{colors.paper}'
    lightInk: '{colors.brand}'
    lightWash: '{colors.foliage-wash}'
    lightAccent: '{colors.accent}'
    radius: '{rounded.lg}'
  blind-option-button:
    background: '{colors.surface}'
    borderColor: '{colors.border-control}'
    selectedBackground: '{colors.brand}'
    selectedColor: '{colors.brand-ink}'
    selectedKeyBackground: '{colors.brand-ink-muted}'
    selectedKeyColor: '{colors.brand}'
    radius: '{rounded.md}'
  season-break-panel:
    background: '{colors.brand}'
    color: '{colors.brand-ink}'
    mutedColor: '{colors.brand-ink-muted}'
    ruleColor: '{colors.dark-rule}'
    radius: '{rounded.lg}'
  hero-result-band:
    background: '{colors.brand}'
    color: '{colors.brand-ink}'
    mutedColor: '{colors.brand-ink-muted}'
    accentAction: '{colors.accent}'
    radius: '{rounded.lg}'
  dimension-bar:
    track: '{colors.paper-alt}'
    fillTop3: '{colors.brand}'
    fillOther: '{colors.bar-secondary}'
    radius: '{rounded.sm}'
  disclaimer-box:
    background: '{colors.surface}'
    borderColor: '{colors.border-control}'
    radius: '{rounded.sm}'
---

# Legit Visual Identity Contract (`DESIGN.md`)

> Peer visual specification paired with [EXPERIENCE.md](../ux-pohon-karier-mvp/EXPERIENCE.md). Inherited stack: Next.js App Router + Tailwind CSS in `legit-web` (`src/app/globals.css`). Composition references: [quiz-botanical-flow.html](../ux-pohon-karier-mvp/mockups/quiz-botanical-flow.html) and [result-forest-dossier.html](../ux-pohon-karier-mvp/mockups/result-forest-dossier.html). Spines win on conflict with any mockup.

## Brand & Style

**Dial: ENERGY 2 / RHYTHM 3 / MOTION 2** *(Landing `/` retains its established Hero-to-Band-8 WebGL/GSAP visual choreography; product app surfaces `/quiz`, `/result`, `/opportunities`, `/auth`, `/admin` inherit the exact same Warm Dossier / Deep Forest palette and font voices in a focused, clutter-free field-guide cadence).*

Legit maintains one continuous visual identity from the first Hero pixel down through `/quiz`, `/result`, `/opportunities`, `/auth`, and `/admin`: archival Warm Dossier paper (`{colors.paper}`, `#f5efea`), Deep Forest heritage green (`{colors.brand}`, `#0f3d26`), warm rose-cream inverse ink (`{colors.brand-ink-muted}`, `#f7ded8`), and burgundy-rose focal accents (`{colors.accent}`, `#7d2e20`). On `/`, Band 1's blurred silk bridge, Band 2's centered frosted legal-problem panes, Band 3's Deep Forest Radial Hub, and Section 1A collaborative copy remain intact.

Inside the product application, we strip away decorative AI-slop habits while honoring the exact Hero-to-Footer brand tokens (`R-37`): no identical 50/50 card-box soup, no redundant uppercase eyebrows duplicating their headings, no colored left stripes, no decorative arrows on every button, no pill-everything, no glassmorphism blur inside reading screens, and WCAG 1.4.11 `>= 3:1` verified borders and chart bars everywhere. Dark Mode Figma archive (`6rDyR5blqdXZ0LNhSrgW5L`) remains untouched.

## Colors

Exact live tokens from `legit-web/src/app/globals.css` (2 core colors `{colors.brand}` + `{colors.paper}`, 1 deliberate accent `{colors.accent}`, plus WCAG-verified interactive control borders and chart bars). Every pairing below was computed with `antislop-human/contrast-check.py`:

| Role | Token | Hex | Verified Contrast & Concrete Purpose |
|---|---|---|---|
| Warm Dossier Paper | `{colors.paper}` | `#f5efea` | Global ground across `/` and all product reading surfaces (`/quiz` story column, `/result` Chapters 2-3, `/opportunities`, `/auth`, `/admin`). Matches Hero Band 1 seamlessly. |
| Recessed Linen | `{colors.paper-alt}` | `#ede5dd` | Unfilled 12-dimension chart tracks, footer band, and subtle recessed containers. |
| Crisp Control Surface | `{colors.surface}` | `#ffffff` | Interactive option buttons, form inputs, modals, and ruled callouts so clickable controls separate immediately from `{colors.paper}`. |
| Primary Charcoal Ink | `{colors.ink}` | `#161a17` | Primary headlines and body prose (`15.42:1` AAA on `{colors.paper}`). |
| Secondary Forest Ink | `{colors.ink-muted}` | `#323d36` | Supporting descriptions and metadata (`9.92:1` AAA on `{colors.paper}`). |
| Deep Forest Brand (Core) | `{colors.brand}` | `#0f3d26` | Matches Band 3 & Band 4 directly; owns focal color-fields across app screens (desktop `/quiz` tree stage, mobile `60px` quiz bar, Season Break reveals, `/result` Chapter 1 hero band, selected `A`-`D` options, and Top-3 dimension bars: `10.73:1` on `{colors.paper}`, `9.82:1` on `{colors.paper-alt}`). |
| Deep Forest Hover | `{colors.brand-hover}` | `#0a2b1b` | Pressed/hover state for Deep Forest buttons. |
| Mid Forest Engraving | `{colors.brand-mid}` | `#1f5c3e` | Secondary botanical vein and shading strokes on light plates. |
| Inverse White Ink | `{colors.brand-ink}` | `#ffffff` | Primary headlines and button text on `{colors.brand}` (`12.24:1` AAA). |
| Warm Cream-Rose Ink | `{colors.brand-ink-muted}` | `#f7ded8` | Matches Band 3 secondary ink directly; used for luminous botanical tree engravings, prose, and cream CTA buttons on `{colors.brand}` (`9.56:1` AAA). |
| Foliage Paper Wash | `{colors.foliage-wash}` | `#e1ebe4` | Soft botanical leaf wash on light Specimen Sheet plates and `#1` rank highlight (`10.03:1` AAA with `{colors.brand}` text). |
| Deep Foliage Wash | `{colors.foliage-wash-deep}` | `#cfe0d4` | Secondary overlapping foliage volume inside light botanical plates. |
| Burgundy-Rose Accent | `{colors.accent}` | `#7d2e20` | Matches Hero/Band 2 accent directly; reserved strictly for focal moments: primary conversion CTAs (`9.20:1` AAA with white text), upcoming deadline tags, `#1` botanical fruit/blossom marks, and validation errors (`8.06:1` AAA on `{colors.paper}`). |
| Burgundy Hover | `{colors.accent-hover}` | `#632318` | Hover/active state for primary accent buttons. |
| Rose Wash | `{colors.accent-wash}` | `#f4e3de` | Soft fill behind deadline badges and seed accents (`7.40:1` AAA with `{colors.accent}` text). |
| Decorative Hairline | `{colors.hairline}` | `#d7cfc7` | Non-interactive horizontal editorial dividers and Band 1-3 framing rails only (never used as the sole border of a button, input, or chart bar). |
| Active Hairline | `{colors.hairline-strong}` | `#b6aaa0` | Decorative botanical plate ground lines and subtle landing frames only. |
| Interactive Control Border | `{colors.border-control}` | `#6b645e` | Warm archival umber-slate border for interactive inputs, `Blind Option Button`s, secondary buttons, and `RULE-5` notice box: **`5.10:1` on `{colors.paper}`** and **`5.82:1` on `{colors.surface}`** (fixes the `1.35:1` WCAG 1.4.11 non-text fail while matching `{colors.paper}` warmth). |
| Secondary Chart Bar | `{colors.bar-secondary}` | `#4d695a` | Non-top-3 bars in the 12-Dimension Horizontal Bar Chart: **`4.84:1` on `{colors.paper-alt}`** (fixes the `2.17:1` non-text fail while remaining clearly subordinate to `{colors.brand}` Top-3 bars at `9.82:1`). |
| Dark Surface Rule | `{colors.dark-rule}` | `#b8d0c2` | Botanical framing borders, progress track outlines, and ghost button borders on `{colors.brand}` (`7.48:1` PASS). |

## Typography

Inherited directly from `legit-web/src/app/layout.tsx` (`--font-display`, `--font-sans`, `--font-mono`), keeping one seamless typographic voice from `/` through `/admin` while removing AI-slop monospace overuse (`R-06`):

- **Newsreader (`{typography.display-xl}`, `{typography.display-lg}`, `{typography.headline-md}`, `{typography.headline-sm}`):** Editorial narrator voice for landing headlines, `/quiz` campus story titles, Season Break milestones, and all 16 Indonesian Career Tree species names (`Pohon Kenari`). Uses fluid `clamp()` sizing so mobile headings scale deliberately instead of carrying desktop dimensions (`R-03`).
- **Plus Jakarta Sans (`{typography.body-lg}`, `{typography.body-md}`, `{typography.body-sm}`):** Primary reading and UI voice for the 45 narrative event paragraphs, blind `A`-`D` choices, licensing roadmaps, opportunity summaries, and form labels.
- **IBM Plex Mono (`{typography.mono-tabular}`):** Strictly functional tabular indices (`04/45`, `79%`, `4.6`, `28 Des 2026`, `A`-`D` option keys). Never used for wide-tracked uppercase eyebrow labels that repeat the heading directly below them (`R-06`, `R-09`).

## Layout & Spacing

3 deliberate responsive states (`< 640px` mobile, `640px` to `1023px` tablet/small laptop, `>= 1024px` desktop) driven by content reflow (`antislop-layoutmobile` `R-03`):

- **Landing Page (`/`) Preservation:** Retains existing Band 1 to Band 3 editorial margins (`max-w-[940px]` Band 2 centered panes, `1200px` Band 3 Deep Forest rails, `740px` Career Radial Hub) and Band 4 to Band 8 continuity with 1B/1C copy accuracy updates.
- **3 Progressive Chapters on `/result` (Zero Card-Box Soup, `R-05`, `R-14`):** Replaces 8 equal white boxed cards with open Warm Dossier spreads separated by `{spacing.chapter-gap-mobile}` (`40px`) / `{spacing.chapter-gap-desktop}` (`72px`) and clean `{colors.hairline}` dividers:
  1. **Chapter 1: Pohonmu** (full-bleed Deep Forest `{colors.brand}` reveal band + unboxed open Strengths & Watch-outs columns directly on `{colors.paper}`).
  2. **Chapter 2: Peta 12 Dimensi & Langkah Nyata** (asymmetric reading spread: 12-dimension bar ledger beside Top 3 + expandable 4-16 ranking, then horizontal rule into Indonesian licensing timeline + clean cluster-matched Opportunities).
  3. **Chapter 3: Hutan 16 Pohon** (16 native species grouped into **5 Parent Legal Cluster rows** so the taxonomy is legible at a glance, plus tap-to-open Specimen Sheet).
- **Mobile `/quiz` Viewport Protection (`R-03`):** On `< 640px`, active `/quiz` screens replace the global navbar with a single **`60px` Deep Forest top growth bar** (Back + 3-segment progress + compact `36px` growing tree + `04/45` counter), reclaiming ~`140px` of vertical screen height so the story and 4 `A`-`D` options fit cleanly for thumb tapping. On desktop `>= 1024px`, `/quiz` opens as an asymmetric **40% Deep Forest live tree column / 60% open Warm Dossier story column**.

## Elevation & Depth

Depth on product app screens relies on **Color-Field Contrast** (`{colors.brand}` vs `{colors.paper}`) and **Verified Control Borders** (`{colors.border-control}` at `5.10:1`), keeping blur and ambient shadows off working surfaces (`R-10`, `R-12`):

- **Ground Plane (`{colors.paper}`):** Open archival paper canvas (preserving `.page-tex` subtlety on `/` and calm flat paper inside reading flows).
- **Interactive Controls (`{colors.surface}` + `1.5px solid {colors.border-control}`):** Option cards, inputs, and secondary buttons distinguish themselves through `5.10:1` border contrast, zero ambient shadows.
- **Deep Forest Focal Fields (`{colors.brand}`):** Desktop `/quiz` tree stage, mobile `60px` quiz bar, Season Break intermissions, and `/result` Chapter 1 hero band echo Band 3 seamlessly.
- **Single Elevated Layer (Overlays Only):** Specimen Sheet Modal/Bottom Sheet and Retake Confirmation Dialog carry the app's only drop shadow (`0 20px 44px -20px rgba(22, 26, 23, 0.32)`) above a `rgba(22, 26, 23, 0.5)` backdrop (`R-12`).

## Shapes

Deliberate stepped corner radii replace pill-everything (`R-11`):

- **Section rules & dividers:** `{rounded.none}` (`0px`).
- **Inputs, status tags, bar tracks, option key squares, and `RULE-5` notice box:** `{rounded.sm}` (`6px`).
- **Primary & secondary action buttons:** `{rounded.DEFAULT}` (`8px`) clean editorial-signage rectangles.
- **Blind option buttons (`A`-`D`), rank rows, and opportunity items:** `{rounded.md}` (`12px`).
- **Focal Deep Forest bands, botanical plates, and modal sheets:** `{rounded.lg}` (`16px`).

## Components

Visual contract for all 20 canonical Legit components (exact names mirrored in [EXPERIENCE.md](../ux-pohon-karier-mvp/EXPERIENCE.md)). Every component avoids redundant uppercase eyebrows above headings (`R-09`), decorative arrows on buttons (`R-08`), and colored left stripes (`R-01`):

1. **Top Navigation Bar:** Fixed/sticky bar matching the existing `Legit` emblem + Newsreader wordmark in `{colors.brand}`, clean student links (`Beranda`, `Pohon Karier`, `Peluang`, Account button), and `ID / EN` toggle (`{rounded.sm}`). Zero `Admin` link in public navbar. Translucent frosted paper remains scoped to `/` scroll transition (`R-10` dose cap); app routes use solid `{colors.paper}` with `1px solid {colors.hairline}`. On mobile `< 640px`, shows a labeled `Menu` button and steps aside during active `/quiz` events so the `60px` quiz bar owns the top edge.
2. **Editorial Footer:** Lean footer on `{colors.paper-alt}` (`1px solid {colors.hairline}` top rule) holding only existing destinations (`Beranda`, `Pohon Karier`, `Peluang`, `ID / EN`) plus a discreet trailing `Curator / Admin` link to `/admin`.
3. **Primary & Secondary Action Buttons:** `{rounded.DEFAULT}` (`8px`), `min-height: 44px` (`48px` on mobile primary CTAs), `cursor: pointer`, visible `2px solid {colors.brand}` `:focus-visible` ring. Primary conversion CTA uses `{components.button-primary.background}` (`#7d2e20`) with white text (`9.20:1`); structural brand CTA uses `{components.button-brand.background}` (`#0f3d26`); secondary uses `{components.button-secondary.background}` with `1.5px solid {colors.border-control}` (`5.10:1`); primary CTA inside Deep Forest bands uses `{components.button-cream-on-forest.background}` (`#f7ded8`) with `{colors.brand}` text (`9.56:1`). Zero decorative trailing arrows (`R-08`).
4. **Botanical Specimen Plate:** Bespoke inline SVG botanical engravings harmonized directly with Band 2's `ProblemLawDiagram` linework in two unified colorways:
   - **On Deep Forest (`{colors.brand}` desktop `/quiz` stage, Season Breaks, `/result` Chapter 1):** Luminous `{colors.brand-ink-muted}` (`#f7ded8`) primary trunk/branch engraving (`1.6px`), `{colors.dark-rule}` (`#b8d0c2`) canopy veins and subtle translucent sage volume (`rgba(184, 208, 194, 0.16)`), echoing Band 3's luminous cream-rose-on-forest language.
   - **On Warm Dossier Paper (`{colors.paper}` Specimen Sheet modal and compact previews):** `{colors.brand}` (`#0f3d26`) ink linework, `{colors.foliage-wash}` / `{colors.foliage-wash-deep}` layered botanical washes, and `{colors.accent}` (`#7d2e20`) fruit/blossom marks.
   - **4 Neutral Live Growth Stages (`/quiz`, see [quiz-botanical-flow.html](../ux-pohon-karier-mvp/mockups/quiz-botanical-flow.html)):** `1. Benih` (events 1-5) -> `2. Akar & Tunas` (events 6-15) -> `3. Batang & Cabang` (events 16-30) -> `4. Tajuk Penuh` (events 31-45).
   - **16 Native Indonesian Species Silhouettes (`/result`, see [result-forest-dossier.html](../ux-pohon-karier-mvp/mockups/result-forest-dossier.html)):** Distinct architectural silhouettes for all 16 Career Trees: `Jati`, `Ulin`, `Trembesi`, `Bakau`, `Mahoni`, `Mangga`, `Cemara`, `Pinus`, `Kenari`, `Kayu Manis`, `Kelapa`, `Ketapang`, `Gaharu`, `Flamboyan`, `Karet`, and `Cendana`.
5. **3-Season Progress Track:** 3 proportional horizontal bars (`Akar`, `Batang`, `Daun`, `6px` height, `{rounded.sm}`) using `{colors.paper-alt}` unfilled and `{colors.brand}` filled (or `rgba(247,222,216,0.22)` / `{colors.brand-ink-muted}` on Deep Forest), paired with `IBM Plex Mono` tabular step counts (`4/15`, `4/45`).
6. **Quiz Intro & Resume Gate Card:** Open sunlit layout (`max-w-[680px]` centered on `{colors.paper}`) presenting `Pohon Karier Hukum` in Newsreader `{typography.display-lg}`, plain scope statement (`45 peristiwa · 3 musim · sekitar 12 menit`), `Reflection Transparency Disclaimer (RULE-5)`, and primary `{colors.accent}` CTA (`Mulai Pohon Karier` or `Lanjutkan Peristiwa 16`).
7. **Narrative Event Dossier Card:** Unboxed reading column on `{colors.paper}` (desktop right `60%`, mobile full width below the `60px` Deep Forest bar): single clean metadata row (`Musim 1: Akar · 4/45` + `Tersimpan di perangkat`), Newsreader `{typography.headline-md}` story title, Plus Jakarta Sans `{typography.body-lg}` prose, 4 stacked `Blind Option Button`s, and a calm bottom row holding `Kembali`. Zero redundant uppercase eyebrow.
8. **Blind Option Button:** Full-width native `<button type="button">` (`min-height: 54px`, `{rounded.md}`, `{colors.surface}` resting fill, `1.5px solid {colors.border-control}` = `5.10:1` contrast, `cursor: pointer`). Left `28px` `{rounded.sm}` mono key (`A`, `B`, `C`, `D`) in `{colors.paper}` with `{colors.border-control}` border. Selected/tap-feedback state inverts cleanly to `{colors.brand}` fill, `{colors.brand-ink}` text, and `{colors.brand-ink-muted}` key square. Zero dimension codes (`RULE-6`).
9. **Season Break Intermission Card:** Full-bleed `{colors.brand}` band (`{rounded.lg}` on desktop, edge-to-edge on mobile) spotlighting the newly grown `Botanical Specimen Plate` in `{colors.brand-ink-muted}`, Newsreader milestone headline, campus cast reflection (*Pak Darmo*, *Kak Raka*, *Bu Laras*), and `{components.button-cream-on-forest.background}` button (`Lanjut ke Musim 2: Batang`).
10. **Hero Career Tree Reveal Card:** Full-bleed `{colors.brand}` Chapter 1 reveal (`{rounded.lg}`, `280px` luminous cream-on-forest `Botanical Specimen Plate` left, Newsreader `{typography.display-lg}` species name, role subtitle in `{colors.brand-ink-muted}`, cluster + tabular match `%`, personalized top-3-dimension `"why"` paragraph, `{components.button-primary.background}` `Salin Ringkasan` CTA, and `{colors.dark-rule}` outlined `Ulangi Asesmen` button).
11. **Strengths & Watch-Outs Pair:** Open 2-column Warm Dossier spread directly on `{colors.paper}` (separated by `1px solid {colors.hairline}`, zero box wrappers). Bullet counts match each tree's real data (no forced 3+3 symmetry). Strengths use crisp `+` (`{colors.brand}`); Watch-outs (`Perlu Dirawat`) use an open diamond (`{colors.accent}`).
12. **Top 3 & Expandable 16-Tree Ranking:** Open list inside Chapter 2 (`#1` highlighted in `{colors.foliage-wash}` with `1.5px solid {colors.brand}`; `#2` and `#3` on `{colors.surface}` with `1.5px solid {colors.border-control}`), right-aligned `IBM Plex Mono` `%`, native `<button aria-expanded>` (`Lihat peringkat 4 sampai 16`) revealing ranks 4-16, and inline buttons for the 2 Neighboring Trees opening their Specimen Sheet.
13. **12-Dimension Horizontal Bar Chart:** Clean unboxed ledger inside Chapter 2 displaying all 12 human-readable localized dimensions (`10px` `{rounded.sm}` bars on `{colors.paper-alt}` tracks, right-aligned `IBM Plex Mono` `1.0-5.0` values). Top 3 render in `{colors.brand}` (`9.82:1`); remaining 9 render in `{colors.bar-secondary}` (`4.84:1` non-text PASS).
14. **Campus Care & Licensing Roadmap:** Clean ruled reading column combining campus care actions (`Cara Merawat di Kampus`) with a numbered vertical timeline (`2px solid {colors.border-control}`) charting formal Indonesian legal licensing steps.
15. **16-Tree Forest Gallery & Specimen Sheet:** Chapter 3 groups all 16 native species into **5 Parent Legal Cluster rows** (each named cleanly with its 2 to 5 native `<button>` species tiles showing Newsreader tree name, role, and mono `%`, marking the student's `#1` match with a solid `{colors.brand}` `Pohonmu` tag). Tapping any species opens a single-level **Specimen Sheet** (centered modal `max-w-[520px]` on `>= 768px`, bottom sheet `max-h-[85dvh]` on `< 768px`) showing its light-ground `Botanical Specimen Plate`, cluster label, match `%`, meaning, and dominant dimensions.
16. **Reflection Transparency Disclaimer (`RULE-5`):** Full-perimeter ruled notice box (`{colors.surface}`, `1.5px solid {colors.border-control}`, `{rounded.sm}`, `14px 16px` padding, bold `Catatan Refleksi:` prefix). Zero colored left stripe (`antislop-ui` `R-01`/`R-31`).
17. **Retake Confirmation Dialog:** Compact single-level modal (`max-w-[440px]`, `{colors.surface}`, `1.5px solid {colors.border-control}`, `{rounded.lg}`) explaining overwrite semantics (`FR-3`), with `Batal` (secondary) and `Mulai Ulang` (`{colors.accent}` primary).
18. **Opportunity Card & Cluster Filter Bar:** Wrap-friendly / scrollable filter buttons (`{rounded.sm}`, `min-height: 44px`, `1.5px solid {colors.border-control}`, inverted `{colors.brand}` when active) for Category and 5 Parent Legal Clusters. Each `Opportunity Card` sits on `{colors.surface}` (`1.5px solid {colors.border-control}`, `{rounded.md}`) with rectangular `{rounded.sm}` tags for Category, Parent Legal Cluster (`{colors.foliage-wash}` / `{colors.brand}`), and Deadline (`{colors.accent-wash}` / `{colors.accent}`), bold title, 2-line summary, and direct external registration link. Zero `"Contoh Terkurasi MVP"` noise.
19. **Auth Form Card:** Centered `max-w-[460px]` `{colors.surface}` form panel (`1.5px solid {colors.border-control}`, `{rounded.lg}`) with visible `<label for>` elements above every `{rounded.sm}` input, text-first errors in `{colors.accent}`, and full-width `{colors.brand}` submit button.
20. **Admin Curator Auth Gate & Opportunity Editor:** Utility workspace using `{colors.surface}` forms (`1.5px solid {colors.border-control}`), bilingual (`ID` / `EN`) field pairs, multi-select buttons for the 5 Parent Legal Clusters, deadline date picker, archive toggle, and Supabase Auth curator email + password gate verified by `profiles.role = 'admin'` Postgres RLS (`AD-6`, zero client-side passkey or hint).

## Do's and Don'ts

- **Do** keep one continuous **Warm Dossier / Deep Forest** identity from Hero Band 1 down through `/quiz`, `/result`, `/opportunities`, `/auth`, and `/admin` (`#F5EFEA`, `#0F3D26`, `#F7DED8`, `#7D2E20`, `Newsreader`, `Plus Jakarta Sans`, `IBM Plex Mono` for tabular data).
- **Do** use `{colors.border-control}` (`#6b645e`, `5.10:1`) for all interactive borders and `{colors.bar-secondary}` (`#4d695a`, `4.84:1`) for secondary chart bars so every non-text control clears WCAG 1.4.11 `3:1` comfortably.
- **Do** keep mobile `/quiz` top chrome to a single `60px` Deep Forest bar (`R-03`) and structure `/result` into **3 Progressive Chapters** with **5 Parent Legal Cluster rows** in Chapter 3.
- **Do** keep Band 1 to Band 3 landing visuals and Section 1A collaborative copy intact on `/`, while applying 1B and 1C accuracy/cleanup fixes.
- **Do** verify zero em dashes (`U+2014`) across all UI copy and code (`R-02`).
- **Don't** wrap every `/result` section in identical 50/50 white cards, stack uppercase mono eyebrows above matching headings, add colored left stripes to callouts, make every element pill-shaped, or add decorative `->` / `↗` arrows to every button (`R-05`, `R-08`, `R-09`, `R-11`, `R-14`).
- **Don't** add `backdrop-blur` glassmorphism, polka dots, glowing radial orbs, or WebGL backgrounds inside `/quiz`, `/result`, `/opportunities`, `/auth`, or `/admin` (`R-07`, `R-10`, `R-13`).
- **Don't** expose dimension codes on `/quiz` options (`RULE-6`), add paywalls (`RULE-3`), or overwrite the Dark Mode Figma archive (`6rDyR5blqdXZ0LNhSrgW5L`).
