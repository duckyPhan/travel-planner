# Roadmap: Vietnam Local AI Travel Planner

## Overview

This roadmap builds a planning-first AI web app for local Vietnam travelers in coherent steps: capture user intent, generate one best itinerary, ground recommendations with practical transport/stay/activity context, and harden trust through cost transparency and validation. The sequence prioritizes core planning value first, then feasibility and reliability.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Planner Foundation** - Build input flow and one-best itinerary generation contracts (completed 2026-04-01)
- [x] **Phase 2: Feasibility and Grounding** - Add retrieval/tool grounding and feasibility validation for practical plans (completed 2026-04-10)
- [x] **Phase 3: Cost and Transparency Layer** - Deliver directional cost estimation with explicit assumptions and confidence labels (completed 2026-04-16)
- [x] **Phase 4: Plan Consumption Experience** - Improve itinerary readability, map context, and plan sharing ergonomics (completed 2026-04-23)

## Phase Details

### Phase 1: Planner Foundation
**Goal**: User can submit trip constraints and receive a complete one-best day-by-day Vietnam trip draft
**Depends on**: Nothing (first phase)
**Requirements**: INPUT-01, INPUT-02, INPUT-03, INPUT-04, PLAN-01, PLAN-02, DELV-01
**Success Criteria** (what must be TRUE):
1. User can submit destination and date window with optional budget/start city and trip style
2. System returns exactly one best itinerary (not option bundles)
3. Returned itinerary is structured day-by-day and readable in the app
4. Request/response contracts are validated and stable across repeated runs
**Plans**: 3 plans

Plans:
- [x] 01-01: Define trip input and itinerary schemas with validation
- [x] 01-02: Implement planner API and baseline one-best generation flow
- [x] 01-03: Build initial itinerary rendering UI for day-by-day output

### Phase 2: Feasibility and Grounding
**Goal**: Plans are practically executable using grounded local context and validation checks
**Depends on**: Phase 1
**Requirements**: PLAN-03, PLAN-04, PLAN-05
**Success Criteria** (what must be TRUE):
1. Food/activity/stay/transport recommendations are populated from grounded data sources
2. Plan validator enforces temporal/spatial feasibility constraints (non-overlap and realistic sequencing)
3. Invalid or low-confidence itinerary segments are corrected or flagged before final response
4. Recommendation output quality is measurably improved versus baseline generation
**Plans**: 3 plans

Plans:
- [x] 02-01: Implement retrieval layer and local travel context integration
- [x] 02-02: Integrate tool/MCP gateway for transport-stay-activity enrichment
- [x] 02-03: Add itinerary feasibility validator and correction pipeline

### Phase 3: Cost and Transparency Layer
**Goal**: User receives useful directional trip cost and clear trust signals for recommendation confidence
**Depends on**: Phase 2
**Requirements**: COST-01, COST-02
**Success Criteria** (what must be TRUE):
1. Itinerary includes total and per-day directional cost estimates
2. Cost sections display clear estimate language and freshness/confidence indicators
3. Output surfaces assumptions and caveats to reduce false precision
4. Cost generation stays within configured per-plan budget and latency targets
**Plans**: 2 plans

Plans:
- [x] 03-01: Implement directional cost engine and per-day breakdown model
- [x] 03-02: Add confidence/freshness labeling and transparency UI messaging

### Phase 4: Plan Consumption Experience
**Goal**: Generated plans are easy to understand, review, and share for real trip planning usage
**Depends on**: Phase 3
**Requirements**: DELV-02
**Success Criteria** (what must be TRUE):
1. Users can view itinerary with map-linked location context
2. Plan presentation supports quick review of day flow, stay, transport, and activity blocks
3. Users can share a read-only plan link for collaboration use cases
4. UX quality supports end-to-end planning without additional external note-taking
**Plans**: 2 plans

Plans:
- [x] 04-01: Implement map-linked itinerary context and location rendering
- [x] 04-02: Add shareable read-only itinerary view and UX refinements

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Planner Foundation | 3/3 | Complete   | 2026-04-01 |
| 2. Feasibility and Grounding | 3/3 | Complete   | 2026-04-10 |
| 3. Cost and Transparency Layer | 2/2 | Complete   | 2026-04-16 |
| 4. Plan Consumption Experience | 2/2 | Complete   | 2026-04-23 |

## Backlog

### Phase 999.1: can the tech stacking using python if that is the best choice ? (BACKLOG)

**Goal:** Captured for future planning
**Requirements:** TBD
**Plans:** 2/2 plans complete

Plans:
- [ ] TBD (promote with -review-backlog when ready)

### Phase 1000: Improve UX/UI and checking design.md

**Goal:** [To be planned]
**Requirements**: TBD
**Depends on:** Phase 999
**Plans:** 0 plans

Plans:
- [ ] TBD (run /gsd:plan-phase 1000 to break down)
