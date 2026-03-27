import { describe, expect, it } from "vitest";

import {
  NON_VIETNAM_DESTINATION_MESSAGE,
  isVietnamDestinationId,
} from "../destinations";
import { BudgetTier, RegenerateMode, TripStyle } from "../enums";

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
