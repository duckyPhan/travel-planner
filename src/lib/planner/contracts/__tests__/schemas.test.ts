import { describe, expect, it } from "vitest";

import {
  NON_VIETNAM_DESTINATION_MESSAGE,
  isVietnamDestinationId,
} from "../destinations";
import { BudgetTier, RegenerateMode, TripStyle } from "../enums";
import {
  PLANNER_SCHEMA_VERSION,
  budgetTierSchema,
  planRequestSchema,
  planResponseSchema,
  regenerateModeSchema,
  regenerateRequestSchema,
  tripStyleSchema,
} from "../schemas";

describe("planner contract foundations", () => {
  it("locks TripStyle enum values for v1", () => {
    expect(Object.values(TripStyle)).toEqual([
      "weekend_getaway",
      "vacation_3_5_day",
      "couple",
      "solo",
      "holiday",
    ]);
  });

  it("locks BudgetTier enum values for v1", () => {
    expect(Object.values(BudgetTier)).toEqual(["economy", "standard", "comfort"]);
  });

  it("locks RegenerateMode enum values for v1", () => {
    expect(Object.values(RegenerateMode)).toEqual([
      "more_budget",
      "less_budget",
      "more_relax",
      "more_activities",
      "full_regenerate",
    ]);
  });

  it("provides reusable non-Vietnam rejection message", () => {
    expect(NON_VIETNAM_DESTINATION_MESSAGE).toContain("Vietnam");
  });

  it("accepts known Vietnam destination ids only", () => {
    expect(isVietnamDestinationId("hanoi-ha-noi")).toBe(true);
    expect(isVietnamDestinationId("paris-france")).toBe(false);
  });
});

