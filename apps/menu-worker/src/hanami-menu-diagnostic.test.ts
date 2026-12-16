import {describe,it,expect} from "vitest";
import {inspectHanamiMenuLines,inspectHanamiResponse} from "./hanami-menu-diagnostic.js";
const lines=["Zensai","Izakaya style","MENY","Zensai","Example caviar, 30 g - F, H 1299,-","Izakaya style - japanske småretter","Sample dish - SO 135,-","Supper","169,-","Fra sushibaren","Nigiri 2 biter","Sashimi 3 biter","Sample fish F, SEN 130,-","Dessert","Sample sweet 69,- per stk","Other 125,- / 155,-","Allergener","Tlf: 22 83 10 90","Footer 999,-"];
describe("Hanami same-source menu structure diagnostics",()=>{
 it("counts distinct price formats without approving any dish",()=>expect(inspectHanamiMenuLines(lines)).toEqual({"visibleLineCount":19,"menuStartCandidates":1,"menuBoundaryFound":true,"sections":[{"heading":"zensai","inline":1,"standalone":0,"perPiece":0,"multiPrice":0,"allergenSuffix":1},{"heading":"izakaya style - japanske småretter","inline":1,"standalone":0,"perPiece":0,"multiPrice":0,"allergenSuffix":1},{"heading":"supper","inline":0,"standalone":1,"perPiece":0,"multiPrice":0,"allergenSuffix":0},{"heading":"fra sushibaren","inline":1,"standalone":0,"perPiece":0,"multiPrice":0,"allergenSuffix":1},{"heading":"dessert","inline":0,"standalone":0,"perPiece":1,"multiPrice":1,"allergenSuffix":0}],"priceLineCount":6,"sharedNigiriSashimiUnits":true,"publication":"none","activationAllowed":false}));
 it("missing end",()=>expect(inspectHanamiMenuLines(["Zensai","Izakaya style","MENY","Zensai","Example caviar, 30 g - F, H 1299,-","Izakaya style - japanske småretter","Sample dish - SO 135,-","Supper","169,-","Fra sushibaren","Nigiri 2 biter","Sashimi 3 biter","Sample fish F, SEN 130,-","Dessert","Sample sweet 69,- per stk","Other 125,- / 155,-","Tlf: 22 83 10 90","Footer 999,-"]).priceLineCount).toBe(0));
 it("missing start",()=>expect(inspectHanamiMenuLines(["Izakaya style","MENY","Example caviar, 30 g - F, H 1299,-","Izakaya style - japanske småretter","Sample dish - SO 135,-","Supper","169,-","Fra sushibaren","Nigiri 2 biter","Sashimi 3 biter","Sample fish F, SEN 130,-","Dessert","Sample sweet 69,- per stk","Other 125,- / 155,-","Allergener","Tlf: 22 83 10 90","Footer 999,-"]).priceLineCount).toBe(0));
 it("ambiguous complete start",()=>expect(inspectHanamiMenuLines(["Zensai","Other 123,-","Izakaya style - japanske småretter","Zensai","Izakaya style","MENY","Zensai","Example caviar, 30 g - F, H 1299,-","Izakaya style - japanske småretter","Sample dish - SO 135,-","Supper","169,-","Fra sushibaren","Nigiri 2 biter","Sashimi 3 biter","Sample fish F, SEN 130,-","Dessert","Sample sweet 69,- per stk","Other 125,- / 155,-","Allergener","Tlf: 22 83 10 90","Footer 999,-"]).priceLineCount).toBe(0));
 it("footer prices excluded",()=>expect(inspectHanamiMenuLines(["Zensai","Izakaya style","MENY","Zensai","Example caviar, 30 g - F, H 1299,-","Izakaya style - japanske småretter","Sample dish - SO 135,-","Supper","169,-","Fra sushibaren","Nigiri 2 biter","Sashimi 3 biter","Sample fish F, SEN 130,-","Dessert","Sample sweet 69,- per stk","Other 125,- / 155,-","Allergener","Tlf: 22 83 10 90","Footer 999,-","Other 345,-"]).priceLineCount).toBe(6));
 it("quantity not price",()=>expect(inspectHanamiMenuLines(["Zensai","Izakaya style","MENY","Zensai","Example caviar, 30 g - F, H 1299,-","Izakaya style - japanske småretter","Sample dish - SO 135,-","Supper","169 g","Fra sushibaren","Nigiri 2 biter","Sashimi 3 biter","Sample fish F, SEN 130,-","Dessert","Sample sweet 69,- per stk","Other 125,- / 155,-","Allergener","Tlf: 22 83 10 90","Footer 999,-"]).priceLineCount).toBe(5));
 it("standalone amount preserved",()=>expect(inspectHanamiMenuLines(["Zensai","Izakaya style","MENY","Zensai","Example caviar, 30 g - F, H 1299,-","Izakaya style - japanske småretter","Sample dish - SO 135,-","Supper","169,-","Fra sushibaren","Nigiri 2 biter","Sashimi 3 biter","Sample fish F, SEN 130,-","Dessert","Sample sweet 69,- per stk","Other 125,- / 155,-","Allergener","Tlf: 22 83 10 90","Footer 999,-"]).priceLineCount).toBe(6));
});

describe("Hanami source response classification",()=>{
 const response=(s:string)=>({status:200,contentType:"text/html",bodyBytes:new TextEncoder().encode(s),durationMs:12});
 it("distinguishes no visible text from hidden-content filtering",()=>{
  expect(inspectHanamiResponse([],[],response("<html><body></body></html>"))).toMatchObject({observation:"no-visible-text-before-filtering",responseShape:{rawBodyShape:"html-document-markers"},readerVerifiedAdded:0});
  expect(inspectHanamiResponse(["Zensai"],[],response("<div hidden>Zensai</div>"))).toMatchObject({observation:"visible-text-removed-by-filtering",unfilteredVisibleLineCount:1,filteredVisibleLineCount:0});
 });
 it("recognizes an interstitial without assuming the upstream cause",()=>{
  const line="please wait while your request is being verified";
  expect(inspectHanamiResponse([line],[line],response(line))).toMatchObject({observation:"visible-text-without-menu-anchors",accessPageHints:[line],activationAllowed:false});
 });
 it("preserves anchor observations without granting reader proof",()=>{
  const r=inspectHanamiResponse(["Zensai","Allergener"],["Zensai","Allergener"],response("<h2>Zensai</h2>"));
  expect(r).toMatchObject({observation:"menu-anchor-observed",flags:{zensai:true,allergens:true},readerVerifiedAdded:0});
 });
});
