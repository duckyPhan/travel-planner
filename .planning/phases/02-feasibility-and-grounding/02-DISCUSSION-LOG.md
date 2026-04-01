# Phase 2: Feasibility and Grounding - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-04-01
**Phase:** 02-feasibility-and-grounding
**Areas discussed:** Data source strategy, Feasibility strictness, Grounding granularity, Validation failure behavior

---

## Data Source Strategy

| Option | Description | Selected |
|--------|-------------|----------|
| Pre-loaded curated data | Curated JSON/database, fast and reliable, no external dependency | |
| Real-time API/MCP calls | External APIs at generation time, fresh data but adds latency/cost | |
| LLM + tool grounding | LLM generates, tools validate existence | |
| Hybrid: curated + real-time | Curated baseline + real-time enrichment | ✓ |

**User's choice:** Hybrid: curated + real-time

**Follow-up — split:**

| Option | Description | Selected |
|--------|-------------|----------|
| Curated core + weather only | POIs, restaurants, hotels, transport routes curated; real-time only for weather/seasonal | ✓ |
| Curated backbone + live POIs | Destinations/transport curated; restaurants/hotels/activities live | |
| Curated foundation + full enrichment | Curated base + real-time enrichment on everything possible | |

**User's choice:** Curated core + weather only — most stable, lowest latency.

---

## Feasibility Strictness

| Option | Description | Selected |
|--------|-------------|----------|
| Soft warnings only | Flags issues but never blocks or changes the plan | ✓ |
| Auto-correct and regenerate | Automatically fixes infeasible segments | |
| Warn soft, correct hard | Warnings for minor issues, auto-correct for hard failures | |

**User's choice:** Soft warnings only — transparent and simple.

**What to check (all selected):**
- Time overlap ✓
- Travel time gap ✓
- Operating hours ✓
- Budget alignment ✓

---

## Grounding Granularity

| Option | Description | Selected |
|--------|-------------|----------|
| Named places + area | Specific named places with district/area context | ✓ |
| Area-level + category | Area-level suggestions with category guidance | |
| Named where possible, area fallback | Named where data supports, area-level elsewhere | |

**User's choice:** Named places + area — most useful for trip planning.

---

## Validation Failure Behavior

| Option | Description | Selected |
|--------|-------------|----------|
| Inline warnings per item | Warnings appear next to affected itinerary items | ✓ |
| Summary section | Grouped list of all issues at top/bottom | |
| Both inline + summary | Inline + summary combined | |

**User's choice:** Inline warnings per item — clean and contextual.

---

## Claude's Discretion

Areas where implementation details are left to the agent:
- Internal curated data format and storage
- Retrieval layer module structure
- MCP/tool gateway implementation
- Validator rule engine internals

