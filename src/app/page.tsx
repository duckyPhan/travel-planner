"use client";

import { useState, useEffect, useCallback } from "react";
import type { PlanRequest, PlanResponse } from "@/lib/planner/contracts/schemas";
import { RegenerateMode } from "@/lib/planner/contracts/enums";
import { PlannerInputPanel } from "@/components/planner/planner-input-panel";
import { ItineraryView } from "@/components/planner/itinerary-view";
import {
  savePlanRequest,
  savePlanResponse,
  loadPlanRequest,
  loadPlanResponse,
} from "@/lib/planner/session/browser-plan-session";

export default function PlannerPage() {
  const [response, setResponse] = useState<PlanResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Hydrate from session storage on mount
  useEffect(() => {
    const storedResponse = loadPlanResponse();
    if (storedResponse) {
      setResponse(storedResponse);
    }
  }, []);

  const handleSubmit = useCallback(async (request: PlanRequest) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/planner/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error?.message || "Failed to generate plan");
        return;
      }

      const responseData = data as PlanResponse;
      setResponse(responseData);
      savePlanRequest(request);
      savePlanResponse(responseData);
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleRegenerate = useCallback(async (mode: RegenerateMode) => {
    if (!response?.plan.plan_id) return;

    setIsRegenerating(true);
    setError(null);

    try {
      const res = await fetch("/api/planner/regenerate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          schema_version: "1.0.0",
          plan_id: response.plan.plan_id,
          mode,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error?.message || "Failed to regenerate plan");
        return;
      }

      const responseData = data as PlanResponse;
      setResponse(responseData);
      savePlanResponse(responseData);
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setIsRegenerating(false);
    }
  }, [response]);

  // Get initial request for hydration
  const [initialRequest, setInitialRequest] = useState<PlanRequest | null>(null);

  useEffect(() => {
    const stored = loadPlanRequest();
    if (stored) {
      setInitialRequest(stored);
    }
  }, []);

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Vietnam Travel Planner
        </h1>
        <p className="text-gray-600 mt-2">
          Plan your perfect Vietnam trip with AI-powered recommendations
        </p>
      </header>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-md">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Panel - Left Side */}
        <div className="lg:col-span-1">
          <div className="lg:sticky lg:top-8">
            <PlannerInputPanel
              onSubmit={handleSubmit}
              isLoading={isLoading}
              initialRequest={initialRequest}
            />
          </div>
        </div>

        {/* Itinerary View - Right Side */}
        <div className="lg:col-span-2">
          {response ? (
            <ItineraryView
              response={response}
              onRegenerate={handleRegenerate}
              isRegenerating={isRegenerating}
            />
          ) : (
            <div className="bg-gray-100 rounded-lg p-8 text-center">
              <div className="text-gray-400 text-lg mb-2">
                No plan generated yet
              </div>
              <p className="text-gray-500">
                Fill in your trip details and click &quot;Generate Plan&quot; to get started.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}