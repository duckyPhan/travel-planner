import { getVietnamDestinationById } from "../contracts/destinations";
import { BudgetTier, TripStyle } from "../contracts/enums";
import {
  PLANNER_SCHEMA_VERSION,
  type PlanRequest,
  type PlanResponse,
} from "../contracts/schemas";
import { scoreOneBest, type ScoreCandidate } from "../scoring/score-one-best";
import type { DestinationContext } from "../../retrieval/types";

type BilingualText = {
  vi: string;
  en: string;
};

type PlanCandidatePayload = {
  theme: BilingualText;
  pace: "relaxed" | "balanced" | "active";
};

function parseDateOrFallback(isoDate: string): Date {
  const candidate = new Date(`${isoDate}T00:00:00.000Z`);
  if (Number.isNaN(candidate.getTime())) {
    return new Date("2026-01-01T00:00:00.000Z");
  }
  return candidate;
}

function countTripDays(startDateIso: string, endDateIso: string): number {
  const start = parseDateOrFallback(startDateIso);
  const end = parseDateOrFallback(endDateIso);
  const millis = end.getTime() - start.getTime();

  if (millis < 0) {
    return 1;
  }

  const dayCount = Math.floor(millis / (24 * 60 * 60 * 1000)) + 1;
  if (dayCount < 1) {
    return 1;
  }
  if (dayCount > 5) {
    return 5;
  }
  return dayCount;
}

function inferBudgetTier(tripStyle: TripStyle): BudgetTier {
  switch (tripStyle) {
    case TripStyle.WeekendGetaway:
      return BudgetTier.Economy;
    case TripStyle.Couple:
      return BudgetTier.Comfort;
    case TripStyle.Solo:
      return BudgetTier.Economy;
    case TripStyle.Vacation3To5Day:
      return BudgetTier.Standard;
    case TripStyle.Holiday:
      return BudgetTier.Standard;
    default:
      return BudgetTier.Standard;
  }
}

function normalizedBudgetFit(budgetTier: BudgetTier): number {
  switch (budgetTier) {
    case BudgetTier.Economy:
      return 0.78;
    case BudgetTier.Standard:
      return 0.86;
    case BudgetTier.Comfort:
      return 0.92;
    default:
      return 0.8;
  }
}

function buildCandidates(
  request: PlanRequest,
  resolvedBudgetTier: BudgetTier,
): ScoreCandidate<PlanCandidatePayload>[] {
  const budgetFit = normalizedBudgetFit(resolvedBudgetTier);
  const tripDays = countTripDays(request.start_date, request.end_date);
  const weekendBoost = request.trip_style === TripStyle.WeekendGetaway ? 0.02 : 0;
  const shortTripBoost = tripDays <= 2 ? 0.03 : 0;

  return [
    {
      id: "balanced-local-highlights",
      constraint_fit: 0.91 + weekendBoost,
      convenience: 0.86,
      budget_fit: budgetFit,
      payload: {
        theme: {
          vi: "Cân bằng điểm nổi bật địa phương",
          en: "Balanced local highlights",
        },
        pace: "balanced",
      },
    },
    {
      id: "relaxed-comfort-route",
      constraint_fit: 0.88,
      convenience: 0.93 + shortTripBoost,
      budget_fit: budgetFit - 0.04,
      payload: {
        theme: {
          vi: "Nhịp thư giãn và thuận tiện",
          en: "Relaxed convenience-first route",
        },
        pace: "relaxed",
      },
    },
    {
      id: "activity-dense-route",
      constraint_fit: 0.89,
      convenience: 0.79,
      budget_fit: budgetFit + 0.02,
      payload: {
        theme: {
          vi: "Lịch trình hoạt động dày",
          en: "Activity-dense route",
        },
        pace: "active",
      },
    },
  ];
}

