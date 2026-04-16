---
phase: 03-cost-and-transparency-layer
plan: "02"
subsystem: ui

tags: [cost-ui, confidence-badge, transparency-panel, bilingual, vnd-format, tailwind-only]

# Dependency graph
requires:
  - phase: 03-cost-and-transparency-layer
    plan: "01"
    provides: CostBreakdown / CostRange / ConfidenceLevel types, plan.cost_breakdown field, itinerary item cost_range field
provides:
  - ConfidenceBadge component (high/medium/low variants, bilingual labels)
  - DayCostRow component (per-day total row for ItineraryDayCard)
  - CostSummarySection component (four categories + grand total)
  - InlineCostSignal extension inside ItineraryItemComponent (numeric cost_range + ConfidenceBadge)
  - TransparencyNoticePanel extension (cost_assumptions bullet list in existing amber panel)
affects: [04-plan-consumption-experience]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - Inline formatVnd helper per component (no shared utility) using toLocaleString decimal format
    - SSR-safe navigator.language bilingual detection with typeof guard
    - Optional-props contract: dayCost and cost_breakdown are both optional to stay backward compatible when cost engine returns null
    - Confidence variants mapped via Record<variant, classes> to keep Tailwind classes lookupable and lint-safe
    - Only font-normal and font-bold weights in Phase 3 components (font-semibold preserved in pre-existing components only)

key-files:
  created:
    - src/components/planner/confidence-badge.tsx
    - src/components/planner/day-cost-row.tsx
    - src/components/planner/cost-summary-section.tsx
  modified:
    - src/components/planner/itinerary-day-card.tsx
    - src/components/planner/itinerary-view.tsx

key-decisions:
  - "Inline formatVnd duplicated in each cost component — per UI-SPEC contract, avoided creating a premature shared utility file"
  - "Bilingual labels are const-literals inside each component (Vietnamese first in Record) — matches existing component patterns, no i18n library introduced"
  - "Existing font-semibold left untouched in pre-Phase-3 components (itinerary-view.tsx, itinerary-day-card.tsx header) — the two-weights constraint applies only to NEW Phase 3 components"
  - "InlineCostSignal is an in-place extension of the existing rough_cost_signal span — not a new component — to keep the flex gap-3 row layout intact"
  - "CostSummarySection gates on plan.cost_breakdown truthiness — when cost engine returns null, the panel simply does not render (no empty-state copy needed in v1)"

patterns-established:
  - "Pattern: per-component inline formatVnd + bilingual isVietnamese guard — replicated across the three new components, kept SSR-safe"
  - "Pattern: ConfidenceBadge is the single source for confidence visuals — DayCostRow, InlineCostSignal, CostSummarySection (categories + grand total) all compose it rather than duplicating color classes"
  - "Pattern: Amber panel growth by extension — cost_assumptions bullets appended inside the existing estimate_notice panel rather than creating a sibling panel"

requirements-completed:
  - COST-01
  - COST-02

# Metrics
duration: 8h3min
completed: 2026-04-16
---

# Phase 03 Plan 02: Cost Transparency UI Summary

**Built four cost UI compositions (ConfidenceBadge, DayCostRow, CostSummarySection, InlineCostSignal, TransparencyNoticePanel extension) that render `plan.cost_breakdown` from the cost engine with bilingual labels, VND locale-formatted ranges, and high/medium/low confidence badges — Tailwind-utility-only, no external component deps.**

## Performance

- **Duration:** ~8h3min wall clock across two commits (Task 1 at 11:29 ICT, Task 2 at 19:32 ICT)
- **Started:** 2026-04-16T04:29:27Z (first commit)
- **Completed:** 2026-04-16T12:32:30Z (second commit)
- **Tasks:** 2
- **Files changed:** 5 (3 new components + 2 modified integrations)
- **Lines added:** 177 (138 in new components + 39 in integrations)

## Accomplishments

