import type { PlanResponse } from "../contracts/schemas";

const planStore = new Map<string, PlanResponse["plan"]>();

export function savePlan(plan: PlanResponse["plan"]): void {
  planStore.set(plan.plan_id, plan);
}

export function getPlanById(planId: string): PlanResponse["plan"] | undefined {
  return planStore.get(planId);
}

export function clearPlanStore(): void {
  planStore.clear();
}
