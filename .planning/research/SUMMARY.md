# Project Research Summary

**Project:** Vietnam Local AI Travel Planner
**Domain:** AI-powered local travel planning
**Researched:** 2026-03-27
**Confidence:** MEDIUM

## Executive Summary

This project is a planning-first AI web app for local travelers in Vietnam. The core pattern is a constrained planning workflow: collect trip constraints, retrieve grounded local travel context, generate one best itinerary with structured output, and validate feasibility before display.

The recommended implementation path is a modular monolith first (web + API + orchestrator + data modules) with explicit boundaries between orchestration, retrieval, tools, and policy checks. This maximizes delivery speed while preserving a clean migration path when scale and integration complexity increase.

The biggest risks are trust and realism: stale/fictional POIs, volatile pricing, and infeasible schedules. Mitigation requires strict schema output, post-generation validators, cost freshness labels, and a phased quality/eval loop.

## Key Findings

### Recommended Stack

Use Next.js + Node.js + Postgres + Redis + OpenAI Responses API as the primary stack, with schema validation and observability from early phases.

**Core technologies:**
- Next.js 15: web + API delivery with strong TypeScript ergonomics
- Postgres 16: durable trip/session/cost state and relational consistency
- Redis 7: cache and quota/rate-limiting controls
- OpenAI Responses API: structured itinerary generation with tool calls

### Expected Features

**Must have (table stakes):**
- structured trip intake (destination/date window/optional budget/start city)
- one best day-by-day itinerary with stay, transport, food, activities
- map-linked practical plan and directional cost estimate

**Should have (competitive):**
- Vietnam holiday/seasonality-aware planning
- transparent "why this plan" ranking rationale
- weather-aware fallback suggestions

**Defer (v2+):**
- real-time market-accurate pricing engine
- booking/payments
- international-first expansion

### Architecture Approach

Adopt orchestrator-centric RAG + tool pattern. The Planning API validates input, Trip Orchestrator coordinates retrieval and tools, LLM runtime generates strict schema output, and Policy Gate validates feasibility/safety before persistence and response.

**Major components:**
1. Planning API + session contracts
2. Trip Orchestrator + LLM runtime + policy gate
3. Retrieval/tool gateway + Postgres/Redis/vector storage

### Critical Pitfalls

1. **Treating LLM output as truth** - validate POIs and opening-hour feasibility before display
2. **Unvalidated pricing claims** - use freshness timestamps and revalidation flow
3. **Temporal/spatial infeasible itineraries** - enforce hard scheduling and transit constraints
4. **No local holiday seasonality logic** - encode Vietnam peak periods and warning behavior
5. **No regression evals** - gate releases on quality checks, not ad hoc inspection

## Implications for Roadmap

Based on research, suggested phase structure:

### Phase 1: Foundation Contracts and Baseline Planner
**Rationale:** Product trust starts with valid contracts and reliable baseline generation.
**Delivers:** Intake flow, schema contracts, baseline one-best itinerary generation.
**Addresses:** Core v1 planning requirements.
**Avoids:** early drift into booking and unstable feature sprawl.

### Phase 2: Feasibility and Data Grounding
**Rationale:** Plans must be practical and grounded in real place/transport context.
**Delivers:** Retrieval layer, tool gateway integration, feasibility validation.
**Implements:** Architecture boundaries between orchestrator/retrieval/tools/policy.

### Phase 3: Cost and Trust Layer
**Rationale:** Users will judge usefulness by cost realism and explainability.
**Delivers:** Directional cost engine, freshness labels, confidence and assumptions display.
**Uses:** Policy gates, caching, and constrained tool usage.

### Phase 4: UX Hardening and Sharing
**Rationale:** Product value grows when plans are easy to consume and share.
**Delivers:** Map-linked itinerary UI, shareable read-only plan links, refinement controls.

### Phase 5: Reliability and Evaluation
**Rationale:** Prevent silent quality regressions and operational failures.
**Delivers:** Observability, automated evals, release gates, quota/cost guardrails.

### Phase Ordering Rationale

- Contracts and core generation must exist before advanced retrieval/tooling.
- Feasibility checks must land before strong trust claims on quality/cost.
- Reliability/evals come after core functionality exists but before broader rollout.

### Research Flags

Phases likely needing deeper research during planning:
- **Phase 2:** Provider/tool contract details and feasibility-rule design
- **Phase 3:** Cost confidence model and freshness policy thresholds
- **Phase 5:** Eval dataset design and release gating thresholds

Phases with standard patterns (skip deep research-phase):
- **Phase 1:** Basic web/API contracts and initial structured-output pipeline
- **Phase 4:** Share links and plan-consumption UX patterns

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | MEDIUM | Core choices are standard; exact versions evolve quickly |
| Features | MEDIUM | Strong market signal but v1 scope should stay narrow |
| Architecture | MEDIUM | Pattern is proven; integration details are project-specific |
| Pitfalls | MEDIUM | Risks are common and actionable, but thresholds need calibration |

**Overall confidence:** MEDIUM

### Gaps to Address

- Select exact external providers for places/maps/transport and define fallback hierarchy.
- Define accepted error band for v1 directional cost estimates.
- Finalize quality metrics for "good plan" in evaluation harness.

## Sources

### Primary (HIGH confidence)
- OpenAI API docs (Responses API guidance)
- Official framework/runtime docs (Next.js, Node.js, Postgres, Redis)

### Secondary (MEDIUM confidence)
- `.planning/research/FEATURES.md`
- `.planning/research/ARCHITECTURE.md`
- `.planning/research/PITFALLS.md`

---
*Research completed: 2026-03-27*
*Ready for roadmap: yes*