function buildWhyBest(
  scoreBreakdown: {
    constraint: number;
    convenience: number;
    budget: number;
    total: number;
  },
  theme: BilingualText,
): BilingualText[] {
  return [
    {
      vi: `Constraint fit cao nhất cho điểm đến, khung ngày và phong cách đi (điểm ${scoreBreakdown.constraint.toFixed(1)}).`,
      en: `Highest constraint fit for destination, date window, and trip style (score ${scoreBreakdown.constraint.toFixed(1)}).`,
    },
    {
      vi: `Convenience giữ nhịp di chuyển hợp lý giữa các khung sáng/chiều/tối (điểm ${scoreBreakdown.convenience.toFixed(1)}).`,
      en: `Convenience keeps practical pacing across morning/afternoon/evening blocks (score ${scoreBreakdown.convenience.toFixed(1)}).`,
    },
    {
      vi: `Budget fit bám theo mức ngân sách để giữ chi phí định hướng phù hợp (điểm ${scoreBreakdown.budget.toFixed(1)}).`,
      en: `Budget fit aligns activities with the selected budget tier for directional spending (score ${scoreBreakdown.budget.toFixed(1)}).`,
    },
    {
      vi: `Phương án này theo chủ đề: ${theme.vi}.`,
      en: `This option follows the theme: ${theme.en}.`,
    },
  ];
}

function buildAssumptions(request: PlanRequest, resolvedBudgetTier: BudgetTier): BilingualText[] {
  const assumptions: BilingualText[] = [];

  if (!request.budget_tier) {
    assumptions.push({
      vi: `inferred_budget_tier: Hệ thống suy luận mức ngân sách là ${resolvedBudgetTier}.`,
      en: `inferred_budget_tier: The system inferred budget tier as ${resolvedBudgetTier}.`,
    });
  }

  if (!request.start_city) {
    assumptions.push({
      vi: "Giả định điểm xuất phát ở trung tâm đô thị gần nhất để tối ưu di chuyển.",
      en: "Assumed departure from the nearest city center for practical routing.",
    });
  }

  return assumptions;
}

function budgetSignals(budgetTier: BudgetTier): {
  morning: BilingualText;
  afternoon: BilingualText;
  evening: BilingualText;
} {
  if (budgetTier === BudgetTier.Economy) {
    return {
      morning: { vi: "thấp", en: "low" },
      afternoon: { vi: "thấp-trung bình", en: "low-medium" },
      evening: { vi: "trung bình", en: "medium" },
    };
  }

  if (budgetTier === BudgetTier.Comfort) {
    return {
      morning: { vi: "trung bình", en: "medium" },
      afternoon: { vi: "trung bình-cao", en: "medium-high" },
      evening: { vi: "cao", en: "high" },
    };
  }

  return {
    morning: { vi: "trung bình", en: "medium" },
    afternoon: { vi: "trung bình", en: "medium" },
    evening: { vi: "trung bình-cao", en: "medium-high" },
  };
}

function buildDayTitle(dayNumber: number, destinationLabel: string): BilingualText {
  return {
    vi: `Ngày ${dayNumber}: Nhịp khám phá ${destinationLabel}`,
    en: `Day ${dayNumber}: Explore ${destinationLabel}`,
  };
}

function buildPlanId(request: PlanRequest, candidateId: string, resolvedBudgetTier: BudgetTier): string {
  return [
    "plan",
    request.destination_id,
    request.start_date,
    request.end_date,
    request.trip_style,
    resolvedBudgetTier,
    candidateId,
  ]
    .join("_")
    .replace(/[^a-zA-Z0-9_-]/g, "-")
    .toLowerCase();
}

