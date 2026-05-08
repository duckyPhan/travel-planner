# Phase 4: Plan Consumption Experience - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-04-17
**Phase:** 04-plan-consumption-experience
**Areas discussed:** Itinerary readability, Map integration, Plan persistence

---

## Itinerary Readability

### Day Flow Visualization

| Option | Description | Selected |
|--------|-------------|----------|
| Timeline with connectors | Vertical timeline with time markers and connecting lines between Morning/Afternoon/Evening blocks | ✓ |
| Stacked sections | Keep current Morning/Afternoon/Evening headers with improved card styling per DESIGN.md | |
| Horizontal scroll cards | Each day is a horizontal card in a scroll strip, swipeable on mobile | |

**User's choice:** Timeline with connectors
**Notes:** None

### Design System Scope

| Option | Description | Selected |
|--------|-------------|----------|
| Full reskin | Apply DESIGN.md to ALL plan view components — cards, typography, colors, shadows, badges | ✓ |
| New components only | Only new Phase 4 components use DESIGN.md, existing cards keep current styling | |
| You decide | Claude decides the right balance | |

**User's choice:** Full reskin
**Notes:** None

### Day Navigation

| Option | Description | Selected |
|--------|-------------|----------|
| Sticky day pills | Horizontal pill bar pinned to top, tap Day 1/2/3 to jump, Rausch Red underline on active | ✓ |
| No day nav | Users scroll through the full plan vertically | |
| You decide | Claude picks based on itinerary length and implementation complexity | |

**User's choice:** Sticky day pills
**Notes:** None

### Info Density

| Option | Description | Selected |
|--------|-------------|----------|
| Inline compact | Warnings as small amber badges, cost as subtle right-aligned text | ✓ |
| Expanded inline | Warnings and cost ranges shown directly under each item | |
| You decide | Claude balances density based on DESIGN.md principles | |

**User's choice:** Inline compact
**Notes:** None

---

## Map Integration

### Map Layout

| Option | Description | Selected |
|--------|-------------|----------|
| Side panel map | Split view: timeline left, interactive map right. Mobile: collapsible mini-map | ✓ |
| Embedded per-day maps | Small static map inside each day card | |
| Click-to-open overlay | Map opens as full-screen overlay on tap | |

**User's choice:** Side panel map
**Notes:** None

### Map Provider

| Option | Description | Selected |
|--------|-------------|----------|
| Leaflet + OpenStreetMap | Free, open-source, no API key. react-leaflet wrapper | ✓ |
| Mapbox GL JS | Beautiful vector maps, free tier, requires API key | |
| Google Maps | Most familiar, requires billing account, heaviest bundle | |
| You decide | Claude picks based on bundle size, cost, v1 needs | |

**User's choice:** Leaflet + OpenStreetMap
**Notes:** None

### Coordinate Source

| Option | Description | Selected |
|--------|-------------|----------|
| Curated in destination data | Add lat/lng to existing 20 destination data files. No runtime API calls | ✓ |
| Geocode at generation time | Use geocoding API at plan generation time | |
| You decide | Claude picks approach | |

**User's choice:** Curated in destination data
**Notes:** None

### Route Visualization

| Option | Description | Selected |
|--------|-------------|----------|
| Numbered pins only | Sequential numbered markers per day, no route lines | ✓ |
| Pins with dashed route lines | Numbered pins connected by dashed lines | |
| You decide | Claude decides based on visual clarity | |

**User's choice:** Numbered pins only
**Notes:** None

---

## Plan Persistence

### Storage Approach

| Option | Description | Selected |
|--------|-------------|----------|
| PostgreSQL + Prisma | Planned tech stack, Prisma schema for plans table | ✓ |
| File-based JSON storage | Write plan JSON to server files | |
| You decide | Claude picks simplest approach | |

**User's choice:** PostgreSQL + Prisma
**Notes:** None

### Share URL Format

| Option | Description | Selected |
|--------|-------------|----------|
| Short random slug | /plan/abc123, read-only view from DB, no auth to view | ✓ |
| Hash-based URL | Content encoded in URL, no DB lookup needed | |
| You decide | Claude picks | |

**User's choice:** Short random slug
**Notes:** None

### Plan Expiration

| Option | Description | Selected |
|--------|-------------|----------|
| No expiry in v1 | Shared plans persist indefinitely | ✓ |
| 30-day expiry | Auto-delete after 30 days | |
| You decide | Claude decides | |

**User's choice:** No expiry in v1
**Notes:** None

---

## Claude's Discretion

- Prisma schema design (column types, indexes, slug generation)
- react-leaflet component architecture and tile provider URL
- Mobile breakpoint for map collapse
- Timeline connector styling details
- Share button placement and copy-to-clipboard UX

## Deferred Ideas

None — discussion stayed within phase scope.
