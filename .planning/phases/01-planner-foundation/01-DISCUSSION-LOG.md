# Phase 1: Planner Foundation - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-03-27
**Phase:** 1-planner-foundation
**Areas discussed:** Input Rules, Plan Output Shape, One Best Plan Logic, User Flow in v1, Input Taxonomy & Defaults

---

## Input Rules

| Option | Description | Selected |
|--------|-------------|----------|
| 1A | Destination free-text + normalize | |
| 1B | Destination structured dropdown only | ✓ |
| 1C | Destination free-text + picker | |
| 2A | Required date window (start/end) | ✓ |
| 2B | Exact-trip-days only | |
| 2C | Optional fuzzy dates | |
| 3A | Numeric budget only | |
| 3B | Numeric + tier | |
| 3C | Tier only | ✓ |
| 4A | Hard required validation + soft warnings | |
| 4B | Hard-validate everything | |
| 4C | Minimal validation, AI infers | ✓ |

**User's choice:** 1B, 2A, 3C, 4C.
**Notes:** User prefers lighter friction and AI inference over strict gating in v1.

---

## Plan Output Shape

| Option | Description | Selected |
|--------|-------------|----------|
| 1A | Simple day list | |
| 1B | Morning/Afternoon/Evening day blocks | ✓ |
| 1C | Hour-by-hour schedule | |
| 2A | Itinerary -> transport -> stay -> food/activities -> cost | ✓ |
| 2B | Cost-first order | |
| 2C | Fully flexible order | |
| 3A | Short detail | |
| 3B | Medium detail | ✓ |
| 3C | Long editorial detail | |
| 4A | Vietnamese only | |
| 4B | English only | |
| 4C | Bilingual VI+EN | ✓ |

**User's choice:** 1B, 2A (with v2 actual-cost note), 3B, 4C.
**Notes:** User explicitly asked to keep itinerary-first and include “actual cost in v2” note.

---

## One Best Plan Logic

| Option | Description | Selected |
|--------|-------------|----------|
| 1A | Constraints fit -> convenience -> budget fit | ✓ |
| 1B | Cheapest first | |
| 1C | Most activities first | |
| 2A | Explain with 3-5 bullets | ✓ |
| 2B | One-line explanation | |
| 2C | No explanation | |
| 3A | Best-effort with explicit assumptions | ✓ |
| 3B | Block and require more fields | |
| 3C | Silent assumptions | |
| 4A | Full regenerate only | |
| 4B | Quick regenerate modes + full regenerate | ✓ |
| 4C | No regenerate in v1 | |

**User's choice:** 1A, 2A, 3A, 4B.
**Notes:** Explainability and editable refinement are important from first release.

---

## User Flow in v1

| Option | Description | Selected |
|--------|-------------|----------|
| 1A | Guest mode allowed | ✓ |
| 1B | Login required | |
| 1C | Guest preview + login for full | |
| 2A | Session-only, no save | |
| 2B | Save latest plan locally per browser | ✓ |
| 2C | Account-based saved plans | |
| 3A | Same-screen edit + regenerate | ✓ |
| 3B | Separate edit page | |
| 3C | Chat-only refinement | |
| 4A | No share in v1 | |
| 4B | Basic copy/share summary | |
| 4C | Keep full share-link to later phase scope | ✓ |

**User's choice:** 1A, 2B, 3A, 4C.
**Notes:** Share links intentionally deferred to avoid scope creep in phase 1.

---

## Input Taxonomy & Defaults

| Option | Description | Selected |
|--------|-------------|----------|
| 1A | Fixed v1 trip-style list only | ✓ |
| 1B | Fixed list + other | |
| 1C | Free-text only | |
| 2A | Default missing budget tier to standard | |
| 2B | Force explicit budget tier | |
| 2C | AI picks budget tier silently | ✓ |
| 3A | Province/city only | ✓ |
| 3B | Province/city + district where available | |
| 3C | District required | |
| 4A | Block non-Vietnam destination | ✓ |
| 4B | Allow anyway | |
| 4C | Allow with warning | |

**User's choice:** 1A, 2C, 3A, 4A.
**Notes:** User added v2 idea: include less-tourist area recommendations.

## the agent's Discretion

- Concrete implementation details for schema internals, UI polish, and copy tone.

## Deferred Ideas

- v2: less-tourist / hidden-interest area recommendation strategy.
- v2: real market-accurate cost pipeline.
