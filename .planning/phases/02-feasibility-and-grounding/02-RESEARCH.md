# Phase 2: Feasibility and Grounding - Research

**Researched:** 2026-04-01
**Domain:** Travel data grounding, weather integration, itinerary feasibility validation
**Confidence:** MEDIUM-HIGH

## Summary

Phase 2 replaces the current template-based itinerary generation (generic "orientation walk" and "culture cluster" placeholders in `build-plan-draft.ts`) with grounded, named recommendations backed by curated local data and weather context, plus a post-generation feasibility validator that produces soft warnings.

The current codebase has no external data sources, no retrieval layer, and no validation beyond schema checking. Three new module directories need to be created: `src/lib/retrieval/` (curated data), `src/lib/tools/` (weather), and `src/lib/policy/` (feasibility validator). The weather integration uses Open-Meteo (free, no API key needed). Feasibility validation operates as a post-generation pass -- keeping the generation logic clean and pure.

**Primary recommendation:** Build curated data as static TypeScript modules keyed by destination ID, use Open-Meteo for weather, and implement feasibility as a post-generation warning pipeline that never blocks the plan.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01:** Hybrid approach -- curated baseline data + real-time enrichment.
- **D-02:** Curated core covers: POIs, restaurants, hotels, transport routes between destinations.
- **D-03:** Real-time calls limited to weather and seasonal info only. No live pricing, availability, or review scraping in Phase 2.
- **D-04:** Validator uses soft warnings only -- never blocks or auto-corrects the plan. User sees issues and decides.
- **D-05:** Validator checks four constraint types: time overlap, travel time gaps, operating hours, budget alignment.
- **D-06:** Warnings display inline next to affected itinerary items (not in a separate summary section).
- **D-07:** Recommendations use named places + area/district context (e.g., "Bun Cha Huong Lien, Hai Ba Trung district") where curated data supports it.
- **D-08:** This preserves the Phase 1 medium detail level (D-07): name, fit reason, rough time/cost signal.

### Claude's Discretion
- Internal curated data format and storage mechanism.
- How to structure the retrieval layer module.
- MCP/tool gateway implementation details.
- Validator rule engine internals.

### Deferred Ideas (OUT OF SCOPE)
- Real-time pricing, availability, and review data -- explicitly v2 scope per PROJECT.md.
- Multi-option plan bundles -- v1 stays one-best-plan.
- Booking/transaction flows -- out of scope for v1.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| PLAN-03 | User receives food and activity suggestions aligned to each day and location | Curated data layer provides named restaurants and POIs per destination. Weather tool filters outdoor activities on rainy days. |
| PLAN-04 | User receives stay recommendations suitable for destination and trip style | Curated hotel/guesthouse data per destination, filtered by budget tier. |
| PLAN-05 | User receives transport suggestions between relevant locations/stops | Curated transport route data (bus, train, flight, ferry) between destinations with rough duration. |
</phase_requirements>

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Zod | 3.25.76 (installed) | Schema validation for curated data shapes and validator output | Already in project; extends existing contract pattern |
| Open-Meteo API | v1/forecast | Weather forecast by lat/lng | Free, no API key for non-commercial use, 16-day forecast, WMO weather codes |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| fetch (native) | Node.js built-in | HTTP client for weather API calls | Sufficient for single external API; no axios needed |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Open-Meteo | WeatherAPI.com, OpenWeatherMap | Both require API keys and have stricter rate limits; Open-Meteo is free and sufficient for v1 |
| Static TypeScript modules for curated data | PostgreSQL/Prisma | No DB infrastructure exists yet; static modules are simpler and align with modular monolith pattern |
| Full MCP server for weather | Simple fetch wrapper in `src/lib/tools/` | MCP adds protocol overhead for a single external API call; a typed service module is simpler in v1 |

**Installation:** No new npm packages required. Open-Meteo is a REST API accessed via native `fetch`. All data modules are TypeScript files.

## Architecture Patterns

