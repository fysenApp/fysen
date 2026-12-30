import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {captureGrodanWeeklyEvidence,grodanLunch} from "./nordic-grodan-menu-reconciliation.js";
const heading=(title:string,level=3)=>({level,title,lines:[]});
const row=(title:string,lines:string[]=["195 kr","new dish"])=>({level:4,title,lines});
const source=[heading("förrätter"),row("ordinary"),heading("lunch v. 51"),row("måndag"),heading("drinks",2),row("unrelated"),heading("lunch v. 52"),row("tisdag"),heading("dessert")];
describe("Grodan weekly held observations",()=>{
 it("preserves bounded weekly sections only and no reader credit",()=>{
  const r=captureGrodanWeeklyEvidence(source,"expired");
  expect(r).toMatchObject({headingCount:2,headings:["lunch v. 51","lunch v. 52"],lineCount:2,publication:"none",activationAllowed:false,readerVerifiedAdded:0});
  expect(r.observations.map(x=>[x.section,x.title])).toEqual([["lunch v. 51","måndag"],["lunch v. 52","tisdag"]]);
 });
 it("does not assign rows from an unbounded final section",()=>expect(captureGrodanWeeklyEvidence([heading("lunch v. 51"),row("måndag")],"expired").observations).toEqual([]));
 it("does not infer weekly headings",()=>expect(captureGrodanWeeklyEvidence([heading("lunch"),row("måndag"),heading("dessert")],"expired").headingCount).toBe(0));
 it("preserves service text and multiple lines",()=>expect(captureGrodanWeeklyEvidence([heading("lunch v. 51"),row("dagens tips",["195 kr","måndag-fredag","11:00-14:00"]),heading("dessert")],"expired").observations[0]?.lines).toEqual(["195 kr","måndag-fredag","11:00-14:00"]));
 it("caps retained observations, title and line lengths",()=>{
  const r=captureGrodanWeeklyEvidence([heading("lunch v. 51"),...Array.from({length:41},()=>row("x".repeat(161),Array(9).fill("y".repeat(301)))),heading("dessert")],"z".repeat(401));
  expect(r).toMatchObject({lineCount:41,truncated:true});
  expect(r.observations).toHaveLength(40);
  expect(r.observations[0]?.title).toHaveLength(160);
  expect(r.observations[0]?.lines).toHaveLength(8);
  expect(r.observations[0]?.lines[0]).toHaveLength(300);
  expect(r.error).toHaveLength(400);
 });
});

describe("Grodan week 51 reviewed rollover",()=>{
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-10-grodan-review-2026-12-16.json",import.meta.url),"utf8"));
 const menu=review.restaurants[0].menus.find((m:{service:string})=>m.service==="lunch");
 const blocks=[heading("lunch v. 51"),row("dagens tips",["195 kr","serveras vardagar 11.00-14.00"]),row("måndag",["kyckling lårfilé med morot"]),row("tisdag",["fläskkarré med tomat"]),row("onsdag",["ångad kolja med gubbröra"]),row("torsdag",["wallenbergare med ärtor"]),row("fredag",["225 krviltkorv med svarta vinbär"]),row("veckans vegetariska",["195 kr","böngryta med lime"]),row("veckans fisk",["275 krhalstrad lax med gurka"]),row("veckans sallad",["295krräksallad med kokt ägg"]),heading("alltid på grodan")];
 const stamp="2026-12-16T12:00:00Z";
 it("matches all eight reviewed rows while retaining dates and activation hold",()=>{
  const items=grodanLunch(blocks,menu,stamp);
  expect(items.map(x=>x.priceMinor)).toEqual([19500,19500,19500,19500,22500,19500,27500,29500]);
  expect(items.every(x=>x.sourceDeclaredWeek===51&&x.validUntil==="2026-12-18"&&x.publishEligible===false&&x.activationBlocked==="weekly-lunch-service-days-unverified")).toBe(true);
 });
 it("rejects expired, premature and wrong-week observations",()=>{
  for(const time of ["2026-12-13T12:00:00Z","2026-12-19T12:00:00Z"])expect(()=>grodanLunch(blocks,menu,time)).toThrow();
  expect(()=>grodanLunch([heading("lunch v. 50"),...blocks.slice(1)],menu,stamp)).toThrow();
 });
 it("rejects duplicate headings and wrong prices",()=>{
  expect(()=>grodanLunch([...blocks,heading("lunch v. 51")],menu,stamp)).toThrow();
  const altered=structuredClone(blocks);altered[7]!.lines[0]="225 kr";
  expect(()=>grodanLunch(altered,menu,stamp)).toThrow();
 });
});
