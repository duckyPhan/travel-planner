# Phase 1000: Improve UX/UI and Checking DESIGN.md - Research

**Researched:** 2026-04-29
**Domain:** Next.js 15 / Tailwind v4 UI compliance — Airbnb-inspired design system implementation
**Confidence:** HIGH (all findings sourced from direct codebase inspection)

---

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

- **D-50:** Self-host Airbnb Cereal VF — user will drop `.woff2` files into `public/fonts/` before plan execution. Wire `@font-face` declarations in `globals.css` pointing to these files (weights 400/500/600/700).
- **D-51:** Fix background color — change `layout.tsx` from `bg-gray-50` to pure white `#ffffff`.
- **D-52:** Add minimal sticky white header — app name/logo left-aligned in Rausch Red (`#ff385c`), no nav links in v1.
- **D-53:** Full card reskin of planner input panel — three-layer shadow, 20px radius, focus ring `#ff385c`, CTA `#222222`. (Already compliant per codebase audit.)
- **D-54:** Fix confidence badge structural compliance: border-radius 14px (already compliant), font-weight 600 (already compliant), correct fontSize from 12px to 11px.
- **D-55:** Full audit scope: main planner page, share page, global layout/CSS, DESIGN.md update if needed.

### Claude's Discretion

- Exact `@font-face` descriptor format (font-display strategy, unicode-range).
- Header component file location and internal structure.
- Order of audit tasks within a plan (e.g., global CSS first, then components).
- Whether to introduce CSS custom properties (`--palette-*`) in `globals.css` for DESIGN.md tokens vs continuing with inline values.

### Deferred Ideas (OUT OF SCOPE)

None — discussion stayed within phase scope.

</user_constraints>

---

## Summary

Phase 1000 is a pure UI compliance audit with no new features or backend changes. The codebase is largely well-structured and many DESIGN.md requirements are already met. The scope resolves to five targeted changes and four cross-cutting concerns the planner must be aware of.

**The five required changes are:**
1. `globals.css` — add `@font-face` block for Airbnb Cereal VF (prerequisite: user places woff2 in `public/fonts/`)
2. `layout.tsx` — change `bg-gray-50` to `bg-white`, inject new `<SiteHeader />` component, adjust `<main>` top padding
3. Create `src/components/layout/site-header.tsx` — minimal sticky white header with brand name in Rausch Red
4. `confidence-badge.tsx` — change `fontSize` from `12` to `11`
5. `src/app/plan/[slug]/page.tsx` — fix hard-coded Vietnamese subtitle string with bilingual guard

**Four cross-cutting concerns the planner must address explicitly:**
- The `DayPillBar` uses `sticky top-0 z-40`. After adding a 64px site header with `z-50`, the DayPillBar's `top-0` will cause it to scroll under the header. It must be updated to `top-[64px]`.
- `page.tsx` has a local `<header>` block with an `<h1>` "Vietnam Travel Planner" that will duplicate the brand name in the new `<SiteHeader />`. The local `<header>` section in `page.tsx` must be removed.
- The `share-button.tsx` CTA uses `backgroundColor: "#ff385c"` (Rausch Red) — a DESIGN.md violation not flagged in CONTEXT.md or UI-SPEC. DESIGN.md §7 explicitly states: "Don't apply Rausch Red to backgrounds or large surfaces — it's an accent only." CTA buttons must use `#222222`. This must be corrected.
- Desktop sticky map and IntersectionObserver rootMargin values (`-48px`, `top: 48`) will need to update to `-(48 + 64) = -112px` and `top: 112` to account for the combined header + day pill bar height after the header is added.

**Primary recommendation:** Execute changes in three waves: (1) global CSS + layout + new SiteHeader, (2) component fixes (badge, share button, DayPillBar sticky offset, IntersectionObserver rootMargin, desktop map top), (3) share page bilingual fix and page.tsx local header removal.

---

## Standard Stack