export function buildPlanDraft(request: PlanRequest): PlanResponse {
  const destination = getVietnamDestinationById(request.destination_id);
  const destinationLabelVi = destination?.city.vi ?? "điểm đến";
  const destinationLabelEn = destination?.city.en ?? "destination";

  const resolvedBudgetTier = request.budget_tier ?? inferBudgetTier(request.trip_style);
  const candidates = buildCandidates(request, resolvedBudgetTier);
  const ranked = scoreOneBest(candidates);
  const bestCandidate = ranked.best;

  const whyBest = buildWhyBest(
    bestCandidate.score_breakdown,
    bestCandidate.payload?.theme ?? {
      vi: "Lịch trình phù hợp nhất",
      en: "Best-fit itinerary",
    },
  );

  const assumptions = buildAssumptions(request, resolvedBudgetTier);
  const signals = budgetSignals(resolvedBudgetTier);
  const dayCount = countTripDays(request.start_date, request.end_date);

  const days: PlanResponse["plan"]["days"] = Array.from({ length: dayCount }).map((_, index) => {
    const dayNumber = index + 1;

    return {
      day_number: dayNumber,
      title: buildDayTitle(dayNumber, destinationLabelVi),
      blocks: {
        morning: [
          {
            name: {
              vi: `Đi bộ khu trung tâm ${destinationLabelVi}`,
              en: `Central ${destinationLabelEn} orientation walk`,
            },
            fit_reason: {
              vi: "Mở ngày nhẹ nhàng để nắm địa bàn và tối ưu lộ trình.",
              en: "Starts the day with low-friction orientation for better routing.",
            },
            rough_time_signal: { vi: "1.5-2 giờ", en: "1.5-2 hours" },
            rough_cost_signal: signals.morning,
          },
        ],
        afternoon: [
          {
            name: {
              vi: `Cụm trải nghiệm văn hóa tại ${destinationLabelVi}`,
              en: `Culture-focused cluster in ${destinationLabelEn}`,
            },
            fit_reason: {
              vi: "Giữ độ sâu trải nghiệm với quãng di chuyển vừa phải.",
              en: "Adds cultural depth while keeping transfer effort moderate.",
            },
            rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
            rough_cost_signal: signals.afternoon,
          },
        ],
        evening: [
          {
            name: {
              vi: `Ăn tối và thư giãn tại khu nhộn nhịp ${destinationLabelVi}`,
              en: `Dinner and relaxed stroll in lively ${destinationLabelEn}`,
            },
            fit_reason: {
              vi: "Chốt ngày ở khu tiện dịch vụ để giảm rủi ro phát sinh.",
              en: "Ends in service-dense areas for convenience and flexibility.",
            },
            rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
            rough_cost_signal: signals.evening,
          },
        ],
      },
    };
  });

  return {
    schema_version: PLANNER_SCHEMA_VERSION,
    plan: {
      plan_id: buildPlanId(request, bestCandidate.id, resolvedBudgetTier),
      destination_id: request.destination_id,
      start_date: request.start_date,
      end_date: request.end_date,
      trip_style: request.trip_style,
      budget_tier: resolvedBudgetTier,
      start_city: request.start_city,
      why_best: whyBest,
      assumptions,
      days,
      estimate_notice: {
        vi: "Chi phí chỉ mang tính định hướng trong v1, vui lòng kiểm tra trước khi đặt dịch vụ.",
        en: "Costs are directional in v1. Please re-check before booking any services.",
        v2_market_accuracy_note:
          "Market-accurate pricing is explicitly planned for v2 with dedicated data collection.",
      },
      feasibility_warnings: [],
    },
  };
}

/**
 * Builds a plan draft enriched with curated destination context data.
 * When context is provided, replaces generic template items with real POI
 * and restaurant data from the retrieval layer.
 * When context is null, falls back to the original template logic via buildPlanDraft.
 */
