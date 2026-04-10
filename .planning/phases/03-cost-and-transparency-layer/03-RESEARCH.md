# Phase 3: Cost and Transparency Layer - Research

**Researched:** 2026-04-10
**Domain:** Cost estimation engine, Zod schema extension, bilingual React UI components
**Confidence:** HIGH

---

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

- **D-22:** Dual estimation — curated estimate tables + AI-generated estimates, blended via average with confidence based on how closely the two sources agree.
- **D-23:** AI estimate is primary signal; curated data is validation baseline. When sources agree (within 20%), show high-confidence blended result. When sources disagree (over 20%), widen the range and lower confidence.
- **D-24:** Curated estimate tables are per-destination cost ranges for: accommodation (per budget tier), food (per meal block), activities, local transport. Extend existing destination data files.
- **D-25:** Full transparency breakdown: per-item rough cost signals (extended from existing `rough_cost_signal`), per-day totals (sum of items in that day), per-category summary (food total, stay total, activities total, transport total), grand total for the entire trip.
- **D-26:** Color-coded confidence badges attached to cost ranges: High confidence (AI and curated agree within ~20%), Medium confidence (AI and curated disagree but both within plausible range), Low confidence (sources disagree significantly or one source unavailable).
- **D-27:** Confidence is computed deterministically from the reconciliation step.
- **D-28:** Both display modes — Inline per-item extended `rough_cost_signal` on each itinerary item, and Summary section dedicated cost summary near end of plan showing category breakdown + grand total.
- **D-29:** Blended average approach — final cost = (curated_midpoint + ai_midpoint) / 2. Confidence badge color based on agreement delta: ≤20% difference → high confidence (green); 20-50% difference → medium confidence (amber); >50% difference → low confidence (red).

### Claude's Discretion

- Exact numeric ranges in curated data (researcher should validate against Vietnam tourism data).
- Exact UI component names and styling for confidence badges.
- Internal reconciliation function API shape.
- How the AI prompt is structured to elicit cost estimates.

### Deferred Ideas (OUT OF SCOPE)

- Real-time market-accurate pricing — explicitly v2 scope (COST-01/v1 is directional only).
- Multi-option cost comparison (cheap/balanced/premium) — v2 scope (EXPR-01).
- Historical cost trends — not planned for v1.
</user_constraints>

---

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| COST-01 | User receives estimated total trip cost and per-day directional cost breakdown | Dual-source reconciliation engine (curated tables + AI estimate), per-item numeric range extension, per-day totals, per-category summary, grand total — all documented below |
| COST-02 | Cost output clearly indicates it is an estimate (not real-time final market pricing) | TransparencyNoticePanel extending existing amber estimate_notice panel; ConfidenceBadge on every range; cost assumptions list; bilingual copy contract from UI-SPEC |
</phase_requirements>

---

## Summary

Phase 3 adds a deterministic cost estimation layer onto the existing generation pipeline. The current codebase already has `rough_cost_signal` (bilingual text like "low"/"thấp") on every itinerary item, POI, restaurant, hotel, and transport route. Phase 3 extends these to carry numeric VND ranges and computes per-day and trip-level totals via a pure reconciliation function. No new external service is required.

The AI estimate is elicited through a structured OpenAI function call / structured output step inserted between the existing generation step (Step 3) and the validation step (Step 4) in `route.ts`. The curated baseline comes from extending destination data files with per-category cost range tables. The reconciliation function is pure TypeScript — no side effects — and produces a `CostBreakdown` object that is merged into the plan response via a new Zod-validated field.

The UI is entirely Tailwind v4 utility compositions as mandated by the approved UI-SPEC. No external component libraries are used. All cost elements are read-only display — no interactive state needed. The `ConfidenceBadge` component, `DayCostRow`, `CostSummarySection`, and extended `TransparencyNoticePanel` are new components slotted into the existing `ItineraryView` layout without restructuring.

**Primary recommendation:** Build the cost engine as a pure function `reconcileCostEstimates(curatedEstimate, aiEstimate)` returning a typed `CostBreakdown`, insert it into the orchestration pipeline, extend the Zod plan response schema with an optional `cost_breakdown` field (optional so the pipeline degrades gracefully on error), then render the UI from that field.

---

## Standard Stack