### Core (project-established, no new installs required)

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Next.js | ^16.2.2 | App framework, layout.tsx, routing | Project baseline — no change |
| Tailwind CSS | ^4.2.2 | Utility classes (bg-white, sticky, z-) | Project baseline — Tailwind v4 syntax active |
| TypeScript | ^5.9.2 | Component type safety | Project baseline |

No new packages are required for this phase. All UI work is implemented via inline style objects and existing Tailwind utility classes per established project pattern.

**Installation:** None required.

**Version verification:** Confirmed from `package.json` on 2026-04-29.

---

## Architecture Patterns

### Established Pattern: Inline Style Objects Over Tailwind for DESIGN.md Values

The project uses inline style objects for all DESIGN.md token values (colors, shadows, border-radius, font sizes/weights) and Tailwind only for layout utilities (flex, grid, sticky, overflow-x-auto, max-w, mx-auto, px-4, etc.). This pattern is established across all 13 audit target files. New code in this phase must follow the same pattern.

```typescript
// Correct: DESIGN.md values via inline style
<div style={{ borderRadius: 20, boxShadow: CARD_SHADOW, backgroundColor: "#ffffff" }} />

// Correct: layout utilities via Tailwind
<div className="sticky top-[64px] z-40 flex items-center overflow-x-auto" />

// Wrong: mixing DESIGN.md token values into Tailwind classes
<div className="rounded-[20px] bg-[#ffffff]" />
```

**Source:** Direct inspection of all 13 audit target files — 100% consistent inline style object usage for DESIGN.md values.

### Established Pattern: Bilingual Rendering

All user-facing copy uses the `navigator.language.startsWith("vi")` guard:

```typescript
const isVietnamese =
  typeof navigator !== "undefined" && navigator.language.startsWith("vi");

// Usage
{isVietnamese ? "Ke hoach du lich" : "Travel Plan"}
```

The `typeof navigator !== "undefined"` guard is required because components may render server-side. Every user-facing string must have both `vi` and `en` variants.

**Source:** Consistent across `planner-input-panel.tsx`, `day-pill-bar.tsx`, `timeline-day-card.tsx`, `itinerary-view.tsx`, `read-only-itinerary.tsx`, `share-button.tsx`, `share-modal.tsx`.

### Established Pattern: CARD_SHADOW Constant

Every component that uses the three-layer card shadow declares it as a local constant:

```typescript
const CARD_SHADOW =
  "rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px";
```

It is redeclared in: `planner-input-panel.tsx`, `itinerary-view.tsx`, `timeline-day-card.tsx`, `share-modal.tsx`, `read-only-itinerary.tsx`, `cost-summary-section.tsx` (inline). CONTEXT.md notes a `src/lib/design-tokens.ts` shared file could centralize this (executor discretion) — do not block on it.

### New Pattern: Site Header Component

New component to create at `src/components/layout/site-header.tsx`. The `src/components/layout/` directory does not exist yet — must be created.

```typescript
// src/components/layout/site-header.tsx
export function SiteHeader() {
  return (
    <header
      className="sticky top-0 z-50 flex items-center"
      style={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid rgba(0,0,0,0.08)",
        height: 64,
        padding: "0 24px",
      }}
    >
      <span
        style={{
          fontSize: 20,
          fontWeight: 600,
          color: "#ff385c",
          textDecoration: "none",
        }}
      >
        Vietnam Travel Planner
      </span>
    </header>
  );
}
```

This is a Server Component (no `"use client"` needed — it has no interactivity).

### Pattern: @font-face in Tailwind v4

In Tailwind v4, `@import "tailwindcss"` must be the first line. Custom CSS (including `@font-face` and `:root` custom properties) goes after the import:

```css
@import "tailwindcss";

@font-face {
  font-family: "Airbnb Cereal VF";
  src: url("/fonts/AirbnbCerealVF-Book.woff2") format("woff2-variations");
  font-weight: 400 700;
  font-style: normal;
  font-display: swap;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: "Airbnb Cereal VF", Circular, -apple-system, system-ui, Roboto,
    "Helvetica Neue", sans-serif;
  color: #222222;
}
```

If the user provides separate per-weight `.woff2` files instead of a single variable font file, use four discrete `@font-face` blocks with `format("woff2")` at weights 400, 500, 600, 700.