### Recommended Project Structure
```
src/lib/
├── planner/                    # EXISTING
│   ├── contracts/              # EXISTING - schemas, destinations, enums
│   ├── generation/             # EXISTING - build-plan-draft, regenerate, plan-store
│   └── scoring/                # EXISTING - score-one-best
├── retrieval/                  # NEW - curated data layer
│   ├── index.ts                # public API: getDestinationContext()
│   ├── types.ts                # Zod schemas for POI, Restaurant, Hotel, TransportRoute
│   ├── destinations/           # per-destination data files
│   │   ├── hanoi-ha-noi.ts
│   │   ├── ho-chi-minh-...ts
│   │   └── ...
│   └── __tests__/
├── tools/                      # NEW - external service integrations
│   ├── weather.ts              # Open-Meteo wrapper
│   ├── types.ts                # WeatherForecast Zod schema
│   └── __tests__/
└── policy/                     # NEW - feasibility validation
    ├── validate-itinerary.ts   # main validator entry point
    ├── rules/                  # individual constraint rules
    │   ├── time-overlap.ts
    │   ├── travel-time-gap.ts
    │   ├── operating-hours.ts
    │   └── budget-alignment.ts
    ├── types.ts                # FeasibilityWarning Zod schema
    └── __tests__/
```

### Pattern 1: Curated Data as Static Modules
**What:** Each destination gets a TypeScript file exporting a typed context object with arrays of POIs, restaurants, hotels, and transport routes. A retrieval index maps destination IDs to their data.

**When to use:** When data is relatively stable, doesn't need real-time updates, and benefits from type safety.

**Example:**
```typescript
// src/lib/retrieval/types.ts
export type BilingualLabel = { vi: string; en: string };

export type POI = {
  id: string;
  name: BilingualLabel;
  area: BilingualLabel;              // district/area context
  category: "temple" | "museum" | "nature" | "market" | "beach" | "viewpoint" | "park";
  fit_reason: BilingualLabel;
  rough_time_signal: BilingualText;  // "1-2 hours"
  rough_cost_signal: BilingualText;  // "low" | "medium" | "high"
  best_for: Array<"morning" | "afternoon" | "evening">;
  weather_sensitive: boolean;        // true = avoid in rain
};

export type Restaurant = {
  id: string;
  name: BilingualLabel;
  area: BilingualLabel;
  cuisine: BilingualLabel;
  fit_reason: BilingualLabel;
  rough_time_signal: BilingualLabel;
  rough_cost_signal: BilingualLabel;
  best_for: Array<"morning" | "afternoon" | "evening">;
};

export type Hotel = {
  id: string;
  name: BilingualLabel;
  area: BilingualLabel;
  budget_tier: "economy" | "standard" | "comfort";
  fit_reason: BilingualLabel;
  rough_cost_signal: BilingualLabel;
};

export type TransportRoute = {
  from: string;                      // destination ID
  to: string;                        // destination ID
  mode: "bus" | "train" | "flight" | "ferry" | "car";
  duration: BilingualLabel;          // "3-4 hours"
  rough_cost_signal: BilingualLabel;
  fit_reason: BilingualLabel;
};

export type DestinationContext = {
  destination_id: string;
  pois: POI[];
  restaurants: Restaurant[];
  hotels: Hotel[];
  transport_routes: TransportRoute[];
};
```

```typescript
// src/lib/retrieval/destinations/hanoi-ha-noi.ts
import type { DestinationContext } from "../types";

export const hanoiContext: DestinationContext = {
  destination_id: "hanoi-ha-noi",
  pois: [
    {
      id: "hoan-kiem-lake",
      name: { vi: "Ho Hoan Kiem", en: "Hoan Kiem Lake" },
      area: { vi: "Quan Hoan Kiem", en: "Hoan Kiem District" },
      category: "nature",
      fit_reason: { vi: "...", en: "Iconic lake walk in the heart of Hanoi's old quarter" },
      rough_time_signal: { vi: "1-2 gio", en: "1-2 hours" },
      rough_cost_signal: { vi: "thap", en: "low" },
      best_for: ["morning", "evening"],
      weather_sensitive: true,
    },
    // ... more POIs
  ],
  restaurants: [
    {
      id: "bun-cha-huong-lien",
      name: { vi: "Bun Cha Huong Lien", en: "Bun Cha Huong Lien" },
      area: { vi: "Quan Hai Ba Trung", en: "Hai Ba Trung District" },
      cuisine: { vi: "Bun cha", en: "Bun cha (grilled pork with noodles)" },
      fit_reason: { vi: "...", en: "Famous local bun cha spot, visited by Obama" },
      rough_time_signal: { vi: "45 phut - 1 gio", en: "45 min - 1 hour" },
      rough_cost_signal: { vi: "thap", en: "low" },
      best_for: ["morning", "afternoon"],
    },
    // ... more restaurants
  ],
  hotels: [/* ... */],
  transport_routes: [/* routes to/from Hanoi */],
};
```