### Core (already in project)
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Zod | 3.x (3.25.76 installed) | Schema extension for cost breakdown types | Already used for all API contracts; extend existing schemas |
| Next.js | 15.x | Server action / API route for AI cost estimate step | Already the app framework |
| TypeScript | 5.x | Pure reconciliation logic with full type safety | Already enforced project-wide |
| Tailwind CSS | v4 (via @tailwindcss/postcss) | All new UI components — utility classes only | Already the only styling approach per UI-SPEC |

### No New Dependencies Required
This phase introduces zero new npm packages. All tooling (Zod, TypeScript, Tailwind, OpenAI SDK) is already installed. The AI estimate call uses the same OpenAI client already established in the project.

---

## Architecture Patterns

### Recommended Project Structure (new files only)

```
src/lib/planner/
├── cost/
│   ├── types.ts               # CostBreakdown, CostItem, CostCategory, ConfidenceLevel types + Zod schemas
│   ├── reconcile.ts           # Pure reconcileCostEstimates(curated, ai) → CostBreakdown
│   ├── curated-lookup.ts      # getCuratedEstimate(destinationId, budgetTier, tripDays) → CuratedCostEstimate
│   └── __tests__/
│       ├── reconcile.test.ts  # Unit tests for reconciliation math (deterministic, fully testable)
│       └── curated-lookup.test.ts
src/lib/retrieval/destinations/
│   └── *.ts                   # All 20 files extended with cost_estimate_tables field
src/lib/planner/contracts/
│   └── schemas.ts             # Extended: itineraryItemSchema + cost_range, planResponseSchema + cost_breakdown
src/components/planner/
│   ├── confidence-badge.tsx   # New: ConfidenceBadge component
│   ├── day-cost-row.tsx       # New: DayCostRow appended to ItineraryDayCard
│   ├── cost-summary-section.tsx # New: CostSummarySection after day cards
│   ├── itinerary-day-card.tsx # Modified: add DayCostRow + inline cost range
│   └── itinerary-view.tsx     # Modified: add CostSummarySection + extend estimate_notice
```

### Pattern 1: Schema Extension Without Breaking Existing Callers

All new cost fields on `itineraryItemSchema` must be `.optional()` so the schema remains backward-compatible with existing `buildPlanDraft` and test infrastructure.

```typescript
// Source: existing schemas.ts pattern
const costRangeSchema = z.object({
  min_vnd: z.number().int().nonnegative(),
  max_vnd: z.number().int().nonnegative(),
  confidence: z.enum(["high", "medium", "low"]),
}).strict();

// Extend itineraryItemSchema to add optional cost_range
const itineraryItemSchema = z
  .object({
    name: bilingualTextSchema,
    fit_reason: bilingualTextSchema,
    rough_time_signal: bilingualTextSchema,
    rough_cost_signal: bilingualTextSchema,
    cost_range: costRangeSchema.optional(),  // NEW — optional for backward compat
  })
  .strict();
```

The `planResponseSchema` gains an optional top-level `cost_breakdown` field so failures in cost generation never block plan delivery.

### Pattern 2: Orchestration Pipeline Step Insertion

Current pipeline in `route.ts` has 6 steps. Cost estimation inserts as Step 4a between generation and validation:

```
Step 1: Retrieve destination context
Step 2: Fetch weather
Step 3: Build enriched plan draft   ← pure, no AI calls
Step 4: Run cost estimation         ← NEW: AI call + curated lookup + reconcile
Step 5: Run feasibility validation  ← existing (was Step 4)
Step 6: Merge all into response     ← extended to include cost_breakdown
Step 7: Validate final response shape
Step 8: Save plan
```

Cost estimation must be wrapped in try/catch. On failure, set `cost_breakdown: null` and continue — the plan is still valid and deliverable.

### Pattern 3: Pure Reconciliation Function

The reconciliation function is deterministic, has no side effects, and is fully unit-testable:

