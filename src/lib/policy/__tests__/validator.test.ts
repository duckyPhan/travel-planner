import { describe, expect, it } from "vitest";

import type { DestinationContext } from "../../retrieval/types";
import type { PlanResponse } from "../../planner/contracts/schemas";
import { checkTimeOverlaps } from "../rules/time-overlap";
import { checkBudgetAlignment } from "../rules/budget-alignment";
import { validateItinerary } from "../validate-itinerary";
import { feasibilityWarningSchema } from "../types";

// ---------------------------------------------------------------------------
// Test helpers
// ---------------------------------------------------------------------------

function makePlanResponse(overrides?: {
  budgetTier?: "economy" | "standard" | "comfort";
  morningItems?: Array<{
    name: { vi: string; en: string };
    fit_reason: { vi: string; en: string };
    rough_time_signal: { vi: string; en: string };
    rough_cost_signal: { vi: string; en: string };
  }>;
  afternoonItems?: typeof overrides extends object
    ? Array<{
        name: { vi: string; en: string };
        fit_reason: { vi: string; en: string };
        rough_time_signal: { vi: string; en: string };
        rough_cost_signal: { vi: string; en: string };
      }>
    : never;
}): PlanResponse {
  const morningItems = overrides?.morningItems ?? [
    {
      name: { vi: "Tham quan buổi sáng", en: "Morning visit" },
      fit_reason: { vi: "Lý do", en: "Reason" },
      rough_time_signal: { vi: "1-2 giờ", en: "1-2 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
    },
  ];

  const afternoonItems = overrides?.afternoonItems ?? [
    {
      name: { vi: "Chiều văn hóa", en: "Culture afternoon" },
      fit_reason: { vi: "Lý do", en: "Reason" },
      rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
    },
  ];

  return {
    schema_version: "1.0.0",
    plan: {
      plan_id: "plan_test",
      destination_id: "hanoi-ha-noi",
      start_date: "2026-04-10",
      end_date: "2026-04-11",
      trip_style: "weekend_getaway" as PlanResponse["plan"]["trip_style"],
      budget_tier: overrides?.budgetTier ?? "standard",
      start_city: undefined,
      why_best: [
        { vi: "Lý do 1", en: "Reason 1" },
        { vi: "Lý do 2", en: "Reason 2" },
        { vi: "Lý do 3", en: "Reason 3" },
      ],
      assumptions: [],
      days: [
        {
          day_number: 1,
          title: { vi: "Ngày 1", en: "Day 1" },
          blocks: {
            morning: morningItems,
            afternoon: afternoonItems,
            evening: [
              {
                name: { vi: "Ăn tối", en: "Dinner" },
                fit_reason: { vi: "Lý do", en: "Reason" },
                rough_time_signal: { vi: "1-2 giờ", en: "1-2 hours" },
                rough_cost_signal: { vi: "trung bình", en: "medium" },
              },
            ],
          },
        },
      ],
      estimate_notice: {
        vi: "Chi phí định hướng",
        en: "Directional costs",
        v2_market_accuracy_note: "V2 accuracy note",
      },
    },
  };
}

function makeItem(
  nameEn: string,
  costSignalEn: string,
): {
  name: { vi: string; en: string };
  fit_reason: { vi: string; en: string };
  rough_time_signal: { vi: string; en: string };
  rough_cost_signal: { vi: string; en: string };
} {
  return {
    name: { vi: nameEn, en: nameEn },
    fit_reason: { vi: "Lý do", en: "Reason" },
    rough_time_signal: { vi: "1-2 giờ", en: "1-2 hours" },
    rough_cost_signal: { vi: costSignalEn, en: costSignalEn },
  };
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("time_overlap rule", () => {
  it("triggers time_overlap warning when morning block has 4 items", () => {
    const plan = makePlanResponse({
      morningItems: [
        makeItem("Activity 1", "low"),
        makeItem("Activity 2", "low"),
        makeItem("Activity 3", "low"),
        makeItem("Activity 4", "low"),
      ],
    });

    const warnings = checkTimeOverlaps(plan);

    expect(warnings.length).toBeGreaterThanOrEqual(1);
    const overlapWarning = warnings.find((w) => w.rule === "time_overlap");
    expect(overlapWarning).toBeDefined();
    expect(overlapWarning?.severity).toBe("warning");
    expect(overlapWarning?.day_number).toBe(1);
    expect(overlapWarning?.block).toBe("morning");
  });
});

describe("budget_alignment rule", () => {
  it("triggers warning when economy tier has a high-cost item", () => {
    const plan = makePlanResponse({
      budgetTier: "economy",
      morningItems: [makeItem("Luxury experience", "high")],
    });

    const warnings = checkBudgetAlignment(plan, null);

    expect(warnings.length).toBeGreaterThanOrEqual(1);
    const budgetWarning = warnings.find((w) => w.rule === "budget_alignment");
    expect(budgetWarning).toBeDefined();
    expect(budgetWarning?.severity).toBe("warning");
  });

  it("returns no budget warning for comfort tier with medium and high items", () => {
    const plan = makePlanResponse({
      budgetTier: "comfort",
      morningItems: [makeItem("Boutique hotel breakfast", "medium")],
      afternoonItems: [makeItem("Premium tour", "high")],
    });

    const warnings = checkBudgetAlignment(plan, null);
    const budgetWarning = warnings.find((w) => w.rule === "budget_alignment");
    // Comfort tier with high/medium items should have no warning
    expect(budgetWarning).toBeUndefined();
  });
});

describe("validateItinerary", () => {
  it("does not throw when called with null plan", () => {
    expect(() => validateItinerary(null, null, null)).not.toThrow();
    const result = validateItinerary(null, null, null);
    expect(result).toEqual([]);
  });

  it("does not throw when called with null context and null weather", () => {
    const plan = makePlanResponse();
    expect(() => validateItinerary(plan, null, null)).not.toThrow();
    const result = validateItinerary(plan, null, null);
    expect(Array.isArray(result)).toBe(true);
  });

  it("deduplicates to max 3 warnings per day:block when 5+ are triggered", () => {
    // Create a plan with 5 items in morning to trigger 1 time_overlap warning,
    // then add high-cost economy items to trigger more budget warnings.
    const plan = makePlanResponse({
      budgetTier: "economy",
      morningItems: [
        makeItem("High cost 1", "high"),
        makeItem("High cost 2", "high"),
        makeItem("High cost 3", "high"),
        makeItem("High cost 4", "high"),
        makeItem("High cost 5", "high"),
      ],
    });

    const warnings = validateItinerary(plan, null, null);

    // Count warnings for day 1 morning
    const morningWarnings = warnings.filter(
      (w) => w.day_number === 1 && w.block === "morning",
    );
    expect(morningWarnings.length).toBeLessThanOrEqual(3);
  });

  it("every warning has valid shape with non-empty bilingual message", () => {
    const plan = makePlanResponse({
      budgetTier: "economy",
      morningItems: [
        makeItem("High cost activity", "high"),
        makeItem("Another high cost activity", "high"),
        makeItem("Yet another expensive thing", "high"),
        makeItem("Fourth expensive thing", "high"),
      ],
    });

    const warnings = validateItinerary(plan, null, null);

    expect(warnings.length).toBeGreaterThan(0);

    for (const warning of warnings) {
      const parsed = feasibilityWarningSchema.safeParse(warning);
      expect(parsed.success).toBe(true);

      expect(warning.message.vi.length).toBeGreaterThan(0);
      expect(warning.message.en.length).toBeGreaterThan(0);
    }
  });

  it("runs all rules and aggregates results", () => {
    const planWithContext: PlanResponse = {
      schema_version: "1.0.0",
      plan: {
        plan_id: "plan_test",
        destination_id: "hanoi-ha-noi",
        start_date: "2026-04-10",
        end_date: "2026-04-10",
        trip_style: "weekend_getaway" as PlanResponse["plan"]["trip_style"],
        budget_tier: "economy",
        start_city: undefined,
        why_best: [
          { vi: "R1", en: "R1" },
          { vi: "R2", en: "R2" },
          { vi: "R3", en: "R3" },
        ],
        assumptions: [],
        days: [
          {
            day_number: 1,
            title: { vi: "Ngày 1", en: "Day 1" },
            blocks: {
              morning: [
                makeItem("Expensive morning spa", "high"),
                makeItem("Another expensive activity", "high"),
                makeItem("Third expensive item", "high"),
                makeItem("Fourth expensive item", "high"),
              ],
              afternoon: [makeItem("Cheap lunch", "low")],
              evening: [makeItem("Dinner", "medium")],
            },
          },
        ],
        estimate_notice: {
          vi: "Chi phí định hướng",
          en: "Directional costs",
          v2_market_accuracy_note: "V2 accuracy note",
        },
      },
    };

    const contextWithData: DestinationContext = {
      destination_id: "hanoi-ha-noi",
      pois: [
        {
          id: "test-poi",
          name: { vi: "Test POI", en: "Test POI" },
          area: { vi: "Khu A", en: "Area A" },
          category: "landmark",
          fit_reason: { vi: "Lý do", en: "Reason" },
          rough_time_signal: { vi: "1-2 giờ", en: "1-2 hours" },
          rough_cost_signal: { vi: "miễn phí", en: "free" },
          best_for: ["morning"],
          weather_sensitive: false,
        },
        {
          id: "test-poi-2",
          name: { vi: "Test Museum", en: "Test Museum" },
          area: { vi: "Khu B", en: "Area B" },
          category: "museum",
          fit_reason: { vi: "Lý do", en: "Reason" },
          rough_time_signal: { vi: "1-2 giờ", en: "1-2 hours" },
          rough_cost_signal: { vi: "thấp", en: "low" },
          best_for: ["morning", "afternoon"],
          weather_sensitive: false,
        },
        {
          id: "test-poi-3",
          name: { vi: "Test Beach", en: "Test Beach" },
          area: { vi: "Khu C", en: "Area C" },
          category: "beach",
          fit_reason: { vi: "Lý do", en: "Reason" },
          rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
          rough_cost_signal: { vi: "miễn phí", en: "free" },
          best_for: ["morning", "afternoon"],
          weather_sensitive: true,
        },
        {
          id: "test-poi-4",
          name: { vi: "Test Nature Park", en: "Test Nature Park" },
          area: { vi: "Khu D", en: "Area D" },
          category: "park",
          fit_reason: { vi: "Lý do", en: "Reason" },
          rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
          rough_cost_signal: { vi: "miễn phí", en: "free" },
          best_for: ["morning"],
          weather_sensitive: true,
        },
        {
          id: "test-poi-5",
          name: { vi: "Test Temple", en: "Test Temple" },
          area: { vi: "Khu E", en: "Area E" },
          category: "temple",
          fit_reason: { vi: "Lý do", en: "Reason" },
          rough_time_signal: { vi: "1-2 giờ", en: "1-2 hours" },
          rough_cost_signal: { vi: "thấp", en: "low" },
          best_for: ["morning", "afternoon"],
          weather_sensitive: false,
        },
      ],
      restaurants: [
        {
          id: "test-restaurant",
          name: { vi: "Nhà hàng test", en: "Test Restaurant" },
          area: { vi: "Khu A", en: "Area A" },
          cuisine: { vi: "Việt Nam", en: "Vietnamese" },
          fit_reason: { vi: "Lý do", en: "Reason" },
          rough_time_signal: { vi: "1 giờ", en: "1 hour" },
          rough_cost_signal: { vi: "thấp", en: "low" },
          best_for: ["afternoon", "evening"],
        },
        {
          id: "test-restaurant-2",
          name: { vi: "Quán ăn test 2", en: "Test Restaurant 2" },
          area: { vi: "Khu A", en: "Area A" },
          cuisine: { vi: "Việt Nam", en: "Vietnamese" },
          fit_reason: { vi: "Lý do", en: "Reason" },
          rough_time_signal: { vi: "1 giờ", en: "1 hour" },
          rough_cost_signal: { vi: "trung bình", en: "medium" },
          best_for: ["afternoon", "evening"],
        },
        {
          id: "test-restaurant-3",
          name: { vi: "Quán ăn test 3", en: "Test Restaurant 3" },
          area: { vi: "Khu B", en: "Area B" },
          cuisine: { vi: "Việt Nam", en: "Vietnamese" },
          fit_reason: { vi: "Lý do", en: "Reason" },
          rough_time_signal: { vi: "1 giờ", en: "1 hour" },
          rough_cost_signal: { vi: "trung bình", en: "medium" },
          best_for: ["afternoon", "evening"],
        },
      ],
      hotels: [
        {
          id: "test-hotel",
          name: { vi: "Khách sạn test", en: "Test Hotel" },
          area: { vi: "Khu A", en: "Area A" },
          budget_tier: "standard",
          fit_reason: { vi: "Lý do", en: "Reason" },
          rough_cost_signal: { vi: "trung bình", en: "medium" },
        },
        {
          id: "test-hotel-2",
          name: { vi: "Khách sạn test 2", en: "Test Hotel 2" },
          area: { vi: "Khu B", en: "Area B" },
          budget_tier: "economy",
          fit_reason: { vi: "Lý do", en: "Reason" },
          rough_cost_signal: { vi: "thấp", en: "low" },
        },
      ],
      transport_routes: [],
    };

    const warnings = validateItinerary(planWithContext, contextWithData, null);
    expect(Array.isArray(warnings)).toBe(true);

    // Each warning must pass schema validation
    for (const warning of warnings) {
      const parsed = feasibilityWarningSchema.safeParse(warning);
      expect(parsed.success).toBe(true);
    }
  });
});