**Retrieval index:**
```typescript
// src/lib/retrieval/index.ts
import type { DestinationContext } from "./types";

// Lazy import per destination to keep bundle size low
const contextLoaders: Record<string, () => Promise<DestinationContext>> = {
  "hanoi-ha-noi": () => import("./destinations/hanoi-ha-noi").then(m => m.hanoiContext),
  // ... all 20 destinations
};

export async function getDestinationContext(
  destinationId: string
): Promise<DestinationContext | null> {
  const loader = contextLoaders[destinationId];
  return loader ? loader() : null;
}
```

### Pattern 2: Weather Service Module
**What:** A simple typed wrapper around Open-Meteo's forecast API. Returns weather data for a destination's coordinates over the trip date range.

**When to use:** During plan generation to adjust activity suggestions based on weather.

**Example:**
```typescript
// src/lib/tools/weather.ts
const OPEN_METEO_BASE = "https://api.open-meteo.com/v1/forecast";

// Vietnam destination coordinates (subset)
const DESTINATION_COORDS: Record<string, { lat: number; lng: number }> = {
  "hanoi-ha-noi": { lat: 21.0285, lng: 105.8542 },
  "ho-chi-minh-...": { lat: 10.8231, lng: 106.6297 },
  // ... all 20
};

export async function getWeatherForecast(
  destinationId: string,
  startDate: string,  // ISO date
  endDate: string     // ISO date
): Promise<WeatherForecast | null> {
  const coords = DESTINATION_COORDS[destinationId];
  if (!coords) return null;

  const url = new URL(OPEN_METEO_BASE);
  url.searchParams.set("latitude", coords.lat.toString());
  url.searchParams.set("longitude", coords.lng.toString());
  url.searchParams.set("daily", "weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum");
  url.searchParams.set("timezone", "Asia/Bangkok");
  url.searchParams.set("start_date", startDate);
  url.searchParams.set("end_date", endDate);

  const response = await fetch(url.toString());
  if (!response.ok) return null;

  const data = await response.json();
  return parseWeatherResponse(data);
}

// WMO codes: 0=clear, 1-3=cloudy, 45-48=fog, 51-57=drizzle, 61-67=rain, 71-77=snow, 80-82=showers, 95-99=thunder
export function isRainyDay(weatherCode: number): boolean {
  return weatherCode >= 51 && weatherCode <= 67 || weatherCode >= 80 && weatherCode <= 82;
}
```

### Pattern 3: Feasibility Validator (Post-Generation Pass)
**What:** A pure function that takes a `PlanResponse` and returns an array of `FeasibilityWarning` objects. Runs after `buildPlanDraft()` and before the API response. Never modifies the plan.

**When to use:** Always, as the last step before returning the plan to the user.

**Example:**
```typescript
// src/lib/policy/types.ts
export type FeasibilityWarning = {
  day_number: number;
  block: "morning" | "afternoon" | "evening";
  item_index: number;
  rule: "time_overlap" | "travel_time_gap" | "operating_hours" | "budget_alignment";
  severity: "info" | "warning";
  message: { vi: string; en: string };
};

// src/lib/policy/validate-itinerary.ts
export function validateItinerary(
  plan: PlanResponse["plan"],
  context: DestinationContext | null,
  weather: WeatherForecast | null
): FeasibilityWarning[] {
  const warnings: FeasibilityWarning[] = [];

  warnings.push(...checkTimeOverlaps(plan));
  warnings.push(...checkTravelTimeGaps(plan, context));
  warnings.push(...checkOperatingHours(plan, context));
  warnings.push(...checkBudgetAlignment(plan, context));

  return warnings;
}
```

