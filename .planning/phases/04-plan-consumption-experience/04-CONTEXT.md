# Phase 4: Plan Consumption Experience - Context

**Gathered:** 2026-04-17
**Status:** Ready for planning

<domain>
## Phase Boundary

Make generated itineraries easy to read, map-aware, and shareable — so users can actually use them for real trip planning. Deliver DELV-02 (map-linked context for itinerary places) and fulfill success criteria: map-linked location context, quick day flow review, shareable read-only plan link, and end-to-end UX quality.

NOT in scope: booking flows (v2), multi-option plan comparison (v2), real-time pricing (v2), user accounts/authentication.

</domain>

<decisions>
## Implementation Decisions

### Itinerary Readability
- **D-30:** Timeline with connectors layout — vertical timeline with time markers and connecting lines between Morning/Afternoon/Evening blocks. Shows flow and pacing visually within each day card.
- **D-31:** Full DESIGN.md reskin — apply Airbnb-inspired design system to ALL plan view components (cards, typography, colors, shadows, badges), not just new Phase 4 components. Existing components get the Airbnb treatment.
- **D-32:** Sticky day navigation pills — horizontal pill bar pinned to top of plan view, tap Day 1/2/3 to jump. Active day highlighted with Rausch Red underline. Scrollable when >4 days.
- **D-33:** Inline compact info density — feasibility warnings as small amber badges on affected items, cost as subtle right-aligned text. Keeps timeline clean, info accessible on hover/tap.

### Map Integration
- **D-34:** Side panel map — split view on desktop: itinerary timeline on left, interactive map on right showing pins for current day's locations. Map highlights pins as user scrolls through items. Mobile: map collapses to a tappable mini-map above the timeline.
- **D-35:** Leaflet + OpenStreetMap — free, open-source map provider. No API key needed for tiles. Use react-leaflet wrapper.
- **D-36:** Curated coordinates in destination data — add lat/lng to existing POI/restaurant/hotel entries in the 20 destination data files. No runtime geocoding API calls.
- **D-37:** Numbered pins only — sequential numbered markers (1, 2, 3...) per day showing order. No route lines between stops. Clicking a pin highlights the corresponding timeline item.

### Plan Persistence
- **D-38:** PostgreSQL + Prisma — use the planned tech stack for plan storage. Prisma schema for plans table, store full plan JSON with a shareable slug/ID. Replaces current in-memory plan-store.ts.
- **D-39:** Short random slug for share URLs — generate a short unique ID (e.g., /plan/abc123) when user clicks Share. Read-only view loads from DB. No auth required to view.
- **D-40:** No expiry in v1 — shared plans persist indefinitely. Cleanup/retention policy deferred to later.

### Claude's Discretion
- Exact Prisma schema design (column types, indexes, slug generation strategy).
- react-leaflet component architecture and map tile provider URL.
- Mobile breakpoint for map collapse behavior.
- Timeline connector styling details (line thickness, dot size, spacing).
- Share button placement and copy-to-clipboard UX.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Design System
- `DESIGN.md` — Airbnb-inspired design system: color palette, typography (Cereal VF), component stylings, shadow system, border-radius rules. ALL Phase 4 UI must follow this.

### Product Scope and Constraints
- `.planning/PROJECT.md` — product vision, v1 boundaries, DESIGN.md active requirement
- `.planning/REQUIREMENTS.md` — DELV-02 (map-linked context), traceability matrix

### Phase Scope and Success Conditions
- `.planning/ROADMAP.md` — Phase 4 goal, success criteria, plan breakdown (04-01, 04-02)

### Prior Phase Context
- `.planning/phases/01-planner-foundation/01-CONTEXT.md` — D-05 (day blocks), D-06 (itinerary-first), D-07 (medium detail), D-08 (bilingual), D-14 (guest mode), D-15 (local session save), D-16 (input panel + regenerate same screen), D-17 (share-link deferred to later — now due)
- `.planning/phases/02-feasibility-and-grounding/02-CONTEXT.md` — D-04 (soft warnings only), D-06 (warnings inline), D-07 (named places + district context)
- `.planning/phases/03-cost-and-transparency-layer/03-CONTEXT.md` — D-25 (full cost breakdown), D-26 (color-coded confidence badges), D-28 (inline + summary cost display)

### Existing Implementation
- `src/components/planner/itinerary-view.tsx` — current plan view (reskin target)
- `src/components/planner/itinerary-day-card.tsx` — current day card with Morning/Afternoon/Evening blocks (refactor to timeline)
- `src/components/planner/confidence-badge.tsx` — existing confidence badge (reskin to DESIGN.md)
- `src/components/planner/day-cost-row.tsx` — existing per-day cost row (integrate into timeline)
- `src/components/planner/cost-summary-section.tsx` — existing cost summary (reskin)
- `src/components/planner/planner-input-panel.tsx` — input panel (reskin)
- `src/components/planner/regenerate-controls.tsx` — regenerate buttons (reskin)
- `src/lib/planner/generation/plan-store.ts` — current in-memory plan store (replace with Prisma)
- `src/lib/retrieval/destinations/` — 20 destination data files (extend with lat/lng coordinates)

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- **7 planner components** — all get reskinned to DESIGN.md. Timeline replaces the current stacked block layout in itinerary-day-card.tsx.
- **ConfidenceBadge** — already supports high/medium/low variants. Reskin colors to DESIGN.md palette.
- **BilingualText pattern** — used throughout for Vietnamese + English. Reuse for all new UI text.
- **Zod schemas** — plan response schema already structured. Extend with coordinates and share metadata.
- **20 destination data files** — extend with lat/lng per POI/restaurant/hotel for map pins.

### Established Patterns
- **Generation pipeline**: request → retrieval → weather → generation → validation → cost → response. Plan persistence inserts after response.
- **Component structure**: all components in `src/components/planner/`, "use client" pattern, PlanResponse as prop.
- **Tailwind CSS** — currently generic classes. Phase 4 maps these to DESIGN.md tokens.

### Integration Points
- `src/app/api/planner/plan/route.ts` — add plan persistence after generation
- `src/app/page.tsx` — add share route and read-only view
- `src/lib/planner/generation/plan-store.ts` — replace with Prisma-backed store
- New: `src/app/plan/[slug]/page.tsx` — shared plan read-only route
- New: `src/components/planner/itinerary-map.tsx` — Leaflet map component
- New: `prisma/schema.prisma` — plan storage schema

</code_context>

<specifics>
## Specific Ideas

- Timeline with connectors creates a travel-magazine feel that matches Airbnb's warm, inviting design language.
- Sticky day pills mirror Airbnb's category pill bar pattern — familiar and functional.
- Side panel map on desktop, collapsible mini-map on mobile — responsive without separate layouts.
- Numbered pins without route lines keeps the map clean and scannable.
- Full DESIGN.md reskin ensures visual consistency across old and new components.

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 04-plan-consumption-experience*
*Context gathered: 2026-04-17*
