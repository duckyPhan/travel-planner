# Phase 3: Cost and Transparency Layer - Context

**Gathered:** 2026-04-10
**Status:** Ready for planning

<domain>
## Phase Boundary

Deliver directional trip cost estimates with explicit assumptions and confidence labels. User receives estimated total trip cost and per-day directional cost breakdown (COST-01), with clear indication that costs are estimates rather than real-time market pricing (COST-02).

NOT in scope: real market pricing (v2), booking flows (v2), multi-option cost comparison.

Cost generation stays within configured per-plan budget and latency targets.

</domain>

<decisions>
## Implementation Decisions

### Cost Estimation Approach
- **D-22:** Dual estimation — curated estimate tables + AI-generated estimates, blended via average with confidence based on how closely the two sources agree.
- **D-23:** AI estimate is primary signal; curated data is validation baseline. When sources agree (within 20%), show high-confidence blended result. When sources disagree (over 20%), widen the range and lower confidence.
- **D-24:** Curated estimate tables are per-destination cost ranges for: accommodation (per budget tier), food (per meal block), activities, local transport. Extend existing destination data files.

### Cost Breakdown Level
- **D-25:** Full transparency breakdown:
  - Per-item rough cost signals (extended from existing `rough_cost_signal`)
  - Per-day totals (sum of items in that day)
  - Per-category summary (food total, stay total, activities total, transport total)
  - Grand total for the entire trip

### Confidence Indicators
- **D-26:** Color-coded confidence badges attached to cost ranges:
  - **High confidence** — AI and curated agree within ~20%
  - **Medium confidence** — AI and curated disagree but both within plausible range
  - **Low confidence** — sources disagree significantly or one source unavailable
- **D-27:** Confidence is computed deterministically from the reconciliation step.

### UI Display
- **D-28:** Both display modes:
  - **Inline**: per-item extended `rough_cost_signal` on each itinerary item (already present but extended with numeric ranges)
  - **Summary section**: dedicated cost summary near the end of the plan (itinerary-first, per D-06) showing category breakdown + grand total

### Reconciliation Logic
- **D-29:** Blended average approach — final cost = (curated_midpoint + ai_midpoint) / 2. Confidence badge color based on agreement delta:
  - ≤20% difference → high confidence (green)
  - 20-50% difference → medium confidence (amber)
  - >50% difference → low confidence (red)

### Claude's Discretion
- Exact numeric ranges in curated data (researcher should validate against Vietnam tourism data).
- Exact UI component names and styling for confidence badges.
- Internal reconciliation function API shape.
- How the AI prompt is structured to elicit cost estimates.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Product Scope and Constraints
- `.planning/PROJECT.md` — v1 directional cost only, v2 market-accurate pricing deferred
- `.planning/REQUIREMENTS.md` — COST-01 (estimated total + per-day breakdown), COST-02 (estimate clarity)

### Phase Scope and Success Conditions
- `.planning/ROADMAP.md` — Phase 3 goal, success criteria, plan breakdown (03-01, 03-02)

### Prior Phase Context
- `.planning/phases/01-planner-foundation/01-CONTEXT.md` — D-05 (day blocks), D-06 (cost near end), D-07 (medium detail), D-08 (bilingual), D-09 (v2 pricing note)
- `.planning/phases/02-feasibility-and-grounding/02-CONTEXT.md` — D-07 (named places), D-03 (no live pricing in v1)

### Existing Implementation
- `src/lib/planner/contracts/schemas.ts` — `estimateNoticeSchema`, `planResponseSchema`, `itineraryItemSchema.rough_cost_signal`
- `src/lib/planner/generation/build-plan-draft.ts` — `budgetSignals()` and cost signals throughout plan generation
- `src/lib/retrieval/types.ts` — destination context types with `rough_cost_signal` on POIs/restaurants/hotels/routes
- `src/lib/retrieval/destinations/` — 20 destination data files (extend with cost estimate tables)
- `src/app/api/planner/plan/route.ts` — orchestration entry point (add cost generation step)
</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- **`rough_cost_signal`** — already on every itinerary item (bilingual text like "thấp"/"low"). Phase 3 extends this with numeric range values rather than replacing it.
- **`budgetSignals()`** function in `build-plan-draft.ts` — already maps budget tier to per-block cost signals. This is the foundation for the curated estimate approach.
- **`estimateNoticeSchema`** — already has v2 market-accuracy note. Phase 3 extends it with more structured estimate metadata.
- **`DestinationContext`** — already has hotels, restaurants with `rough_cost_signal` and `budget_tier`. Can extend these with numeric price ranges (e.g., 200-500k VND).

### Established Patterns
- **Generation pipeline**: request → retrieval → weather → generation → validation → response. Cost estimation inserts between generation and validation.
- **Pure logic layer**: `buildEnrichedPlanDraft` has no external API calls — cost blending logic stays pure, with the AI estimate coming from a separate step.

### Integration Points
- `src/lib/planner/generation/build-plan-draft.ts` — needs cost augmentation logic
- `src/lib/retrieval/` — needs cost estimate tables added to destination data
- `src/lib/planner/contracts/schemas.ts` — needs new cost breakdown schema
- `src/app/api/planner/plan/route.ts` — orchestration step for AI cost estimation
</code_context>

<specifics>
## Specific Ideas

- User wants maximum transparency — full cost breakdown, not just a single number.
- Reconciliation approach: blended average with confidence badge based on source agreement.
- Both inline per-item costs and summary section — don't hide costs behind a click or separate page.
- Color-coded confidence (green/amber/red) so users can instantly gauge reliability.

</specifics>

<deferred>
## Deferred Ideas

- Real-time market-accurate pricing — explicitly v2 scope (COST-01/v1 is directional only).
- Multi-option cost comparison (cheap/balanced/premium) — v2 scope (EXPR-01).
- Historical cost trends — not planned for v1.

</deferred>

---

*Phase: 03-cost-and-transparency-layer*
*Context gathered: 2026-04-10*