export function buildEnrichedPlanDraft(
  request: PlanRequest,
  context: DestinationContext | null,
): PlanResponse {
  if (!context) {
    return buildPlanDraft(request);
  }

  // Use base draft for structure (scoring, why_best, assumptions, etc.)
  const baseDraft = buildPlanDraft(request);
  const resolvedBudgetTier =
    baseDraft.plan.budget_tier ?? inferBudgetTier(request.trip_style);
  const signals = budgetSignals(resolvedBudgetTier);
  const dayCount = countTripDays(request.start_date, request.end_date);

  // Select POIs and restaurants from context — rotate across days to avoid repetition
  const pois = context.pois;
  const restaurants = context.restaurants;

  const enrichedDays: PlanResponse["plan"]["days"] = Array.from({
    length: dayCount,
  }).map((_, dayIndex) => {
    const dayNumber = dayIndex + 1;

    // Select morning POI(s) — best_for: morning
    const morningPois = pois.filter((p) => p.best_for.includes("morning"));
    const morningIndex = dayIndex % Math.max(morningPois.length, 1);
    const morningPoi = morningPois[morningIndex];

    // Select afternoon items — best_for: afternoon (mix of POIs and restaurants)
    const afternoonPois = pois.filter((p) => p.best_for.includes("afternoon"));
    const afternoonPoi =
      afternoonPois[(dayIndex + 1) % Math.max(afternoonPois.length, 1)];
    const afternoonRestaurant =
      restaurants.find((r) => r.best_for.includes("afternoon")) ??
      restaurants[0];

    // Select evening restaurant
    const eveningRestaurant =
      restaurants.find((r) => r.best_for.includes("evening")) ??
      restaurants[restaurants.length - 1] ??
      restaurants[0];

    const morningItems: PlanResponse["plan"]["days"][0]["blocks"]["morning"] =
      morningPoi
        ? [
            {
              name: morningPoi.name,
              fit_reason: morningPoi.fit_reason,
              rough_time_signal: morningPoi.rough_time_signal,
              rough_cost_signal: morningPoi.rough_cost_signal,
            },
          ]
        : [
            {
              name: {
                vi: `Đi bộ buổi sáng tại ${context.destination_id}`,
                en: `Morning walk at ${context.destination_id}`,
              },
              fit_reason: {
                vi: "Mở ngày nhẹ nhàng để nắm địa bàn.",
                en: "Starts the day with low-friction orientation.",
              },
              rough_time_signal: { vi: "1-2 giờ", en: "1-2 hours" },
              rough_cost_signal: signals.morning,
            },
          ];

    const afternoonItems: PlanResponse["plan"]["days"][0]["blocks"]["afternoon"] =
      [];
    if (afternoonPoi) {
      afternoonItems.push({
        name: afternoonPoi.name,
        fit_reason: afternoonPoi.fit_reason,
        rough_time_signal: afternoonPoi.rough_time_signal,
        rough_cost_signal: afternoonPoi.rough_cost_signal,
      });
    }
    if (afternoonRestaurant) {
      afternoonItems.push({
        name: afternoonRestaurant.name,
        fit_reason: afternoonRestaurant.fit_reason,
        rough_time_signal: afternoonRestaurant.rough_time_signal,
        rough_cost_signal: afternoonRestaurant.rough_cost_signal,
      });
    }
    if (afternoonItems.length === 0) {
      afternoonItems.push({
        name: { vi: "Trải nghiệm văn hóa buổi chiều", en: "Culture experience afternoon" },
        fit_reason: { vi: "Thêm chiều sâu văn hóa.", en: "Adds cultural depth." },
        rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
        rough_cost_signal: signals.afternoon,
      });
    }

    const eveningItems: PlanResponse["plan"]["days"][0]["blocks"]["evening"] =
      eveningRestaurant
        ? [
            {
              name: eveningRestaurant.name,
              fit_reason: eveningRestaurant.fit_reason,
              rough_time_signal: eveningRestaurant.rough_time_signal,
              rough_cost_signal: eveningRestaurant.rough_cost_signal,
            },
          ]
        : [
            {
              name: { vi: "Ăn tối và thư giãn", en: "Dinner and relaxed evening" },
              fit_reason: {
                vi: "Chốt ngày ở khu tiện dịch vụ.",
                en: "Ends in service-dense areas.",
              },
              rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
              rough_cost_signal: signals.evening,
            },
          ];

    return {
      day_number: dayNumber,
      title: baseDraft.plan.days[dayIndex]?.title ?? {
        vi: `Ngày ${dayNumber}`,
        en: `Day ${dayNumber}`,
      },
      blocks: {
        morning: morningItems,
        afternoon: afternoonItems,
        evening: eveningItems,
      },
    };
  });

  return {
    ...baseDraft,
    plan: {
      ...baseDraft.plan,
      days: enrichedDays,
    },
  };
}
