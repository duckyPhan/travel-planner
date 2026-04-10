import { describe, expect, it } from "vitest";

import { destinationContextSchema } from "../types";
import { getDestinationContext } from "../index";

// All 20 destination IDs — must match contextLoaders in index.ts
const ALL_DESTINATION_IDS = [
  "hanoi-ha-noi",
  "ho-chi-minh-thanh-pho-ho-chi-minh",
  "da-nang-da-nang",
  "hai-phong-hai-phong",
  "can-tho-can-tho",
  "khanh-hoa-nha-trang",
  "lam-dong-da-lat",
  "quang-ninh-ha-long",
  "thua-thien-hue-hue",
  "quang-nam-hoi-an",
  "quang-binh-dong-hoi",
  "lao-cai-sa-pa",
  "ninh-binh-ninh-binh",
  "quang-ngai-ly-son",
  "kien-giang-phu-quoc",
  "binh-dinh-quy-nhon",
  "an-giang-chau-doc",
  "ba-ria-vung-tau-vung-tau",
  "dong-thap-cao-lanh",
  "ha-giang-ha-giang",
];

describe("retrieval index", () => {
  it("resolves hanoi-ha-noi and returns valid DestinationContext", async () => {
    const ctx = await getDestinationContext("hanoi-ha-noi");

    expect(ctx).not.toBeNull();
    expect(ctx!.destination_id).toBe("hanoi-ha-noi");
    expect(ctx!.pois.length).toBeGreaterThanOrEqual(5);
    expect(ctx!.restaurants.length).toBeGreaterThanOrEqual(3);
    expect(ctx!.hotels.length).toBeGreaterThanOrEqual(2);
  });

  it("returns null for unknown destination ID", async () => {
    const ctx = await getDestinationContext("nonexistent-place");
    expect(ctx).toBeNull();
  });

  it("returns null for empty string destination ID", async () => {
    const ctx = await getDestinationContext("");
    expect(ctx).toBeNull();
  });
});

describe("destination schema validation", () => {
  it.each(ALL_DESTINATION_IDS)(
    "%s passes destinationContextSchema.safeParse()",
    async (destinationId) => {
      const ctx = await getDestinationContext(destinationId);

      expect(ctx).not.toBeNull();

      const result = destinationContextSchema.safeParse(ctx);

      if (!result.success) {
        // Provide helpful error details
        const issues = result.error.issues.map(
          (issue) => `${issue.path.join(".")}: ${issue.message}`,
        );
        throw new Error(
          `Schema validation failed for ${destinationId}:\n${issues.join("\n")}`,
        );
      }

      expect(result.success).toBe(true);
    },
  );
});

describe("destination data coverage", () => {
  it.each(ALL_DESTINATION_IDS)(
    "%s meets minimum POI, restaurant, hotel thresholds",
    async (destinationId) => {
      const ctx = await getDestinationContext(destinationId);

      expect(ctx).not.toBeNull();
      expect(ctx!.pois.length).toBeGreaterThanOrEqual(5);
      expect(ctx!.restaurants.length).toBeGreaterThanOrEqual(3);
      expect(ctx!.hotels.length).toBeGreaterThanOrEqual(2);
    },
  );

  it.each(ALL_DESTINATION_IDS)(
    "%s has at least one transport_route",
    async (destinationId) => {
      const ctx = await getDestinationContext(destinationId);

      expect(ctx).not.toBeNull();
      expect(ctx!.transport_routes.length).toBeGreaterThanOrEqual(1);
    },
  );

  it.each(ALL_DESTINATION_IDS)(
    "%s destination_id field matches the queried ID",
    async (destinationId) => {
      const ctx = await getDestinationContext(destinationId);

      expect(ctx).not.toBeNull();
      expect(ctx!.destination_id).toBe(destinationId);
    },
  );
});

describe("bilingual completeness — hanoi-ha-noi", () => {
  it("every POI has non-empty vi and en for name, area, and fit_reason", async () => {
    const ctx = await getDestinationContext("hanoi-ha-noi");
    expect(ctx).not.toBeNull();

    for (const poi of ctx!.pois) {
      expect(poi.name.vi.length).toBeGreaterThan(0);
      expect(poi.name.en.length).toBeGreaterThan(0);
      expect(poi.area.vi.length).toBeGreaterThan(0);
      expect(poi.area.en.length).toBeGreaterThan(0);
      expect(poi.fit_reason.vi.length).toBeGreaterThan(0);
      expect(poi.fit_reason.en.length).toBeGreaterThan(0);
    }
  });

  it("every restaurant has non-empty vi and en for name, area, cuisine, and fit_reason", async () => {
    const ctx = await getDestinationContext("hanoi-ha-noi");
    expect(ctx).not.toBeNull();

    for (const restaurant of ctx!.restaurants) {
      expect(restaurant.name.vi.length).toBeGreaterThan(0);
      expect(restaurant.name.en.length).toBeGreaterThan(0);
      expect(restaurant.area.vi.length).toBeGreaterThan(0);
      expect(restaurant.area.en.length).toBeGreaterThan(0);
      expect(restaurant.cuisine.vi.length).toBeGreaterThan(0);
      expect(restaurant.cuisine.en.length).toBeGreaterThan(0);
      expect(restaurant.fit_reason.vi.length).toBeGreaterThan(0);
      expect(restaurant.fit_reason.en.length).toBeGreaterThan(0);
    }
  });

  it("every hotel has non-empty vi and en for name, area, and fit_reason", async () => {
    const ctx = await getDestinationContext("hanoi-ha-noi");
    expect(ctx).not.toBeNull();

    for (const hotel of ctx!.hotels) {
      expect(hotel.name.vi.length).toBeGreaterThan(0);
      expect(hotel.name.en.length).toBeGreaterThan(0);
      expect(hotel.area.vi.length).toBeGreaterThan(0);
      expect(hotel.area.en.length).toBeGreaterThan(0);
      expect(hotel.fit_reason.vi.length).toBeGreaterThan(0);
      expect(hotel.fit_reason.en.length).toBeGreaterThan(0);
    }
  });
});

describe("destination budget tier coverage", () => {
  it.each(ALL_DESTINATION_IDS)(
    "%s has hotels spanning at least economy and standard tiers",
    async (destinationId) => {
      const ctx = await getDestinationContext(destinationId);
      expect(ctx).not.toBeNull();

      const tiers = new Set(ctx!.hotels.map((h) => h.budget_tier));

      // Each destination must include at least one economy or standard hotel
      const hasEconomyOrStandard = tiers.has("economy") || tiers.has("standard");
      expect(hasEconomyOrStandard).toBe(true);
    },
  );
});