**Source:** Tailwind v4 documentation — `@import` must precede all other CSS rules.

### Anti-Patterns to Avoid

- **Removing `typeof navigator !== "undefined"` guard from bilingual checks:** Will cause server-side render errors. The guard is mandatory.
- **Using `#ff385c` as a CTA button background:** DESIGN.md §7 explicitly prohibits Rausch Red on surfaces. CTA buttons use `#222222`.
- **Using weight 400 for headings:** DESIGN.md §3 prohibits weight <500 for headings. Secondary body text at weight 400 is DESIGN.md-compliant per §3 "Body / Link" role.
- **Placing `@font-face` before `@import "tailwindcss"` in globals.css:** Tailwind v4 requires `@import` first.
- **Setting `DayPillBar` to `sticky top-0` after adding SiteHeader:** DayPillBar must be `top-[64px]` to stack below the 64px header, not overlap it.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Sticky z-index layering | Custom z-index management system | Tailwind z-50 (SiteHeader) + z-40 (DayPillBar) | Two-layer stacking is the total complexity here |
| Font loading | Custom font loading JS | CSS `font-display: swap` in `@font-face` | Browser handles FOUT gracefully with swap |
| CSS variable system | Custom token abstraction layer | Direct `--palette-*` in `:root` if desired, or continue inline | The codebase already works with inline — don't refactor just to add variables |

---

## Complete Compliance Gap Audit

The following is the definitive, file-by-file compliance delta. This is the canonical reference for the planner.

### `src/app/globals.css`

| Check | Current State | Required State | Action |
|-------|--------------|----------------|--------|
| @font-face | Missing | `@font-face` for Airbnb Cereal VF woff2 | ADD after `@import "tailwindcss"` |
| font-family body | Correct (Airbnb Cereal VF fallback stack) | No change | PASS |
| color body | `#222222` — correct | No change | PASS |

### `src/app/layout.tsx`

| Check | Current State | Required State | Action |
|-------|--------------|----------------|--------|
| Body background | `bg-gray-50` | `bg-white` | CHANGE class |
| SiteHeader | Missing | `<SiteHeader />` above `<main>` | ADD import + component |
| Main padding | `py-8` (top + bottom) | Remove `py-8`, add `pb-8` only (header takes top space) | CHANGE class |

### `src/app/page.tsx`

| Check | Current State | Required State | Action |
|-------|--------------|----------------|--------|
| Local `<header>` h1 | Present — "Vietnam Travel Planner" with `#222222` color | Must be REMOVED (duplicates new SiteHeader brand name) | REMOVE entire `<header>` block (lines 110–127) |
| Input panel sticky | `lg:sticky lg:top-8` (top-8 = 32px) | Must update to `lg:sticky lg:top-[80px]` (64px header + 16px gap) | CHANGE Tailwind class |
| fontWeight 400 in secondary text | `fontWeight: 400` on subtitle and empty state | DESIGN.md §3 body/link = 400 — compliant for secondary text | PASS (no change needed) |

### `src/components/layout/site-header.tsx` (new file)

| Check | Current State | Required State | Action |
|-------|--------------|----------------|--------|
| Component | Does not exist | Sticky white header, brand name in `#ff385c`, height 64px, `z-50` | CREATE new file and directory |

### `src/components/planner/confidence-badge.tsx`

| Check | Current State | Required State | Action |
|-------|--------------|----------------|--------|
| fontSize | `12` | `11` (DESIGN.md §3 Badge = 11px) | CHANGE one value |
| borderRadius | `14` | No change — PASS | PASS |
| fontWeight | `600` | No change — PASS | PASS |
| Semantic colors | Green/amber/red | Intentionally preserved per D-54 | PASS |

### `src/components/planner/share-button.tsx`

| Check | Current State | Required State | Action |
|-------|--------------|----------------|--------|
| CTA backgroundColor | `#ff385c` (Rausch Red) — **DESIGN.md violation** | `#222222` (near-black per DESIGN.md §4 Primary Dark button) | CHANGE color |
| fontWeight | `500` — PASS | No change | PASS |
| borderRadius | `8` — PASS | No change | PASS |

