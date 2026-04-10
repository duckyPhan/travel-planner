import { buildEnrichedPlanDraft } from "../../../../lib/planner/generation/build-plan-draft";
import {
  PLANNER_SCHEMA_VERSION,
  planRequestSchema,
  planResponseSchema,
} from "../../../../lib/planner/contracts/schemas";
import { savePlan } from "../../../../lib/planner/generation/plan-store";
import { getDestinationContext } from "../../../../lib/retrieval/index";
import { getWeatherForecast } from "../../../../lib/tools/weather";
import { validateItinerary } from "../../../../lib/policy/validate-itinerary";

function jsonResponse(status: number, payload: unknown): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "content-type": "application/json",
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return jsonResponse(400, {
      schema_version: PLANNER_SCHEMA_VERSION,
      error: {
        code: "INVALID_JSON",
        message: "Request body must be valid JSON.",
      },
    });
  }

  const parsed = planRequestSchema.safeParse(body);
  if (!parsed.success) {
    return jsonResponse(400, {
      schema_version: PLANNER_SCHEMA_VERSION,
      error: {
        code: "INVALID_REQUEST",
        message: "Invalid planner request payload.",
        issues: parsed.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
    });
  }

  // Step 1: Retrieve curated destination context (null if not found)
  const context = await getDestinationContext(parsed.data.destination_id);

  // Step 2: Fetch weather forecast — failure must not block plan generation
  const weather = await getWeatherForecast(
    parsed.data.destination_id,
    parsed.data.start_date,
    parsed.data.end_date,
  );

  // Step 3: Build enriched plan draft using curated data when available
  const draft = buildEnrichedPlanDraft(parsed.data, context);

  // Step 4: Run feasibility validation — warnings are soft, never block
  const warnings = validateItinerary(draft, context, weather);

  // Step 5: Merge warnings into plan response
  const enrichedResponse = {
    ...draft,
    plan: {
      ...draft.plan,
      feasibility_warnings: warnings,
    },
  };

  // Step 6: Validate final response shape
  const responseParsed = planResponseSchema.safeParse(enrichedResponse);

  if (!responseParsed.success) {
    return jsonResponse(500, {
      schema_version: PLANNER_SCHEMA_VERSION,
      error: {
        code: "INVALID_RESPONSE",
        message: "Generated plan failed response validation.",
      },
    });
  }

  savePlan(responseParsed.data.plan);

  return jsonResponse(200, responseParsed.data);
}
