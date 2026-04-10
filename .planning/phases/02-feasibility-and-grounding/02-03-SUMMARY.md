---
phase: 02-feasibility-and-grounding
plan: 03
subsystem: policy-validator-pipeline
tags:
  - feasibility
  - validation
  - pipeline
  - zod
  - typescript
dependency_graph:
  requires:
    - 02-01 (retrieval layer — DestinationContext types and getDestinationContext)
    - 02-02 (weather tool — getWeatherForecast and isRainyDay)
  provides:
    - FeasibilityWarning Zod schema with bilingual message fields
    - Four constraint rules: time_overlap, travel_time_gap, operating_hours, budget_alignment
    - validateItinerary aggregator with deduplication (max 3 per day:block)
    - buildEnrichedPlanDraft using curated context data
    - Full Phase 2 pipeline wired in route.ts
  affects:
    - src/app/api/planner/plan/route.ts (extended with retrieval+weather+validation)
    - src/lib/planner/contracts/schemas.ts (feasibility_warnings field added)
    - src/lib/planner/generation/build-plan-draft.ts (enriched generation added)
tech_stack:
  added:
    - src/lib/policy/ module (new)
  patterns:
    - Soft-warning validation (warnings never block response)
    - Bilingual message fields (vi/en) on all warnings
    - Graceful null-safety throughout (context null, weather null, plan null)
    - Max 3 warnings per day:block deduplication
key_files:
  created:
    - src/lib/policy/types.ts
    - src/lib/policy/validate-itinerary.ts
    - src/lib/policy/rules/time-overlap.ts
    - src/lib/policy/rules/travel-time-gap.ts
    - src/lib/policy/rules/operating-hours.ts
    - src/lib/policy/rules/budget-alignment.ts
    - src/lib/policy/__tests__/validator.test.ts
  modified:
    - src/lib/planner/contracts/schemas.ts
    - src/lib/planner/generation/build-plan-draft.ts
    - src/app/api/planner/plan/route.ts
decisions:
  - "Feasibility warnings use 'weather' as a fifth rule type (in addition to the four D-05 rules) to emit targeted rain warnings per itinerary item"
  - "validateItinerary accepts (plan|null, context|null, weather|null) — all args nullable so callers never need guard clauses"
  - "buildEnrichedPlanDraft falls back to buildPlanDraft when context is null — backward-compatible"
  - "feasibility_warnings uses Zod .default([]) making it backward-compatible in schema and types"
metrics:
  duration: 9 min
  completed_date: "2026-04-10"
  tasks_completed: 3
  files_created: 7
  files_modified: 3
---

# Phase 02 Plan 03: Feasibility Validator and Full Pipeline Summary

**One-liner:** Soft-warning feasibility validator with four constraint rules wired into the full Phase 2 pipeline (retrieval -> weather -> generation -> validation).

## What Was Built

### Task 1: Feasibility types and four validation rules

Created `src/lib/policy/` module with:
- `types.ts` — `FeasibilityWarningSchema` with fields: `day_number`, `block`, `item_index`, `rule` (enum including weather), `severity` (info/warning), `message` (bilingual `{vi, en}`)
- `rules/time-overlap.ts` — emits info on >2 items per block, warning on >3 items per block
- `rules/travel-time-gap.ts` — emits info when consecutive blocks reference items from different context areas
- `rules/operating-hours.ts` — emits info when POI appears outside its `best_for` blocks; warning for museum in evening block
- `rules/budget-alignment.ts` — emits warning for economy+high-cost items, info for comfort+all-low-cost day
- `validate-itinerary.ts` — aggregates all four rules plus weather warnings, deduplicates to max 3 per day:block, never throws

### Task 2: Validator unit tests

8 Vitest tests covering:
1. Time overlap triggers warning on 4-item morning block
2. Economy+high-cost triggers budget warning
3. Comfort+medium/high items returns no budget warning
4. `validateItinerary(plan, null, null)` does not throw
5. `validateItinerary(null, null, null)` returns empty array
6. Deduplication enforces max 3 warnings per day:block
7. Every warning passes Zod schema validation
8. Full pipeline test with context validates shapes

### Task 3: Schema update and full pipeline wiring

- `schemas.ts` — added `feasibility_warnings: z.array(feasibilityWarningSchema).default([])` to `planResponseSchema.plan` (backward-compatible, default empty array)
- `build-plan-draft.ts` — added `feasibility_warnings: []` to `buildPlanDraft` return; added new `buildEnrichedPlanDraft(request, context)` that maps curated POIs/restaurants to day blocks across multi-day itineraries
- `route.ts` — full pipeline: `getDestinationContext` -> `getWeatherForecast` -> `buildEnrichedPlanDraft` -> `validateItinerary` -> schema validation -> `savePlan` -> response

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 2 - Missing critical functionality] Added `weather` as fifth rule enum value in FeasibilityWarningSchema**
- **Found during:** Task 1
- **Issue:** The plan spec's `buildWeatherWarnings` emits warnings with `rule: "weather"` but the schema only enumerated the four D-05 rules. TypeScript would reject any weather warning.
- **Fix:** Added `"weather"` to the `rule` enum in `feasibilityWarningSchema`
- **Files modified:** `src/lib/policy/types.ts`
- **Commit:** f5ecb7b

**2. [Rule 1 - Bug] Fixed test file string literal type errors for BudgetTier and TripStyle**
- **Found during:** Task 3 TypeScript check
- **Issue:** Test file used string literals (`"economy"`, `"weekend_getaway"`) instead of enum values, causing TypeScript errors after schema update
- **Fix:** Imported `BudgetTier` and `TripStyle` enums in test, updated all usages; also added `feasibility_warnings: []` to inline plan objects
- **Files modified:** `src/lib/policy/__tests__/validator.test.ts`
- **Commit:** eba5cc9

**3. [Rule 1 - Bug] Added `feasibility_warnings: []` to `buildPlanDraft` return value**
- **Found during:** Task 3 TypeScript check after schema update
- **Issue:** After adding `feasibility_warnings` to `planResponseSchema`, the existing `buildPlanDraft` TypeScript type required the field but it was absent from the return object
- **Fix:** Added `feasibility_warnings: []` to the plan return in `buildPlanDraft`
- **Files modified:** `src/lib/planner/generation/build-plan-draft.ts`
- **Commit:** eba5cc9

## Test Results

```
Test Files  5 passed (5)
     Tests  55 passed (55)
```

All 55 tests pass including 8 new validator tests and all 11 pre-existing planner-flow tests.

## Known Stubs

None — all enrichment logic uses real curated data from `DestinationContext` when available, falls back gracefully to template logic when context is null.

## Self-Check: PASSED
