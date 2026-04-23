---
phase: 04-plan-consumption-experience
plan: 02
subsystem: persistence, share, ui
tags: [prisma, postgresql, nanoid, share-url, read-only-view]

requires:
  - phase: 04-plan-consumption-experience
    plan: 01
    provides: timeline components, map integration, DESIGN.md reskin
provides:
  - PostgreSQL persistence for plans via Prisma 6.x
  - Short shareable slug URLs for read-only plan access
  - Share button and modal UI components
  - Read-only plan page at /plan/[slug]
affects:
  - src/lib/planner/generation/plan-store.ts (sync to async savePlan)
  - src/app/api/planner/plan/route.ts (returns slug in response)
  - src/app/api/planner/regenerate/route.ts (returns slug in response)

tech-stack:
  added:
    - "@prisma/client@6.19.3"
    - "prisma@6.19.3"
    - "nanoid@3"
  patterns:
    - Prisma singleton for Next.js hot reload safety
    - JSON column for plan storage (v1 read-heavy write-once)
    - nanoid(8) for URL-safe short slugs

key-files:
  created:
    - docker-compose.yml
    - prisma/schema.prisma
    - src/lib/db/prisma.ts
    - src/app/api/planner/share/route.ts
    - src/components/planner/share-button.tsx
    - src/components/planner/share-modal.tsx
    - src/app/plan/[slug]/page.tsx
    - src/app/plan/[slug]/read-only-itinerary.tsx
    - src/app/plan/[slug]/not-found.tsx
  modified:
    - package.json
    - pnpm-lock.yaml
    - vitest.config.ts
    - .env.example
    - src/lib/planner/generation/plan-store.ts
    - src/app/api/planner/plan/route.ts
    - src/app/api/planner/regenerate/route.ts
    - src/components/planner/itinerary-view.tsx
    - src/app/page.tsx

decisions:
  - "Used Prisma 6.x (not 7.x) for stable url-in-schema pattern per CLAUDE.md spec"
  - "savePlan made async returning slug -- callers updated with try/catch for DB resilience"
  - "Share endpoint checks DB first (by plan_id in JSON) before creating new record"

metrics:
  duration: "13 min"
  completed: "2026-04-23"
  tasks_completed: 2
  tasks_total: 3
  files_created: 9
  files_modified: 9
---

# Phase 04 Plan 02: Shareable Read-Only Plan View Summary

PostgreSQL persistence via Prisma 6.x with nanoid short slugs, share button/modal UI, and read-only plan page at /plan/[slug] for collaboration sharing.

## What Was Built

### Task 1: PostgreSQL, Prisma Schema, Plan Persistence, and Share API

- **docker-compose.yml**: Local PostgreSQL 16 container with persistent volume
- **prisma/schema.prisma**: Plan model with cuid ID, unique slug, JSON plan_data, destination_id, created_at with indexes
- **src/lib/db/prisma.ts**: PrismaClient singleton (globalThis pattern for hot reload safety)
- **src/lib/planner/generation/plan-store.ts**: Upgraded from sync in-memory-only to async with Prisma persistence. Returns slug from savePlan. Added getPlanBySlug for share lookups
- **src/app/api/planner/plan/route.ts**: Now returns slug in API response. DB errors wrapped in try/catch so plan delivery is never blocked
- **src/app/api/planner/regenerate/route.ts**: Same slug-in-response pattern with DB resilience
- **src/app/api/planner/share/route.ts**: POST endpoint that checks existing DB record by plan_id JSON path, falls back to in-memory cache, generates new slug if needed
- **vitest.config.ts**: Added @/ path alias resolution for Vitest

### Task 2: Share Button, Share Modal, and Read-Only Plan Page

- **src/components/planner/share-button.tsx**: Rausch Red (#ff385c) CTA button with loading state, bilingual text, error display, hover shadow lift
- **src/components/planner/share-modal.tsx**: Modal with 20px radius card, semi-transparent backdrop, copy-to-clipboard with green success feedback, focus trapping, Escape to close, fade+scale animation
- **src/app/plan/[slug]/page.tsx**: Server component that loads plan from Prisma by slug, calls notFound() on miss, passes plan_data to ReadOnlyItinerary
- **src/app/plan/[slug]/read-only-itinerary.tsx**: Client component reusing TimelineDayCard, DayPillBar, ItineraryMap, CostSummarySection, ConfidenceBadge without RegenerateControls or PlannerInputPanel
- **src/app/plan/[slug]/not-found.tsx**: Bilingual 404 page with link back to planner
- **src/components/planner/itinerary-view.tsx**: Added ShareButton after estimate notice, accepts optional slug prop
- **src/app/page.tsx**: Tracks slug from API response, passes to ItineraryView

### Task 3: Human Verification (PENDING)

Awaiting human verification of end-to-end share flow and overall UX quality.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Prisma 7.x incompatible with plan spec**
- **Found during:** Task 1
- **Issue:** pnpm installed Prisma 7.8.0 by default, which requires prisma.config.ts and adapter-based client construction. Plan specified Prisma 6.x per CLAUDE.md.
- **Fix:** Downgraded to @prisma/client@6.19.3 and prisma@6.19.3 for stable url-in-schema pattern
- **Files modified:** package.json, pnpm-lock.yaml

**2. [Rule 3 - Blocking] Vitest @/ path alias not configured**
- **Found during:** Task 1 verification
- **Issue:** plan-store.ts uses @/lib/db/prisma import, but vitest.config.ts had no alias resolution
- **Fix:** Added resolve.alias mapping in vitest.config.ts
- **Files modified:** vitest.config.ts

**3. [Rule 3 - Blocking] Prisma JSON type casting**
- **Found during:** Task 2 build verification
- **Issue:** `Record<string, unknown>` not assignable to Prisma's InputJsonValue type
- **Fix:** Used JSON.parse(JSON.stringify(plan)) for type-safe serialization
- **Files modified:** src/lib/planner/generation/plan-store.ts, src/app/api/planner/share/route.ts

**4. [Rule 1 - Bug] Regenerate route not updated for async savePlan**
- **Found during:** Task 1
- **Issue:** regenerate/route.ts still called savePlan synchronously after signature changed to async
- **Fix:** Updated to await savePlan with try/catch and slug in response
- **Files modified:** src/app/api/planner/regenerate/route.ts

## Verification Results

- `npx prisma validate`: PASS
- `npx vitest run`: 171 tests passed (7 files)
- `npx next build`: Compiled successfully, /plan/[slug] route in output
- Task 3 (manual verification): PENDING

## Known Stubs

None. All components render real data from plan response and Prisma persistence.

## Commits

| Task | Commit | Message |
|------|--------|---------|
| 1 | dce5136 | feat(04-02): add PostgreSQL persistence, Prisma schema, share API, and plan-store upgrade |
| 2 | cd45b30 | feat(04-02): add share button, share modal, and read-only plan page |
| 3 | - | PENDING: human verification |

## Self-Check: PASSED

- All 9 created files exist on disk
- Both task commits (dce5136, cd45b30) verified in git log
