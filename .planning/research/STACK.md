# Stack Research

**Domain:** AI-powered Vietnam local travel planning web app
**Researched:** 2026-03-27
**Confidence:** MEDIUM

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| Next.js | 15.x | Web app framework (SSR/ISR, routing, server actions) | Mature full-stack TypeScript setup for shipping quickly with good DX and production patterns |
| Node.js | 22 LTS | Runtime for API/orchestrator services | Current LTS baseline with broad ecosystem support and good performance |
| PostgreSQL | 16.x | Primary relational store for users, trips, itinerary sessions | Reliable transactional model for structured travel plans and auditability |
| Redis | 7.x | Cache, short-lived state, rate limit counters, job support | Reduces latency/cost for repeated lookups and protects provider quota |
| OpenAI Responses API | Current stable | LLM generation + tool/function calling + structured outputs | Strong fit for schema-first itinerary generation and tool orchestration |

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Zod | 3.x | Runtime schema validation for request/response + itinerary shape | Always for API contracts and model output validation |
| Prisma | 6.x | Type-safe DB access and migrations for Postgres | Use for fast iteration and consistent schema management |
| OpenTelemetry SDK | 1.x | Traces/metrics across planner, tools, model calls | Use from first production-ready milestone |
| BullMQ | 5.x | Background jobs for ingestion, retries, offline processing | Use once data refresh and async workflows are introduced |
| pgvector | latest compatible | Vector similarity for destination/activity retrieval | Use when RAG retrieval is added for local knowledge grounding |

### Development Tools

| Tool | Purpose | Notes |
|------|---------|-------|
| pnpm | Dependency/workspace manager | Fast install and deterministic lockfile for monorepo-style setup |
| Vitest + Playwright | Unit/integration and E2E test coverage | Keep planner contract tests and key user flow tests early |
| Docker Compose | Local dev services (Postgres, Redis, optional vector backend) | Simplifies onboarding and reproducible local environment |

## Installation

```bash
# Core
pnpm add next react react-dom zod @prisma/client openai ioredis

# Supporting
pnpm add @opentelemetry/api @opentelemetry/sdk-node bullmq

# Dev dependencies
pnpm add -D prisma vitest playwright typescript @types/node
```

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| Next.js 15 | Remix | If team strongly prefers nested routing/data APIs and existing Remix expertise |
| Prisma | Drizzle ORM | If you want lower-level SQL control with lightweight ORM surface |
| OpenAI Responses API | Agent framework abstraction first | Use abstraction later; start direct for reliability and debugging clarity |
| pgvector in Postgres | Dedicated vector DB | Consider dedicated vector engine only when retrieval scale/latency clearly requires it |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| Client-side direct calls to paid travel/map providers | Key leakage and quota abuse risk | Server-side tool gateway with scoped credentials |
| Unstructured free-text LLM output contracts | Fragile parsing and unstable UI behavior | Strict JSON schema output with validation |
| Heavy microservices from day one | Slows delivery and adds ops complexity too early | Modular monolith with clear boundaries |
| Real-time exact pricing claims in v1 | High volatility and trust risk without full data pipeline | Directional estimates + freshness labels |

## Stack Patterns by Variant

**If early-stage MVP speed is top priority:**
- Use modular monolith (Next.js app + API + orchestrator in one deployable unit)
- Because fast iteration is more important than service decomposition at low scale

**If traffic and integrations grow quickly:**
- Split ingestion/jobs/tool-gateway into separate worker services
- Because external API latency and retries should not block user-facing plan generation

## Version Compatibility

| Package A | Compatible With | Notes |
|-----------|-----------------|-------|
| Next.js 15 | Node.js 20+ (recommend 22 LTS) | Keep runtime at LTS and align with framework support matrix |
| Prisma 6.x | PostgreSQL 13+ (recommend 16) | Strong migration/dev tooling with current Postgres |
| BullMQ 5.x | Redis 6+ (recommend 7) | Use Redis 7 for best stability and features |

## Sources

- OpenAI docs (Responses API, tool calling, structured outputs) - verified for architecture fit
- Next.js documentation - framework/runtime expectations
- Node.js release policy (LTS) - runtime baseline
- PostgreSQL and Redis official docs - data/cache production baselines
- Existing project research artifacts: `.planning/research/ARCHITECTURE.md`, `.planning/research/FEATURES.md`, `.planning/research/PITFALLS.md`

---
*Stack research for: AI-powered Vietnam local travel planning web app*
*Researched: 2026-03-27*
