import type { PlanResponse } from "../../planner/contracts/schemas";
import type { FeasibilityWarning } from "../types";

/**
 * Checks each day/block for too many items packed in.
 * >2 items in a block => info, >3 items => warning.
 */
export function checkTimeOverlaps(plan: PlanResponse): FeasibilityWarning[] {
  const warnings: FeasibilityWarning[] = [];
  const blocks = ["morning", "afternoon", "evening"] as const;

  for (const day of plan.plan.days) {
    for (const block of blocks) {
      const items = day.blocks[block];
      if (items.length > 3) {
        warnings.push({
          day_number: day.day_number,
          block,
          item_index: 0,
          rule: "time_overlap",
          severity: "warning",
          message: {
            vi: `Ngày ${day.day_number} buổi ${block === "morning" ? "sáng" : block === "afternoon" ? "chiều" : "tối"} có ${items.length} hoạt động — có thể bị trùng giờ.`,
            en: `Day ${day.day_number} ${block} block has ${items.length} items — time overlap likely.`,
          },
        });
      } else if (items.length > 2) {
        warnings.push({
          day_number: day.day_number,
          block,
          item_index: 0,
          rule: "time_overlap",
          severity: "info",
          message: {
            vi: `Ngày ${day.day_number} buổi ${block === "morning" ? "sáng" : block === "afternoon" ? "chiều" : "tối"} có ${items.length} hoạt động — lịch khá dày.`,
            en: `Day ${day.day_number} ${block} block has ${items.length} items — schedule is full.`,
          },
        });
      }
    }
  }

  return warnings;
}
