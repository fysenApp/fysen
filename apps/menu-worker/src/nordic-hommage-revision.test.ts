import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {describe,it,expect} from "vitest";
import {hommageRevisionRows} from "./nordic-hommage-revision.js";
type Report=Parameters<typeof hommageRevisionRows>[0];
type Row=Parameters<typeof hommageRevisionRows>[1][number];
const raw=readFileSync(new URL("../../../docs/nordic-wave-24-food-review-2026-12-03.json",import.meta.url));
const sha=createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex");
const rows=(JSON.parse(raw.toString("utf8")) as {restaurants:{restaurantSlugCandidate:string;menus:{items:Row[]}[]}[]}).restaurants.find(r=>r.restaurantSlugCandidate==="hommage-stockholm")!.menus[0]!.items;
const report=JSON.parse(readFileSync(new URL("../../../docs/nordic-source-revision-candidates-2026-12-09-islenski-hommage.json",import.meta.url),"utf8")) as Report;
const group=(r:Report)=>r.groups.find(g=>g.slug==="hommage-stockholm")!;
describe("Hommage held replacement integrity",()=>{
 it("preserves all 20 historical amounts and replaces only one name in diagnostic copy",()=>{
  const result=hommageRevisionRows(report,rows,sha);
  expect(result.length).toBe(20);
  expect(result.filter(r=>r.name==="Tartiflette").length).toBe(1);
  expect(rows.filter(r=>r.name==="Légumes").length).toBe(1);
  expect(result.every((r,i)=>r.priceMinor===rows[i]!.priceMinor&&r.publishEligible===false)).toBe(true);
 });
 it("rejects altered source, counts, portion, prices and replacement identity",()=>{
  for(const mutate of [
   (r:Report)=>{r.activationAllowed=true},
   (r:Report)=>{r.publication="public"},
   (r:Report)=>{group(r).baselineBlobSha="wrong"},
   (r:Report)=>{group(r).source="https://example.com"},
   (r:Report)=>{group(r).rows.pop()},
   (r:Report)=>{group(r).rows[1]=group(r).rows[0]!},
   (r:Report)=>{group(r).rows[0]!.observedPriceMinor++},
   (r:Report)=>{group(r).rows[2]!.portion="3 pcs"},
   (r:Report)=>{group(r).rows.find(x=>x.name==="Légumes")!.observedName="Other"},
   (r:Report)=>{group(r).rows[0]!.observedName="Other"},
   (r:Report)=>{group(r).identityReview=0}
  ]){const v=structuredClone(report);mutate(v);expect(()=>hommageRevisionRows(v,rows,sha)).toThrow();}
  expect(()=>hommageRevisionRows(report,rows,"wrong")).toThrow();
  expect(()=>hommageRevisionRows(report,rows.slice(1),sha)).toThrow();
 });
});
