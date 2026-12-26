import {describe,it,expect} from "vitest";
import {oscarTitleWithoutBadge,oscarPriceFields,oscarDinnerLayout,oscarLunchLayout,verifyOscarLunchUnits} from "./nordic-oscar-title.js";
describe("Oscar exact dietary label normalization",()=>{
 it("retains the same reviewed potato title for separated and joined dietary badges",()=>{
  for(const title of ["Kartoffel","Kartoffel Vegetarisk","KartoffelVegetarisk","Kartoffel Vegetarian","KartoffelVegetarian"])expect(oscarTitleWithoutBadge(title)).toBe("kartoffel");
 });
 it("preserves unrelated dish and portion identities",()=>{
  for(const title of ["Kartoffel med rejer","Kartoffel 2 stk.","KartoffelVegetarisk ekstra","Kartoffel 125 kr","Kartoffel vegansk"])expect(oscarTitleWithoutBadge(title)).not.toBe("kartoffel");
 });
 it("preserves ordinary separated Danish dietary badges for other reviewed dishes",()=>{
  expect(oscarTitleWithoutBadge("Burrata Vegetarisk")).toBe("burrata");
  expect(oscarTitleWithoutBadge("BurrataVegetarisk")).toBe("burrata");
  expect(oscarTitleWithoutBadge("UbekendtVegetarisk")).toBe("ubekendtvegetarisk");
 });
});

describe("Oscar Avokado label regression",()=>{
 it("accepts only the observed vegetarian badge form",()=>{
  for(const t of ["Avokado","Avokado Vegetarisk","AvokadoVegetarisk","Avokado Vegetarian","AvokadoVegetarian"])expect(oscarTitleWithoutBadge(t)).toBe("avokado");
  for(const t of ["Avokado med rejer","AvokadoVegetarisk ekstra","Avokado 2 stk.","Avokado 125 kr","Avokado vegansk"])expect(oscarTitleWithoutBadge(t)).not.toBe("avokado");
 });
});

describe("Oscar reviewed dinner badge titles",()=>{
 for(const name of ["kartoffel","avokado","gedeost salat","rigatoni vodka pasta","oscars veggie-burger","burrata","hjemmelavet falafel m/ labneh og mynte","cremet hummus m/ oliven, persille og edamamebønner","pommes frites med chilimayo","sweet potato fries med chilimayo","friskbagt landbrød","oliven","lun rabarbercrumble m/ vaniljeis","tiramisu","gateau marcel m/ jordbærcoulis","pandekager m/ syltetøj og flødeskum","hjemmelavet æbletærte m/ crème fraîche"])it(name,()=>{for(const suffix of [""," Vegetarisk","Vegetarisk"," Vegetarian","Vegetarian"])expect(oscarTitleWithoutBadge(name+suffix)).toBe(name);});
 it("does not erase unrelated identity or portions",()=>{for(const x of ["Gedeost salat med rejerVegetarisk","Gedeost salat 2 stk.Vegetarisk","Gedeost salatVegetarisk ekstra","UbekendtVegetarisk","BurrataVegetarisk 105 kr"])expect(oscarTitleWithoutBadge(x)).toBe(x.toLowerCase());});
});

describe("Oscar redesigned Danish dinner menu",()=>{
 it("requires one exact bounded section and does not confuse unrelated headings",()=>{
  const rows=[{level:1,title:"aftensmad i københavn k"},{level:2,title:"aftenmenu"},{level:3,title:"hovedretter"},{level:4,title:"ribeye"},{level:2,title:"klassiske danske retter om aftenen"}];
  expect(oscarDinnerLayout(rows)).toEqual({start:1,end:4});
  expect(oscarDinnerLayout(rows.slice(0,1))).toBeNull();
  expect(()=>oscarDinnerLayout(rows.slice(0,4))).toThrow();
  expect(()=>oscarDinnerLayout([...rows,rows[1]!])).toThrow();
 });
 it("accepts only the observed price format and never counts plus-price supplements as dishes",()=>{
  expect(oscarPriceFields(["349 kr.","+15 kr.","200 g","349 kr. extra"],true)).toEqual(["349,-"]);
  expect(oscarPriceFields(["115,- / 219,-","349,-","349 kr."],false)).toEqual(["115,- / 219,-","349,-"]);
 });
});

describe("Oscar redesigned lunch source",()=>{
 it("bounds the new lunch menu independently of dinner",()=>{
  const rows=[{level:1,title:"frokost i københavn k"},{level:2,title:"frokostmenu"},{level:3,title:"smørrebrød"},{level:4,title:"roastbeef"},{level:2,title:"smørrebrød til frokost"}];
  expect(oscarLunchLayout(rows)).toEqual({start:1,end:4});
  expect(oscarLunchLayout(rows.slice(0,1))).toBeNull();
  expect(()=>oscarLunchLayout(rows.slice(0,4))).toThrow();
  expect(()=>oscarLunchLayout([...rows,rows[1]!])).toThrow();
 });
 it("requires all three exact combined unit prices from the section",()=>{
  const rows=["1 stk.","115 kr.","2 stk.","219 kr.","smørrebrødsfad, 6 valgfrie stykker","585 kr."];
  expect(()=>verifyOscarLunchUnits(rows)).not.toThrow();
  for(const amount of ["115 kr.","219 kr.","585 kr."])expect(()=>verifyOscarLunchUnits(rows.map(x=>x===amount?"999 kr.":x))).toThrow();
 });
 it("binds paired lunch prices without counting supplements or accepting different amounts",()=>{
  expect(oscarPriceFields(["115 / 219 kr.","+10 kr. pr. stk.","585 kr."],true)).toEqual(["115,- / 219,-","585,-"]);
  expect(oscarPriceFields(["115 / 229 kr."],true)).toEqual(["115,- / 229,-"]);
 });
});
