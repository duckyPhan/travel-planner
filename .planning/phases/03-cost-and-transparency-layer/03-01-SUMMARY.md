---
phase: 03-cost-and-transparency-layer
plan: "01"
subsystem: api

tags: [cost-estimation, zod, reconciliation, vnd, vietnam-domestic-travel, confidence-tier]

# Dependency graph
requires:
  - phase: 02-feasibility-and-grounding
    provides: DestinationContext retrieval, buildEnrichedPlanDraft, validateItinerary pipeline
provides:
  - costBreakdownSchema / costRangeSchema / confidenceLevelSchema / costEstimateTablesSchema types
  - Pure reconcileRange + reconcileCostEstimates aggregator
  - getCuratedEstimate curated-tables lookup
  - cost_estimate_tables populated on all 20 destination contexts
  - cost_breakdown field on planResponseSchema.plan (optional/nullable)
  - cost_range field on itinerary items (optional)
  - Non-blocking Step 4 cost estimation in the plan API pipeline
affects: [03-02-PLAN, 04-plan-consumption-experience]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - Strict Zod object schemas with .optional() for forward-compatible contract extension
    - Confidence tiering derived from relative delta (<=20% high, <=50% medium, >50% low)
    - Non-blocking try/catch around optional pipeline steps (cost estimation falls back to null)
    - Curated-first fallback: when AI estimate is unavailable, mirror the curated tier as the effective input

