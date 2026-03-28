import { BudgetTier, RegenerateMode, TripStyle } from "../contracts/enums";
import {
  PLANNER_SCHEMA_VERSION,
  type PlanRequest,
  type PlanResponse,
  type RegenerateRequest,
  type RegenerateResponse,
} from "../contracts/schemas";
import { buildPlanDraft } from "./build-plan-draft";

const MIN_RELAX_DAY_COUNT = 3;

function parseIsoDateOrFallback(value: string): Date {
  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) {
    return new Date("2026-01-01T00:00:00.000Z");
  }
  return date;
}

function toIsoDate(value: Date): string {
  return value.toISOString().slice(0, 10);
}

function addDays(isoDate: string, amount: number): string {
  const date = parseIsoDateOrFallback(isoDate);
  const next = new Date(date);
  next.setUTCDate(next.getUTCDate() + amount);
  return toIsoDate(next);
}

function calcTripDays(startDate: string, endDate: string): number {
  const start = parseIsoDateOrFallback(startDate);
  const end = parseIsoDateOrFallback(endDate);
  const delta = end.getTime() - start.getTime();
  if (delta < 0) {
    return 1;
  }
  return Math.floor(delta / (24 * 60 * 60 * 1000)) + 1;
}

function stepBudget(tier: BudgetTier | undefined, direction: "up" | "down"): BudgetTier {
  const resolved = tier ?? BudgetTier.Standard;

  if (direction === "up") {
    if (resolved === BudgetTier.Economy) {
      return BudgetTier.Standard;
    }
    if (resolved === BudgetTier.Standard) {
      return BudgetTier.Comfort;
    }
    return BudgetTier.Comfort;
  }

  if (resolved === BudgetTier.Comfort) {
    return BudgetTier.Standard;
  }
  if (resolved === BudgetTier.Standard) {
    return BudgetTier.Economy;
  }
  return BudgetTier.Economy;
}

function deriveRequestFromExistingPlan(plan: PlanResponse["plan"]): PlanRequest {
  return {
    schema_version: PLANNER_SCHEMA_VERSION,
    destination_id: plan.destination_id,
    start_date: plan.start_date,
    end_date: plan.end_date,
    trip_style: plan.trip_style,
    budget_tier: plan.budget_tier,
    start_city: plan.start_city,
  };
}

function applyRegenerateMode(baseRequest: PlanRequest, mode: RegenerateMode): PlanRequest {
  if (mode === RegenerateMode.MoreBudget) {
    return {
      ...baseRequest,
      budget_tier: stepBudget(baseRequest.budget_tier, "up"),
    };
  }

  if (mode === RegenerateMode.LessBudget) {
    return {
      ...baseRequest,
      budget_tier: stepBudget(baseRequest.budget_tier, "down"),
    };
  }

  if (mode === RegenerateMode.MoreRelax) {
    const dayCount = calcTripDays(baseRequest.start_date, baseRequest.end_date);
    const daysNeeded = Math.max(0, MIN_RELAX_DAY_COUNT - dayCount);

    return {
      ...baseRequest,
      end_date: daysNeeded > 0 ? addDays(baseRequest.end_date, daysNeeded) : baseRequest.end_date,
      budget_tier: baseRequest.budget_tier ?? BudgetTier.Standard,
    };
  }

  if (mode === RegenerateMode.MoreActivities) {
    const dayCount = calcTripDays(baseRequest.start_date, baseRequest.end_date);

    if (dayCount > 1) {
      return {
        ...baseRequest,
        end_date: addDays(baseRequest.end_date, -1),
      };
    }

    return {
      ...baseRequest,
      budget_tier: stepBudget(baseRequest.budget_tier, "up"),
    };
  }

  if (mode === RegenerateMode.FullRegenerate) {
    const changedStyle =
      baseRequest.trip_style === TripStyle.Holiday
        ? TripStyle.Vacation3To5Day
        : TripStyle.Holiday;

    return {
      ...baseRequest,
      trip_style: changedStyle,
      start_city: baseRequest.start_city,
      budget_tier: baseRequest.budget_tier ?? BudgetTier.Standard,
    };
  }

  return baseRequest;
}

export function regeneratePlan(
  request: RegenerateRequest,
  currentPlan: PlanResponse["plan"],
): RegenerateResponse {
  const baseRequest = deriveRequestFromExistingPlan(currentPlan);
  const adjustedRequest = applyRegenerateMode(baseRequest, request.mode);

  const regenerated = buildPlanDraft(adjustedRequest);

  return {
    ...regenerated,
    plan: {
      ...regenerated.plan,
      assumptions: [
        {
          vi: `Regenerate mode đã áp dụng: ${request.mode}.`,
          en: `Applied regenerate mode: ${request.mode}.`,
        },
        ...regenerated.plan.assumptions,
      ],
    },
  };
}
