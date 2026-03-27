import { getPlannerDestinationOptions } from "../../../../lib/planner/contracts/destination-options";
import { PLANNER_SCHEMA_VERSION } from "../../../../lib/planner/contracts/schemas";

export type PlannerDestinationsResponse = {
  schema_version: string;
  destinations: ReturnType<typeof getPlannerDestinationOptions>;
};

export function buildPlannerDestinationsPayload(): PlannerDestinationsResponse {
  return {
    schema_version: PLANNER_SCHEMA_VERSION,
    destinations: getPlannerDestinationOptions(),
  };
}

export async function GET(): Promise<Response> {
  const payload = buildPlannerDestinationsPayload();

  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      "content-type": "application/json",
    },
  });
}
