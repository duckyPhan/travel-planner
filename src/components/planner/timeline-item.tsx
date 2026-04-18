"use client";

import type { ItineraryItem } from "@/lib/planner/contracts/schemas";
import { TimelineConnector } from "./timeline-connector";

interface TimelineItemProps {
  item: ItineraryItem;
  index: number;
  active?: boolean;
  warning?: string;
  isLast?: boolean;
  onRef?: (el: HTMLDivElement | null) => void;
}

export function TimelineItem({
  item,
  index,
  active = false,
  warning,
  isLast = false,
  onRef,
}: TimelineItemProps) {
  const isVietnamese =
    typeof navigator !== "undefined" && navigator.language.startsWith("vi");

  return (
    <div ref={onRef} className="flex gap-3" data-item-index={index}>
      <TimelineConnector active={active} isLast={isLast} />
      <div className="flex-1 pb-4 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span
              className="font-medium leading-[1.25]"
              style={{ fontSize: 16, color: "#222222" }}
            >
              {isVietnamese ? item.name.vi : item.name.en}
            </span>
            {warning && (
              <span
                className="inline-block ml-2 px-2 py-0.5 align-middle"
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  lineHeight: "1.33",
                  backgroundColor: "#fff8e1",
                  color: "#f57f17",
                  borderRadius: 14,
                }}
                title={warning}
              >
                {isVietnamese ? "Luu y" : "Warning"}
              </span>
            )}
          </div>
          <span
            className="shrink-0 text-right"
            style={{ fontSize: 14, fontWeight: 400, color: "#6a6a6a" }}
          >
            {isVietnamese
              ? item.rough_cost_signal.vi
              : item.rough_cost_signal.en}
          </span>
        </div>
        <p
          className="mt-0.5 leading-[1.43]"
          style={{ fontSize: 14, fontWeight: 400, color: "#6a6a6a" }}
        >
          {isVietnamese ? item.fit_reason.vi : item.fit_reason.en}
        </p>
        <span
          className="mt-0.5 inline-block leading-[1.43]"
          style={{ fontSize: 14, fontWeight: 400, color: "#6a6a6a" }}
        >
          {isVietnamese
            ? item.rough_time_signal.vi
            : item.rough_time_signal.en}
        </span>
      </div>
    </div>
  );
}