**Note:** This violation is not flagged in CONTEXT.md or UI-SPEC. It is confirmed by direct code inspection: `share-button.tsx` line 66 uses `backgroundColor: "#ff385c"`. DESIGN.md §7 explicitly prohibits Rausch Red on button backgrounds. This must be fixed.

### `src/components/planner/day-pill-bar.tsx`

| Check | Current State | Required State | Action |
|-------|--------------|----------------|--------|
| Sticky top offset | `sticky top-0 z-40` | `sticky top-[64px] z-40` (sits below 64px SiteHeader) | CHANGE Tailwind class |
| Active border | `2px solid #ff385c` — PASS | No change | PASS |
| Background | `#f2f2f2` — PASS | No change | PASS |
| Font weights | 600 active / 500 inactive — PASS | No change | PASS |

**Note:** This is a critical functional correctness fix. Without this change, the DayPillBar will scroll under the sticky SiteHeader because both are `position: sticky` with `z-50` > `z-40`. The DayPillBar must offset by exactly the header height.

### `src/components/planner/itinerary-view.tsx`

| Check | Current State | Required State | Action |
|-------|--------------|----------------|--------|
| IntersectionObserver rootMargin | `"-48px 0px -60% 0px"` | `"-112px 0px -60% 0px"` (64px header + 48px DayPillBar) | CHANGE value |
| Desktop map `top` | `top: 48` | `top: 112` (64px header + 48px DayPillBar) | CHANGE value |
| Desktop map `height` | `calc(100vh - 48px)` | `calc(100vh - 112px)` | CHANGE value |
| CARD_SHADOW | Correct three-layer value — PASS | No change | PASS |
| All other styles | DESIGN.md compliant — PASS | No change | PASS |

### `src/app/plan/[slug]/read-only-itinerary.tsx`

| Check | Current State | Required State | Action |
|-------|--------------|----------------|--------|
| IntersectionObserver rootMargin | `"-48px 0px -60% 0px"` | `"-112px 0px -60% 0px"` | CHANGE value |
| Desktop map `top` | `top: 48` | `top: 112` | CHANGE value |
| Desktop map `height` | `calc(100vh - 48px)` | `calc(100vh - 112px)` | CHANGE value |
| CARD_SHADOW | Correct — PASS | No change | PASS |
| All other styles | DESIGN.md compliant — PASS | No change | PASS |

### `src/app/plan/[slug]/page.tsx`

| Check | Current State | Required State | Action |
|-------|--------------|----------------|--------|
| Hard-coded Vietnamese subtitle | `"Ke hoach du lich duoc chia se"` (no bilingual guard) | Use `isVietnamese` guard pattern | CHANGE to bilingual |
| h1 font weight | `fontWeight: 700` | DESIGN.md §3 Section Heading = 700 — PASS | PASS |
| Page top padding | `py-8` inside a `max-w-6xl mx-auto px-4` wrapper | After header is added to `layout.tsx`, the `py-8` adds double-top-spacing. Change to `pt-4 pb-8`. | CHANGE class |

**Important:** The share page's `<header>` block contains a content heading (page `<h1>`), not a navigation header. It is NOT the same as `page.tsx`'s local `<header>` that must be removed. The share page `<header>` block is correct and must be retained as-is.

### `src/components/planner/planner-input-panel.tsx`

| Check | Current State | Required State | Action |
|-------|--------------|----------------|--------|
| Card borderRadius | `20` — PASS | No change | PASS |
| Card boxShadow | CARD_SHADOW three-layer — PASS | No change | PASS |
| Input focus ring | `focus:ring-[#ff385c]/40 focus:border-[#ff385c]` — PASS | No change | PASS |
| CTA backgroundColor | `#222222` — PASS | No change | PASS |
| CTA borderRadius | `8` — PASS | No change | PASS |
| Heading | `20px / 600 / -0.18px / 1.20` — PASS | No change | PASS |
| All other styles | DESIGN.md compliant — PASS | No change | PASS |

