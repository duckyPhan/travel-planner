---
phase: 02-feasibility-and-grounding
plan: 02
subsystem: tools/weather
tags: [weather, open-meteo, caching, wmo-codes, vitest]
dependency_graph:
  requires:
    - src/lib/planner/contracts/destinations.ts  # destination ID set
  provides:
    - src/lib/tools/types.ts       # WeatherForecast, DailyForecast Zod schemas
    - src/lib/tools/weather.ts     # getWeatherForecast, isRainyDay, DESTINATION_COORDS
  affects:
    - Phase 2 plan 03 (generation pipeline — weather-aware activity warnings)
tech_stack:
  added: []
  patterns:
    - Zod strict object schemas for typed API response parsing
    - In-memory TTL Map cache (6 hours) to prevent redundant API calls
    - Graceful null degradation for unknown destinations and fetch errors
key_files:
  created:
    - src/lib/tools/types.ts
    - src/lib/tools/weather.ts
    - src/lib/tools/__tests__/weather.test.ts
  modified: []
decisions:
  - "Used WMO codes 51-67, 80-82, 95-99 for rain detection per plan spec (includes thunderstorms 95-99)"
  - "Cache key format: destinationId:startDate:endDate — simple string concat avoids serialization cost"
  - "Non-ok HTTP response and thrown errors both return null to satisfy graceful degradation requirement"
  - "clearWeatherCache() exported only for test use — not part of public API"
metrics:
  duration: 4 min
  completed_date: "2026-04-01"
  tasks_completed: 2
  files_created: 3
  files_modified: 0
---

# Phase 2 Plan 02: Weather Tool Module Summary

**One-liner:** Open-Meteo weather forecast wrapper with 6-hour in-memory cache and WMO rain-code detection for Vietnam's 20 destinations.

## Objective Achieved

Created `src/lib/tools/` module providing typed weather data and rainy-day detection. The generation pipeline can now enrich outdoor activities with weather warnings using `getWeatherForecast()` and `isRainyDay()`.

## Tasks Completed

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 | Weather types and Open-Meteo wrapper service | 0e78a20 | src/lib/tools/types.ts, src/lib/tools/weather.ts |
| 2 | Weather service unit tests | dce3b1a | src/lib/tools/__tests__/weather.test.ts |

## What Was Built

### src/lib/tools/types.ts
- `dailyForecastSchema` — strict Zod schema for per-day forecast (date, weather_code, temp_max, temp_min, precipitation_sum)
- `weatherForecastSchema` — destination_id + daily array
- Exported TypeScript types: `DailyForecast`, `WeatherForecast`

### src/lib/tools/weather.ts
- `DESTINATION_COORDS` — Record mapping all 20 destination IDs to lat/lng coordinates
- `isRainyDay(weatherCode)` — returns true for WMO codes 51-67 (drizzle/rain), 80-82 (showers), 95-99 (thunderstorm)
- `getWeatherForecast(destinationId, startDate, endDate)` — fetches from Open-Meteo, caches for 6 hours, returns null on any failure
- `clearWeatherCache()` — test helper to reset the in-memory cache

### src/lib/tools/__tests__/weather.test.ts
16 tests covering:
- isRainyDay: 12 boundary and representative code checks
- Unknown destination returns null
- Real API integration call (skips gracefully if offline) — verified against live Open-Meteo API
- Cache: second call uses cached result with no extra fetch
- Cache: cleared entries issue a fresh request

## Deviations from Plan

None — plan executed exactly as written.

## Known Stubs

None — the module makes real Open-Meteo API calls. No placeholder data flows to any rendering layer.

## Self-Check: PASSED