### Anti-Patterns to Avoid
- **Building a database for curated data in Phase 2:** No PostgreSQL/Redis is set up. Static modules are the right scope. DB comes when Phase 3 or later demands it.
- **Running feasibility checks during generation:** This couples validation with generation logic. Keep them separate -- generate first, validate second.
- **Auto-correcting invalid plans:** D-04 explicitly says soft warnings only. Auto-correction introduces unpredictable behavior.
- **Making real-time API calls for pricing/reviews:** D-03 limits real-time to weather only. Resist scope creep.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Weather data | Custom weather scraper or manual data entry | Open-Meteo API | Free, reliable, structured, WMO-standard codes, no API key needed |
| HTTP fetch timeout/retry | Custom retry logic with exponential backoff | Simple try/catch with null fallback | Weather is optional enrichment; failure should degrade gracefully, not block |
| Zod schema for curated data | Manual TypeScript interfaces without validation | Zod schemas (already in project) | Consistency with existing contract pattern; catches data shape errors at import time |

**Key insight:** The curated data is the highest-risk asset -- it must be accurate and complete for 20 destinations. The code is the easy part. Budget time for data authoring.

## Common Pitfalls

### Pitfall 1: Curated Data Coverage Gaps
**What goes wrong:** Some destinations have rich data while others have only 2-3 POIs, creating inconsistent quality.
**Why it happens:** Data authoring is tedious and easy to defer.
**How to avoid:** Set a minimum coverage threshold (e.g., at least 5 POIs, 3 restaurants, 2 hotels per destination) and enforce it with tests.
**Warning signs:** Tests pass but plan quality visibly varies by destination.

### Pitfall 2: Weather API Latency on Cold Start
**What goes wrong:** First weather fetch adds 500ms-2s latency to plan generation.
**Why it happens:** Open-Meteo has no SLA; cold responses can be slow.
**How to add a simple in-memory TTL cache (destination+date -> forecast, expire after 6 hours). If the API is unreachable, generate the plan without weather context rather than failing.
**Warning signs:** Plan generation time exceeds 3 seconds for any destination.

### Pitfall 3: Feasibility Warnings Overwhelming Users
**What goes wrong:** Too many warnings create noise and reduce trust.
**Why it happens:** Each rule generates its own warnings independently.
**How to avoid:** Deduplicate warnings per item. Cap warnings per day (e.g., max 3 per day block). Use "info" severity for minor issues, "warning" only for actionable ones.
**Warning signs:** A typical 3-day plan produces more than 6-8 total warnings.

### Pitfall 4: Schema Drift Between Curated Data and Contracts
**What goes wrong:** The `itineraryItemSchema` in `schemas.ts` expects `{ name, fit_reason, rough_time_signal, rough_cost_signal }` but curated data adds fields that don't map cleanly.
**Why it happens:** Curated data types evolve independently from API response schemas.
**How to avoid:** Keep the `itineraryItemSchema` shape as-is. Curated data enriches the generation logic; it does not change the API contract. The generation module maps curated POIs into the existing item shape.
**Warning signs:** Schema validation failures after integrating curated data.

## Code Examples

Verified patterns from existing codebase:

### Extending the Pipeline (route.ts pattern)
```typescript
// src/app/api/planner/plan/route.ts - current flow
const draft = buildPlanDraft(parsed.data);
const responseParsed = planResponseSchema.safeParse(draft);

// Phase 2 adds: grounding + validation between draft and response
// 1. Retrieve curated data for destination
// 2. Get weather forecast for date range
// 3. Enrich draft with named recommendations
// 4. Run feasibility validator
// 5. Attach warnings to response (new schema field)
```

### Bilingual Text Pattern (existing)
```typescript
// From contracts/schemas.ts - all grounded recommendations must follow this
const bilingualTextSchema = z.object({
  vi: z.string().min(1),
  en: z.string().min(1),
}).strict();
```

