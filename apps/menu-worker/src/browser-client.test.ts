import { describe, expect, it } from "vitest";
import {
  accountBrowserRequest,
  browserRequestDecision,
  bastardCloudRunRequestFamily,
  bastardFacebookDocumentDiagnostic,
  normalizedBrowserReadinessTexts,
  type BrowserRequestBudget,
  type BrowserRequestDecision,
} from "./browser-client.js";

describe("browser render readiness", () => {
  it("trims, deduplicates and bounds manifest readiness assertions", () => {
    expect(
      normalizedBrowserReadinessTexts([
        " Tyrkisk Frokost ",
        "Tyrkisk Frokost",
        "Ayran",
        "",
        "One",
        "Two",
        "Three",
        "Four",
        "Five",
        "Six",
        "Seven",
        "Eight",
      ]),
    ).toEqual([
      "Tyrkisk Frokost",
      "Ayran",
      "One",
      "Two",
      "Three",
      "Four",
      "Five",
      "Six",
    ]);
  });

  it("keeps browser sources without assertions on the normal readiness path", () => {
    expect(normalizedBrowserReadinessTexts(undefined)).toEqual([]);
  });
});

describe("browser request policy", () => {
  const sourceOrigin = "https://order.example.com";

  it("allows same-origin document and data requests", () => {
    expect(
      browserRequestDecision({ sourceOrigin, requestUrl: "https://order.example.com/menu", resourceType: "document" }),
    ).toEqual({ action: "allow", validatePublicNetwork: true });
    expect(
      browserRequestDecision({ sourceOrigin, requestUrl: "https://order.example.com/api/menu", resourceType: "fetch" }),
    ).toEqual({ action: "allow", validatePublicNetwork: true });
  });

  it("fails closed on undeclared cross-origin document, xhr and fetch", () => {
    for (const resourceType of ["document", "xhr", "fetch"]) {
      expect(
        browserRequestDecision({ sourceOrigin, requestUrl: "https://api.other.example/menu", resourceType }),
      ).toMatchObject({ action: "block", fatal: true });
    }
  });

  it("blocks explicitly denied origins non-fatally for document, xhr and fetch", () => {
    for (const resourceType of ["document", "xhr", "fetch"]) {
      expect(
        browserRequestDecision({
          sourceOrigin,
          requestUrl: "https://tracking.example.com/collect",
          resourceType,
          browserBlockedOrigins: ["https://tracking.example.com"],
        }),
      ).toEqual({
        action: "block",
        reason: "explicitly blocked browser origin: https://tracking.example.com",
        fatal: false,
      });
    }
  });

  it("blocks known telemetry non-fatally instead of treating it as menu data", () => {
    expect(
      browserRequestDecision({
        sourceOrigin,
        requestUrl: "https://www.google-analytics.com/g/collect?v=2",
        resourceType: "fetch",
      }),
    ).toEqual({
      action: "block",
      reason: "blocked non-essential telemetry origin: https://www.google-analytics.com",
      fatal: false,
    });
    expect(
      browserRequestDecision({
        sourceOrigin,
        requestUrl: "https://region1.google-analytics.com/g/collect?v=2",
        resourceType: "xhr",
      }),
    ).toMatchObject({ action: "block", fatal: false });
  });

  it("permits public HTTPS script/style candidates to pass the network validator", () => {
    expect(
      browserRequestDecision({ sourceOrigin, requestUrl: "https://cdn.example.net/app.js", resourceType: "script" }),
    ).toEqual({ action: "allow", validatePublicNetwork: true });
  });

  it("blocks heavy resources without failing the rendered source", () => {
    expect(
      browserRequestDecision({ sourceOrigin, requestUrl: "https://cdn.example.net/photo.jpg", resourceType: "image" }),
    ).toEqual({ action: "block", reason: "blocked resource type: image", fatal: false });
  });

  it("fails closed on non-HTTPS browser traffic", () => {
    expect(
      browserRequestDecision({ sourceOrigin, requestUrl: "http://order.example.com/api/menu", resourceType: "fetch" }),
    ).toMatchObject({ action: "block", fatal: true });
  });
});

