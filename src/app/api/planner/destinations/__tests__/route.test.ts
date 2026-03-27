import { describe, expect, it } from "vitest";

import { VIETNAM_DESTINATIONS } from "../../../../../lib/planner/contracts/destinations";
import {
  buildPlannerDestinationsPayload,
  GET,
} from "../route";

describe("destinations route", () => {
  it("builds vietnam-only payload from shared catalog", () => {
    const payload = buildPlannerDestinationsPayload();

    expect(payload.schema_version).toBe("1.0.0");
    expect(payload.destinations.length).toBe(VIETNAM_DESTINATIONS.length);

    for (const destination of payload.destinations) {
      expect(destination.country_code).toBe("VN");
      expect(destination.id.length).toBeGreaterThan(0);
      expect(destination.province.vi.length).toBeGreaterThan(0);
      expect(destination.province.en.length).toBeGreaterThan(0);
      expect(destination.city.vi.length).toBeGreaterThan(0);
      expect(destination.city.en.length).toBeGreaterThan(0);
      expect(destination.label.vi.length).toBeGreaterThan(0);
      expect(destination.label.en.length).toBeGreaterThan(0);

      const inCatalog = VIETNAM_DESTINATIONS.some((item) => item.id === destination.id);
      expect(inCatalog).toBe(true);
    }
  });

  it("does not expose free-text destination fields", () => {
    const payload = buildPlannerDestinationsPayload() as Record<string, unknown>;

    expect(payload.create_destination).toBeUndefined();
    expect(payload.allow_custom_destination).toBeUndefined();
  });

  it("GET returns dropdown-consumable payload", async () => {
    const response = await GET();
    expect(response.status).toBe(200);

    const payload = (await response.json()) as {
      schema_version: string;
      destinations: unknown[];
    };

    expect(payload.schema_version).toBe("1.0.0");
    expect(Array.isArray(payload.destinations)).toBe(true);
  });
});