- `ConfidenceBadge` renders the three confidence variants with the exact UI-SPEC color tokens (green-100/800, amber-100/800, red-100/800) and bilingual labels ("Est. reliable" / "Ước tính tin cậy" etc.).
- `DayCostRow` appears at the bottom of each `ItineraryDayCard` (above the card's closing div, below the evening block), showing the day's total range with its confidence badge.
- `CostSummarySection` renders between the last itinerary day card and the amber transparency panel, displaying all four categories (Accommodation, Food & Drink, Activities, Local Transport) plus a Grand Total row with distinct visual hierarchy (text-2xl font-bold for the headline figure).
- `InlineCostSignal` — as an extension of `ItineraryItemComponent` — now appends the per-item numeric range (`{min}–{max} VND`) and a `ConfidenceBadge` after the existing `rough_cost_signal` text when `item.cost_range` is present.
- `TransparencyNoticePanel` (amber) now lists `cost_breakdown.cost_assumptions` as bullets between the estimate-notice headline and the v2 accuracy note — satisfying COST-02's "surface assumptions to reduce false precision" requirement.
- All VND amounts use `toLocaleString(undefined, { style: "decimal", maximumFractionDigits: 0 })` — zero hardcoded number strings in the new code.
- Two widths only (font-normal 400, font-bold 700) in all three new components — `font-semibold` grep against the three new files returns empty.

## Task Commits

1. **Task 1: Create ConfidenceBadge, DayCostRow, CostSummarySection components** — `2e8f558` (feat)
2. **Task 2: Modify ItineraryDayCard and ItineraryView to render cost data** — `e9c1a21` (feat)

## Files Created/Modified

### Created

- `src/components/planner/confidence-badge.tsx` — `ConfidenceBadge` (31 lines). Three variants, bilingual labels, SSR-safe navigator guard.
- `src/components/planner/day-cost-row.tsx` — `DayCostRow` (30 lines). Per-day total row, composes `ConfidenceBadge`, inline `formatVnd`.
- `src/components/planner/cost-summary-section.tsx` — `CostSummarySection` (77 lines). Four category rows + grand total, all using `ConfidenceBadge` and inline `formatVnd`.

### Modified

- `src/components/planner/itinerary-day-card.tsx` — Added `CostRange` import and `DayCostRow`/`ConfidenceBadge` imports; added `dayCost?: CostRange` prop; added inline `formatVnd`; extended `rough_cost_signal` span to include numeric `cost_range` and badge when present; rendered `{dayCost && <DayCostRow dayCost={dayCost} />}` at card bottom. No existing markup or Tailwind classes were altered.
- `src/components/planner/itinerary-view.tsx` — Added `CostSummarySection` import; passed `plan.cost_breakdown?.per_day[idx]?.total` as `dayCost` prop to each day card; rendered `<CostSummarySection>` gated on `plan.cost_breakdown` after the itinerary days block and before the amber panel; extended the amber panel to render `plan.cost_breakdown?.cost_assumptions` as a bullet list between the estimate notice and the v2 accuracy note. The `isVietnamese` const, `why_best` panel, `assumptions` panel, and `RegenerateControls` were not touched.

## Decisions Made

- **Inline formatVnd in each component.** The plan explicitly said "inline in each component — do NOT create a shared utility file" to avoid premature abstraction for three one-line functions. Replicated verbatim across DayCostRow, CostSummarySection, and ItineraryDayCard.
- **No tooltips, no hover states, no toggles.** UI-SPEC Interaction Contract says "All cost elements in Phase 3 are read-only display." No client state, no event handlers introduced.
- **Bilingual detection via `navigator.language.startsWith("vi")`** with `typeof navigator !== "undefined"` guard to stay SSR-safe under Next.js 15. This mirrors the existing pattern in `itinerary-day-card.tsx` / `itinerary-view.tsx` exactly.
- **Left existing `font-semibold` usages untouched** in `itinerary-view.tsx` (lines 23, 41, 56) and `itinerary-day-card.tsx` (line 52). The two-weights rule in UI-SPEC is for NEW Phase 3 components only — refactoring existing headers is out of scope and would churn existing tests/snapshots.
- **CostSummarySection gated strictly on `plan.cost_breakdown`** rather than rendering an empty state. UI-SPEC Copywriting Contract lists "Cost estimate unavailable for this plan." as an available empty-state string, but the plan only required rendering when cost_breakdown is present. Deferred the empty-state panel to avoid noise when the cost engine returns null (a valid path per 03-01's contract).

## Deviations from Plan

None — plan executed exactly as written. All five code changes in Task 2 (imports, day-cost prop wiring, CostSummarySection placement, amber-panel extension) match the plan's verbatim snippets. No Rule 1/2/3 auto-fixes were needed; the 03-01 cost contract (`CostBreakdown`, `CostRange`) integrated cleanly with the UI-SPEC type contract.

## Issues Encountered

None. TypeScript compiles clean (`npx tsc --noEmit` exits 0). All 171 tests across 7 suites PASS including planner-flow, schemas, retrieval, validator, weather, and destinations route tests.

## Known Stubs

None. The cost_breakdown stub risk was carried in 03-01 (`getAiCostEstimate` returning null placeholder) — that stub lives in the backend and is documented in 03-01-SUMMARY. The UI layer added here does not introduce any hardcoded placeholder data or empty arrays: every panel is gated on actual response data (`plan.cost_breakdown` truthiness, `item.cost_range` presence, `cost_assumptions.length > 0`), so when the backend returns null the UI gracefully omits the cost panels rather than rendering stubbed values.

## User Setup Required

None — no env vars, no keys, no external services. The components render from response data only.

## Next Phase Readiness

- Phase 04 (Plan Consumption Experience) can compose over the existing itinerary layout without touching cost UI. The five insertion points (DayCostRow, InlineCostSignal, CostSummarySection, amber-panel assumptions, no-op when null) are stable seams.
- Re-exported types (`CostBreakdown`, `CostRange`, `ConfidenceLevel`) remain the sole contract between cost engine and UI — Phase 4 map-linking work can read `plan.cost_breakdown.by_category` or `.per_day` directly without new UI components.
- All Phase 3 acceptance criteria met: COST-01 (total + per-day visible), COST-02 (estimate language + confidence badges + v2 note + assumptions list).

## Self-Check: PASSED

- 3 created files present: `src/components/planner/confidence-badge.tsx`, `day-cost-row.tsx`, `cost-summary-section.tsx`.
- 2 modified files contain the required imports and integration code: `ItineraryDayCard` uses `DayCostRow`/`CostRange`; `ItineraryView` uses `CostSummarySection` and `plan.cost_breakdown?.per_day[idx]?.total`.
- Both task commits reachable on the current branch: `2e8f558` (Task 1), `e9c1a21` (Task 2).
- Verification: `npx tsc --noEmit` exits 0; `pnpm test` → 171/171 PASS.
- Grep for `font-semibold` in the 3 NEW component files → empty (constraint honored).
- Grep for `CostSummarySection`, `estimate_notice`, `RegenerateControls` in `itinerary-view.tsx` shows line-order 70 → 76 → 91 (CostSummarySection before amber panel before regenerate controls, matching UI-SPEC Layout Integration).

---
*Phase: 03-cost-and-transparency-layer*
*Completed: 2026-04-16*