describe("browser request budget", () => {
  const allowed: BrowserRequestDecision = { action: "allow", validatePublicNetwork: true };
  const blocked: BrowserRequestDecision = {
    action: "block",
    reason: "blocked resource type: image",
    fatal: false,
  };

  it("does not charge blocked resources against the allowed-network budget", () => {
    let budget: BrowserRequestBudget = { routeEvents: 0, networkRequests: 0 };
    for (let index = 0; index < 500; index += 1) {
      const result = accountBrowserRequest(budget, blocked);
      expect(result.violation).toBeNull();
      budget = result.budget;
    }

    expect(budget).toEqual({ routeEvents: 500, networkRequests: 0 });
  });

  it("still fails closed after 120 allowed browser network requests", () => {
    let budget: BrowserRequestBudget = { routeEvents: 0, networkRequests: 0 };
    for (let index = 0; index < 120; index += 1) {
      const result = accountBrowserRequest(budget, allowed);
      expect(result.violation).toBeNull();
      budget = result.budget;
    }

    const blockedResult = accountBrowserRequest(budget, blocked);
    expect(blockedResult.violation).toBeNull();
    expect(blockedResult.budget.networkRequests).toBe(120);

    const overflow = accountBrowserRequest(blockedResult.budget, allowed);
    expect(overflow.violation).toEqual({
      code: "BROWSER_REQUEST_LIMIT",
      message: "Rendered source exceeded 120 allowed browser network requests",
    });
  });

  it("keeps a separate hard cap on all browser route events", () => {
    let budget: BrowserRequestBudget = { routeEvents: 0, networkRequests: 0 };
    for (let index = 0; index < 1000; index += 1) {
      const result = accountBrowserRequest(budget, blocked);
      expect(result.violation).toBeNull();
      budget = result.budget;
    }

    const overflow = accountBrowserRequest(budget, blocked);
    expect(overflow.violation).toEqual({
      code: "BROWSER_ROUTE_EVENT_LIMIT",
      message: "Rendered source exceeded 1000 browser route events",
    });
    expect(overflow.budget.networkRequests).toBe(0);
  });
});

describe("exact Google collection endpoint policy",()=>{
 const sourceOrigin="https://www.bastard.is";
 it("blocks only the known measurement endpoint non-fatally, not other /g/ routes",()=>{
  for(const resourceType of ["fetch","xhr"]){
   expect(browserRequestDecision({sourceOrigin,requestUrl:"https://www.google.com/g/collect?v=2",resourceType})).toMatchObject({action:"block",fatal:false});
   for(const path of ["/g/other","/g/collect/extra","/g/collective","/recaptcha/api/siteverify","/maps/embed"]){
    expect(browserRequestDecision({sourceOrigin,requestUrl:"https://www.google.com"+path,resourceType})).toMatchObject({action:"block",fatal:true});
   }
  }
  expect(browserRequestDecision({sourceOrigin,requestUrl:"https://www.google.com/g/collect",resourceType:"document"})).toMatchObject({action:"block",fatal:true});
  expect(browserRequestDecision({sourceOrigin,requestUrl:"https://other.example/g/collect",resourceType:"fetch"})).toMatchObject({action:"block",fatal:true});
 });
});

