// Only the fixed, local WebView origins of the planned Capacitor app may read
// this public endpoint cross-origin. No cookies, tokens or private data.
const localOrigins = new Set(["capacitor://localhost", "https://localhost"]);

export function nativeHomeHeaders(origin: string | null): Headers {
  const headers = new Headers({ "Cache-Control": "no-store", Vary: "Origin" });
  if (origin && localOrigins.has(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Methods", "GET, OPTIONS");
  }
  return headers;
}
