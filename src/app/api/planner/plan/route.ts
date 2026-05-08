import { buildEnrichedPlanDraft } from "../../../../lib/planner/generation/build-plan-draft";
import {
  PLANNER_SCHEMA_VERSION,
  planRequestSchema,
  planResponseSchema,
} from "../../../../lib/planner/contracts/schemas";
import { savePlan } from "../../../../lib/planner/generation/plan-store";
import { getDestinationContext } from "../../../../lib/retrieval/index";
import { getWeatherForecast } from "../../../../lib/tools/weather";
import { validateItinerary } from "../../../../lib/policy/validate-itinerary";
import { BudgetTier } from "../../../../lib/planner/contracts/enums";
import { getCuratedEstimate } from "../../../../lib/planner/cost/curated-lookup";
import {
  reconcileCostEstimates,
  type RawAiCostEstimate,
} from "../../../../lib/planner/cost/reconcile";
import type { CostBreakdown } from "../../../../lib/planner/cost/types";

const COST_ESTIMATE_TIMEOUT_MS = 8_000;

function parseDateForCost(isoDate: string): Date {
  const d = new Date(`${isoDate}T00:00:00.000Z`);
  return isNaN(d.getTime()) ? new Date("2026-01-01T00:00:00.000Z") : d;
}

function countTripDaysForCost(start: string, end: string): number {
  const ms =
    parseDateForCost(end).getTime() - parseDateForCost(start).getTime();
  if (ms < 0) return 1;
  return Math.min(5, Math.max(1, Math.floor(ms / 86_400_000) + 1));
}

function tierKey(bt: BudgetTier): "economy" | "standard" | "comfort" {
  if (bt === BudgetTier.Economy) return "economy";
  if (bt === BudgetTier.Comfort) return "comfort";
  return "standard";
}

/**
 * Placeholder for the AI-driven cost estimator.
 *
 * Returns null when no OpenAI client is wired in — the pipeline falls back
 * to the curated tables alone. When a real client is available, replace this
 * with a structured-output call bounded by COST_ESTIMATE_TIMEOUT_MS.
 */
async function getAiCostEstimate(
  _destinationId: string,
  _budgetTier: BudgetTier,
  _tripDays: number,
): Promise<RawAiCostEstimate | null> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(
      () => controller.abort(),
      COST_ESTIMATE_TIMEOUT_MS,
    );
    // No OpenAI client is configured yet in this project — see Phase 03
    // research notes. Returning null keeps cost estimation curated-only.
    clearTimeout(timeout);
    return null;
  } catch {
    return null;
  }
}

function jsonResponse(status: number, payload: unknown): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "content-type": "application/json",
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return jsonResponse(400, {
      schema_version: PLANNER_SCHEMA_VERSION,
      error: {
        code: "INVALID_JSON",
        message: "Request body must be valid JSON.",
      },
    });
  }

  const parsed = planRequestSchema.safeParse(body);
  if (!parsed.success) {
    return jsonResponse(400, {
      schema_version: PLANNER_SCHEMA_VERSION,
      error: {
        code: "INVALID_REQUEST",
        message: "Invalid planner request payload.",
        issues: parsed.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
    });
  }

  // Step 1: Retrieve curated destination context (null if not found)
  const context = await getDestinationContext(parsed.data.destination_id);

  // Step 2: Fetch weather forecast — failure must not block plan generation
  const weather = await getWeatherForecast(
    parsed.data.destination_id,
    parsed.data.start_date,
    parsed.data.end_date,
  );

  // Step 3: Build enriched plan draft using curated data when available
  const draft = buildEnrichedPlanDraft(parsed.data, context);

  // Step 4: Estimate directional costs — non-blocking, failure returns null
  let costBreakdown: CostBreakdown | null = null;
  try {
    const curatedTables = getCuratedEstimate(context);
    if (curatedTables !== null) {
      const resolvedBudgetTier =
        parsed.data.budget_tier ?? BudgetTier.Standard;
      const tripDays = countTripDaysForCost(
        parsed.data.start_date,
        parsed.data.end_date,
      );
      const aiEstimate = await getAiCostEstimate(
        parsed.data.destination_id,
        resolvedBudgetTier,
        tripDays,
      );

      const tier = tierKey(resolvedBudgetTier);
      const effectiveAiEstimate: RawAiCostEstimate = aiEstimate ?? {
        accommodation: curatedTables.accommodation[tier],
        food_per_day: curatedTables.food_per_day[tier],
        activities_per_day: curatedTables.activities_per_day[tier],
        local_transport_per_day: curatedTables.local_transport_per_day[tier],
      };

      costBreakdown = reconcileCostEstimates(
        curatedTables,
        effectiveAiEstimate,
        resolvedBudgetTier,
        tripDays,
      );
    }
  } catch {
    // Cost estimation never blocks plan delivery
    costBreakdown = null;
  }

  // Step 5: Run feasibility validation — warnings are soft, never block
  const warnings = validateItinerary(draft, context, weather);

  // Step 6: Merge warnings and cost breakdown into plan response
  const enrichedResponse = {
    ...draft,
    plan: {
      ...draft.plan,
      feasibility_warnings: warnings,
      cost_breakdown: costBreakdown,
    },
  };

  // Step 7: Validate final response shape
  const responseParsed = planResponseSchema.safeParse(enrichedResponse);

  if (!responseParsed.success) {
    return jsonResponse(500, {
      schema_version: PLANNER_SCHEMA_VERSION,
      error: {
        code: "INVALID_RESPONSE",
        message: "Generated plan failed response validation.",
      },
    });
  }

  // Persist plan to PostgreSQL and get shareable slug
  let slug: string | undefined;
  try {
    slug = await savePlan(responseParsed.data.plan);
  } catch {
    // DB persistence failure must not block plan delivery
    slug = undefined;
  }

  return jsonResponse(200, { ...responseParsed.data, slug });
}
