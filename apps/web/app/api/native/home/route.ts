import { loadHomeData } from "../../../../lib/home-data";
import { canonicalCity } from "../../../../lib/native-city";
import { nativeHomeHeaders } from "../../../../lib/native-home-origin";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const headers = nativeHomeHeaders(request.headers.get("Origin"));
  const raw = new URL(request.url).searchParams.get("city") ?? "Oslo";
  const city = canonicalCity(raw);
  if (!city) return Response.json({ error: "Ukjent by" }, { status: 400, headers });
  const data = await loadHomeData(city);
  return Response.json({ version: 1, city, ...data }, {
    headers: nativeHomeHeaders(request.headers.get("Origin")),
  });
}

export function OPTIONS(request: Request) {
  return new Response(null, { status: 204, headers: nativeHomeHeaders(request.headers.get("Origin")) });
}
