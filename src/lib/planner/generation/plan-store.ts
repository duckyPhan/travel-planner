import type { PlanResponse } from "../contracts/schemas";
import { prisma } from "@/lib/db/prisma";
import { nanoid } from "nanoid";

const planCache = new Map<string, PlanResponse["plan"]>();

/**
 * Save a plan to the in-memory cache and persist to PostgreSQL.
 * Returns the shareable slug for the stored plan.
 */
export async function savePlan(
  plan: PlanResponse["plan"]
): Promise<string> {
  planCache.set(plan.plan_id, plan);
  const slug = nanoid(8);
  await prisma.plan.create({
    data: {
      slug,
      destination_id: plan.destination_id,
      plan_data: plan as unknown as Record<string, unknown>,
    },
  });
  return slug;
}

export function getPlanById(
  planId: string
): PlanResponse["plan"] | undefined {
  return planCache.get(planId);
}

export async function getPlanBySlug(slug: string) {
  return prisma.plan.findUnique({ where: { slug } });
}

export function clearPlanStore(): void {
  planCache.clear();
}
