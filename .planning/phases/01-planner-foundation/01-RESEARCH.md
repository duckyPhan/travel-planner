# Phase 01 Research: Planner Foundation

## Objective

Research implementation approach for Phase 1: collect trip constraints and produce one best day-by-day Vietnam plan with stable contracts and readable output.

## Locked Decisions from Context

- Destination input: structured dropdown only (Vietnam-only scope).
- Required dates: start/end date window.
- Budget: tier-only (`economy`, `standard`, `comfort`), optional.
- Validation: minimal validation, inference allowed for missing fields.
- Output: bilingual (VI+EN), medium detail, day blocks (morning/afternoon/evening).
- One-best ranking: constraints fit -> convenience -> budget fit.
- Explainability: 3-5 “why best” bullets.
- Regeneration: quick modes + full regenerate.
- v1 excludes booking and market-accurate real-time pricing.

## Recommended Technical Direction for Phase 1

### 1) Contract-First Architecture

Define explicit schemas before coding UI and planner behavior.

- Input contract: destination_id, date_window, optional start_city, optional budget_tier, trip_style.
- Output contract: itinerary days with block structure + explanation bullets + assumptions + estimate disclaimer.
- Keep contracts versioned (`schema_version`) to avoid future breakage.

Why now:
- Stabilizes API and UI integration from day one.
- Prevents rework when Phase 2 grounding logic is added.

### 2) Deterministic “One Best” Scoring in v1

Use a transparent scoring function to select one plan draft template before model finalization.

Recommended scoring dimensions (v1):
- Constraint fit (highest weight): destination/date/trip style compliance.
- Convenience: routing simplicity and practical day pacing heuristics.
- Budget fit: soft fit to tier, not exact pricing.

Why now:
- Aligns with context decision D-10 and improves reproducibility.
- Makes “why best” bullets explainable from concrete score factors.

### 3) Assumption-Forward Generation

When required or optional signals are incomplete, generate plan with explicit assumptions block.

Recommended assumptions behavior:
- Emit assumption keys (e.g., inferred_pace, inferred_budget_tier, inferred_start_city_scope).
- Surface assumptions in output and UI, not hidden in logs.
- Keep assumptions short and action-oriented for user edits.

Why now:
- Matches decision D-12 and minimal-validation approach D-04.

### 4) Bilingual Output Strategy

Use single canonical internal structure, then render bilingual labels/content fields.

Recommended approach:
- Internal plan objects in one canonical language-neutral format.
- Renderer maps to VI+EN display fields.
- Avoid duplicating planner logic by language branch in phase 1.

Why now:
- Satisfies D-08 without doubling core logic complexity.

## Data and Domain Modeling (Phase 1 scope)

### Core entities

- `TripRequest`
  - `destination_id` (required)
  - `start_date`, `end_date` (required)
  - `trip_style` (required, enum)
  - `budget_tier` (optional, enum)
  - `start_city` (optional)

- `PlanDraft`
  - `plan_id`
  - `score_breakdown`
  - `days[]` (with morning/afternoon/evening blocks)
  - `why_best[]` (3-5 bullets)
  - `assumptions[]`
  - `estimate_notice` (v1 estimate disclaimer, v2 actual-cost note)

- `UserSessionState`
  - latest request
  - latest plan
  - regenerate mode history

### Suggested enums

- `TripStyle`: `weekend_getaway`, `vacation_3_5_day`, `couple`, `solo`, `holiday`
- `BudgetTier`: `economy`, `standard`, `comfort`
- `RegenerateMode`: `more_budget`, `less_budget`, `more_relax`, `more_activities`, `full_regenerate`

## API Surface (Phase 1)

Recommended endpoints:

1. `POST /api/planner/plan`
- Creates one best plan from request payload.
- Returns full `PlanDraft` with assumptions and explanation bullets.

2. `POST /api/planner/regenerate`
- Accepts `plan_id` + regenerate mode.
- Returns updated one-best plan.

3. `GET /api/planner/destinations`
- Returns Vietnam destination dropdown options.

## UX/Flow Recommendations

- Guest-first flow with single screen split layout:
  - left/top: editable inputs
  - right/bottom: generated plan output
- Save latest plan in browser storage (session/local storage choice by implementation).
- Show assumption badges inline in plan output.
- Include visible estimate disclaimer block and v2 note for actual pricing.

## Risks and Mitigations

1. Risk: Minimal validation causes low-quality requests.
- Mitigation: Hard-require destination + date window + trip style only; infer the rest with explicit assumptions.

2. Risk: One-best feels arbitrary.
- Mitigation: Always output score-derived “why best” bullets.

3. Risk: Bilingual rendering complexity.
- Mitigation: Keep domain model language-neutral; localize at render layer.

4. Risk: Scope creep into phase 2 features.
- Mitigation: Keep phase 1 data sources static/basic and avoid external grounding integrations.

## Deliverables This Research Enables

- Clear contract definitions for plan schemas.
- Concrete planner pipeline for one-best selection.
- Explicit regeneration mode behavior.
- UI behavior that matches phase context decisions.

## Planning Guidance for Next Step

Phase 1 should split into 3 executable plans matching roadmap:

1. Contracts and validation scaffolding.
2. Planner API + one-best generation and regeneration behavior.
3. Initial UI rendering and local session persistence.

Each plan should include acceptance checks for:
- phase requirements coverage (`INPUT-*`, `PLAN-01`, `PLAN-02`, `DELV-01`)
- schema stability
- assumption visibility
- bilingual output readiness
