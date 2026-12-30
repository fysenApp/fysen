import { chromium, type BrowserContext, type Route, type Page } from "playwright-core";
import { sha256 } from "@fysen/menu-core";
import { captureBastardPublicTabs, type BastardTabSnapshot } from "./nordic-bastard-browser-tabs.js";
import { assertPublicHttpUrl } from "./security.js";
import {
  HttpMenuClient,
  MenuFetchError,
  type MenuHttpFetchResult,
} from "./http-client.js";

const MAX_RENDERED_HTML_BYTES = 2 * 1024 * 1024;
const MAX_BROWSER_ROUTE_EVENTS = 1000;
const MAX_BROWSER_NETWORK_REQUESTS = 120;
const NAVIGATION_TIMEOUT_MS = 15_000;
const NETWORK_IDLE_TIMEOUT_MS = 5_000;
const RENDER_READINESS_TIMEOUT_MS = 10_000;
const MAX_RENDER_READINESS_TEXTS = 8;

const blockedResourceTypes = new Set([
  "image",
  "media",
  "font",
  "texttrack",
  "eventsource",
  "websocket",
]);

const nonEssentialTelemetryHosts = new Set([
  "google-analytics.com",
  "www.google-analytics.com",
]);

const googleMeasurementPathPrefixes = [
  "/ccm/collect",
  "/pagead/",
  "/rmkt/collect/",
  "/ads/ga-audiences",
] as const;

type RenderedMenuFetch = Extract<MenuHttpFetchResult, { readonly kind: "content" }>;

export interface BrowserMenuSourceSupport {
  readonly redirectOrigins: readonly string[];
  readonly browserDataOrigins: readonly string[];
  readonly browserBlockedOrigins?: readonly string[];
}

export interface BrowserMenuSource {
  readonly url: string;
  readonly userAgent: string;
  readonly sourceSupport?: BrowserMenuSourceSupport;
  readonly readinessTexts?: readonly string[];
}

export interface BrowserRequestPolicyInput {
  readonly sourceOrigin: string;
  readonly requestUrl: string;
  readonly resourceType: string;
  readonly requestMethod?: string;
  readonly documentFrame?: "main" | "subframe" | "unknown";
  readonly redirectOrigins?: readonly string[];
  readonly browserDataOrigins?: readonly string[];
  readonly browserBlockedOrigins?: readonly string[];
}

export type BrowserRequestDecision =
  | { readonly action: "allow"; readonly validatePublicNetwork: true }
  | { readonly action: "block"; readonly reason: string; readonly fatal: boolean };

export interface BrowserRequestBudget {
  readonly routeEvents: number;
  readonly networkRequests: number;
}

export type BrowserRequestBudgetViolation =
  | {
      readonly code: "BROWSER_ROUTE_EVENT_LIMIT" | "BROWSER_REQUEST_LIMIT";
      readonly message: string;
    }
  | null;

export interface BrowserRequestBudgetResult {
  readonly budget: BrowserRequestBudget;
  readonly violation: BrowserRequestBudgetViolation;
}

export function normalizedBrowserReadinessTexts(
  values: readonly string[] | undefined,
): readonly string[] {
  if (!values) return [];
  return Array.from(
    new Set(values.map((value) => value.trim()).filter((value) => value.length > 0)),
  ).slice(0, MAX_RENDER_READINESS_TEXTS);
}

function normalizedHostname(hostname: string): string {
  return hostname.toLowerCase().replace(/\.$/u, "");
}

function isNonEssentialTelemetryRequest(requestUrl: URL): boolean {
  const hostname = normalizedHostname(requestUrl.hostname);
  if (
    nonEssentialTelemetryHosts.has(hostname) ||
    hostname.endsWith(".google-analytics.com")
  ) {
    return true;
  }

  if (hostname !== "www.google.com" && hostname !== "google.com") return false;
  // Exact Google Analytics collection endpoint. Still blocked; never allow
  // a whole /g/ family. Bastard's archived run 48619363083 observed a
  // POST in that family; only this known endpoint is non-fatal.
  if (requestUrl.pathname === "/g/collect") return true;
  return googleMeasurementPathPrefixes.some((prefix) =>
    requestUrl.pathname.startsWith(prefix),
  );
}