describe("planner schemas", () => {
  const minimalRequest = {
    destination_id: "hanoi-ha-noi",
    start_date: "2026-04-10",
    end_date: "2026-04-12",
    trip_style: "weekend_getaway",
  };

  it("accepts minimal request with required fields only", () => {
    const result = planRequestSchema.safeParse(minimalRequest);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.schema_version).toBe(PLANNER_SCHEMA_VERSION);
    }
  });

  it("accepts optional budget_tier and start_city", () => {
    const result = planRequestSchema.safeParse({
      ...minimalRequest,
      budget_tier: "comfort",
      start_city: "Ho Chi Minh City",
    });

    expect(result.success).toBe(true);
  });

  it("rejects unsupported destination ids", () => {
    const result = planRequestSchema.safeParse({
      ...minimalRequest,
      destination_id: "singapore-central",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe(NON_VIETNAM_DESTINATION_MESSAGE);
    }
  });

  it("rejects unsupported trip style", () => {
    const result = planRequestSchema.safeParse({
      ...minimalRequest,
      trip_style: "adventure",
    });

    expect(result.success).toBe(false);
  });

  it("rejects unknown request keys to keep contract stable", () => {
    const result = planRequestSchema.safeParse({
      ...minimalRequest,
      extra: "not-allowed",
    });

    expect(result.success).toBe(false);
  });

  it("accepts regenerate request with allowed mode", () => {
    const result = regenerateRequestSchema.safeParse({
      plan_id: "plan_123",
      mode: "more_relax",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.schema_version).toBe(PLANNER_SCHEMA_VERSION);
    }
  });

  it("rejects regenerate request with invalid mode", () => {
    const result = regenerateRequestSchema.safeParse({
      plan_id: "plan_123",
      mode: "refresh",
    });

    expect(result.success).toBe(false);
  });

  it("accepts one-best response payload with required structure", () => {
    const result = planResponseSchema.safeParse({
      schema_version: PLANNER_SCHEMA_VERSION,
      plan: {
        plan_id: "plan_001",
        destination_id: "hanoi-ha-noi",
        start_date: "2026-04-10",
        end_date: "2026-04-12",
        trip_style: "weekend_getaway",
        why_best: [
          { vi: "Phu hop lich nghi", en: "Fits the date window" },
          { vi: "Di chuyen tien", en: "Convenient movement" },
          { vi: "Nhe nha", en: "Balanced pacing" },
        ],
        assumptions: [
          { vi: "Khoi hanh tu noi thanh", en: "Departure assumed from city center" },
        ],
        days: [
          {
            day_number: 1,
            title: { vi: "Ngay 1", en: "Day 1" },
            blocks: {
              morning: [
                {
                  name: { vi: "Ho Guom", en: "Hoan Kiem Lake" },
                  fit_reason: { vi: "Gan trung tam", en: "Close to center" },
                  rough_time_signal: { vi: "2 gio", en: "2 hours" },
                  rough_cost_signal: { vi: "thap", en: "low" },
                },
              ],
              afternoon: [
                {
                  name: { vi: "Van Mieu", en: "Temple of Literature" },
                  fit_reason: { vi: "Van hoa", en: "Cultural fit" },
                  rough_time_signal: { vi: "2-3 gio", en: "2-3 hours" },
                  rough_cost_signal: { vi: "thap", en: "low" },
                },
              ],
              evening: [
                {
                  name: { vi: "Pho co", en: "Old Quarter" },
                  fit_reason: { vi: "An toi va dao pho", en: "Dinner and walk" },
                  rough_time_signal: { vi: "3 gio", en: "3 hours" },
                  rough_cost_signal: { vi: "trung binh", en: "medium" },
                },
              ],
            },
          },
        ],
        estimate_notice: {
          vi: "Chi phi chi mang tinh dinh huong",
          en: "Cost is directional only",
          v2_market_accuracy_note:
            "Market-accurate pricing is planned for v2 with data integrations.",
        },
      },
    });

    expect(result.success).toBe(true);
  });

  it("rejects response payload with multi-option bundles", () => {
    const result = planResponseSchema.safeParse({
      schema_version: PLANNER_SCHEMA_VERSION,
      plans: [
        {
          plan_id: "plan_001",
          destination_id: "hanoi-ha-noi",
          start_date: "2026-04-10",
          end_date: "2026-04-12",
          trip_style: "weekend_getaway",
          why_best: [
            { vi: "Phu hop lich nghi", en: "Fits the date window" },
            { vi: "Di chuyen tien", en: "Convenient movement" },
            { vi: "Nhe nha", en: "Balanced pacing" },
          ],
          assumptions: [],
          days: [
            {
              day_number: 1,
              title: { vi: "Ngay 1", en: "Day 1" },
              blocks: { morning: [], afternoon: [], evening: [] },
            },
          ],
          estimate_notice: {
            vi: "Chi phi chi mang tinh dinh huong",
            en: "Cost is directional only",
            v2_market_accuracy_note:
              "Market-accurate pricing is planned for v2 with data integrations.",
          },
        },
      ],
    });

    expect(result.success).toBe(false);
  });

  it("rejects response payload that removes required single-plan sections", () => {
    const result = planResponseSchema.safeParse({
      schema_version: PLANNER_SCHEMA_VERSION,
      plan: {
        plan_id: "plan_001",
        destination_id: "hanoi-ha-noi",
        start_date: "2026-04-10",
        end_date: "2026-04-12",
        trip_style: "weekend_getaway",
        days: [],
      },
    });

    expect(result.success).toBe(false);
  });

  it("locks schema key exports for API and UI stability", () => {
    expect(Object.keys(planRequestSchema.shape)).toEqual([
      "schema_version",
      "destination_id",
      "start_date",
      "end_date",
      "trip_style",
      "budget_tier",
      "start_city",
    ]);

    expect(Object.keys(regenerateRequestSchema.shape)).toEqual([
      "schema_version",
      "plan_id",
      "mode",
    ]);

    expect(Object.keys(planResponseSchema.shape)).toEqual(["schema_version", "plan", "slug"]);
  });

  it("keeps enum schemas aligned with locked enum values", () => {
    const tripStyles = [
      "weekend_getaway",
      "vacation_3_5_day",
      "couple",
      "solo",
      "holiday",
    ];
    for (const value of tripStyles) {
      expect(tripStyleSchema.safeParse(value).success).toBe(true);
    }
    expect(tripStyleSchema.safeParse("group").success).toBe(false);

    for (const value of ["economy", "standard", "comfort"]) {
      expect(budgetTierSchema.safeParse(value).success).toBe(true);
    }
    expect(budgetTierSchema.safeParse("luxury").success).toBe(false);

    const regenerateModes = [
      "more_budget",
      "less_budget",
      "more_relax",
      "more_activities",
      "full_regenerate",
    ];
    for (const value of regenerateModes) {
      expect(regenerateModeSchema.safeParse(value).success).toBe(true);
    }
    expect(regenerateModeSchema.safeParse("fast_mode").success).toBe(false);
  });
});