### `src/components/planner/share-modal.tsx`

| Check | Current State | Required State | Action |
|-------|--------------|----------------|--------|
| Modal borderRadius | `20` — PASS | No change | PASS |
| CARD_SHADOW | Correct — PASS | No change | PASS |
| Close button | 50% radius, `#f2f2f2` bg, 32x32 — PASS | No change | PASS |
| CTA backgroundColor | `#222222` — PASS | No change | PASS |
| All other styles | DESIGN.md compliant — PASS | No change | PASS |

### `src/components/planner/timeline-day-card.tsx`

| Check | Current State | Required State | Action |
|-------|--------------|----------------|--------|
| Card shadow | CARD_SHADOW three-layer — PASS | No change | PASS |
| Card borderRadius | `20` — PASS | No change | PASS |
| Day label font weight | `fontWeight: 400` | DESIGN.md §3 Body/Link = 400 for secondary labels — PASS | PASS |
| All other styles | DESIGN.md compliant — PASS | No change | PASS |

### `src/components/planner/cost-summary-section.tsx`

| Check | Current State | Required State | Action |
|-------|--------------|----------------|--------|
| Shadow | Three-layer inline — PASS | No change | PASS |
| borderRadius | `20` — PASS | No change | PASS |
| Heading | `20px / 600 / -0.18px / 1.20` — PASS | No change | PASS |

---

## Common Pitfalls

### Pitfall 1: DayPillBar Hidden Under SiteHeader
**What goes wrong:** After adding `<SiteHeader className="sticky top-0 z-50 h-[64px]">`, the DayPillBar with `sticky top-0 z-40` visually stacks 64px under the header top edge — meaning it will be obscured by the header as users scroll.
**Why it happens:** Two sticky elements with the same `top-0` offset but different z-indices. The lower z-index element appears behind the header rather than below it.
**How to avoid:** Set DayPillBar to `sticky top-[64px] z-40`.
**Warning signs:** DayPillBar disappears on scroll or appears overlapping the header.

### Pitfall 2: IntersectionObserver Fires Too Early After Header Addition
**What goes wrong:** The existing `rootMargin: "-48px 0px -60% 0px"` was calibrated to account only for the 48px DayPillBar. After adding a 64px SiteHeader, the effective obscured top region is 112px. The observer will fire "entering" for day sections that are still partially hidden.
**Why it happens:** `rootMargin` negative top values shrink the observable viewport from the top, compensating for sticky UI elements. Adding height without updating this value causes incorrect active day tracking.
**How to avoid:** Update `rootMargin` to `"-112px 0px -60% 0px"` in both `itinerary-view.tsx` and `read-only-itinerary.tsx`.
**Warning signs:** The active day pill highlights the wrong day while scrolling.

### Pitfall 3: Desktop Map Sticky Top Miscalculation
**What goes wrong:** The desktop map uses `style={{ top: 48, height: "calc(100vh - 48px)" }}`. After adding 64px header, the map's sticky `top` must account for both the header (64px) and DayPillBar (48px) = 112px. If only the DayPillBar offset is updated without updating the map, the map will overlap the DayPillBar.
**Why it happens:** The sticky map and DayPillBar are in different component subtrees but must share knowledge of combined header height.
**How to avoid:** Update `top: 48` to `top: 112` and `calc(100vh - 48px)` to `calc(100vh - 112px)` in both `itinerary-view.tsx` and `read-only-itinerary.tsx`.

### Pitfall 4: Duplicate Brand Name After SiteHeader Injection
**What goes wrong:** `src/app/page.tsx` has a local `<header>` block with `<h1>Vietnam Travel Planner</h1>`. After adding `<SiteHeader />` to `layout.tsx`, both the sticky header and page heading show the brand name.
**Why it happens:** The original `page.tsx` was designed when there was no global header. The local `<header>` served as the page title. It must be removed once the global SiteHeader takes over the brand name.
**How to avoid:** Remove lines 110–127 from `page.tsx` (the entire `<header className="mb-8">` block).
**Warning signs:** "Vietnam Travel Planner" appears twice on the main page.