export function browserRequestDecision(input: BrowserRequestPolicyInput): BrowserRequestDecision {
  if (blockedResourceTypes.has(input.resourceType)) {
    return { action: "block", reason: `blocked resource type: ${input.resourceType}`, fatal: false };
  }

  let requestUrl: URL;
  try {
    requestUrl = new URL(input.requestUrl);
  } catch {
    return { action: "block", reason: "invalid request URL", fatal: true };
  }

  if (requestUrl.protocol !== "https:") {
    return { action: "block", reason: `browser request must use HTTPS: ${requestUrl.protocol}`, fatal: true };
  }

  if (input.resourceType !== "document" && isNonEssentialTelemetryRequest(requestUrl)) {
    return {
      action: "block",
      reason: `blocked non-essential telemetry origin: ${requestUrl.origin}`,
      fatal: false,
    };
  }

  // Archived run 48798807414 observed a third-party POST in the /events
  // family. An exact event POST must never leave the browser. Permit
  // read-only DOM capture to continue only if all visible menu checks pass.
  if (input.sourceOrigin === "https://www.bastard.is" &&
      requestUrl.origin === "https://fh-118116076e9a4c2a96a99fbb70bea2a0.ecs.us-west-2.on.aws" &&
      requestUrl.pathname === "/events" && input.requestMethod === "POST" &&
      (input.resourceType === "fetch" || input.resourceType === "xhr")) {
    return { action: "block", reason: "blocked external Bastard event POST", fatal: false };
  }

  // Run 48960987500 independently reproduced a blocked POST in the
  // Cloud Run /events family. Only the exact endpoint can be ignored;
  // no request is forwarded and all other cross-origin checks remain.
  if (input.sourceOrigin === "https://www.bastard.is" &&
      requestUrl.origin === "https://cvw425zxroht.cloud.run" &&
      requestUrl.pathname === "/events" && input.requestMethod === "POST" &&
      (input.resourceType === "fetch" || input.resourceType === "xhr")) {
    return { action: "block", reason: "blocked external Bastard Cloud Run event POST", fatal: false };
  }

  // Run 49035584451 identified a Facebook tracking document in a child frame.
  // Run 49082423788 confirmed a POST to the exact tracking path.
  // Both GET and POST remain blocked; only this known child-frame event
  // is non-fatal. Main/unknown frames and other paths stay fatal.
  if (input.sourceOrigin === "https://www.bastard.is" &&
      requestUrl.origin === "https://www.facebook.com" &&
      requestUrl.pathname === "/tr/" &&
      input.resourceType === "document" &&
      (input.requestMethod === "GET" || input.requestMethod === "POST") &&
      input.documentFrame === "subframe") {
    return { action: "block", reason: "blocked Bastard Facebook tracking subframe", fatal: false };
  }

  if ((input.browserBlockedOrigins ?? []).includes(requestUrl.origin)) {
    return {
      action: "block",
      reason: `explicitly blocked browser origin: ${requestUrl.origin}`,
      fatal: false,
    };
  }

  const documentOrigins = new Set([input.sourceOrigin, ...(input.redirectOrigins ?? [])]);
  const dataOrigins = new Set([...documentOrigins, ...(input.browserDataOrigins ?? [])]);
  const allowedOrigins = input.resourceType === "document" ? documentOrigins : dataOrigins;

  if (
    (input.resourceType === "document" || input.resourceType === "xhr" || input.resourceType === "fetch") &&
    !allowedOrigins.has(requestUrl.origin)
  ) {
    return {
      action: "block",
      reason: `cross-origin ${input.resourceType} requires explicit source support: ${requestUrl.origin}`,
      fatal: true,
    };
  }

  return { action: "allow", validatePublicNetwork: true };
}

