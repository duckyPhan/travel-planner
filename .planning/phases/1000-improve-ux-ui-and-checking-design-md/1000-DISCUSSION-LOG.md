# Phase 1000: Improve UX/UI and checking design.md - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-04-29
**Phase:** 1000-improve-ux-ui-and-checking-design-md
**Areas discussed:** Font sourcing, Page header, Input panel polish, Confidence badge colors, Audit scope

---

## Font Sourcing

| Option | Description | Selected |
|--------|-------------|----------|
| Free similar font | Swap to Plus Jakarta Sans or DM Sans — free on Google Fonts, visually close to Cereal VF | |
| Self-host Cereal VF | User provides actual .woff2 files, place in public/fonts/, load via @font-face | ✓ |
| Use system fallback as-is | Keep current CSS fallback chain — no work needed | |

**User's choice:** Self-host Cereal VF
**Notes:** User will drop `.woff2` files into `public/fonts/` before plan execution. Plan assumes weights 400–700 are available.

---

## Page Header / Navigation

| Option | Description | Selected |
|--------|-------------|----------|
| Minimal branded header | Sticky white header, app name in Rausch Red, no nav links in v1 | ✓ |
| Full Airbnb-style header | Logo + centered search + right nav placeholder | |
| No header — skip | Keep current headerless layout | |

**User's choice:** Minimal branded header
**Notes:** v1 has no auth or settings — no nav links needed. Just the brand name.

---

## Input Panel Polish

| Option | Description | Selected |
|--------|-------------|----------|
| Full card reskin | White card with three-layer shadow, 20px radius, #222222 CTA, #ff385c focus ring | ✓ |
| Token-only patch | Swap colors/weights only, keep existing layout shape | |
| Search-bar style input | Airbnb pill-style search bar, all fields in one row | |

**User's choice:** Full card reskin
**Notes:** Apply DESIGN.md card spec completely — shadow, radius, button, and focus ring all updated.

---

## Confidence Badge Colors

| Option | Description | Selected |
|--------|-------------|----------|
| Keep semantic colors | Green = high, amber = medium, red = low. Fix radius (14px) and weight (600) only | ✓ |
| Rausch Red + neutrals | High: Rausch Red tint, Medium: amber, Low: neutral gray | |
| Monochrome with intensity | Dark/mid/light gray — no semantic color | |

**User's choice:** Keep semantic colors
**Notes:** DESIGN.md doesn't prescribe confidence badge colors. Semantic colors are a deliberate product decision, not a spec gap.

---

## Audit Scope

| Option | Description | Selected |
|--------|-------------|----------|
| Main planner page | page.tsx + all planner components | ✓ |
| Read-only share page | src/app/plan/[slug]/ | ✓ |
| Global layout / CSS | layout.tsx background, globals.css font loading, CSS variables | ✓ |
| DESIGN.md update | Update DESIGN.md if any decisions deviate from spec | ✓ |

**User's choice:** All four areas
**Notes:** Full-scope audit across all pages and global styles.

---

## Claude's Discretion

- Exact `@font-face` descriptor format (font-display strategy, unicode-range)
- Header component file location and structure
- Order of audit tasks within a plan
- Whether to introduce `--palette-*` CSS custom properties in globals.css or continue with inline values
- Whether to centralize `CARD_SHADOW` constant into a shared file

## Deferred Ideas

None.
