import type { WeatherForecast } from "./types";

export const DESTINATION_COORDS: Record<string, { lat: number; lng: number }> =
  {
    "hanoi-ha-noi": { lat: 21.0285, lng: 105.8542 },
    "ho-chi-minh-thanh-pho-ho-chi-minh": { lat: 10.8231, lng: 106.6297 },
    "da-nang-da-nang": { lat: 16.0544, lng: 108.2022 },
    "hai-phong-hai-phong": { lat: 20.8449, lng: 106.6881 },
    "can-tho-can-tho": { lat: 10.0452, lng: 105.7469 },
    "khanh-hoa-nha-trang": { lat: 12.2388, lng: 109.1967 },
    "lam-dong-da-lat": { lat: 11.9404, lng: 108.4583 },
    "quang-ninh-ha-long": { lat: 20.9101, lng: 107.1839 },
    "thua-thien-hue-hue": { lat: 16.4637, lng: 107.5909 },
    "quang-nam-hoi-an": { lat: 15.8801, lng: 108.338 },
    "quang-binh-dong-hoi": { lat: 17.4833, lng: 106.6 },
    "lao-cai-sa-pa": { lat: 22.338, lng: 103.844 },
    "ninh-binh-ninh-binh": { lat: 20.2506, lng: 105.9745 },
    "quang-ngai-ly-son": { lat: 15.3833, lng: 109.1167 },
    "kien-giang-phu-quoc": { lat: 10.2277, lng: 103.9631 },
    "binh-dinh-quy-nhon": { lat: 13.783, lng: 109.2195 },
    "an-giang-chau-doc": { lat: 10.7011, lng: 105.1228 },
    "ba-ria-vung-tau-vung-tau": { lat: 10.346, lng: 107.0841 },
    "dong-thap-cao-lanh": { lat: 10.4602, lng: 105.6333 },
    "ha-giang-ha-giang": { lat: 22.8026, lng: 104.9783 },
  };

/**
 * Returns true if WMO weather code indicates rain/precipitation.
 * Covered ranges:
 *   51-57: Drizzle
 *   61-67: Rain
 *   80-82: Showers
 *   95-99: Thunderstorm
 */
export function isRainyDay(weatherCode: number): boolean {
  return (
    (weatherCode >= 51 && weatherCode <= 67) ||
    (weatherCode >= 80 && weatherCode <= 82) ||
    (weatherCode >= 95 && weatherCode <= 99)
  );
}

// In-memory TTL cache keyed by `${destinationId}:${startDate}:${endDate}`
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

interface CacheEntry {
  data: WeatherForecast;
  expires: number;
}

const weatherCache = new Map<string, CacheEntry>();

/** Clear the weather cache — intended for use in tests. */
export function clearWeatherCache(): void {
  weatherCache.clear();
}

/**
 * Fetches a weather forecast from Open-Meteo for the given destination and
 * date range. Returns null if:
 *   - The destination ID is not in DESTINATION_COORDS
 *   - The network request fails or returns a non-OK status
 *   - The response cannot be parsed
 *
 * Results are cached in-memory for 6 hours per (destination, startDate,
 * endDate) combination.
 */
export async function getWeatherForecast(
  destinationId: string,
  startDate: string,
  endDate: string,
): Promise<WeatherForecast | null> {
  const coords = DESTINATION_COORDS[destinationId];
  if (!coords) {
    return null;
  }

  const cacheKey = `${destinationId}:${startDate}:${endDate}`;
  const cached = weatherCache.get(cacheKey);
  if (cached && cached.expires > Date.now()) {
    return cached.data;
  }

  try {
    const params = new URLSearchParams({
      latitude: String(coords.lat),
      longitude: String(coords.lng),
      daily:
        "weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum",
      timezone: "Asia/Bangkok",
      start_date: startDate,
      end_date: endDate,
    });

    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?${params.toString()}`,
    );

    if (!response.ok) {
      return null;
    }

    const json = (await response.json()) as {
      daily?: {
        time?: string[];
        weather_code?: number[];
        temperature_2m_max?: number[];
        temperature_2m_min?: number[];
        precipitation_sum?: number[];
      };
    };

    const daily = json.daily;
    if (
      !daily ||
      !daily.time ||
      !daily.weather_code ||
      !daily.temperature_2m_max ||
      !daily.temperature_2m_min ||
      !daily.precipitation_sum
    ) {
      return null;
    }

    const forecast: WeatherForecast = {
      destination_id: destinationId,
      daily: daily.time.map((date, index) => ({
        date,
        weather_code: daily.weather_code![index] ?? 0,
        temp_max: daily.temperature_2m_max![index] ?? 0,
        temp_min: daily.temperature_2m_min![index] ?? 0,
        precipitation_sum: daily.precipitation_sum![index] ?? 0,
      })),
    };

    weatherCache.set(cacheKey, {
      data: forecast,
      expires: Date.now() + CACHE_TTL_MS,
    });

    return forecast;
  } catch {
    return null;
  }
}
