"use client";

import { useState, useEffect } from "react";
import type { PlanRequest } from "@/lib/planner/contracts/schemas";
import { TripStyle, BudgetTier } from "@/lib/planner/contracts/enums";

interface Destination {
  id: string;
  label: { vi: string; en: string };
}

interface PlannerInputPanelProps {
  onSubmit: (request: PlanRequest) => Promise<void>;
  isLoading: boolean;
  initialRequest?: PlanRequest | null;
}

const TRIP_STYLES: { value: TripStyle; label: string }[] = [
  { value: TripStyle.WeekendGetaway, label: "Weekend Getaway" },
  { value: TripStyle.Vacation3To5Day, label: "3-5 Day Vacation" },
  { value: TripStyle.Couple, label: "Couple Trip" },
  { value: TripStyle.Solo, label: "Solo Trip" },
  { value: TripStyle.Holiday, label: "Holiday" },
];

const BUDGET_TIERS: { value: BudgetTier; label: string }[] = [
  { value: BudgetTier.Economy, label: "Economy" },
  { value: BudgetTier.Standard, label: "Standard" },
  { value: BudgetTier.Comfort, label: "Comfort" },
];

const CARD_SHADOW =
  "rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px";

const INPUT_CLASSES =
  "w-full px-3 py-2 bg-white text-[#222222] border border-[rgba(0,0,0,0.12)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff385c]/40 focus:border-[#ff385c] transition-colors";

export function PlannerInputPanel({
  onSubmit,
  isLoading,
  initialRequest,
}: PlannerInputPanelProps) {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [destinationId, setDestinationId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [tripStyle, setTripStyle] = useState<TripStyle>(TripStyle.Vacation3To5Day);
  const [budgetTier, setBudgetTier] = useState<BudgetTier | undefined>(undefined);
  const [startCity, setStartCity] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/planner/destinations")
      .then((res) => res.json())
      .then((data) => {
        if (data.destinations) {
          setDestinations(data.destinations);
        }
      })
      .catch(() => {
        setError("Failed to load destinations");
      });
  }, []);

  useEffect(() => {
    if (initialRequest) {
      setDestinationId(initialRequest.destination_id || "");
      setStartDate(initialRequest.start_date || "");
      setEndDate(initialRequest.end_date || "");
      setTripStyle(initialRequest.trip_style || TripStyle.Vacation3To5Day);
      setBudgetTier(initialRequest.budget_tier);
      setStartCity(initialRequest.start_city || "");
    }
  }, [initialRequest]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!destinationId || !startDate || !endDate) {
      setError("Please fill in destination and dates");
      return;
    }

    if (new Date(startDate) >= new Date(endDate)) {
      setError("End date must be after start date");
      return;
    }

    const request: PlanRequest = {
      schema_version: "1.0.0",
      destination_id: destinationId,
      start_date: startDate,
      end_date: endDate,
      trip_style: tripStyle,
      budget_tier: budgetTier,
      start_city: startCity || undefined,
    };

    await onSubmit(request);
  };

  const isVietnamese =
    typeof navigator !== "undefined" && navigator.language.startsWith("vi");

  return (
    <div
      className="bg-white p-6"
      style={{ borderRadius: 20, boxShadow: CARD_SHADOW }}
    >
      <h2
        style={{
          fontSize: 20,
          fontWeight: 600,
          color: "#222222",
          letterSpacing: "-0.18px",
          lineHeight: "1.20",
          marginBottom: 16,
        }}
      >
        Plan Your Trip
      </h2>

      {error && (
        <div
          className="mb-4 p-3 rounded-lg text-sm"
          style={{ backgroundColor: "#fce4ec", color: "#c62828" }}
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="destination"
            className="block mb-1"
            style={{ fontSize: 14, fontWeight: 500, color: "#222222" }}
          >
            Destination *
          </label>
          <select
            id="destination"
            value={destinationId}
            onChange={(e) => setDestinationId(e.target.value)}
            className={INPUT_CLASSES}
            required
          >
            <option value="">Select destination...</option>
            {destinations.map((dest) => (
              <option key={dest.id} value={dest.id}>
                {isVietnamese ? dest.label.vi : dest.label.en}
              </option>
            ))}
          </select>
          <p className="mt-1" style={{ fontSize: 12, color: "#6a6a6a" }}>
            V1 supports Vietnam destinations only
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="startDate"
              className="block mb-1"
              style={{ fontSize: 14, fontWeight: 500, color: "#222222" }}
            >
              Start Date *
            </label>
            <input
              type="date"
              id="startDate"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className={INPUT_CLASSES}
              required
            />
          </div>
          <div>
            <label
              htmlFor="endDate"
              className="block mb-1"
              style={{ fontSize: 14, fontWeight: 500, color: "#222222" }}
            >
              End Date *
            </label>
            <input
              type="date"
              id="endDate"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className={INPUT_CLASSES}
              required
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="tripStyle"
            className="block mb-1"
            style={{ fontSize: 14, fontWeight: 500, color: "#222222" }}
          >
            Trip Style *
          </label>
          <select
            id="tripStyle"
            value={tripStyle}
            onChange={(e) => setTripStyle(e.target.value as TripStyle)}
            className={INPUT_CLASSES}
            required
          >
            {TRIP_STYLES.map((style) => (
              <option key={style.value} value={style.value}>
                {style.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="budgetTier"
            className="block mb-1"
            style={{ fontSize: 14, fontWeight: 500, color: "#222222" }}
          >
            Budget (Optional)
          </label>
          <select
            id="budgetTier"
            value={budgetTier || ""}
            onChange={(e) =>
              setBudgetTier((e.target.value as BudgetTier) || undefined)
            }
            className={INPUT_CLASSES}
          >
            <option value="">Let AI decide</option>
            {BUDGET_TIERS.map((tier) => (
              <option key={tier.value} value={tier.value}>
                {tier.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="startCity"
            className="block mb-1"
            style={{ fontSize: 14, fontWeight: 500, color: "#222222" }}
          >
            Start City (Optional)
          </label>
          <input
            type="text"
            id="startCity"
            value={startCity}
            onChange={(e) => setStartCity(e.target.value)}
            placeholder="e.g., Hanoi, Ho Chi Minh City"
            className={INPUT_CLASSES}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 px-4 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            backgroundColor: "#222222",
            color: "#ffffff",
            borderRadius: 8,
            fontSize: 16,
            fontWeight: 500,
          }}
        >
          {isLoading ? "Generating Plan..." : "Generate Plan"}
        </button>
      </form>
    </div>
  );
}
