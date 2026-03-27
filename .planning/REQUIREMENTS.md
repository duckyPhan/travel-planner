# Requirements: Vietnam Local AI Travel Planner

**Defined:** 2026-03-27
**Core Value:** Anyone can get a useful, complete Vietnam holiday plan quickly without needing prior planning experience.

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### Input & Preferences

- [ ] **INPUT-01**: User can provide destination in Vietnam and date window to start planning
- [ ] **INPUT-02**: User can optionally provide budget and receive plan tailored to that budget constraint
- [ ] **INPUT-03**: User can optionally provide starting city to improve transport relevance
- [ ] **INPUT-04**: User can select trip style (weekend getaway, 3-5 day vacation, couple, solo, holiday)

### Itinerary Generation

- [ ] **PLAN-01**: User can generate one best travel plan for the specified Vietnam trip (single-plan strategy)
- [ ] **PLAN-02**: User receives day-by-day itinerary with clear daily sequence
- [ ] **PLAN-03**: User receives food and activity suggestions aligned to each day and location
- [ ] **PLAN-04**: User receives stay recommendations suitable for destination and trip style
- [ ] **PLAN-05**: User receives transport suggestions between relevant locations/stops

### Cost & Transparency

- [ ] **COST-01**: User receives estimated total trip cost and per-day directional cost breakdown
- [ ] **COST-02**: Cost output clearly indicates it is an estimate (not real-time final market pricing)

### Delivery & Consumption

- [ ] **DELV-01**: User can view generated itinerary in a readable format with day-level sections
- [ ] **DELV-02**: User can access map-linked context for itinerary places (destination awareness)

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Pricing Intelligence

- **PRICE-01**: System collects and refreshes real market pricing data for travel cost components
- **PRICE-02**: System uses freshness-aware pricing logic to improve estimate accuracy by destination/date

### Advanced Experience

- **EXPR-01**: User can receive multiple plan options (cheap/balanced/premium)
- **EXPR-02**: User can get weather-aware automatic re-planning suggestions

### Transactional Expansion

- **BOOK-01**: User can perform booking actions from the app (stay/transport/activity where supported)

## Out of Scope

Explicitly excluded. Documented to prevent scope creep.

| Feature | Reason |
|---------|--------|
| Real-time exact prices for all itinerary components in v1 | Requires dedicated data ingestion/refresh and provider integration, explicitly planned for v2 |
| In-app booking and payment workflows in v1 | v1 focuses on planning suggestions only to reduce complexity and validate core value |
| International-trip-first coverage | v1 is intentionally local Vietnam travel focused |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| INPUT-01 | Phase TBD | Pending |
| INPUT-02 | Phase TBD | Pending |
| INPUT-03 | Phase TBD | Pending |
| INPUT-04 | Phase TBD | Pending |
| PLAN-01 | Phase TBD | Pending |
| PLAN-02 | Phase TBD | Pending |
| PLAN-03 | Phase TBD | Pending |
| PLAN-04 | Phase TBD | Pending |
| PLAN-05 | Phase TBD | Pending |
| COST-01 | Phase TBD | Pending |
| COST-02 | Phase TBD | Pending |
| DELV-01 | Phase TBD | Pending |
| DELV-02 | Phase TBD | Pending |

**Coverage:**
- v1 requirements: 13 total
- Mapped to phases: 0
- Unmapped: 13 ⚠️

---
*Requirements defined: 2026-03-27*
*Last updated: 2026-03-27 after initialization*