export function accountBrowserRequest(
  current: BrowserRequestBudget,
  decision: BrowserRequestDecision,
): BrowserRequestBudgetResult {
  const routeEvents = current.routeEvents + 1;
  if (routeEvents > MAX_BROWSER_ROUTE_EVENTS) {
    return {
      budget: { routeEvents, networkRequests: current.networkRequests },
      violation: {
        code: "BROWSER_ROUTE_EVENT_LIMIT",
        message: `Rendered source exceeded ${MAX_BROWSER_ROUTE_EVENTS} browser route events`,
      },
    };
  }

  if (decision.action === "block") {
    return {
      budget: { routeEvents, networkRequests: current.networkRequests },
      violation: null,
    };
  }

  const networkRequests = current.networkRequests + 1;
  if (networkRequests > MAX_BROWSER_NETWORK_REQUESTS) {
    return {
      budget: { routeEvents, networkRequests },
      violation: {
        code: "BROWSER_REQUEST_LIMIT",
        message: `Rendered source exceeded ${MAX_BROWSER_NETWORK_REQUESTS} allowed browser network requests`,
      },
    };
  }

  return {
    budget: { routeEvents, networkRequests },
    violation: null,
  };
}

// Classify the unresolved Bastard request without logging arbitrary paths,
// query values, bodies, or changing the network decision.
export function bastardCloudRunRequestFamily(sourceOrigin:string,requestUrl:string,method:string){
 try{
  const url=new URL(requestUrl);
  if(sourceOrigin!=="https://www.bastard.is"||url.origin!=="https://cvw425zxroht.cloud.run")return "";
  const family=["/analytics","/telemetry","/collect","/events","/track","/api","/v1","/v2","/graphql","/menu","/health"].find(p=>url.pathname===p||url.pathname.startsWith(p+"/"));
  const safeMethod=["GET","HEAD","POST","PUT","PATCH","DELETE","OPTIONS"].includes(method)?method:"OTHER";
  return "; request family="+(url.pathname==="/"?"/":family??"unclassified")+"; method="+safeMethod;
 }catch{return "";}
}

// Distinguish a failed exact-pixel policy match from a broader path family.
 // Report the same frame classification used in the decision, not a second lookup.
export function bastardFacebookDocumentDiagnostic(input: BrowserRequestPolicyInput): string {
  try {
    const url = new URL(input.requestUrl);
    if (input.sourceOrigin !== "https://www.bastard.is" ||
        url.origin !== "https://www.facebook.com" || input.resourceType !== "document") return "";
    const family = ["/plugins/", "/dialog/", "/login/", "/share", "/sharer/", "/tr/"].find(p =>
      url.pathname === p || p.endsWith("/") && url.pathname.startsWith(p));
    const method = ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"].includes(input.requestMethod ?? "")
      ? input.requestMethod : "OTHER";
    const frame = input.documentFrame === "main" || input.documentFrame === "subframe" ? input.documentFrame : "unknown";
    return "; request family=" + (family ?? "unclassified") + "; frame=" + frame +
      "; method=" + method + "; exact tracking path=" + (url.pathname === "/tr/" ? "yes" : "no");
  } catch { return ""; }
}

