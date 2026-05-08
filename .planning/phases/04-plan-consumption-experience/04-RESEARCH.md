# Phase 4: Plan Consumption Experience - Research

**Researched:** 2026-04-17
**Domain:** UI reskin (Airbnb design system), interactive maps, plan persistence, shareable links
**Confidence:** HIGH

## Summary

Phase 4 transforms the current plain itinerary view into a polished, map-aware, shareable plan consumption experience. The work spans three distinct technical domains: (1) a full DESIGN.md Airbnb-inspired reskin of all existing planner components plus new timeline layout, (2) Leaflet/OpenStreetMap map integration with scroll-synced numbered pins, and (3) PostgreSQL-backed plan persistence with shareable short slugs via Prisma.

The existing codebase provides strong foundations: Zod schemas already have an optional `coordinates` field on POIs, 7 planner components follow consistent patterns, and the in-memory plan-store has a clean interface to replace. The primary technical risks are react-leaflet SSR incompatibility with Next.js (well-understood, solved with dynamic import) and Prisma/PostgreSQL setup requiring Docker Compose for local dev (Docker is available on the machine).

**Primary recommendation:** Split work into two plans -- Plan 04-01 handles map integration, coordinate data, timeline layout, and DESIGN.md reskin; Plan 04-02 handles Prisma setup, plan persistence, share flow, and read-only view.

<user_constraints>

## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-30:** Timeline with connectors layout -- vertical timeline with time markers and connecting lines between Morning/Afternoon/Evening blocks
- **D-31:** Full DESIGN.md reskin -- apply Airbnb-inspired design system to ALL plan view components
- **D-32:** Sticky day navigation pills -- horizontal pill bar pinned to top of plan view
- **D-33:** Inline compact info density -- feasibility warnings as small amber badges, cost as subtle right-aligned text
- **D-34:** Side panel map -- split view on desktop (60/40), collapsible mini-map on mobile
- **D-35:** Leaflet + OpenStreetMap -- react-leaflet wrapper, no API key needed
- **D-36:** Curated coordinates in destination data -- add lat/lng to POI/restaurant/hotel entries, no runtime geocoding
- **D-37:** Numbered pins only -- sequential numbered markers per day, no route lines
- **D-38:** PostgreSQL + Prisma -- Prisma schema for plans table, store full plan JSON with shareable slug/ID
- **D-39:** Short random slug for share URLs -- /plan/abc123 pattern, read-only view from DB, no auth
- **D-40:** No expiry in v1 -- shared plans persist indefinitely

### Claude's Discretion
- Exact Prisma schema design (column types, indexes, slug generation strategy)
- react-leaflet component architecture and map tile provider URL
- Mobile breakpoint for map collapse behavior
- Timeline connector styling details (line thickness, dot size, spacing)
- Share button placement and copy-to-clipboard UX

### Deferred Ideas (OUT OF SCOPE)
None -- discussion stayed within phase scope.

</user_constraints>

<phase_requirements>

## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| DELV-02 | User can access map-linked context for itinerary places (destination awareness) | react-leaflet + OpenStreetMap integration with curated coordinates per POI/restaurant/hotel; numbered pins synced with timeline scroll; D-34 through D-37 cover implementation |

</phase_requirements>

## Project Constraints (from CLAUDE.md)

- **Stack:** Next.js (currently 16.2.2 installed), PostgreSQL 16.x, Prisma 6.x, Zod 3.x, Tailwind CSS v4
- **Modular monolith:** Keep everything in single Next.js deployable unit
- **No client-side direct calls to paid providers:** Map tiles via OSM are free, no API key leakage risk
- **Strict JSON schema output with validation:** Continue Zod-first pattern for plan persistence schema
- **Directional estimates in v1:** No real-time pricing claims
- **Design system:** DESIGN.md is active requirement per PROJECT.md (D-31 mandates full reskin)

## Standard Stack

### Core (Phase 4 additions)

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| react-leaflet | 5.0.0 | React wrapper for Leaflet maps | De facto React map library for OpenStreetMap; MIT license; well-established |
| leaflet | 1.9.4 | Map rendering engine | Industry standard OSM renderer; BSD-2-Clause; D-35 locked decision |
| @types/leaflet | 1.9.21 | TypeScript definitions for Leaflet | Required for TypeScript project |
| prisma | 6.19.3 | DB migration and schema management CLI | D-38 locked decision; CLAUDE.md specifies 6.x |
| @prisma/client | 6.19.3 | Type-safe PostgreSQL client | Prisma ORM runtime; singleton pattern for Next.js |
| nanoid | 3.3.11 | Short slug generation for share URLs | Lightweight, URL-safe, collision-resistant; nanoid 3.x for CJS compatibility |

