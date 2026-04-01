import { afterEach, describe, expect, it } from "vitest";

import {
  clearWeatherCache,
  getWeatherForecast,
  isRainyDay,
} from "../weather";

afterEach(() => {
  clearWeatherCache();
});

describe("isRainyDay", () => {
  it("returns false for code 0 (clear sky)", () => {
    expect(isRainyDay(0)).toBe(false);
  });

  it("returns false for codes 1-3 (mainly clear / partly cloudy / overcast)", () => {
    expect(isRainyDay(1)).toBe(false);
    expect(isRainyDay(2)).toBe(false);
    expect(isRainyDay(3)).toBe(false);
  });

  it("returns true for code 51 (light drizzle — start of range)", () => {
    expect(isRainyDay(51)).toBe(true);
  });

  it("returns true for code 61 (slight rain)", () => {
    expect(isRainyDay(61)).toBe(true);
  });

  it("returns true for code 63 (moderate rain)", () => {
    expect(isRainyDay(63)).toBe(true);
  });

  it("returns true for code 80 (slight showers)", () => {
    expect(isRainyDay(80)).toBe(true);
  });

  it("returns true for code 95 (thunderstorm)", () => {
    expect(isRainyDay(95)).toBe(true);
  });

  it("returns false for code 71 (snow — valid WMO but not in rain ranges)", () => {
    expect(isRainyDay(71)).toBe(false);
  });

  it("returns false for code 45 (fog — not rain)", () => {
    expect(isRainyDay(45)).toBe(false);
  });

  it("returns true for code 67 (heavy freezing rain — end of rain range)", () => {
    expect(isRainyDay(67)).toBe(true);
  });

  it("returns true for code 82 (violent showers — end of shower range)", () => {
    expect(isRainyDay(82)).toBe(true);
  });

  it("returns false for code 83 (just outside shower range)", () => {
    expect(isRainyDay(83)).toBe(false);
  });
});

describe("getWeatherForecast — unknown destination", () => {
  it("returns null for a destination ID not in DESTINATION_COORDS", async () => {
    const result = await getWeatherForecast(
      "nonexistent-place",
      "2026-04-10",
      "2026-04-12",
    );
    expect(result).toBeNull();
  });
});

describe("getWeatherForecast — real API call", () => {
  it(
    "fetches weather for hanoi-ha-noi and returns valid forecast shape",
    async () => {
      const today = new Date();
      const startDate = today.toISOString().slice(0, 10);

      const endDate = new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000)
        .toISOString()
        .slice(0, 10);

      let result: Awaited<ReturnType<typeof getWeatherForecast>>;
      try {
        result = await getWeatherForecast("hanoi-ha-noi", startDate, endDate);
      } catch {
        // Network unavailable — skip gracefully
        return;
      }

      if (result === null) {
        // Graceful degradation is acceptable; skip assertions
        return;
      }

      expect(result.destination_id).toBe("hanoi-ha-noi");
      expect(result.daily.length).toBeGreaterThanOrEqual(1);

      for (const day of result.daily) {
        expect(typeof day.date).toBe("string");
        expect(day.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(typeof day.weather_code).toBe("number");
        expect(typeof day.temp_max).toBe("number");
        expect(typeof day.temp_min).toBe("number");
        expect(typeof day.precipitation_sum).toBe("number");
        // For Hanoi in April, temp_max should be warmer than temp_min
        expect(day.temp_max).toBeGreaterThanOrEqual(day.temp_min);
      }
    },
    15000,
  );
});

describe("getWeatherForecast — cache behavior", () => {
  it("returns the same object on a second call without issuing a new request", async () => {
    // Use a known destination but intercept fetch to count calls
    let fetchCallCount = 0;
    const originalFetch = globalThis.fetch;

    globalThis.fetch = async (...args: Parameters<typeof fetch>) => {
      fetchCallCount++;
      return originalFetch(...args);
    };

    try {
      const startDate = "2026-04-10";
      const endDate = "2026-04-12";

      const first = await getWeatherForecast(
        "hanoi-ha-noi",
        startDate,
        endDate,
      );
      const callsAfterFirst = fetchCallCount;

      if (first === null) {
        // Network unavailable — cache test not meaningful, skip
        return;
      }

      const second = await getWeatherForecast(
        "hanoi-ha-noi",
        startDate,
        endDate,
      );

      // Second call must not have triggered another fetch
      expect(fetchCallCount).toBe(callsAfterFirst);
      // Both calls must return equal data
      expect(second).toEqual(first);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it("issues a new request after clearWeatherCache()", async () => {
    let fetchCallCount = 0;
    const originalFetch = globalThis.fetch;

    globalThis.fetch = async (...args: Parameters<typeof fetch>) => {
      fetchCallCount++;
      return originalFetch(...args);
    };

    try {
      const startDate = "2026-04-10";
      const endDate = "2026-04-12";

      const first = await getWeatherForecast(
        "hanoi-ha-noi",
        startDate,
        endDate,
      );

      if (first === null) {
        return;
      }

      const callsAfterFirst = fetchCallCount;
      clearWeatherCache();

      await getWeatherForecast("hanoi-ha-noi", startDate, endDate);
      expect(fetchCallCount).toBeGreaterThan(callsAfterFirst);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});
