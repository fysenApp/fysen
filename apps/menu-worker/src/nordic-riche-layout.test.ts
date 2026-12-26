import {describe,it,expect} from "vitest";
import {splitRicheFoodBlocks,splitRicheDailyLunch,captureRicheDailyEvidence,richeDatedLunchRows} from "./nordic-riche-layout.js";
const base=["header","fransk löksoppa 225","spanska gröna gordaloliver 80","fläskschnitzel 270","grillat tonfiskspett 315","räksallad 315","dammsugare 65","ostburgare 265","dammsugare 65","beverage 110"];
describe("Riche source service boundaries",()=>{
 it("retains all food rows without mixing services",()=>{
  const b=splitRicheFoodBlocks(base);
  expect(b.brunch).toEqual(["ostburgare 265","dammsugare 65"]);
  expect(splitRicheDailyLunch(b.ordinary)).toEqual({ordinary:["fransk löksoppa 225","spanska gröna gordaloliver 80","räksallad 315","dammsugare 65"],dailyLunch:["fläskschnitzel 270","grillat tonfiskspett 315"]});
 });
 it("keeps changed and additional daily dishes in the isolated lunch scope",()=>{
  const b=splitRicheFoodBlocks(base.flatMap(t=>t==="fläskschnitzel 270"?["new dish 285","another dish 290"]: [t]));
  expect(splitRicheDailyLunch(b.ordinary)?.dailyLunch).toEqual(["new dish 285","another dish 290","grillat tonfiskspett 315"]);
 });
 it("never assigns an ambiguous lunch to ordinary food",()=>{
  const b=splitRicheFoodBlocks(base);
  expect(splitRicheDailyLunch(b.ordinary.filter(t=>!t.startsWith("räksallad")))).toBeNull();
  expect(splitRicheDailyLunch([...b.ordinary,"räksallad 315"])).toBeNull();
  expect(splitRicheDailyLunch([...b.ordinary,"spanska gröna gordaloliver 80"])).toBeNull();
 });
 it("retains changed dessert price and joined price text for strict service reconciliation",()=>{
  const rows=base.map((v,i)=>v==="dammsugare 65"?(i===6?"dammsugare70":"dammsugare 75"):v);
  const result=splitRicheFoodBlocks(rows);
  expect(result.ordinary.at(-1)).toBe("dammsugare70");
  expect(result.brunch.at(-1)).toBe("dammsugare 75");
 });
 it("keeps December 7 lunch changes separate from the two reviewed cards",()=>{
  const changed=base.map(t=>t==="fläskschnitzel 270"?"pannbiff 250":t==="grillat tonfiskspett 315"?"roslagslåda 315":t);
  const prior=splitRicheFoodBlocks(base),current=splitRicheFoodBlocks(changed);
  expect(splitRicheDailyLunch(current.ordinary)?.dailyLunch).toEqual(["pannbiff 250","roslagslåda 315"]);
  expect(splitRicheDailyLunch(current.ordinary)?.ordinary).toEqual(splitRicheDailyLunch(prior.ordinary)?.ordinary);
  expect(current.brunch).toEqual(prior.brunch);
 });
 it("reports marker counts when an inactive food panel is missing",()=>{
  expect(()=>splitRicheFoodBlocks(base.slice(0,7))).toThrow(/"firstMarkers":1,"terminalMarkers":1/u);
  expect(()=>splitRicheFoodBlocks([...base,"dammsugare 65"])).toThrow(/"terminalMarkers":3/u);
 });
 it("rejects an ambiguous complete card boundary",()=>{
  expect(()=>splitRicheFoodBlocks(base.filter(t=>t!=="dammsugare 65"))).toThrow();
  expect(()=>splitRicheFoodBlocks([...base,"dammsugare 65"])).toThrow();
  expect(()=>splitRicheFoodBlocks([...base,"fransk löksoppa 225"])).toThrow();
 });
});

describe("Riche held daily menu evidence",()=>{
 it("preserves only the bounded daily service",()=>{
  const split=splitRicheDailyLunch(splitRicheFoodBlocks(base).ordinary);
  expect(captureRicheDailyEvidence(split)).toEqual({status:"daily-lunch-revision-held",diagnosticOnly:true,publication:"none",activationAllowed:false,readerVerifiedAdded:0,sectionBounded:true,lineCount:2,truncated:false,lines:["fläskschnitzel 270","grillat tonfiskspett 315"]});
 });
 it("does not invent rows when boundaries are ambiguous",()=>expect(captureRicheDailyEvidence(null)).toMatchObject({sectionBounded:false,lineCount:0,lines:[],readerVerifiedAdded:0}));
 it("retains changed prices only as observations",()=>{
  const split=splitRicheDailyLunch(splitRicheFoodBlocks(base.map(x=>x==="fläskschnitzel 270"?"new dish 285":x)).ordinary);
  expect(captureRicheDailyEvidence(split)).toMatchObject({lines:["new dish 285","grillat tonfiskspett 315"],activationAllowed:false,readerVerifiedAdded:0});
 });
 it("bounds evidence without hiding total line count",()=>{
  const r=captureRicheDailyEvidence({ordinary:[],dailyLunch:Array(31).fill("x".repeat(501))});
  expect(r).toMatchObject({lineCount:31,truncated:true});
  expect(r.lines).toHaveLength(30);
  expect(r.lines[0]).toHaveLength(500);
 });
});

describe("Riche dated daily and weekly lunch",()=>{
 const rows=["dagens pannbiff 250","veckans pytt riche på oxfilé 315"],stamp="2026-12-16T12:00:00Z";
 it("separates the explicit source labels while preserving titles and prices",()=>expect(richeDatedLunchRows(rows,stamp,"2026-12-16")).toEqual(["pannbiff 250","pytt riche på oxfilé 315"]));
 it("rejects missing, repeated, swapped and extra labels",()=>{
  for(const r of [rows.slice(1),["pannbiff 250",rows[1]!],[rows[1]!,rows[0]!],[rows[0]!,rows[0]!],[...rows,"extra"]])expect(()=>richeDatedLunchRows(r,stamp,"2026-12-16")).toThrow();
 });
 it("requires the exact local observation date and rejects invalid timestamps",()=>{
  for(const date of ["2026-12-15T12:00:00Z","2026-12-16T23:30:00Z","invalid","2026-12-16T12:00:00"])expect(()=>richeDatedLunchRows(rows,date,"2026-12-16")).toThrow();
 });
});
