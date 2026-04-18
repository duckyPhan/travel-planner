"use client";

import type { PlanDay, ItineraryItem, CostRange } from "@/lib/planner/contracts/schemas";
import type { FeasibilityWarning } from "@/lib/policy/types";
import { TimelineItem } from "./timeline-item";
import { ConfidenceBadge } from "./confidence-badge";

interface TimelineDayCardProps {
  day: PlanDay;
  dayIndex: number;
  warnings?: FeasibilityWarning[];
  dayCost?: CostRange;
  onItemRef?: (
    dayIndex: number,
    itemIndex: number,
    el: HTMLDivElement | null
  ) => void;
}

const CARD_SHADOW =
  "rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px";

type BlockKey = "morning" | "afternoon" | "evening";

const BLOCK_LABELS: Record<BlockKey, { en: string; vi: string }> = {
  morning: { en: "Morning", vi: "Buoi sang" },
  afternoon: { en: "Afternoon", vi: "Buoi chieu" },
  evening: { en: "Evening", vi: "Buoi toi" },
};

function getWarningForItem(
  warnings: FeasibilityWarning[] | undefined,
  block: BlockKey,
  itemIndex: number
): string | undefined {
  if (!warnings) return undefined;
  const w = warnings.find(
    (w) => w.block === block && w.item_index === itemIndex
  );
  if (!w) return undefined;
  const isVietnamese =
    typeof navigator !== "undefined" && navigator.language.startsWith("vi");
  return isVietnamese ? w.message.vi : w.message.en;
}

export function TimelineDayCard({
  day,
  dayIndex,
  warnings,
  dayCost,
  onItemRef,
}: TimelineDayCardProps) {
  const isVietnamese =
    typeof navigator !== "undefined" && navigator.language.startsWith("vi");

  let globalItemIndex = 0;

  const renderBlock = (blockKey: BlockKey, items: ItineraryItem[]) => {
    if (items.length === 0) return null;

    const label = isVietnamese
      ? BLOCK_LABELS[blockKey].vi
      : BLOCK_LABELS[blockKey].en;

    return (
      <div className="mb-4 last:mb-0">
        <h4
          className="mb-2"
          style={{
            fontSize: 14,
            fontWeight: 600,
            lineHeight: "1.43",
            color: "#6a6a6a",
          }}
        >
          {label}
        </h4>
        <div>
          {items.map((item, idx) => {
            const currentGlobal = globalItemIndex++;
            const warning = getWarningForItem(warnings, blockKey, idx);

            return (
              <TimelineItem
                key={`${blockKey}-${idx}`}
                item={item}
                index={currentGlobal}
                warning={warning}
                isLast={
                  blockKey === "evening" && idx === items.length - 1
                }
                onRef={
                  onItemRef
                    ? (el) => onItemRef(dayIndex, currentGlobal, el)
                    : undefined
                }
              />
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div
      className="bg-white p-6"
      style={{
        borderRadius: 20,
        boxShadow: CARD_SHADOW,
      }}
      data-day={day.day_number}
    >
      <div className="mb-4">
        <span
          style={{ fontSize: 14, fontWeight: 400, color: "#6a6a6a" }}
        >
          {isVietnamese ? `Ngay ${day.day_number}` : `Day ${day.day_number}`}
        </span>
        <h3
          style={{
            fontSize: 20,
            fontWeight: 600,
            color: "#222222",
            letterSpacing: "-0.18px",
            lineHeight: "1.20",
          }}
        >
          {isVietnamese ? day.title.vi : day.title.en}
        </h3>
      </div>

      {renderBlock("morning", day.blocks.morning)}
      {renderBlock("afternoon", day.blocks.afternoon)}
      {renderBlock("evening", day.blocks.evening)}

      {dayCost && (
        <div className="border-t mt-4 pt-3 flex items-center justify-between">
          <span style={{ fontSize: 14, fontWeight: 400, color: "#6a6a6a" }}>
            {isVietnamese ? "Tổng ngày" : "Day total"}
          </span>
          <div className="flex items-center gap-2">
            <span style={{ fontSize: 14, fontWeight: 500, color: "#222222" }}>
              {dayCost.min_vnd.toLocaleString()}–{dayCost.max_vnd.toLocaleString()} VND
            </span>
            <ConfidenceBadge level={dayCost.confidence} />
          </div>
        </div>
      )}
    </div>
  );
}
