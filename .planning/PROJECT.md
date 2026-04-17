# Vietnam Local AI Travel Planner

## What This Is

Vietnam Local AI Travel Planner is a web app that helps local travelers in Vietnam create a complete holiday travel plan even when they have no prior travel-planning knowledge. Users provide destination, date window, and optionally budget/start city, then receive one best AI-generated plan. The app focuses on practical planning suggestions for common local trip patterns in v1.

## Core Value

Anyone can get a useful, complete Vietnam holiday plan quickly without needing prior planning experience.

## Requirements

### Validated

- [x] User can input destination, date window, optional budget, and optional start city (Validated in Phase 1: Planner Foundation)
- [x] User receives one best travel plan suggestion (not multiple option tiers) (Validated in Phase 1: Planner Foundation)
- [x] Plan includes day-by-day itinerary, stay, transport, food/activities, and estimated total cost (Validated in Phase 3: Cost and Transparency Layer)

### Active

- [ ] All UI components must follow the design system defined in DESIGN.md (Airbnb-inspired: warm near-black text #222222, Rausch Red #ff385c accent, three-layer card shadows, generous border-radius 8px-32px, Cereal VF typography at weight 500-700). This requirement shapes Phase 4 and all future UI work.

### Out of Scope

- Real-time market-accurate pricing for all trip costs — deferred to v2 data collection and integration
- Booking/transaction flows (flight/hotel/activity booking) — v1 is planning suggestions only

## Context

- Audience for v1 is local Vietnam travelers.
- Trip types to optimize in v1: weekend getaway, 3-5 day vacation, couple trips, solo trips, and general holidays.
- User emphasized foundation planning information first; “best plan” quality matters more than speed target in v1.
- Intended architecture direction includes AI-powered planning with MCP server integration and database-backed travel knowledge.

## Constraints

- **Scope**: Planning suggestions only in v1 — keep delivery focused and reduce complexity
- **Audience**: Local travelers in Vietnam first — initial recommendations should prioritize domestic travel context
- **Output style**: Single best plan — avoids early UX complexity from multi-option comparison
- **Data fidelity**: Cost estimates are directional in v1 — real market pricing is explicit v2 scope

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| v1 excludes booking actions | Reduce scope and focus on high-value planning output first | — Pending |
| v1 serves local Vietnam travelers only | Clear initial user segment and recommendation context | — Pending |
| v1 outputs one best plan | Keep UX simple while validating planning quality | — Pending |
| v2 includes real market pricing data collection | Pricing fidelity requires dedicated data infrastructure | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `$gsd-transition`):
1. Requirements invalidated? -> Move to Out of Scope with reason
2. Requirements validated? -> Move to Validated with phase reference
3. New requirements emerged? -> Add to Active
4. Decisions to log? -> Add to Key Decisions
5. "What This Is" still accurate? -> Update if drifted

**After each milestone** (via `$gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-04-17 — added DESIGN.md design system as Active requirement for Phase 4+.*
