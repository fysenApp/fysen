import { ahaMinMatPilotEnabled } from "../../../../lib/aha-min-mat-pilot";

// Public capability only. Do not read cookies, sessions, or personal data.
export function GET() {
  return Response.json({pilotEnabled:ahaMinMatPilotEnabled,mode:"browser-only"},{headers:{"Cache-Control":"no-store"}});
}
