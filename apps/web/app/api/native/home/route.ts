import { loadHomeData } from "../../../../lib/home-data";
import { nativeHomeHeaders } from "../../../../lib/native-home-origin";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const data = await loadHomeData();
  return Response.json({ version: 1, city: "Oslo", ...data }, {
    headers: nativeHomeHeaders(request.headers.get("Origin")),
  });
}

export function OPTIONS(request: Request) {
  return new Response(null, { status: 204, headers: nativeHomeHeaders(request.headers.get("Origin")) });
}