### Open-Meteo API Call
```typescript
// Fetch weather for Hanoi, Apr 10-12 2026
const url = "https://api.open-meteo.com/v1/forecast?" +
  "latitude=21.0285&longitude=105.8542" +
  "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum" +
  "&timezone=Asia/Bangkok" +
  "&start_date=2026-04-10&end_date=2026-04-12";

const response = await fetch(url);
// Response shape:
// {
//   "daily": {
//     "time": ["2026-04-10", "2026-04-11", "2026-04-12"],
//     "weather_code": [3, 61, 1],          // overcast, rain, mainly clear
//     "temperature_2m_max": [28.5, 26.2, 29.1],
//     "temperature_2m_min": [22.1, 21.8, 22.5],
//     "precipitation_sum": [0.0, 12.5, 0.2]
//   }
// }
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Template placeholders ("orientation walk") | Named POIs with area context | This phase | Plans become practically actionable |
| No weather awareness | Weather-informed activity filtering | This phase | Avoids outdoor plans on rainy days |
| Schema-only validation | Feasibility constraint validation | This phase | Catches temporal/spatial impossibilities |

**Deprecated/outdated:**
- Template-based block generation in `build-plan-draft.ts`: Still functional but will be enriched with grounded data. The block structure (morning/afternoon/evening) stays; the content changes from generic to specific.

## Open Questions

1. **How many curated POIs per destination is "enough"?**
   - What we know: 20 destinations need coverage. Quality matters more than quantity for v1.
   - What's unclear: Whether 5 POIs per destination is sufficient or if we need 10+.
   - Recommendation: Start with 5-8 POIs, 3-5 restaurants, 2-3 hotels per destination. This is enough to populate 3-5 day plans with variety. Expand iteratively.

2. **Should the retrieval layer be async (lazy imports) or sync (all data bundled)?**
   - What we know: Next.js server components support both patterns.
   - What's unclear: Bundle size impact of loading all 20 destinations synchronously.
   - Recommendation: Use dynamic imports (lazy) for the retrieval index. Each destination module is small (~2-5KB), but lazy loading keeps initial load fast and aligns with the modular pattern.

3. **How should weather influence the plan -- soft hints or hard filtering?**
   - What we know: D-04 says soft warnings only. Weather is real-time enrichment per D-03.
   - What's unclear: Whether weather should change which activities appear or just add a warning.
   - Recommendation: Soft influence -- if `weather_sensitive: true` and `isRainyDay`, add a feasibility warning to that item rather than removing it. The generation can deprioritize outdoor items on rainy days, but never exclude them entirely.

4. **Should curated data include coordinates for future map integration (Phase 4)?**
   - What we know: Phase 4 will add map-linked context (DELV-02).
   - What's unclear: Whether to include lat/lng now or add it later.
   - Recommendation: Include coordinates in curated data now (low effort, high future value). The POI type should have optional `coordinates: { lat: number; lng: number }` for forward compatibility.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | All server-side code | Yes | v25.6.1 | — |
| pnpm | Package management | Yes | 10.30.3 | — |
| Docker | Optional local dev | Yes | 29.1.3 | Not required for Phase 2 |
| Open-Meteo API | Weather enrichment | Yes (external) | v1 | Degrade gracefully: skip weather context |
| Vitest | Unit tests | Yes | 3.2.4 | — |

**Missing dependencies with no fallback:** None -- Phase 2 has no blocking external dependencies.

**Missing dependencies with fallback:**
- Open-Meteo API: If unreachable, plans generate without weather context. This is acceptable per D-03 (weather is enrichment, not core).

## Validation Architecture

> nyquist_validation is explicitly false in config.json. Skipping full validation architecture section.

Test approach (manual plan):
- Vitest unit tests for each new module: retrieval index, weather service, feasibility validator
- Integration test: end-to-end plan generation with grounded data for one destination
- Test coverage target: all four feasibility rules have at least one passing and one failing case

## Sources

### Primary (HIGH confidence)
- Open-Meteo API docs (https://open-meteo.com/en/docs) -- weather API parameters, WMO codes, rate limits
- MCP Tools spec (https://modelcontextprotocol.io/docs/concepts/tools) -- tool calling protocol reference (used for architecture understanding, not direct implementation)
- Existing codebase: `build-plan-draft.ts`, `schemas.ts`, `destinations.ts`, `route.ts` -- verified integration points

### Secondary (MEDIUM confidence)
- WMO weather interpretation codes from Open-Meteo docs -- used to define `isRainyDay()` logic
- Node.js native fetch -- verified available in Node 22+ (current runtime is v25.6.1)

### Tertiary (LOW confidence)
- Open-Meteo rate limits -- documentation states no explicit limits for non-commercial use, but no SLA guarantee. Recommend graceful degradation.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- Open-Meteo is well-documented, no new packages needed, native fetch confirmed working
- Architecture: HIGH -- follows established codebase patterns (Zod schemas, pure functions, module-per-feature)
- Pitfalls: MEDIUM -- curated data quality is the main risk; weather API reliability is low confidence without production testing
- Curated data content: LOW -- data authoring quality depends on domain knowledge, not technical research

**Research date:** 2026-04-01
**Valid until:** 2026-05-01 (30 days -- Open-Meteo API is stable, curated data approach is design-level)
