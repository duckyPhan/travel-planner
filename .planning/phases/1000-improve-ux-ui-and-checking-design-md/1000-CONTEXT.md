# Phase 1000: Improve UX/UI and checking design.md - Context

**Gathered:** 2026-04-29
**Status:** Ready for planning

<domain>
## Phase Boundary

Audit all existing UI against DESIGN.md and close the compliance gaps: typography/font loading, color tokens, component styling, global layout, and responsive behavior across both the main planner page and the read-only share page. Phase delivers a visually consistent, DESIGN.md-compliant UI.

NOT in scope: new features, booking flows, additional pages, or backend changes.

</domain>

<decisions>
## Implementation Decisions

### Typography / Font Loading
- **D-50:** Self-host Airbnb Cereal VF — user will drop `.woff2` files into `public/fonts/` before plan execution. Plan assumes files exist at weights 400, 500, 600, 700. Wire up `@font-face` declarations in `globals.css` pointing to these files.

### Global Layout
- **D-51:** Fix background color — change `layout.tsx` from `bg-gray-50` to pure white `#ffffff` per DESIGN.md §1 (pure white canvas).
- **D-52:** Add minimal sticky white header — app name/logo left-aligned in Rausch Red (`#ff385c`), no nav links in v1. Consistent with DESIGN.md §4 Navigation pattern without over-engineering.

### Input Panel Reskin
- **D-53:** Full card reskin of the planner input panel — wrap form in white card with three-layer shadow (`rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px`) and 20px border-radius. Apply DESIGN.md input focus ring (#ff385c, 2px), CTA button in `#222222` near-black with white text and 8px radius per spec.

### Confidence Badges
- **D-54:** Keep semantic colors (green = high, amber = medium, red = low) — DESIGN.md does not prescribe confidence badge colors and semantic coloring communicates meaning clearly. Fix only the structural compliance: border-radius 14px and font-weight 600 per DESIGN.md §4 badge spec.

### Audit Scope
- **D-55:** Full scope — all four areas must be audited and fixed:
  1. Main planner page (`src/app/page.tsx` + all planner components)
  2. Read-only share page (`src/app/plan/[slug]/`)
  3. Global layout/CSS (`layout.tsx`, `globals.css`, CSS variable tokens)
  4. DESIGN.md update if any decisions here deviate from or clarify the spec

### Claude's Discretion
- Exact `@font-face` descriptor format (font-display strategy, unicode-range).
- Header component file location and internal structure.
- Order of audit tasks within a plan (e.g., global CSS first, then components).
- Whether to introduce CSS custom properties (`--palette-*`) in `globals.css` for DESIGN.md tokens vs continuing with inline values.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Design System
- `DESIGN.md` — Airbnb-inspired design system: color palette, typography (Cereal VF), component stylings, shadow system, border-radius rules. ALL Phase 1000 UI work must follow this.

### Product Scope and Constraints
- `.planning/PROJECT.md` — product vision, v1 boundaries, DESIGN.md as Active requirement
- `.planning/REQUIREMENTS.md` — active requirement: "All UI components must follow the design system defined in DESIGN.md"

### Prior Phase Context
- `.planning/phases/04-plan-consumption-experience/04-CONTEXT.md` — D-31 (full DESIGN.md reskin mandate), D-32 (sticky day pills), D-33 (inline density), D-34 (side-panel map), D-35 (Leaflet)

### Existing Implementation Files to Audit
- `src/app/layout.tsx` — global layout (background color, font, header injection point)
- `src/app/globals.css` — font-face declarations, CSS base
- `src/app/page.tsx` — main planner page
- `src/app/plan/[slug]/page.tsx` — read-only share page
- `src/app/plan/[slug]/read-only-itinerary.tsx` — read-only itinerary component
- `src/components/planner/planner-input-panel.tsx` — input form (reskin target)
- `src/components/planner/itinerary-view.tsx` — main plan view
- `src/components/planner/timeline-day-card.tsx` — day cards
- `src/components/planner/day-pill-bar.tsx` — sticky day navigation
- `src/components/planner/confidence-badge.tsx` — badge (radius/weight fix)
- `src/components/planner/cost-summary-section.tsx` — cost section
- `src/components/planner/share-button.tsx` — share CTA
- `src/components/planner/share-modal.tsx` — share modal

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `CARD_SHADOW` constant already defined in `itinerary-view.tsx`, `timeline-day-card.tsx`, and `planner-input-panel.tsx` — these inline the correct three-layer value. Consider centralizing in a shared constants file, or leave as-is (Claude's discretion).
- `ConfidenceBadge` component exists — only needs structural fixes (radius 14px, weight 600), not a rebuild.
- `DayPillBar` component — already uses DESIGN.md colors (#ff385c border-bottom, #f2f2f2 background). Verify radius and font weight compliance only.

### Established Patterns
- Inline style objects used throughout for DESIGN.md values rather than Tailwind classes — maintain this pattern for new work in this phase.
- Bilingual (vi/en) rendering via `navigator.language.startsWith("vi")` — preserve in all touched components.
- `globals.css` is minimal (only `@import "tailwindcss"` and 5 lines) — safe to extend with `@font-face` and CSS variables.

### Integration Points
- `layout.tsx` is the correct place to inject the sticky header and fix background color.
- `globals.css` is where `@font-face` declarations go.
- No shared constants file exists — new one can be created at `src/lib/design-tokens.ts` if needed (Claude's discretion).

</code_context>

<specifics>
## Specific Ideas

- User will self-provide Airbnb Cereal VF `.woff2` files and place them in `public/fonts/` before execution begins.
- Header should be minimal: just the brand name in Rausch Red, no nav in v1. Do not add unused placeholder links.
- Badge colors intentionally kept semantic (green/amber/red) — this is a deliberate product decision, not a DESIGN.md oversight.

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 1000-improve-ux-ui-and-checking-design-md*
*Context gathered: 2026-04-29*
