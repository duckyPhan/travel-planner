# Phase 2: Feasibility and Grounding - Context

**Gathered:** 2026-04-01
**Status:** Ready for planning

<domain>
## Phase Boundary

Make itinerary recommendations practically executable by grounding them in real local Vietnam travel context (food, activities, stays, transport) and validating that generated plans are feasible. This phase delivers PLAN-03, PLAN-04, and PLAN-05 from the requirements — replacing template placeholders with grounded, named recommendations and adding feasibility checks.

NOT in scope: cost estimation (Phase 3), map-linked views or sharing (Phase 4).

</domain>

<decisions>
## Implementation Decisions

### Data Source Strategy
- **D-01:** Hybrid approach — curated baseline data + real-time enrichment.
- **D-02:** Curated core covers: POIs, restaurants, hotels, transport routes between destinations.
- **D-03:** Real-time calls limited to weather and seasonal info only. No live pricing, availability, or review scraping in Phase 2.

### Feasibility Validation
- **D-04:** Validator uses soft warnings only — never blocks or auto-corrects the plan. User sees issues and decides.
- **D-05:** Validator checks four constraint types: time overlap, travel time gaps, operating hours, budget alignment.
- **D-06:** Warnings display inline next to affected itinerary items (not in a separate summary section).

### Grounding Granularity
- **D-07:** Recommendations use named places + area/district context (e.g., "Bún Chả Hương Liên, Hai Bà Trưng district") where curated data supports it.
- **D-08:** This preserves the Phase 1 medium detail level (D-07): name, fit reason, rough time/cost signal.

### Claude's Discretion
- Internal curated data format and storage mechanism.
- How to structure the retrieval layer module.
- MCP/tool gateway implementation details.
- Validator rule engine internals.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Product Scope and Constraints
- `.planning/PROJECT.md` — product vision, v1 boundaries, one-best-plan principle, directional cost only.
- `.planning/REQUIREMENTS.md` — PLAN-03 (food/activity), PLAN-04 (stay), PLAN-05 (transport) requirements.

### Phase Scope and Success Conditions
- `.planning/ROADMAP.md` — Phase 2 goal, success criteria, plan breakdown (02-01, 02-02, 02-03).
- `.planning/STATE.md` — current project position and progress.

### Prior Phase Context
- `.planning/phases/01-planner-foundation/01-CONTEXT.md` — locked Phase 1 decisions (bilingual output, medium detail, ranking priority, guest mode, Vietnam-only).

### Existing Implementation
- `src/lib/planner/generation/build-plan-draft.ts` — current plan generation logic (Phase 2 hooks into this).
- `src/lib/planner/contracts/schemas.ts` — request/response schemas (Phase 2 extends the response shape).
- `src/lib/planner/contracts/destinations.ts` — existing 20 Vietnam destination definitions.
- `src/lib/planner/scoring/score-one-best.ts` — scoring algorithm (feasibility may feed into scoring).

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- **Zod schema system** — extend existing schemas for grounded content types (POIs, stays, transport).
- **Bilingual text pattern** (`BilingualText = { vi, en }`) — apply to all grounded recommendations.
- **Scoring/ranking system** — feasibility scores can integrate with existing constraint/convenience/budget weights.
- **API response structure** — schema_version + error handling pattern ready for new endpoints.
- **20 destination definitions** — curated data builds on these existing destination IDs.

### Established Patterns
- **Generation pipeline**: request → parse → generate → validate → respond. Grounding inserts between generate and validate.
- **Pure logic layer** (`build-plan-draft.ts`) has no I/O — retrieval must be injected or called from the API route level.
- **In-memory plan cache** (`plan-store.ts`) — grounded data could cache similarly.

### Integration Points
- `src/app/api/planner/plan/route.ts` — orchestration entry point; retrieval/validation layers plug in here.
- `src/lib/planner/generation/build-plan-draft.ts` — needs grounding data injected (POIs, stays, transport context).
- New modules: `src/lib/retrieval/` (curated data loader), `src/lib/tools/` (weather MCP), `src/lib/policy/` (feasibility validator).

</code_context>

<specifics>
## Specific Ideas

- Curated data should cover at least the existing 20 Vietnam destinations with per-destination POI/activity/stay/transport knowledge.
- Weather integration should influence activity suggestions (e.g., avoid outdoor activities on rainy days).
- Feasibility warnings should be bilingual to match the existing output pattern.
- Validator should operate on the final plan output (post-generation), not during generation — keeps generation logic clean.

</specifics>

<deferred>
## Deferred Ideas

- Real-time pricing, availability, and review data — explicitly v2 scope per PROJECT.md.
- Multi-option plan bundles — v1 stays one-best-plan.
- Booking/transaction flows — out of scope for v1.

</deferred>

---

*Phase: 02-feasibility-and-grounding*
*Context gathered: 2026-04-01*