async function installNetworkPolicy(
  context: BrowserContext,
  sourceOrigin: string,
  support: BrowserMenuSourceSupport,
  violation: { value: MenuFetchError | null },
): Promise<void> {
  const validatedUrls = new Map<string, Promise<void>>();
  let budget: BrowserRequestBudget = { routeEvents: 0, networkRequests: 0 };

  await context.route("**/*", async (route: Route) => {
    try {
      const request = route.request();
      let documentFrame: "main" | "subframe" | "unknown" = "unknown";
      if (request.resourceType() === "document") {
        try { documentFrame = request.frame().parentFrame() ? "subframe" : "main"; }
        catch { /* A navigation frame may not exist yet; fail closed. */ }
      }
      const decision = browserRequestDecision({
        sourceOrigin,
        requestUrl: request.url(),
        resourceType: request.resourceType(),
        requestMethod: request.method(),
        documentFrame,
        redirectOrigins: support.redirectOrigins,
        browserDataOrigins: support.browserDataOrigins,
        ...(support.browserBlockedOrigins !== undefined
          ? { browserBlockedOrigins: support.browserBlockedOrigins }
          : {}),
      });
      const accounted = accountBrowserRequest(budget, decision);
      budget = accounted.budget;
      if (accounted.violation) {
        violation.value ??= new MenuFetchError(accounted.violation.code, accounted.violation.message);
        await route.abort("blockedbyclient");
        return;
      }

      if (decision.action === "block") {
        if (decision.fatal) {
          // Report only the path classification for the specific unresolved
          // Google request. Do not disclose query strings or relax policy.
          let reason=decision.reason+bastardCloudRunRequestFamily(sourceOrigin,request.url(),request.method());
          reason+=bastardFacebookDocumentDiagnostic({
            sourceOrigin, requestUrl: request.url(), resourceType: request.resourceType(),
            requestMethod: request.method(), documentFrame,
          });
          try{
            const blocked=new URL(request.url());
            if(sourceOrigin==="https://www.bastard.is"&&blocked.origin==="https://www.google.com"){
              const families=["/g/collect","/recaptcha/","/maps/","/search","/gen_204","/g/","/ccm/","/pagead/","/complete/","/url"];
              const family=families.find(p=>blocked.pathname===p||p.endsWith("/")&&blocked.pathname.startsWith(p));
              reason+="; request family="+(family??"unclassified")+"; method="+request.method();
            }
            // Do not allow the observed third-party host. A coarse family
            // and method are enough to identify whether it is menu-related.
            if(sourceOrigin==="https://www.bastard.is"&&blocked.origin==="https://fh-118116076e9a4c2a96a99fbb70bea2a0.ecs.us-west-2.on.aws"){
              const family=["/analytics","/telemetry","/collect","/events","/track","/api","/v1","/v2","/graphql","/menu","/health"].find(p=>blocked.pathname===p||blocked.pathname.startsWith(p+"/"));
              reason+="; request family="+(family??"unclassified")+"; method="+request.method();
            }
          }catch{/* Invalid URLs remain blocked. */}
          violation.value ??= new MenuFetchError("BROWSER_REQUEST_BLOCKED", reason);
        }
        await route.abort("blockedbyclient");
        return;
      }

      const url = new URL(request.url());
      const networkKey = `${url.protocol}//${url.hostname}:${url.port || "443"}`;
      let validation = validatedUrls.get(networkKey);
      if (!validation) {
        validation = assertPublicHttpUrl(url).then(() => undefined);
        validatedUrls.set(networkKey, validation);
      }
      await validation;
      await route.continue();
    } catch (error) {
      violation.value ??= new MenuFetchError(
        "BROWSER_NETWORK_POLICY",
        error instanceof Error ? error.message : String(error),
      );
      await route.abort("blockedbyclient").catch(() => undefined);
    }
  });
}

export class BrowserMenuClient {
  constructor(private readonly httpClient = new HttpMenuClient()) {}

  async fetchSource(source: BrowserMenuSource): Promise<RenderedMenuFetch> {
    return this.renderSource(source);
  }

  // Only the exact reviewed public menu is eligible for this read-only action.
  async fetchBastardTabs(source: BrowserMenuSource): Promise<{source:RenderedMenuFetch;tabs:BastardTabSnapshot[]}> {
    if(source.url!=="https://www.bastard.is/en/menu"||source.sourceSupport!==undefined)throw new Error("Unexpected Bastard public menu source");
    let tabs:BastardTabSnapshot[]=[];
    const response=await this.renderSource(source,async page=>{tabs=await captureBastardPublicTabs(page);});
    return {source:response,tabs};
  }

