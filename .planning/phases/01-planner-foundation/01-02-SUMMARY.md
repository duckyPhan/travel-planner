---
phase: 01
plan: 02
subsystem: planner
tags:
  - planner-foundation
  - api
  - one-best-generation
  - regenerate-pipeline
dependency_graph:
  requires:
    - 01-01
  provides:
    - POST /api/planner/plan
    - POST /api/planner/regenerate
    - GET /api/planner/destinations
  affects:
    - UI consumes planner API
tech_stack:
  added:
    - src/lib/planner/scoring/score-one-best.ts
    - src/lib/planner/generation/build-plan-draft.ts
    - src/lib/planner/generation/regenerate-plan.ts
    - src/app/api/planner/plan/route.ts
    - src/app/api/planner/regenerate/route.ts
    - src/app/api/planner/destinations/route.ts
  patterns:
    - deterministic weighted scoring
    - one-best plan selection
    - regenerate mode transforms
    - in-memory plan storage
key_files:
  created:
    - src/lib/planner/scoring/score-one-best.ts
    - src/lib/planner/generation/build-plan-draft.ts
    - src/lib/planner/generation/regenerate-plan.ts
    - src/app/api/planner/plan/route.ts
    - src/app/api/planner/regenerate/route.ts
    - src/app/api/planner/destinations/route.ts
  modified:
    - src/lib/planner/generation/__tests__/planner-flow.test.ts
decisions:
  - D-10: Ranking priority is constraint fit > convenience > budget fit
  - D-11: Explain "why this is best" with 3-5 bullets
  - D-12: For incomplete input, generate best-effort plan with explicit assumptions
  - D-13: Support regenerate modes (more_budget, less_budget, more_relax, more_activities, full_regenerate)
  - D-14: Guest mode allowed; login not required for v1 planning
  - D-19: If budget tier missing, infer silently and include in assumptions
  - D-20: Destination granularity is province/city only
---

# Phase 01 Plan 02: Planner API and One-Best Generation Summary

## Overview

Implemented the server planner pipeline that returns one best plan and supports regeneration. The pipeline provides stable server-side behavior for the UI to consume.

## What Was Built

### Core Components

1. **Deterministic One-Best Scoring** (`src/lib/planner/scoring/score-one-best.ts`)
   - Weighted scoring with constraint fit (100), convenience (10), budget fit (1)
   - Ensures constraint fit always takes precedence over convenience and budget
   - Returns ranked candidates with score breakdowns

2. **Plan Draft Generator** (`src/lib/planner/generation/build-plan-draft.ts`)
   - Creates exactly one plan (not option bundles)
   - Infers budget tier if missing (D-19)
   - Generates 3-5 why_best bullets from score dimensions
   - Produces bilingual day blocks (morning/afternoon/evening)
   - Includes estimate notice with v2 pricing note (D-09)

3. **Regenerate Pipeline** (`src/lib/planner/generation/regenerate-plan.ts`)
   - Supports five modes: more_budget, less_budget, more_relax, more_activities, full_regenerate
   - Applies mode-specific transforms and re-runs one-best scoring
   - Returns single best plan response after regeneration

4. **API Endpoints**
   - `POST /api/planner/plan` - Validate request, return one-best plan
   - `POST /api/planner/regenerate` - Accept plan_id + mode, return updated plan
   - `GET /api/planner/destinations` - Return Vietnam-only structured dropdown options

## Key Decisions Made

- Used strict Zod schemas for stable API contracts
- Defaulted schema_version to PLANNER_SCHEMA_VERSION for forward compatibility
- Applied catalog-based Vietnam-only destination validation with v1 rejection message
- Used enum values instead of string literals for type safety
- In-memory plan store for session continuity (D-15)

## Test Results

All 11 tests pass:
- One-best scoring prioritizes constraint fit over convenience and budget fit
- Plan draft generator returns one plan with inferred assumptions
- why_best count is 3-5 and derived from score dimensions
- Bilingual medium-detail day blocks with morning/afternoon/evening
- All five regenerate modes return one-best response shape
- Invalid payloads return 400 with structured error
- Guest-friendly without auth dependencies

## Metrics

- **Duration**: ~5 min
- **Tasks Completed**: 3
- **Files Created**: 6
- **Commits**: 4 (test, feat, feat, feat, fix)

## Deviations from Plan

### Auto-Fixed Issues

**1. [Rule 2 - Type Safety] Use enum values instead of string literals**
- **Found during:** Code review of implementation
- **Issue:** regenerate-plan.ts used string literals "holiday", "vacation_3_5_day" instead of TripStyle enum
- **Fix:** Updated to use TripStyle.Holiday and TripStyle.Vacation3To5Day
- **Files modified:** src/lib/planner/generation/regenerate-plan.ts
- **Commit:** f9b7f3d

**2. [Rule 2 - Missing Import] Test file missing PLANNER_SCHEMA_VERSION import**
- **Found during:** Test run
- **Issue:** Test file referenced PLANNER_SCHEMA_VERSION without importing it
- **Fix:** Added import for PLANNER_SCHEMA_VERSION, BudgetTier, TripStyle
- **Files modified:** src/lib/planner/generation/__tests__/planner-flow.test.ts
- **Commit:** f9b7f3d

## Known Stubs

None - all components are fully wired with actual implementation.

## Auth Gates

None - planner endpoints are guest-friendly per D-14.

---

*Plan 01-02 complete: Server planner pipeline returns one best plan with regeneration support.*