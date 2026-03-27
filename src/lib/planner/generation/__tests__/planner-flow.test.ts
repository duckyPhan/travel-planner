import { describe, expect, it } from "vitest";

import { planResponseSchema } from "../../contracts/schemas";
import { buildPlanDraft } from "../build-plan-draft";
import { scoreOneBest } from "../../scoring/score-one-best";

describe("one-best scoring", () => {
  it("prioritizes constraint fit over convenience and budget fit", () => {
    const ranked = scoreOneBest([
      {
        id: "high-constraint",
        constraint_fit: 0.93,
        convenience: 0.4,
        budget_fit: 0.3,
      },
      {
        id: "high-convenience-budget",
        constraint_fit: 0.82,
        convenience: 1,
        budget_fit: 1,
      },
    ]);

    expect(ranked.best.id).toBe("high-constraint");
    expect(ranked.ranked.map((item) => item.id)).toEqual([
      "high-constraint",
      "high-convenience-budget",
    ]);
  });
});

describe("plan draft generator", () => {
  it("returns one plan with inferred assumptions for missing optional fields", () => {
    const result = buildPlanDraft({
      destination_id: "hanoi-ha-noi",
      start_date: "2026-04-10",
      end_date: "2026-04-12",
      trip_style: "weekend_getaway",
    });

    const parsed = planResponseSchema.safeParse(result);
    expect(parsed.success).toBe(true);
    if (!parsed.success) {
      return;
    }

    expect(parsed.data.plan).toBeDefined();
    expect((parsed.data as Record<string, unknown>).plans).toBeUndefined();
    expect(parsed.data.plan.assumptions.length).toBeGreaterThanOrEqual(1);

    const assumptionText = parsed.data.plan.assumptions
      .map((entry) => `${entry.vi} ${entry.en}`.toLowerCase())
      .join(" ");

    expect(assumptionText).toContain("budget");
    expect(assumptionText).toContain("inferred");
  });

  it("generates 3-5 why_best bullets based on score dimensions", () => {
    const result = buildPlanDraft({
      destination_id: "da-nang-da-nang",
      start_date: "2026-05-03",
      end_date: "2026-05-06",
      trip_style: "vacation_3_5_day",
      budget_tier: "standard",
      start_city: "Ho Chi Minh City",
    });

    expect(result.plan.why_best.length).toBeGreaterThanOrEqual(3);
    expect(result.plan.why_best.length).toBeLessThanOrEqual(5);

    const whyBestText = result.plan.why_best
      .map((entry) => `${entry.vi} ${entry.en}`.toLowerCase())
      .join(" ");

    expect(whyBestText).toContain("constraint");
    expect(whyBestText).toContain("convenience");
    expect(whyBestText).toContain("budget");
  });

  it("returns bilingual medium-detail day blocks with morning/afternoon/evening", () => {
    const result = buildPlanDraft({
      destination_id: "khanh-hoa-nha-trang",
      start_date: "2026-06-01",
      end_date: "2026-06-03",
      trip_style: "couple",
      budget_tier: "comfort",
    });

    const firstDay = result.plan.days[0];
    expect(firstDay).toBeDefined();

    for (const blockName of ["morning", "afternoon", "evening"] as const) {
      const block = firstDay.blocks[blockName];
      expect(block.length).toBeGreaterThanOrEqual(1);

      const firstItem = block[0];
      expect(firstItem.name.vi.length).toBeGreaterThan(0);
      expect(firstItem.name.en.length).toBeGreaterThan(0);
      expect(firstItem.fit_reason.vi.length).toBeGreaterThan(0);
      expect(firstItem.fit_reason.en.length).toBeGreaterThan(0);
      expect(firstItem.rough_time_signal.vi.length).toBeGreaterThan(0);
      expect(firstItem.rough_time_signal.en.length).toBeGreaterThan(0);
      expect(firstItem.rough_cost_signal.vi.length).toBeGreaterThan(0);
      expect(firstItem.rough_cost_signal.en.length).toBeGreaterThan(0);
    }
  });
});