describe("Bastard read-only event request isolation",()=>{
 const host="https://fh-118116076e9a4c2a96a99fbb70bea2a0.ecs.us-west-2.on.aws";
 const base={sourceOrigin:"https://www.bastard.is",requestUrl:host+"/events",requestMethod:"POST",resourceType:"fetch"};
 it("blocks exact event POST without forwarding it",()=>{
  expect(browserRequestDecision(base)).toMatchObject({action:"block",fatal:false});
  expect(browserRequestDecision({...base,resourceType:"xhr"})).toMatchObject({action:"block",fatal:false});
 });
 it("preserves fatal cross-origin blocks for changed source, method, path or resource",()=>{
  for(const patch of [{sourceOrigin:"https://example.org"},{requestMethod:"GET"},{requestMethod:"PUT"},{requestMethod:undefined},{requestUrl:host+"/events/extra"},{requestUrl:host+"/menu"},{requestUrl:host+"/eventstream"},{requestUrl:"https://other.example/events"},{resourceType:"document"}]){
   expect(browserRequestDecision({...base,...patch} as Parameters<typeof browserRequestDecision>[0])).toMatchObject({action:"block",fatal:true});
  }
 });
});

describe("Bastard Cloud Run blocked request diagnostics",()=>{
 const sourceOrigin="https://www.bastard.is",host="https://cvw425zxroht.cloud.run";
 it("classifies known path families without exposing query or path parameters",()=>{
  expect(bastardCloudRunRequestFamily(sourceOrigin,host+"/api/private-id?token=secret","GET")).toBe("; request family=/api; method=GET");
 });
 it("retains a fatal block for every undeclared Cloud Run data request",()=>{
  for(const resourceType of ["document","xhr","fetch"])for(const requestMethod of ["GET","POST"]){
   expect(browserRequestDecision({sourceOrigin,requestUrl:host+"/menu",resourceType,requestMethod})).toMatchObject({action:"block",fatal:true});
  }
 });
 it("does not classify unrelated origins or venues",()=>{
  expect(bastardCloudRunRequestFamily("https://example.com",host+"/api","GET")).toBe("");
  expect(bastardCloudRunRequestFamily(sourceOrigin,"https://other.cloud.run/api","GET")).toBe("");
 });
 it("handles unknown paths and methods without exposing arbitrary strings",()=>{
  expect(bastardCloudRunRequestFamily(sourceOrigin,host+"/private-id","INVALID")).toBe("; request family=unclassified; method=OTHER");
  expect(bastardCloudRunRequestFamily(sourceOrigin,host+"/","POST")).toBe("; request family=/; method=POST");
  expect(bastardCloudRunRequestFamily(sourceOrigin,"invalid","GET")).toBe("");
 });
});

describe("Bastard exact Cloud Run event isolation",()=>{
 const host="https://cvw425zxroht.cloud.run";
 const base={sourceOrigin:"https://www.bastard.is",requestUrl:host+"/events",requestMethod:"POST",resourceType:"fetch"};
 it("blocks the exact event POST non-fatally, never forwarding it",()=>{
  for(const resourceType of ["fetch","xhr"])expect(browserRequestDecision({...base,resourceType})).toEqual({action:"block",reason:"blocked external Bastard Cloud Run event POST",fatal:false});
 });
 it("keeps all other cross-origin data requests fatal",()=>{
  for(const patch of [{sourceOrigin:"https://example.org"},{requestMethod:"GET"},{requestMethod:"PUT"},{requestMethod:undefined},{requestUrl:host+"/events/extra"},{requestUrl:host+"/menu"},{requestUrl:host+"/eventstream"},{requestUrl:"https://other.cloud.run/events"},{resourceType:"document"}]){
   expect(browserRequestDecision({...base,...patch} as Parameters<typeof browserRequestDecision>[0])).toMatchObject({action:"block",fatal:true});
  }
 });
 it("does not count blocked event traffic as allowed network requests",()=>{
  const result=accountBrowserRequest({routeEvents:10,networkRequests:5},browserRequestDecision(base));
  expect(result).toEqual({budget:{routeEvents:11,networkRequests:5},violation:null});
 });
});


