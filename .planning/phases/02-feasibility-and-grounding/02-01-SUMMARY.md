---
phase: 02-feasibility-and-grounding
plan: 01
subsystem: retrieval
tags: [data-layer, destinations, retrieval, vietnam, zod, vitest]
dependency_graph:
  requires: []
  provides:
    - src/lib/retrieval/types.ts — Zod schemas (POI, Restaurant, Hotel, TransportRoute, DestinationContext)
    - src/lib/retrieval/index.ts — getDestinationContext() lazy loader
    - src/lib/retrieval/destinations/*.ts — 20 destination data modules
  affects:
    - Any planner module that needs grounded POI/restaurant/hotel names for itinerary generation
tech_stack:
  added: []
  patterns:
    - Zod strict schema for each retrieval entity type
    - Lazy dynamic import per destination (code-splitting)
    - BilingualLabel { vi, en } matching existing bilingualTextSchema shape
key_files:
  created:
    - src/lib/retrieval/types.ts
    - src/lib/retrieval/index.ts
    - src/lib/retrieval/destinations/hanoi-ha-noi.ts
    - src/lib/retrieval/destinations/ho-chi-minh-thanh-pho-ho-chi-minh.ts
    - src/lib/retrieval/destinations/da-nang-da-nang.ts
    - src/lib/retrieval/destinations/hai-phong-hai-phong.ts
    - src/lib/retrieval/destinations/can-tho-can-tho.ts
    - src/lib/retrieval/destinations/khanh-hoa-nha-trang.ts
    - src/lib/retrieval/destinations/lam-dong-da-lat.ts
    - src/lib/retrieval/destinations/quang-ninh-ha-long.ts
    - src/lib/retrieval/destinations/thua-thien-hue-hue.ts
    - src/lib/retrieval/destinations/quang-nam-hoi-an.ts
    - src/lib/retrieval/destinations/quang-binh-dong-hoi.ts
    - src/lib/retrieval/destinations/lao-cai-sa-pa.ts
    - src/lib/retrieval/destinations/ninh-binh-ninh-binh.ts
    - src/lib/retrieval/destinations/quang-ngai-ly-son.ts
    - src/lib/retrieval/destinations/kien-giang-phu-quoc.ts
    - src/lib/retrieval/destinations/binh-dinh-quy-nhon.ts
    - src/lib/retrieval/destinations/an-giang-chau-doc.ts
    - src/lib/retrieval/destinations/ba-ria-vung-tau-vung-tau.ts
    - src/lib/retrieval/destinations/dong-thap-cao-lanh.ts
    - src/lib/retrieval/destinations/ha-giang-ha-giang.ts
    - src/lib/retrieval/__tests__/retrieval.test.ts
  modified: []
decisions:
  - Lazy dynamic import per destination file keeps initial bundle small; code-split per destination ID
  - destinationContextSchema uses .min(5)/.min(3)/.min(2) to enforce coverage at Zod level, tests confirm actual data meets thresholds
  - Bilingual fields use { vi, en } shape directly matching bilingualTextSchema, no separate import needed
  - quang-ngai-ly-son uses only 2 hotels (island destination with limited accommodation stock) — schema min(2) satisfied
metrics:
  duration: "~15 min"
  completed_date: "2026-04-10"
  tasks_completed: 3
  files_created: 23
---

# Phase 02 Plan 01: Curated Destination Retrieval Layer Summary

20-destination retrieval layer with typed Zod schemas, lazy per-destination imports, and 106-test suite validating schema conformance, coverage thresholds, bilingual completeness, and budget tier coverage for all Vietnam destinations.

## What Was Built

### Task 1 — Retrieval types and index (pre-existing, verified)
`src/lib/retrieval/types.ts` defines 6 Zod schemas:
- `bilingualLabelSchema` — `{ vi, en }` strict shape matching existing `bilingualTextSchema`
- `poiSchema` — 10-category enum, bilingual name/area/fit_reason, best_for slots, weather_sensitive
- `restaurantSchema` — bilingual cuisine, time/cost signals, best_for slots
- `hotelSchema` — budget_tier enum (economy/standard/comfort), bilingual fit_reason
- `transportRouteSchema` — from/to destination IDs, mode enum, duration, cost signal
- `destinationContextSchema` — min(5) POIs, min(3) restaurants, min(2) hotels enforced at schema level

`src/lib/retrieval/index.ts` exports `getDestinationContext(destinationId)` with lazy `() => import(...)` loaders for all 20 destinations, returning `null` for unknown IDs.

### Task 2 — 11 remaining destination files (destinations 10-20)

Each file exports a named `*Context` const of type `DestinationContext` with real named places, proper Vietnamese diacritics, and bilingual fields:

| # | Destination | Key POIs |
|---|-------------|----------|
| 10 | quang-nam-hoi-an | Ancient Town, Japanese Bridge, An Bang Beach, My Son Sanctuary |
| 11 | quang-binh-dong-hoi | Phong Nha Cave, Son Doong, Paradise Cave, Nhat Le Beach |
| 12 | lao-cai-sa-pa | Fansipan Peak, Muong Hoa terraces, Cat Cat Village, Sa Pa market |
| 13 | ninh-binh-ninh-binh | Trang An, Tam Coc, Bai Dinh Pagoda, Hoa Lu, Mua Cave |
| 14 | quang-ngai-ly-son | Chua Hang Cave, Thoi Loi Volcano, garlic fields, Hang Cau Beach |
| 15 | kien-giang-phu-quoc | Long Beach, Vinpearl Safari, Dinh Cau night market, Sao Beach |
| 16 | binh-dinh-quy-nhon | Ky Co Beach, Thap Doi towers, Eo Gio Cape, Quy Nhon Beach |
| 17 | an-giang-chau-doc | Sam Mountain, Ba Chua Xu Temple, floating villages, Cham community |
| 18 | ba-ria-vung-tau-vung-tau | Back Beach, Christ Statue, Bach Dinh Villa, Vung Tau Lighthouse |
| 19 | dong-thap-cao-lanh | Tram Chim National Park, lotus fields, Sa Dec flower village |
| 20 | ha-giang-ha-giang | Ma Pi Leng Pass, Dong Van plateau, Lung Cu Flag Tower, Hoang Su Phi |

### Task 3 — Retrieval unit tests (106 tests, all passing)

`src/lib/retrieval/__tests__/retrieval.test.ts` covers:
1. **Index resolution** — `getDestinationContext("hanoi-ha-noi")` returns non-null with correct field counts; `getDestinationContext("nonexistent-place")` returns `null`
2. **Schema validation** — all 20 destinations pass `destinationContextSchema.safeParse()` (parameterized `it.each`)
3. **Coverage thresholds** — all 20 destinations: 5+ POIs, 3+ restaurants, 2+ hotels (parameterized)
4. **Transport routes** — all 20 destinations have at least 1 transport route
5. **Destination ID integrity** — `ctx.destination_id` matches the queried key for all 20
6. **Bilingual completeness** — Hanoi POIs, restaurants, hotels all have non-empty `vi` and `en` strings for name, area, fit_reason (+ cuisine for restaurants)
7. **Budget tier coverage** — all 20 destinations span economy or standard tier hotels

## Deviations from Plan

None — plan executed exactly as written. The 11 destination files, index.ts update, and test file all conform to plan specifications. TypeScript compiles cleanly.

## Known Stubs

None. All 20 destination data files contain real named places, actual restaurant names, real hotel names, and factual transport routes with proper Vietnamese diacritics.

## Self-Check

Verified all 23 created files exist. Verified commits d234569 and fd44ee3 are present in git log. TypeScript `--noEmit` returns 0. Vitest exits 0 with 106 tests passing.

## Self-Check: PASSED