### Pitfall 5: Share Button Keeps Rausch Red Background
**What goes wrong:** `share-button.tsx` uses `backgroundColor: "#ff385c"` — the Rausch Red brand accent color on a button surface. This violates DESIGN.md §7 explicitly.
**Why it happens:** This was implemented before the DESIGN.md compliance audit and was not caught during earlier phases.
**How to avoid:** Change to `backgroundColor: "#222222"` (near-black Primary Dark button per DESIGN.md §4).
**Warning signs:** The Share Plan button appears in red rather than near-black.

### Pitfall 6: Font Files Not Present at Execution Time
**What goes wrong:** The `@font-face` declaration in `globals.css` references `/fonts/AirbnbCerealVF-Book.woff2`. If the file is absent, the browser falls back to system fonts silently — no error is thrown.
**Why it happens:** D-50 requires the user to place files in `public/fonts/` before plan execution. The `public/fonts/` directory does not currently exist.
**How to avoid:** The planner must include a task to create the `public/fonts/` directory placeholder (even if the woff2 is not committed to git). The executor must verify font files are present before testing.
**Warning signs:** Font renders as system sans-serif (Helvetica/San Francisco) instead of Cereal's distinctive rounded style.

---

## Code Examples

### @font-face Pattern (Tailwind v4 compatible)

```css
/* src/app/globals.css */
@import "tailwindcss";

/* Variable font: single @font-face block with weight range */
@font-face {
  font-family: "Airbnb Cereal VF";
  src: url("/fonts/AirbnbCerealVF-Book.woff2") format("woff2-variations");
  font-weight: 400 700;
  font-style: normal;
  font-display: swap;
}

/* If shipping separate per-weight files instead: */
/* @font-face { font-family: "Airbnb Cereal VF"; src: url("/fonts/CerealLight.woff2") format("woff2"); font-weight: 400; font-display: swap; } */
/* @font-face { font-family: "Airbnb Cereal VF"; src: url("/fonts/CerealMedium.woff2") format("woff2"); font-weight: 500; font-display: swap; } */
/* ... */
```

### layout.tsx After Changes

```typescript
import { SiteHeader } from "@/components/layout/site-header";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white">
        <SiteHeader />
        <main className="max-w-7xl mx-auto px-4 pb-8">
          {children}
        </main>
      </body>
    </html>
  );
}
```

### ConfidenceBadge fontSize Fix

```typescript
// Before
style={{ fontSize: 12, fontWeight: 600, ... }}

// After
style={{ fontSize: 11, fontWeight: 600, ... }}
```

### ShareButton CTA Color Fix

```typescript
// Before (violation)
style={{ backgroundColor: "#ff385c", color: "#ffffff", ... }}

// After (compliant)
style={{ backgroundColor: "#222222", color: "#ffffff", ... }}
```

### DayPillBar Sticky Offset Fix

```typescript
// Before
className="sticky top-0 z-40 flex items-center gap-2 overflow-x-auto px-2"

// After
className="sticky top-[64px] z-40 flex items-center gap-2 overflow-x-auto px-2"
```

### IntersectionObserver rootMargin Fix

```typescript
// Before (in itinerary-view.tsx and read-only-itinerary.tsx)
{ rootMargin: "-48px 0px -60% 0px", threshold: 0 }

// After
{ rootMargin: "-112px 0px -60% 0px", threshold: 0 }
```

### Bilingual Guard for share page subtitle

```typescript
// src/app/plan/[slug]/page.tsx — before
<p style={{ fontSize: 14, fontWeight: 400, color: "#6a6a6a" }}>
  Ke hoach du lich duoc chia se
</p>

// After
<p style={{ fontSize: 14, fontWeight: 400, color: "#6a6a6a" }}>
  {isVietnamese ? "Ke hoach du lich duoc chia se" : "Shared with you"}
</p>
```

