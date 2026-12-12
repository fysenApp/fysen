import { loadSearchData } from "../../../../lib/search-data";
import { nativeHomeHeaders } from "../../../../lib/native-home-origin";
import { nordicCities } from "../../../../lib/public-path";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const headers = nativeHomeHeaders(request.headers.get("Origin"));
  const params = new URL(request.url).searchParams;
  const city = params.get("city")?.trim() || "Oslo";
  const q = params.get("q")?.trim() ?? "";
  if (!nordicCities.some((entry) => entry.name === city) || q.length > 80 || q.length === 1) {
    return Response.json({ error: "Ugyldig søk" }, { status: 400, headers });
  }
  const expandNordicNames = process.env.NEXT_PUBLIC_FYSEN_LANGUAGE_PREVIEW === "true";
  const { browseState, data, error, hasArchive, archiveMatches, archivedDishes, liveDishes, eligibleLive } =
    await loadSearchData(q, city, null, null, "relevance", expandNordicNames);
  return Response.json({ version: 1, city, q, browseData: browseState.data, browseError: browseState.error,
    searchData: data ? { ...data, results: eligibleLive } : null,
    searchLimitReached: Boolean(data && data.complete !== true && data.results.length >= 20),
    error, hasArchive, archiveMatches, archivedDishes, liveDishes }, { headers });
}

export function OPTIONS(request: Request) {
  return new Response(null, { status: 204, headers: nativeHomeHeaders(request.headers.get("Origin")) });
}
