import {describe,it,expect} from "vitest";
import {oscarTitleWithoutBadge} from "./nordic-oscar-title.js";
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