describe("Bastard Facebook tracking document isolation",()=>{
 const base={sourceOrigin:"https://www.bastard.is",requestUrl:"https://www.facebook.com/tr/?id=example",resourceType:"document",requestMethod:"GET",documentFrame:"subframe" as const};
 it.each(["GET","POST"])("blocks the exact known %s tracking child frame without aborting menu capture",requestMethod=>{
  const decision=browserRequestDecision({...base,requestMethod});
  expect(decision).toEqual({action:"block",reason:"blocked Bastard Facebook tracking subframe",fatal:false});
  expect(accountBrowserRequest({routeEvents:10,networkRequests:5},decision)).toEqual({budget:{routeEvents:11,networkRequests:5},violation:null});
 });
 it("keeps other frames, methods, sources, origins and paths fatal",()=>{
  for(const changed of [
   {...base,documentFrame:"main" as const},
   {...base,documentFrame:"unknown" as const},
   {sourceOrigin:base.sourceOrigin,requestUrl:base.requestUrl,resourceType:base.resourceType,requestMethod:base.requestMethod},
   {...base,requestMethod:"PUT"},
   {...base,requestMethod:"HEAD"},
   {...base,sourceOrigin:"https://example.com"},
   {...base,requestUrl:"https://www.facebook.com/plugins/page.php"},
   {...base,requestUrl:"https://www.facebook.com/tr/other"},
   {...base,requestUrl:"https://facebook.com/tr/"},
   {...base,requestUrl:"https://www.facebook.com.example.org/tr/"},
   {...base,requestUrl:"http://www.facebook.com/tr/"}
  ])expect(browserRequestDecision(changed)).toMatchObject({action:"block",fatal:true});
 });
});


describe("Bastard exact POST tracking isolation boundaries",()=>{
 const base={sourceOrigin:"https://www.bastard.is",requestUrl:"https://www.facebook.com/tr/",resourceType:"document",requestMethod:"POST",documentFrame:"subframe" as const};
 it.each([
 {...base,documentFrame:"main" as const},
 {...base,documentFrame:"unknown" as const},
 {...base,requestUrl:"https://www.facebook.com/tr/private"},
 {...base,requestUrl:"https://facebook.com/tr/"},
 {...base,sourceOrigin:"https://example.com"},
 {...base,requestMethod:"DELETE"}
 ])("keeps non-matching POST boundaries fatal",input=>expect(browserRequestDecision(input)).toMatchObject({action:"block",fatal:true}));
});

describe("Bastard Facebook exact policy mismatch diagnostics",()=>{
 const base={sourceOrigin:"https://www.bastard.is",requestUrl:"https://www.facebook.com/tr/?id=secret",resourceType:"document",requestMethod:"POST",documentFrame:"subframe" as const};
 it("reports the exact POST tracking endpoint without logging the query",()=>{
  expect(bastardFacebookDocumentDiagnostic(base)).toBe("; request family=/tr/; frame=subframe; method=POST; exact tracking path=yes");
  expect(browserRequestDecision(base)).toMatchObject({action:"block",fatal:false});
 });
 it("distinguishes the broader path family from the exact endpoint",()=>{
  const input={...base,requestMethod:"GET",requestUrl:"https://www.facebook.com/tr/private-id?token=secret"};
  expect(bastardFacebookDocumentDiagnostic(input)).toBe("; request family=/tr/; frame=subframe; method=GET; exact tracking path=no");
  expect(browserRequestDecision(input)).toMatchObject({action:"block",fatal:true});
 });
 it("retains unknown frame classification and redacts unknown method and path",()=>{
  expect(bastardFacebookDocumentDiagnostic({...base,requestUrl:"https://www.facebook.com/private-id",requestMethod:"CUSTOM",documentFrame:"unknown"})).toBe("; request family=unclassified; frame=unknown; method=OTHER; exact tracking path=no");
 });
 it.each([{...base,sourceOrigin:"https://example.com"},{...base,requestUrl:"https://example.com/tr/"},{...base,resourceType:"xhr"},{...base,requestUrl:"invalid"}])("ignores unrelated requests",input=>expect(bastardFacebookDocumentDiagnostic(input)).toBe(""));
});