```typescript
// src/lib/planner/cost/reconcile.ts
export type ConfidenceLevel = "high" | "medium" | "low";

export interface CostRange {
  min_vnd: number;
  max_vnd: number;
}

export interface ReconciledCost extends CostRange {
  confidence: ConfidenceLevel;
  curated_midpoint: number;
  ai_midpoint: number;
  delta_pct: number;
}

export function reconcileRange(
  curated: CostRange,
  ai: CostRange,
): ReconciledCost {
  const curatedMid = (curated.min_vnd + curated.max_vnd) / 2;
  const aiMid = (ai.min_vnd + ai.max_vnd) / 2;
  const larger = Math.max(curatedMid, aiMid);
  const deltaPct = larger === 0 ? 0 : Math.abs(curatedMid - aiMid) / larger;

  const blendedMid = (curatedMid + aiMid) / 2;
  // Widen range when confidence is lower
  const spreadMultiplier = deltaPct > 0.5 ? 1.4 : deltaPct > 0.2 ? 1.2 : 1.0;
  const halfSpread = blendedMid * 0.2 * spreadMultiplier;

  const confidence: ConfidenceLevel =
    deltaPct <= 0.2 ? "high" : deltaPct <= 0.5 ? "medium" : "low";

  return {
    min_vnd: Math.round(blendedMid - halfSpread),
    max_vnd: Math.round(blendedMid + halfSpread),
    confidence,
    curated_midpoint: curatedMid,
    ai_midpoint: aiMid,
    delta_pct: deltaPct,
  };
}
```

### Pattern 4: Curated Estimate Tables in Destination Files