  private async renderSource(source: BrowserMenuSource, capture?: (page:Page)=>Promise<void>): Promise<RenderedMenuFetch> {
    const started = Date.now();
    const target = await assertPublicHttpUrl(source.url);
    const support: BrowserMenuSourceSupport = source.sourceSupport ?? {
      redirectOrigins: [],
      browserDataOrigins: [],
    };
    const readinessTexts = normalizedBrowserReadinessTexts(source.readinessTexts);

    const preflight = await this.httpClient.fetchSource(
      {
        url: target.toString(),
        userAgent: source.userAgent,
        etag: null,
        lastModified: null,
      },
      { allowedRedirectOrigins: support.redirectOrigins },
    );
    if (preflight.kind !== "content") {
      throw new MenuFetchError(
        "BROWSER_PREFLIGHT_NOT_MODIFIED",
        "Rendered source preflight unexpectedly returned HTTP 304",
        preflight.status,
      );
    }

    const browser = await chromium.launch({ channel: "chrome", headless: true, chromiumSandbox: true });
    const context = await browser.newContext({
      acceptDownloads: false,
      ignoreHTTPSErrors: false,
      javaScriptEnabled: true,
      serviceWorkers: "block",
      userAgent: source.userAgent,
    });
    const violation: { value: MenuFetchError | null } = { value: null };

    try {
      await installNetworkPolicy(context, target.origin, support, violation);
      const page = await context.newPage();
      context.on("page", (openedPage) => {
        if (openedPage !== page) void openedPage.close();
      });
      page.on("dialog", (dialog) => void dialog.dismiss());

      const response = await page.goto(target.toString(), {
        timeout: NAVIGATION_TIMEOUT_MS,
        waitUntil: "domcontentloaded",
      });
      await page.waitForLoadState("networkidle", { timeout: NETWORK_IDLE_TIMEOUT_MS }).catch(() => undefined);

      if (readinessTexts.length > 0) {
        await page
          .waitForFunction(
            (expectedTexts: readonly string[]) => {
              const renderedText = (document.body?.innerText ?? "").toLowerCase();
              return expectedTexts.some((expected) =>
                renderedText.includes(expected.toLowerCase()),
              );
            },
            readinessTexts,
            { timeout: RENDER_READINESS_TIMEOUT_MS },
          )
          .catch(() => undefined);
      }

      if (violation.value) throw violation.value;
      if (capture) await capture(page);
      if (violation.value) throw violation.value;
      const finalUrl = new URL(page.url());
      const allowedDocumentOrigins = new Set([target.origin, ...support.redirectOrigins]);
      if (!allowedDocumentOrigins.has(finalUrl.origin)) {
        throw new MenuFetchError(
          "BROWSER_CROSS_ORIGIN_REDIRECT",
          `Rendered source redirected outside its declared origins: ${finalUrl.origin}`,
          response?.status() ?? null,
        );
      }
      await assertPublicHttpUrl(finalUrl);

      const body = await page.content();
      const bodyBytes = new TextEncoder().encode(body);
      if (bodyBytes.length > MAX_RENDERED_HTML_BYTES) {
        throw new MenuFetchError(
          "BROWSER_DOM_TOO_LARGE",
          `Rendered DOM exceeded ${MAX_RENDERED_HTML_BYTES} bytes`,
          response?.status() ?? null,
        );
      }

      const fetchedAt = new Date().toISOString();
      return {
        kind: "content",
        status: response?.status() ?? preflight.status,
        contentType: "text/html; charset=utf-8",
        body,
        bodyBytes,
        rawSha256: sha256(body),
        etag: null,
        lastModified: null,
        robotsAllowed: preflight.robotsAllowed,
        durationMs: Date.now() - started,
        fetchedAt,
      };
    } finally {
      await context.close().catch(() => undefined);
      await browser.close().catch(() => undefined);
    }
  }
}
