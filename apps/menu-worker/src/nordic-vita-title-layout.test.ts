import {describe,it,expect} from "vitest";
import {vitaReviewedTitleMatches} from "./nordic-vita-title-layout.js";
describe("Vita visible lunch headings",()=>{
 it("recognizes exact observed repeated headings with joined description nodes",()=>{
  for(const [body,title] of [
   [" vitas traditionelle burgervitas traditionelle burger 200 g hakket oksekød-bacon-cheddarost-tomat-rødløg-agurk-salat serveres med pommes frites ","vitas traditionelle burger"],
   ["vitas traditionelle burgervitas traditionelle burger200 g hakket oksekød-bacon","vitas traditionelle burger"],
   ["vitas traditionelle burger200 g hakket oksekød-bacon","vitas traditionelle burger"],
   ["skaldyrshotdogskaldyrshotdogskaldyrshotdog med krebs, rejer","skaldyrshotdog"],
   ["fisn 'n' chipsfisn 'n' chipspaneret torsk med tatarsauce","fisn 'n' chips"],
   ["pariserbøf, 200 g hakket oksekød","pariserbøf"],
   ["hjemmelavet andeleverpaté","hjemmelavet andeleverpaté"]
  ])expect(vitaReviewedTitleMatches(body!,title!)).toBe(true);
 });
 it("rejects unrelated titles, different joined descriptions and wrong prefixes",()=>{
  for(const [body,title] of [
   ["vitas traditionelle burger200 g hakket svinekød","vitas traditionelle burger"],
   ["vitas traditionelle burgerburger200 g hakket oksekød","vitas traditionelle burger"],
   ["andetvitas traditionelle burger200 g hakket oksekød","vitas traditionelle burger"],
   ["fisn 'n' chipsfisn 'n' chipspaneret kylling","fisn 'n' chips"],
   ["kartoffelmadder","kartoffelmad"],["",""]
  ])expect(vitaReviewedTitleMatches(body!,title!)).toBe(false);
 });
});