Extend each destination file with a `cost_estimate_tables` block. This is the curated baseline data (Claude's Discretion: exact VND values — researcher-calibrated against Vietnam domestic tourism norms):

```typescript
// Extension to DestinationContext in types.ts
export const costEstimateTablesSchema = z.object({
  accommodation: z.object({
    economy: z.object({ min_vnd: z.number(), max_vnd: z.number() }),
    standard: z.object({ min_vnd: z.number(), max_vnd: z.number() }),
    comfort: z.object({ min_vnd: z.number(), max_vnd: z.number() }),
  }),
  food_per_day: z.object({
    economy: z.object({ min_vnd: z.number(), max_vnd: z.number() }),
    standard: z.object({ min_vnd: z.number(), max_vnd: z.number() }),
    comfort: z.object({ min_vnd: z.number(), max_vnd: z.number() }),
  }),
  activities_per_day: z.object({
    economy: z.object({ min_vnd: z.number(), max_vnd: z.number() }),
    standard: z.object({ min_vnd: z.number(), max_vnd: z.number() }),
    comfort: z.object({ min_vnd: z.number(), max_vnd: z.number() }),
  }),
  local_transport_per_day: z.object({
    economy: z.object({ min_vnd: z.number(), max_vnd: z.number() }),
    standard: z.object({ min_vnd: z.number(), max_vnd: z.number() }),
    comfort: z.object({ min_vnd: z.number(), max_vnd: z.number() }),
  }),
}).strict().optional();
```

`cost_estimate_tables` is optional on `destinationContextSchema` so the 20 existing destination files continue to pass Zod validation before they are updated.

### Pattern 5: AI Cost Estimate via Structured Output

The AI estimate is obtained by calling OpenAI with a structured output schema requesting per-category cost ranges for the specific trip. This step is separate from the main plan generation call. It must respect the configured per-plan cost budget and latency target.

Key design decisions:
- Use a single compact prompt that passes destination, budget tier, trip duration, and number of travellers
- Request output conforming to a JSON schema matching `CuratedCostEstimate` shape
- Apply a short timeout (e.g. 8s) — if exceeded, fall back to curated-only with `low` confidence

### Anti-Patterns to Avoid

- **Blocking plan response on cost failure:** Cost generation must be non-blocking. Wrap in try/catch, return `cost_breakdown: null` on any error. The existing validation step must not reject a plan with `cost_breakdown: null` — it is optional.
- **Adding `.strict()` to the extended `planResponseSchema` without accounting for the new field:** The schema already uses `.strict()` — any new field must be added explicitly or Zod will reject the response. Add `cost_breakdown: costBreakdownSchema.optional().nullable()` before merging.
- **Computing confidence in the UI layer:** Confidence must be computed in the pure `reconcile.ts` function and stored in the response schema. UI components only read it — they never recompute it.
- **Hardcoding cost values in UI components:** All VND figures come from the `cost_breakdown` in the plan response — never hardcoded in render logic.
- **Using `font-semibold` (weight 600):** The UI-SPEC mandates only two weights: `font-normal` (400) for body/badge/label, `font-bold` (700) for headings/totals. `font-semibold` is used in existing components (itinerary-view.tsx `font-semibold`) but must NOT be introduced for new Phase 3 components.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Runtime type safety for cost objects | Custom type guards | Zod schemas | Already the established contract pattern; free parse + error reporting |
| VND number formatting | Custom formatter | `toLocaleString()` with `{ style: 'decimal', maximumFractionDigits: 0 }` | Native, locale-aware, no dependency — per UI-SPEC |
| Percentage delta math | External stats library | Inline arithmetic in `reconcile.ts` | Only one formula needed; no library justified |
| Confidence badge styling | CSS-in-JS or design system | Tailwind utility classes per UI-SPEC | Project mandates no component libraries |

**Key insight:** The reconciliation math is simple enough to be pure arithmetic — the complexity risk in this phase is schema contract drift and UI rendering correctness, not algorithmic complexity.

---

## Common Pitfalls

### Pitfall 1: Schema Strict Mode Rejection at Response Validation Time

**What goes wrong:** The plan generation pipeline adds `cost_breakdown` to the response object, but `planResponseSchema` still has `.strict()` on the plan sub-object. Zod rejects the response at Step 7 and the API returns 500.

**Why it happens:** `.strict()` is already on `planResponseSchema.plan` — any unrecognized key causes a validation error.

**How to avoid:** Add `cost_breakdown: costBreakdownSchema.optional().nullable()` explicitly to `planResponseSchema.plan` in `schemas.ts` before any other code touches it.

**Warning signs:** Integration test for `/api/planner/plan` returns 500 with `INVALID_RESPONSE` code after adding cost data to the pipeline output.

### Pitfall 2: AI Cost Estimation Adds Unacceptable Latency

**What goes wrong:** The AI cost estimate call adds 3-10 seconds to plan generation time, degrading user experience.

**Why it happens:** A separate LLM call after the main generation call doubles round-trip time.

**How to avoid:** (a) Use a lightweight model (e.g. `gpt-4o-mini` or equivalent) for the cost estimate call, not the full model. (b) Set a hard timeout; on timeout, use curated-only estimate with `low` confidence rather than waiting. (c) Consider running the cost AI call in parallel with the feasibility validation step if the event loop allows.

**Warning signs:** P50 response time exceeds 8 seconds in local testing.

### Pitfall 3: Destination Files Failing Zod Validation After Extension

**What goes wrong:** After adding `cost_estimate_tables` to `destinationContextSchema`, existing destination files that haven't been updated yet fail schema validation and `getDestinationContext` returns `null` for them, breaking the enriched plan generation.

**Why it happens:** Adding a required field to a strict schema invalidates all existing data files.

**How to avoid:** Add `cost_estimate_tables` as `.optional()` to `destinationContextSchema`. Existing files remain valid. Files can be extended incrementally.

**Warning signs:** `retrieval.test.ts` fails with schema validation errors after touching `types.ts`.

### Pitfall 4: Per-Item Cost Range Breaks Existing Test Expectations

**What goes wrong:** Tests in `planner-flow.test.ts` that check `rough_cost_signal` fields on itinerary items start failing after `itineraryItemSchema` is extended.

**Why it happens:** Adding `cost_range` as optional does not break tests. But if any code accidentally makes `rough_cost_signal` optional or removes it, existing tests will catch it.

**How to avoid:** Keep `rough_cost_signal` required and unchanged. Only add `cost_range` as a new optional field alongside it. Never replace `rough_cost_signal` with `cost_range`.

**Warning signs:** `planner-flow.test.ts` "returns bilingual medium-detail day blocks" test fails.

### Pitfall 5: VND Number Formatting Inconsistency Between Locales

**What goes wrong:** Vietnamese locale uses `.` as thousands separator (e.g. `150.000`) while English locale uses `,` (e.g. `150,000`). Using a fixed format string produces the wrong output for one locale.

**Why it happens:** Hard-coding `toLocaleString("vi-VN")` or `toLocaleString("en-US")` instead of dynamically detecting the user's locale.

**How to avoid:** Use `toLocaleString(undefined, { style: 'decimal', maximumFractionDigits: 0 })` to let the browser apply the user's current locale automatically. This is the approach specified in the UI-SPEC.

**Warning signs:** Manual test in Vietnamese locale shows comma separators instead of dot separators.

### Pitfall 6: font-semibold Slipping Into New Components

**What goes wrong:** Copying markup patterns from `itinerary-view.tsx` (which uses `font-semibold`) into new Phase 3 components, violating the UI-SPEC two-weight constraint.

**Why it happens:** Existing components use `font-semibold` (weight 600) but the UI-SPEC revised this to two weights only: `font-normal` and `font-bold`.

**How to avoid:** All new Phase 3 components must use only `font-normal` and `font-bold`. Do not copy `font-semibold` from existing components.

---

## Code Examples

### ConfidenceBadge Component (from UI-SPEC)

```tsx
// src/components/planner/confidence-badge.tsx
type ConfidenceVariant = "high" | "medium" | "low";

const variantClasses: Record<ConfidenceVariant, string> = {
  high: "bg-green-100 text-green-800 border border-green-200",
  medium: "bg-amber-100 text-amber-800 border border-amber-200",
  low: "bg-red-100 text-red-800 border border-red-200",
};

const labels: Record<ConfidenceVariant, { en: string; vi: string }> = {
  high: { en: "Est. reliable", vi: "Ước tính tin cậy" },
  medium: { en: "Est. approximate", vi: "Ước tính gần đúng" },
  low: { en: "Est. uncertain", vi: "Ước tính chưa chắc" },
};

export function ConfidenceBadge({ variant }: { variant: ConfidenceVariant }) {
  const isVietnamese =
    typeof navigator !== "undefined" && navigator.language.startsWith("vi");
  return (
    <span
      className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs font-normal ${variantClasses[variant]}`}
    >
      {isVietnamese ? labels[variant].vi : labels[variant].en}
    </span>
  );
}
```

### VND Formatting Utility

```typescript
// Inline in components — no separate utility file needed
function formatVnd(amount: number): string {
  return amount.toLocaleString(undefined, {
    style: "decimal",
    maximumFractionDigits: 0,
  });
}
// Usage: `${formatVnd(150000)}–${formatVnd(300000)} VND`
```

### CostBreakdown Zod Schema (skeleton)

```typescript
// src/lib/planner/cost/types.ts
export const confidenceLevelSchema = z.enum(["high", "medium", "low"]);

