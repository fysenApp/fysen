import {describe,it,expect} from "vitest";
import {captureGrodanWeeklyEvidence} from "./nordic-grodan-menu-reconciliation.js";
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