key-files:
  created:
    - src/lib/planner/cost/types.ts
    - src/lib/planner/cost/reconcile.ts
    - src/lib/planner/cost/curated-lookup.ts
    - src/lib/planner/cost/__tests__/reconcile.test.ts
  modified:
    - src/lib/planner/contracts/schemas.ts
    - src/lib/retrieval/types.ts
    - src/app/api/planner/plan/route.ts
    - src/lib/retrieval/destinations/*.ts (all 20 files)

key-decisions:
  - "Confidence tiers derived from max-normalized midpoint delta (handles zero midpoints cleanly)"
  - "Curated VND benchmarks uniform across all 20 destinations in v1; per-destination calibration deferred to v2"
  - "AI cost estimator returns null until an OpenAI client is configured; curated tables drive output alone"
  - "Per-day total aggregates food + activities + local_transport; accommodation is added once to grand total"
  - "cost_breakdown is .optional().nullable() to keep existing response validators backward-compatible"

patterns-established:
  - "Pattern: Pure reconciliation function with explicit delta_pct/curated_midpoint/ai_midpoint exposure aids future debugging and UI labeling"
  - "Pattern: Spread multiplier (1.0 / 1.2 / 1.4) widens the output range as confidence drops to avoid false precision"
  - "Pattern: Optional fields added before .strict() keep destinationContextSchema strict while evolving schema"

requirements-completed:
  - COST-01
  - COST-02

# Metrics
duration: 4min
completed: 2026-04-16
---

# Phase 03 Plan 01: Cost Engine Backend Summary

**Directional VND cost engine with curated/AI reconciliation, confidence tiering (high/medium/low), and non-blocking wire-up into the plan generation pipeline.**

## Performance

- **Duration:** ~4 min
- **Started:** 2026-04-16T04:21:27Z
- **Completed:** 2026-04-16T04:25:42Z
- **Tasks:** 3
- **Files modified:** 25 (3 created in cost module + 1 test + 20 destinations + 1 schemas + 1 retrieval types + 1 route)

## Accomplishments

- New `src/lib/planner/cost/` module with strict Zod schemas, pure reconciliation math, and curated-table lookup.
- All 20 destination context files now expose `cost_estimate_tables` with economy / standard / comfort tiers for accommodation, food_per_day, activities_per_day, and local_transport_per_day.
- `planResponseSchema.plan` now carries an optional/nullable `cost_breakdown` so the UI (03-02) can render per-day + grand_total ranges + confidence labels.
- Plan API pipeline runs cost estimation as a non-blocking Step 4 — failure or missing curated tables emits `cost_breakdown: null` but never blocks plan delivery.
- Full TDD cycle on reconcile (10 tests, all GREEN) covering ≤20% / 20-50% / >50% delta tiers, zero-midpoint safety, aggregation math, and confidence escalation.

## Task Commits

1. **Task 1: Define cost type schemas and extend contracts** — `52b462b` (feat)
2. **Task 2a: RED tests for reconcile** — `2af0286` (test)
3. **Task 2b: GREEN reconcile + curated-lookup + destination tables** — `d926b1d` (feat)
4. **Task 3: Wire cost estimation into route.ts pipeline** — `a7685b5` (feat)

## Files Created/Modified

### Created

- `src/lib/planner/cost/types.ts` — Zod schemas and TS types for CostRange / ConfidenceLevel / CostCategoryBreakdown / DayCost / CostBreakdown / TierCostRange / CostEstimateTables.
- `src/lib/planner/cost/reconcile.ts` — `reconcileRange` and `reconcileCostEstimates` pure functions.
- `src/lib/planner/cost/curated-lookup.ts` — `getCuratedEstimate(context) -> CostEstimateTables | null`.
- `src/lib/planner/cost/__tests__/reconcile.test.ts` — 10 unit tests covering all reconciliation branches.

### Modified

- `src/lib/planner/contracts/schemas.ts` — Added `cost_range?` on itinerary items and `cost_breakdown?: ... | null` on plan; re-exported CostBreakdown/CostRange/ConfidenceLevel types.
- `src/lib/retrieval/types.ts` — Added `cost_estimate_tables?: costEstimateTablesSchema` to `destinationContextSchema`.
- `src/app/api/planner/plan/route.ts` — New imports for cost module; added `parseDateForCost`/`countTripDaysForCost`/`tierKey`/`getAiCostEstimate` helpers; inserted non-blocking Step 4 cost estimation; merged `cost_breakdown` into response and renumbered downstream steps.
- `src/lib/retrieval/destinations/{all 20 files}.ts` — Each gained a `cost_estimate_tables` block with v1 benchmarks (economy / standard / comfort across 4 categories).

## Decisions Made

- **Uniform v1 benchmarks across destinations.** Per-destination calibration is v2 scope; v1 keeps cost tables identical to make the UI/API contract stable while we ship.
- **AI estimator placeholder returns null.** No OpenAI client pattern exists in the repo yet (verified via repo-wide grep). The pipeline mirrors the curated tier as the effective AI input so reconciliation degrades gracefully to curated-only output. Documented as a known gap — the placeholder is the documented drop-in site.
- **Per-day total intentionally excludes accommodation.** Accommodation is a per-trip line item that is added once to grand_total. This matches the v1 UX intent of "per-day spend feels like food/activities/transport" while accommodation is called out as a lump cost.
- **Confidence escalation uses minimum-tier across categories.** If any category falls to "low", the grand_total surfaces "low". This avoids false precision in the headline figure.

## Deviations from Plan

None — plan executed exactly as written.

Minor execution note (not a deviation): a one-shot script `scripts/add-cost-tables.mjs` was used to deterministically append `cost_estimate_tables` to all 20 destination files, then removed. The script was not committed — only the 20 updated destination files were committed.

## Issues Encountered

None — all tests GREEN on first implementation after RED, TypeScript compiles cleanly from Task 1 onward.

## Known Stubs

- `getAiCostEstimate` in `src/app/api/planner/plan/route.ts` is a placeholder that returns `null` until an OpenAI client is wired in. This is intentional per the plan's "IMPORTANT NOTE on getAiCostEstimate" — the pipeline already handles null correctly by mirroring the curated tier, so the contract shape (`cost_breakdown` present with confidence labels) is already honored. A future plan will swap the placeholder for a real structured-output call; no changes required from downstream consumers.

## User Setup Required

None — no external service configuration required.

## Next Phase Readiness

- Plan 03-02 (UI transparency messaging) can consume `response.plan.cost_breakdown` directly. The field is optional/nullable so UI must handle both shapes.
- `CostBreakdown`, `CostRange`, `ConfidenceLevel` types are exported from `src/lib/planner/contracts/schemas.ts` for UI components.
- All 20 destinations deliver cost_breakdown; nonexistent destinations fall through to `cost_breakdown: null` (no curated tables -> no cost output) — already true today since unknown destinations also fail input validation upstream.

## Self-Check: PASSED

- All 8 expected files present (4 created + 4 modified key files).
- All 4 commits reachable (`52b462b`, `2af0286`, `d926b1d`, `a7685b5`).
- All 20 destination files contain `cost_estimate_tables`.
- Full test suite: 171/171 passing. `npx tsc --noEmit` exits 0.

---
*Phase: 03-cost-and-transparency-layer*
*Completed: 2026-04-16*