export const costRangeSchema = z.object({
  min_vnd: z.number().int().nonnegative(),
  max_vnd: z.number().int().nonnegative(),
  confidence: confidenceLevelSchema,
}).strict();

export const costCategoryBreakdownSchema = z.object({
  accommodation: costRangeSchema,
  food: costRangeSchema,
  activities: costRangeSchema,
  local_transport: costRangeSchema,
}).strict();

export const dayCostSchema = z.object({
  day_number: z.number().int().positive(),
  total: costRangeSchema,
}).strict();

export const costBreakdownSchema = z.object({
  per_day: z.array(dayCostSchema),
  by_category: costCategoryBreakdownSchema,
  grand_total: costRangeSchema,
  cost_assumptions: z.array(z.string()),
}).strict();

export type CostBreakdown = z.infer<typeof costBreakdownSchema>;
```

### Orchestration Step in route.ts

```typescript
// Step 4 addition in route.ts (after buildEnrichedPlanDraft, before validateItinerary)
let costBreakdown: CostBreakdown | null = null;
try {
  const curatedEstimate = getCuratedEstimate(
    parsed.data.destination_id,
    draft.plan.budget_tier ?? BudgetTier.Standard,
    countTripDays(parsed.data.start_date, parsed.data.end_date),
  );
  const aiEstimate = await getAiCostEstimate(
    parsed.data,
    context,
  );
  costBreakdown = reconcileCostEstimates(curatedEstimate, aiEstimate);
} catch {
  // Cost failure is non-blocking — plan is still valid
  costBreakdown = null;
}
```

---

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `rough_cost_signal` as bilingual text only ("low"/"thấp") | Extend with numeric `cost_range` (min_vnd, max_vnd, confidence) alongside existing text signal | Phase 3 | Inline cost now shows actual VND ranges without removing the qualitative text |
| No cost summary | Dedicated `CostSummarySection` component with category breakdown and grand total | Phase 3 | User gets full trip cost picture without needing to mentally sum items |
| `estimate_notice` as bare bilingual text | Extended with structured `cost_assumptions` list | Phase 3 | User sees specific assumptions driving the estimate, not just a generic disclaimer |

**Deprecated/outdated:**
- Nothing is deprecated in Phase 3 — all additions are additive. Existing `rough_cost_signal` text fields are preserved and kept required.

---

## Open Questions

1. **Exact VND reference ranges for curated estimate tables**
   - What we know: Budget tiers are economy / standard / comfort. Vietnam domestic travel pricing is publicly available from tourism boards and travel aggregators.
   - What's unclear: The specific min/max VND values per category per tier per destination — these are left to Claude's Discretion per CONTEXT.md D-24.
   - Recommendation: Use broadly applicable Vietnam domestic travel benchmarks as defaults for all 20 destinations in Wave 1 of plan 03-01. Per-destination calibration is a future improvement, not required for v1 directional estimates.

2. **AI cost estimate prompt structure**
   - What we know: Must use structured output / JSON schema mode. Must be a lightweight call. Left to Claude's Discretion per CONTEXT.md.
   - What's unclear: Whether to use a system prompt with few-shot examples or just a structured schema request.
   - Recommendation: Start with a minimal structured schema request (no few-shot) for speed. Few-shot can be added if initial AI estimates are poorly calibrated.

3. **Per-plan budget and latency targets for cost step**
   - What we know: CONTEXT.md mentions "stays within configured per-plan budget and latency targets" — but no specific values are set in the codebase yet.
   - What's unclear: What the actual token budget and latency ceiling are.
   - Recommendation: Plan should define these as configurable constants (e.g. `COST_ESTIMATE_TIMEOUT_MS = 8000`, `COST_ESTIMATE_MAX_TOKENS = 500`) so they can be tuned without code changes.

---

## Environment Availability

Step 2.6: SKIPPED (no new external dependencies — this phase uses only tools already present in the project: OpenAI SDK, Zod, Next.js API routes, Tailwind CSS).

---

## Sources

### Primary (HIGH confidence)
- Direct codebase inspection: `src/lib/planner/contracts/schemas.ts` — full schema structure confirmed
- Direct codebase inspection: `src/lib/planner/generation/build-plan-draft.ts` — pipeline, `budgetSignals()`, `buildEnrichedPlanDraft()` confirmed
- Direct codebase inspection: `src/app/api/planner/plan/route.ts` — 6-step orchestration pipeline confirmed
- Direct codebase inspection: `src/lib/retrieval/types.ts` — `DestinationContext` shape and all `rough_cost_signal` fields confirmed
- Direct codebase inspection: `src/components/planner/itinerary-view.tsx`, `itinerary-day-card.tsx` — insertion points and existing patterns confirmed
- Direct codebase inspection: `src/lib/retrieval/destinations/da-nang-da-nang.ts` — representative destination file structure confirmed
- `.planning/phases/03-cost-and-transparency-layer/03-UI-SPEC.md` — component specs, color palette, typography, copy contract — status: approved
- `.planning/phases/03-cost-and-transparency-layer/03-CONTEXT.md` — all locked decisions D-22 through D-29 confirmed
- `.planning/config.json` — `nyquist_validation: false` confirmed; Validation Architecture section omitted

### Secondary (MEDIUM confidence)
- Vietnam domestic travel cost benchmarks (directional knowledge): economy accommodation 150k-400k VND/night, standard 400k-900k VND/night, comfort 900k-2.5M VND/night; street food meals 30k-80k VND; mid-range restaurant meals 80k-200k VND; most POI entry fees 20k-100k VND; local transport (Grab/xe om) 30k-150k VND per trip.

---

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — no new dependencies; all tooling confirmed installed
- Architecture patterns: HIGH — derived from direct codebase inspection of all integration points
- Reconciliation logic: HIGH — deterministic math, fully specified by D-29
- UI components: HIGH — UI-SPEC is approved and provides exact structure
- Pitfalls: HIGH — derived from direct schema analysis and existing test patterns
- VND reference ranges: MEDIUM — directional knowledge of Vietnam domestic travel, not verified against live data

**Research date:** 2026-04-10
**Valid until:** 2026-05-10 (stable domain; no external APIs being added)
