import { describe, expect, it } from "vitest";

import {
  NON_VIETNAM_DESTINATION_MESSAGE,
} from "../../contracts/destinations";
import { BudgetTier, RegenerateMode, TripStyle } from "../../contracts/enums";
import {
  PLANNER_SCHEMA_VERSION,
  planRequestSchema,
  planResponseSchema,
  regenerateRequestSchema,
  regenerateResponseSchema,
} from "../../contracts/schemas";
import { scoreOneBest } from "../../scoring/score-one-best";
import { buildPlanDraft } from "../build-plan-draft";
import { clearPlanStore } from "../plan-store";
import { regeneratePlan } from "../regenerate-plan";
import { POST as planRoutePOST } from "../../../../app/api/planner/plan/route";
import { POST as regenerateRoutePOST } from "../../../../app/api/planner/regenerate/route";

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
      schema_version: PLANNER_SCHEMA_VERSION,
      destination_id: "hanoi-ha-noi",
      start_date: "2026-04-10",
      end_date: "2026-04-12",
      trip_style: TripStyle.WeekendGetaway,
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
      schema_version: PLANNER_SCHEMA_VERSION,
      destination_id: "da-nang-da-nang",
      start_date: "2026-05-03",
      end_date: "2026-05-06",
      trip_style: TripStyle.Vacation3To5Day,
      budget_tier: BudgetTier.Standard,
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
      schema_version: PLANNER_SCHEMA_VERSION,
      destination_id: "khanh-hoa-nha-trang",
      start_date: "2026-06-01",
      end_date: "2026-06-03",
      trip_style: TripStyle.Couple,
      budget_tier: BudgetTier.Comfort,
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

describe("regenerate pipeline", () => {
  const basePlan = buildPlanDraft({
      schema_version: PLANNER_SCHEMA_VERSION,
      destination_id: "hanoi-ha-noi",
    start_date: "2026-07-01",
    end_date: "2026-07-03",
    trip_style: TripStyle.Holiday,
    budget_tier: BudgetTier.Standard,
    start_city: "Ho Chi Minh City",
  }).plan;

  it("supports all regenerate modes with one-best response shape", () => {
    const modes: RegenerateMode[] = [
      RegenerateMode.MoreBudget,
      RegenerateMode.LessBudget,
      RegenerateMode.MoreRelax,
      RegenerateMode.MoreActivities,
      RegenerateMode.FullRegenerate,
    ];

    for (const mode of modes) {
      const response = regeneratePlan(
        {
          schema_version: "1.0.0",
          plan_id: basePlan.plan_id,
          mode,
        },
        basePlan,
      );

      const parsed = regenerateResponseSchema.safeParse(response);
      expect(parsed.success).toBe(true);
      if (!parsed.success) {
        continue;
      }

      expect(parsed.data.plan.plan_id).toContain("plan_");
      expect((parsed.data as Record<string, unknown>).plans).toBeUndefined();

      const assumptionLine = parsed.data.plan.assumptions[0];
      expect(assumptionLine?.en.toLowerCase()).toContain("applied regenerate mode");
    }
  });
});