### Already Installed (used by Phase 4)

| Library | Version | Purpose |
|---------|---------|---------|
| next | 16.2.2 | Framework (dynamic import for SSR-incompatible Leaflet) |
| zod | 3.25.76 | Schema validation (extend for coordinates, plan persistence) |
| tailwindcss | 4.2.2 | Styling (map to DESIGN.md tokens) |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| nanoid | crypto.randomUUID() | UUID is 36 chars vs nanoid ~8 chars; short slugs are more shareable (D-39) |
| nanoid | cuid2 | cuid2 is 24 chars; nanoid at custom length (8-10) produces shorter URLs |
| Prisma JSON column | Normalized tables | JSON column is simpler for v1 read-heavy pattern; normalization deferred |

**Installation:**
```bash
pnpm add react-leaflet leaflet @prisma/client nanoid@3
pnpm add -D prisma @types/leaflet
```

## Architecture Patterns

### Recommended Project Structure (Phase 4 additions)

```
prisma/
  schema.prisma              # Plan model with slug, JSON plan data
src/
  app/
    plan/[slug]/page.tsx     # Read-only shared plan view (server component)
  components/planner/
    timeline-day-card.tsx    # Replaces itinerary-day-card.tsx
    timeline-item.tsx        # Single item in timeline
    timeline-connector.tsx   # Vertical line + dot
    day-pill-bar.tsx         # Sticky day navigation
    itinerary-map.tsx        # Leaflet map wrapper (dynamic import)
    map-pin.tsx              # Numbered circle marker
    share-button.tsx         # Share CTA
    share-modal.tsx          # Modal with URL + copy
  lib/
    db/prisma.ts             # Prisma singleton client
    planner/
      generation/plan-store.ts  # Replace Map-based with Prisma-backed
```

### Pattern 1: react-leaflet with Next.js Dynamic Import

**What:** Leaflet requires `window` and `document` which don't exist during SSR. Must use `next/dynamic` with `ssr: false`.

**When to use:** Any component that imports from `react-leaflet` or `leaflet`.

**Example:**
```typescript
// src/components/planner/itinerary-map.tsx
"use client";
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";

// Custom numbered pin factory
function createNumberedIcon(num: number, active: boolean): L.DivIcon {
  return L.divIcon({
    className: "custom-pin",
    html: `<div style="
      width:32px;height:32px;border-radius:50%;
      background:${active ? "#ff385c" : "#222222"};
      color:#fff;display:flex;align-items:center;
      justify-content:center;font-weight:600;font-size:14px;
    ">${num}</div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
}

