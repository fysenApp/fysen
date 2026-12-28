import { dishBrowseResponseSchema } from "@fysen/contracts/dish-browse";
import type { HomeData } from "./home-data";
import type { ArchivedMatlystCoverage } from "./archived-matlyst-coverage";

export const nativeHomeEndpoint = "https://fysen.vercel.app/api/native/home";

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function safeSourceUrl(value: unknown): boolean {
  if (typeof value !== "string") return false;
  try { const url = new URL(value); return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password; } catch { return false; }
}
function coverage(value: unknown): value is ArchivedMatlystCoverage {
  if (!record(value) || typeof value.archiveDate !== "string" || !Number.isFinite(Date.parse(value.archiveDate)) || !record(value.byDish)) return false;
  if (value.lastRefreshAt !== undefined && (typeof value.lastRefreshAt !== "string" || !Number.isFinite(Date.parse(value.lastRefreshAt)))) return false;
  return Object.values(value.byDish).every((entry) => {
    if (!record(entry) || typeof entry.restaurantCount !== "number" || !Number.isSafeInteger(entry.restaurantCount) ||
        entry.restaurantCount < 0 || !Array.isArray(entry.restaurantExamples) || entry.restaurantCount !== entry.restaurantExamples.length) return false;
    return entry.restaurantExamples.every((row: unknown) => record(row) &&
      typeof row.id === "string" && typeof row.name === "string" && typeof row.address === "string" &&
      safeSourceUrl(row.sourceUrl) && typeof row.observedAt === "string" && Number.isFinite(Date.parse(row.observedAt)));
  });
}
export function parseNativeHomeData(value: unknown, city = "Oslo"): HomeData {
  if (!record(value) || value.version !== 1 || value.city !== city) throw new Error("Unknown home response");
  const browseData = value.browseData === null ? null : dishBrowseResponseSchema.parse(value.browseData);
  if (browseData && browseData.city !== city) throw new Error("Unexpected browse city");
  if (value.archiveCoverage !== null && !coverage(value.archiveCoverage)) throw new Error("Invalid menu evidence");
  return { browseData, archiveCoverage: value.archiveCoverage };
}
export async function fetchNativeHomeData(signal: AbortSignal, city = "Oslo"): Promise<HomeData> {
  const url = city === "Oslo" ? nativeHomeEndpoint : nativeHomeEndpoint + "?" + new URLSearchParams({ city });
  const response = await fetch(url, { signal, credentials: "omit", cache: "no-store",
    redirect: "error", headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error("Fysen home unavailable");
  return parseNativeHomeData(await response.json(), city);
}
