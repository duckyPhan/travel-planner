# Phase 1: Planner Foundation - Context

**Gathered:** 2026-03-27
**Status:** Ready for planning

<domain>
## Phase Boundary

Deliver the first usable planner foundation: user provides trip inputs and receives one best day-by-day Vietnam trip draft in a readable output shape. This phase locks input contracts and baseline generation behavior, not booking flows or real-time exact pricing.

</domain>

<decisions>
## Implementation Decisions

### Input Rules
- **D-01:** Destination input uses structured dropdown only (not free-text) for v1.
- **D-02:** Date window is required (`start_date`, `end_date`).
- **D-03:** Budget input is tier-only (`economy`, `standard`, `comfort`) with no numeric amount in v1.
- **D-04:** Validation is minimal; AI is allowed to infer missing details.

### Plan Output Shape
- **D-05:** Day structure uses Morning/Afternoon/Evening blocks.
- **D-06:** Section flow is itinerary first, with estimated cost near the end.
- **D-07:** Output detail level is medium (name, fit reason, rough time/cost signal).
- **D-08:** Output language is bilingual (Vietnamese + English).
- **D-09:** Add explicit note that actual market-accurate cost belongs to v2.

### One Best Plan Logic
- **D-10:** Ranking priority: constraint fit first, then convenience, then budget fit.
- **D-11:** Explain "why this is best" with 3-5 bullets.
- **D-12:** For incomplete input, generate best-effort plan with explicit assumptions.
- **D-13:** Support quick regenerate modes (`more budget`, `less budget`, `more relax`, `more activities`) plus full regenerate.

### User Flow (v1)
- **D-14:** Guest mode allowed; login is not required for v1 planning.
- **D-15:** Save latest plan locally per browser session.
- **D-16:** Keep editable input panel + regenerate on the same screen.
- **D-17:** Full share-link behavior remains later-phase scope; do not expand phase-1 scope for sharing.

### Input Taxonomy and Defaults
- **D-18:** Trip-style choices stay fixed to defined v1 list (no freeform/"other").
- **D-19:** If budget tier is missing, AI picks a tier silently.
- **D-20:** Destination granularity for v1 is province/city only.
- **D-21:** Block non-Vietnam destinations with clear v1 limitation message.

### the agent's Discretion
- Exact UI visuals, spacing, and component-level styling.
- Internal schema naming conventions and field-level implementation details.
- Exact text copy for warnings/assumption labels (while preserving decided behavior).

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Product Scope and Constraints
- `.planning/PROJECT.md` — product vision, v1 boundaries, v2 pricing deferral, one-best-plan principle.
- `.planning/REQUIREMENTS.md` — phase-mapped requirements and explicit out-of-scope constraints.

### Phase Scope and Success Conditions
- `.planning/ROADMAP.md` — phase 1 goal, required outcomes, and plan breakdown.
- `.planning/STATE.md` — current project position and active focus.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- No reusable app components/hooks/utilities detected yet (greenfield repository).

### Established Patterns
- No existing frontend/backend coding pattern established yet; patterns will be defined in phase implementation.

### Integration Points
- New implementation will introduce initial app structure and planner contracts from scratch.

</code_context>

<specifics>
## Specific Ideas

- Bilingual output (Vietnamese + English) is explicitly desired from v1.
- Planner should keep itinerary-first presentation, not cost-first.
- "One best plan" should remain core UX (no multi-option bundles in v1).

</specifics>

<deferred>
## Deferred Ideas

- v2 direction: recommendation focus for less-tourist / more hidden-interest areas.
- v2 direction: actual market-accurate cost collection and pricing fidelity.

</deferred>

---

*Phase: 01-planner-foundation*
*Context gathered: 2026-03-27*