// In the parent layout file:
import dynamic from "next/dynamic";
const ItineraryMap = dynamic(
  () => import("@/components/planner/itinerary-map"),
  { ssr: false, loading: () => <div className="animate-pulse bg-gray-100 rounded-[20px] h-full" /> }
);
```

### Pattern 2: Prisma Singleton for Next.js

**What:** Prevent connection pool exhaustion during Next.js hot reload.

**Example:**
```typescript
// src/lib/db/prisma.ts
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query"] : [],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
```

### Pattern 3: Plan Persistence Schema

**What:** Store full plan JSON in PostgreSQL with a shareable slug.

**Example:**
```prisma
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Plan {
  id             String   @id @default(cuid())
  slug           String   @unique
  destination_id String
  plan_data      Json     // Full PlanResponse JSON
  created_at     DateTime @default(now())

  @@index([slug])
  @@index([destination_id])
}
```

**Slug generation:**
```typescript
import { nanoid } from "nanoid";
const slug = nanoid(8); // e.g., "V1StGXR8"
```

### Pattern 4: IntersectionObserver for Day-Timeline Sync

**What:** Track which day card is visible to update the active pill and map pins.

**Example:**
```typescript
// Inside the plan view, observe each day section
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const dayNumber = Number(entry.target.getAttribute("data-day"));
          setActiveDay(dayNumber);
        }
      }
    },
    { rootMargin: "-48px 0px -60% 0px", threshold: 0 }
  );
  dayRefs.current.forEach((el) => el && observer.observe(el));
  return () => observer.disconnect();
}, []);
```

### Pattern 5: Coordinate Extension for Destination Data

**What:** Add lat/lng to POI, restaurant, and hotel schemas for map rendering (D-36).

**Current state:** `poiSchema` already has optional `coordinates: { lat, lng }`. Restaurants and hotels do NOT have coordinates yet.

**Action required:**
1. Add optional `coordinates` to `restaurantSchema` and `hotelSchema` in `src/lib/retrieval/types.ts`
2. Curate lat/lng values for all entries across 20 destination files
3. Extend `itineraryItemSchema` in contracts/schemas.ts with optional coordinates for map rendering

### Anti-Patterns to Avoid
- **Importing leaflet at module level in SSR context:** Always use dynamic import with `ssr: false`
- **Creating PrismaClient per request:** Use singleton pattern; each instance opens its own connection pool
- **Storing plan data in normalized tables prematurely:** JSON column is correct for v1 read-heavy, write-once pattern
- **Runtime geocoding API calls:** D-36 explicitly prohibits this; use curated coordinates only
- **Using default Leaflet markers:** They fail to load in Next.js bundled output; use DivIcon with inline styles

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Map rendering | Canvas-based custom map | react-leaflet + Leaflet + OSM tiles | Tile loading, zoom, pan, projection math are complex; D-35 |
| URL-safe short IDs | Math.random hex strings | nanoid | Collision resistance, URL-safety, configurable length |
| DB migrations | Raw SQL migration scripts | Prisma Migrate | Schema drift, rollback safety, type generation |
| Clipboard API | Manual execCommand | navigator.clipboard.writeText() | Modern API, cleaner error handling, permission model |
| Scroll observation | Manual scroll event + getBoundingClientRect | IntersectionObserver | Performance (no layout thrashing), cleaner lifecycle |

## Common Pitfalls

### Pitfall 1: Leaflet CSS Not Loading
**What goes wrong:** Map tiles render but controls/markers are mispositioned or invisible.
**Why it happens:** Leaflet CSS must be explicitly imported; it's not bundled automatically.
**How to avoid:** Import `"leaflet/dist/leaflet.css"` at the top of the map client component.
**Warning signs:** Map container shows tiles but markers float or overlap incorrectly.

### Pitfall 2: Leaflet SSR Window Error
**What goes wrong:** `ReferenceError: window is not defined` at build time or server render.
**Why it happens:** Leaflet accesses `window` and `document` on import.
**How to avoid:** Use `next/dynamic` with `{ ssr: false }` for any component importing leaflet or react-leaflet.
**Warning signs:** Build failure or server-side render crash.

### Pitfall 3: Prisma Client Connection Exhaustion in Dev
**What goes wrong:** "Too many connections" error after several hot reloads.
**Why it happens:** Each hot reload creates a new PrismaClient with its own pool.
**How to avoid:** Use the globalThis singleton pattern (Pattern 2 above).
**Warning signs:** PostgreSQL logs showing connection count climbing, eventual connection refused.

### Pitfall 4: Map Container Requires Explicit Dimensions
**What goes wrong:** Map renders as 0px height, invisible.
**Why it happens:** Leaflet MapContainer needs explicit width/height; it doesn't auto-size.
**How to avoid:** Set CSS height on the container (e.g., `h-full` with parent having defined height, or explicit pixel height).
**Warning signs:** Component mounts without errors but nothing visible.

### Pitfall 5: Stale Coordinates After Schema Extension
**What goes wrong:** Map shows no pins because existing destination data lacks coordinates.
**Why it happens:** Schema makes coordinates optional, but map component doesn't handle missing coords gracefully.
**How to avoid:** Filter items without coordinates before rendering pins. Show "Location data unavailable" empty state per UI-SPEC copywriting contract.
**Warning signs:** Empty map with no markers despite having itinerary items.

### Pitfall 6: nanoid ESM/CJS Compatibility
**What goes wrong:** `require is not defined` or ESM import errors with nanoid 5.x.
**Why it happens:** nanoid 5.x is ESM-only. The project uses `"type": "module"` but server-side Next.js contexts can have CJS interop issues.
**How to avoid:** Use nanoid@3 (supports both CJS and ESM) or ensure nanoid@5 is only used in ESM contexts.
**Warning signs:** Module resolution errors at build or runtime.

## Code Examples

### Share API Route
```typescript
// src/app/api/planner/share/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { nanoid } from "nanoid";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { plan_id } = body;

  // Check if plan already has a slug
  const existing = await prisma.plan.findFirst({
    where: { id: plan_id },
    select: { slug: true },
  });

  if (existing) {
    return NextResponse.json({ slug: existing.slug });
  }

  // Generate slug and store
  const slug = nanoid(8);
  const plan = await prisma.plan.create({
    data: {
      slug,
      destination_id: body.destination_id,
      plan_data: body.plan_data,
    },
  });

  return NextResponse.json({ slug: plan.slug });
}
```

### Read-Only Plan Page (Server Component)
```typescript
// src/app/plan/[slug]/page.tsx
import { prisma } from "@/lib/db/prisma";
import { notFound } from "next/navigation";