Note: `page.tsx` is a Server Component (`async function`). Use `"use client"` only if `navigator.language` detection is needed. The share page subtitle can instead use a simple language detection via `Accept-Language` header in a server context, or the component can be split into a client wrapper. Simplest approach: extract the bilingual subtitle into a small `"use client"` child component — consistent with the pattern used in `read-only-itinerary.tsx` which already handles this correctly.

---

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|-------------|-----------|---------|----------|
| Node.js | Next.js runtime | Yes | v25.6.1 | — |
| pnpm | Package manager | Yes | 10.30.3 | — |
| Airbnb Cereal VF .woff2 | D-50 @font-face | NOT PRESENT | — | System font stack (Circular, -apple-system) — UI renders but without brand font |
| `public/fonts/` directory | Font serving | NOT PRESENT | — | Must be created before font files are placed |
| `src/components/layout/` directory | SiteHeader component | NOT PRESENT | — | Must be created as part of plan |

**Missing dependencies with no fallback:**
- None that block execution of code changes

**Missing dependencies affecting visual output:**
- `public/fonts/AirbnbCerealVF-Book.woff2` (or per-weight variants) — must be placed by user per D-50 before visual verification. Plan should include a prerequisite note and directory creation task.

---

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `bg-gray-50` page background | `bg-white` (`#ffffff`) per DESIGN.md §1 | Phase 1000 | Removes warm-gray tint, creates true white canvas |
| No sticky header | Minimal sticky SiteHeader | Phase 1000 | Establishes persistent brand presence |
| ConfidenceBadge 12px | ConfidenceBadge 11px | Phase 1000 | Aligns to DESIGN.md §3 Badge role |
| Share button in Rausch Red | Share button in near-black `#222222` | Phase 1000 | Removes accent color misuse; consistent with CTA spec |
| DayPillBar `sticky top-0` | DayPillBar `sticky top-[64px]` | Phase 1000 | Prevents DayPillBar hiding under SiteHeader |

---

## Open Questions

1. **Share page subtitle bilingual pattern in Server Component**
   - What we know: `page.tsx` (share page) is an `async` Server Component and cannot use `navigator.language`
   - What's unclear: Whether to split the subtitle into a client wrapper, use `Accept-Language` header detection, or accept English-only for this one element
   - Recommendation: Create a small `"use client"` wrapper component (e.g., `BilingualText`) or extract the subtitle into the existing `ReadOnlyItinerary` client component which already handles bilingual rendering

2. **input panel sticky offset after header**
   - What we know: `page.tsx` uses `lg:sticky lg:top-8` (top-8 = 32px) for the input panel wrapper
   - What's unclear: Correct offset after adding 64px header — should be `lg:top-[80px]` (64 header + 16 breathing room) or `lg:top-[64px]`
   - Recommendation: Use `lg:top-[80px]` (64px header + 16px gap) to keep the input panel visually separated from the SiteHeader bottom border

---

## Sources

### Primary (HIGH confidence)
- Direct codebase inspection (2026-04-29) — all 13 audit target files read in full
- `DESIGN.md` — Airbnb-inspired design system: color palette, typography, component stylings, shadow system
- `1000-CONTEXT.md` — locked decisions D-50 through D-55
- `1000-UI-SPEC.md` — component-by-component compliance contract
- `package.json` — verified dependency versions

### Secondary (MEDIUM confidence)
- Tailwind v4 `@import` ordering requirement — consistent with Tailwind v4 official migration pattern (CSS-first, `@import` before all custom CSS)

---

## Metadata

**Confidence breakdown:**
- Compliance gap audit: HIGH — sourced from direct file inspection, line-by-line
- Architecture patterns: HIGH — sourced from consistent patterns observed across all 13 files
- Sticky offset math (64px + 48px = 112px): HIGH — header height from UI-SPEC §Sticky Header (64px) + DayPillBar height from existing code (48px)
- Font @font-face Tailwind v4 placement: HIGH — Tailwind v4 CSS-first architecture documented requirement
- ShareButton violation discovery: HIGH — confirmed at line 66 of share-button.tsx

**Research date:** 2026-04-29
**Valid until:** This phase is code-only with locked decisions. Research remains valid indefinitely for this scope.