describe("planner API routes", () => {
  it("POST /api/planner/plan validates request and returns one-best response", async () => {
    clearPlanStore();

    const validRequest = {
      destination_id: "da-nang-da-nang",
      start_date: "2026-08-10",
      end_date: "2026-08-12",
      trip_style: TripStyle.WeekendGetaway,
    };

    const response = await planRoutePOST(
      new Request("http://localhost/api/planner/plan", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(validRequest),
      }),
    );

    expect(response.status).toBe(200);
    const payload = await response.json();

    const parsed = planResponseSchema.safeParse(payload);
    expect(parsed.success).toBe(true);
  });

  it("POST /api/planner/plan returns structured 400 on invalid payload", async () => {
    clearPlanStore();

    const response = await planRoutePOST(
      new Request("http://localhost/api/planner/plan", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          destination_id: "paris-france",
          start_date: "2026-08-10",
          end_date: "2026-08-12",
          trip_style: TripStyle.WeekendGetaway,
        }),
      }),
    );

    expect(response.status).toBe(400);
    const payload = (await response.json()) as {
      error?: { code?: string; issues?: Array<{ message: string }> };
    };

    expect(payload.error?.code).toBe("INVALID_REQUEST");
    const issueText = payload.error?.issues?.map((item) => item.message).join(" ") ?? "";
    expect(issueText).toContain(NON_VIETNAM_DESTINATION_MESSAGE);
  });

  it("POST /api/planner/regenerate validates body and returns updated one-best plan", async () => {
    clearPlanStore();

    const planCreateResponse = await planRoutePOST(
      new Request("http://localhost/api/planner/plan", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          destination_id: "khanh-hoa-nha-trang",
          start_date: "2026-09-01",
          end_date: "2026-09-03",
          trip_style: TripStyle.Couple,
          budget_tier: BudgetTier.Standard,
          start_city: "Da Nang",
        }),
      }),
    );

    const current = (await planCreateResponse.json()) as { plan: { plan_id: string } };

    const response = await regenerateRoutePOST(
      new Request("http://localhost/api/planner/regenerate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          plan_id: current.plan.plan_id,
          mode: "more_activities",
        }),
      }),
    );

    expect(response.status).toBe(200);
    const payload = await response.json();

    const parsed = regenerateResponseSchema.safeParse(payload);
    expect(parsed.success).toBe(true);
    if (!parsed.success) {
      return;
    }

    expect((parsed.data as Record<string, unknown>).plans).toBeUndefined();
    expect(parsed.data.plan.assumptions[0]?.en).toContain("Applied regenerate mode");
  });

  it("POST /api/planner/regenerate returns structured 400 on invalid mode", async () => {
    clearPlanStore();

    const response = await regenerateRoutePOST(
      new Request("http://localhost/api/planner/regenerate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          plan_id: "plan_123",
          mode: "refresh",
        }),
      }),
    );

    expect(response.status).toBe(400);
    const payload = (await response.json()) as {
      error?: { code?: string };
    };

    expect(payload.error?.code).toBe("INVALID_REGENERATE_REQUEST");
  });

  it("planner and regenerate route payloads remain guest-friendly without auth dependencies", async () => {
    clearPlanStore();

    const planResponse = await planRoutePOST(
      new Request("http://localhost/api/planner/plan", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          destination_id: "hanoi-ha-noi",
          start_date: "2026-11-01",
          end_date: "2026-11-03",
          trip_style: TripStyle.Holiday,
        }),
      }),
    );

    expect(planResponse.status).toBe(200);
    const plannedPayload = (await planResponse.json()) as { plan: { plan_id: string } };

    const regenerateResponse = await regenerateRoutePOST(
      new Request("http://localhost/api/planner/regenerate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          plan_id: plannedPayload.plan.plan_id,
          mode: "more_budget",
        }),
      }),
    );

    expect(regenerateResponse.status).toBe(200);
  });
});

describe("contract guards", () => {
  it("keeps request and regenerate schemas enforcing known enum constraints", () => {
    expect(
      planRequestSchema.safeParse({
        destination_id: "ha-giang-ha-giang",
        start_date: "2026-12-01",
        end_date: "2026-12-03",
        trip_style: TripStyle.Holiday,
      }).success,
    ).toBe(true);

    expect(
      planRequestSchema.safeParse({
        destination_id: "ha-giang-ha-giang",
        start_date: "2026-12-01",
        end_date: "2026-12-03",
        trip_style: "unknown_style",
      }).success,
    ).toBe(false);

    expect(
      regenerateRequestSchema.safeParse({
        plan_id: "plan_123",
        mode: "full_regenerate",
      }).success,
    ).toBe(true);

    expect(
      regenerateRequestSchema.safeParse({
        plan_id: "plan_123",
        mode: "unsupported",
      }).success,
    ).toBe(false);
  });
});
