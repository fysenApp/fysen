import {describe,it,expect} from "vitest";
import {brassHtmlDiagnostic} from "./nordic-brass-tab-evidence.js";

const tab='<button role="tab" aria-controls="food">Smáréttir / Starters</button>';
const count=(html:string)=>brassHtmlDiagnostic(html).tabs[0]?.visiblePriceTokens;

describe("Brass explicit DOM evidence",()=>{
 it("counts only currency-qualified tokens within one referenced panel",()=>{
  expect(count(tab+'<div id="food">2.150 kr<br>2750 ISK<br>10 pcs</div><p>9999 kr</p>')).toBe(2);
 });
 it("excludes panels under hidden ancestors",()=>{
  for(const attr of ['hidden','aria-hidden="true"','class="w-condition-invisible"','style="display: none !important"','style="visibility:hidden"']){
   expect(count(tab+'<section '+attr+'><div id="food">2150 kr</div></section>')).toBe(0);
  }
 });
 it("excludes hidden descendants and unrelated embedded text",()=>{
  expect(count(tab+'<div id="food">2150 kr<div hidden>2750 kr</div><p style="display:none">4050 kr</p><template>9999 kr</template></div>')).toBe(1);
 });
 it("ignores hidden duplicate controls, but not duplicate target IDs",()=>{
  expect(count(tab+'<div hidden>'+tab+'</div><div id="food">2150 kr</div>')).toBe(1);
  expect(count(tab+'<div id="food">2150 kr</div><div id="food">2750 kr</div>')).toBe(0);
 });
 it("rejects missing or multiple aria-controls IDs",()=>{
  expect(count('<button role="tab" aria-controls="food extra">Smáréttir / Starters</button><div id="food">2150 kr</div>')).toBe(0);
  expect(count(tab)).toBe(0);
 });
 it("never interprets token counts as price verification or publication approval",()=>{
  const d=brassHtmlDiagnostic(tab+'<div id="food">2150 kr</div>');
  expect(d.status).toBe("diagnostic-only-no-row-price-proof");
  expect(d.activationAllowed).toBe(false);
 });
});