export default async function SharedPlanPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const plan = await prisma.plan.findUnique({
    where: { slug },
  });

  if (!plan) notFound();

  // Render read-only timeline + map (no input panel, no regenerate)
  return <ReadOnlyPlanView planData={plan.plan_data} />;
}
```

### Docker Compose for Local PostgreSQL
```yaml
# docker-compose.yml
services:
  postgres:
    image: postgres:16
    environment:
      POSTGRES_USER: travel
      POSTGRES_PASSWORD: travel
      POSTGRES_DB: travel_planner
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

volumes:
  pgdata:
```

### OpenStreetMap Tile URL
```typescript
const OSM_TILE_URL = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
const OSM_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| react-leaflet v3 | react-leaflet v5 (hooks-based) | 2024 | useMap, useMapEvents hooks replace class components |
| Prisma 5 | Prisma 6 | Late 2024 | Improved query engine, better Next.js integration |
| next/dynamic (pages router) | next/dynamic (app router) | Next.js 13+ | Same API, works in app router client components |
| nanoid 3 (dual CJS/ESM) | nanoid 5 (ESM-only) | 2023 | Use nanoid@3 if CJS interop needed |

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Docker | PostgreSQL local dev | Yes | 29.1.3 | -- |
| PostgreSQL | Plan persistence (D-38) | No (not running) | -- | Docker Compose to start |
| Node.js | Runtime | Yes | 25.6.1 | -- |
| pnpm | Package management | Check at plan time | -- | npm as fallback |

**Missing dependencies with no fallback:**
- PostgreSQL must be running for share/persistence features. Docker Compose setup is a Wave 0 task.

**Missing dependencies with fallback:**
- None. All other dependencies are npm packages installable directly.

## Open Questions

1. **Font loading for Airbnb Cereal VF**
   - What we know: DESIGN.md specifies Cereal VF as primary font. This is Airbnb's proprietary font.
   - What's unclear: Whether the project has a license/source for Cereal VF, or should use a similar open alternative (e.g., Inter, Plus Jakarta Sans, or Nunito Sans).
   - Recommendation: Check if font files exist in the project. If not, use the system font fallback chain from DESIGN.md (`Circular, -apple-system, system-ui, Roboto, Helvetica Neue`) and document the font gap.

2. **Coordinate data volume for 20 destinations**
   - What we know: 20 destination files need lat/lng for POIs (5+ each), restaurants (3+ each), hotels (2+ each). Minimum ~200 coordinate pairs to curate.
   - What's unclear: How to efficiently populate accurate coordinates for all entries.
   - Recommendation: Use well-known coordinates for named locations. POIs already have optional coordinates in schema. Populate in batches per destination file.

3. **Plan data migration from in-memory to Prisma**
   - What we know: Current plan-store.ts uses a Map. Plans are lost on server restart. Session storage has browser-side backup.
   - What's unclear: Whether existing browser-session plans need migration path.
   - Recommendation: No migration needed. New plans go to Prisma; existing session-stored plans continue working client-side until regenerated.

## Sources

### Primary (HIGH confidence)
- Project codebase: `src/lib/retrieval/types.ts` (coordinates already optional on POI schema)
- Project codebase: `src/lib/planner/generation/plan-store.ts` (current in-memory store to replace)
- Project codebase: `package.json` (Next.js 16.2.2, Zod 3.25.76, Tailwind 4.2.2)
- npm registry: react-leaflet 5.0.0, leaflet 1.9.4, prisma 6.19.3, nanoid 3.3.11 (verified via `npm view`)

### Secondary (MEDIUM confidence)
- [React Leaflet on Next.js 15 (App Router)](https://xxlsteve.net/blog/react-leaflet-on-next-15/) - dynamic import pattern verified
- [Prisma + Next.js Official Guide](https://www.prisma.io/docs/ai/prompts/nextjs) - singleton pattern
- [Next.js + Prisma Complete Guide](https://eastondev.com/blog/en/posts/dev/20251220-nextjs-prisma-complete-guide/) - connection management

### Tertiary (LOW confidence)
- None. All findings verified against codebase or official sources.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- all libraries verified against npm registry, versions confirmed
- Architecture: HIGH -- patterns verified against official docs and existing codebase
- Pitfalls: HIGH -- well-documented issues with established solutions
- Coordinate data: MEDIUM -- volume of curated data is known, accuracy of coordinates requires manual verification

**Research date:** 2026-04-17
**Valid until:** 2026-05-17 (stable domain, no fast-moving concerns)
