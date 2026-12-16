import {describe,it,expect} from "vitest";
import {hommageOfferMatches,hommageHeldHorsDoeuvres,hommageExtraHeldStarters,hommageRevisedEntreeMatches,hommageHeldPetitTartare,hommageRevisedOtherMatches,hommageRevisedSectionExclusions} from "./nordic-hommage-label.js";
const cases=[["manzanillaoliver65 kr","manzanillaoliver 65 kr",true],["manzanillaoliver 65 kr","manzanillaoliver 65 kr",true],["manzanillaoliver 650 kr","manzanillaoliver 65 kr",false],["manzanillaoliver65 kr extra","manzanillaoliver 65 kr",true],["tre sorters charcuterier75/pp","tre sorters charcuterier 75/pp",true],["tre sorters charcuterier75/st","tre sorters charcuterier 75/pp",false],["ostron - fine de claire40/st - 105/för 3st","ostron - fine de claire 40/st - 105/för 3st",true],["ostron - fine de claire40/st - 105/för 4st","ostron - fine de claire 40/st - 105/för 3st",false],["gratinerade ostron - café de paris 50/st","gratinerade ostron - café de paris50/st",true],["tête à tête350/pp","tête-à-tête 350/pp",true],["tartiflette295 kr","légumes 295 kr",false],["1 bit ost, äppelkompott70 kr","1 bit ost, äppelkompott 70 kr",true],["ktc - kaffe, tryffel, cognac160 kr","ktc - kaffe, tryffel, cognac 160 kr",true],["canard se tavla","canard se tavla",true],["canard 295 kr","canard se tavla",false],["manzanillaoliver65 krx","manzanillaoliver 65 kr",false]] as const;
describe("Hommage exact label and price boundary",()=>{for(const [actual,expected,result] of cases)it(actual+" / "+expected,()=>expect(hommageOfferMatches(actual,expected)).toBe(result));});

describe("Hommage exact joined description evidence",()=>{const cases=[["tartare165 krpetit tartare parisienne","tartare 165 kr",true],["brandade205 krlöjrom, lättrökt torsk, potatiskräm, brynt smör","brandade 205 kr",true],["bisque195 krhummersoppa, krabba, räkor, krutonger","bisque 195 kr",true],["oeuf180 krostronskivling, bakat ägg, jordärtskocka","oeuf 180 kr",true],["rillettes145 krmörbakade ankvingar och svensk gårdsgris","rillettes 145 kr",true],["fromage de la maison135 krkronärtskockshjärta, husets färskost, grillad paprika","fromage de la maison 135 kr",true],["tartare166 krpetit tartare parisienne","tartare 165 kr",false],["tartare165 krpetit tartare parisienne 50 kr","tartare 165 kr",false],["tartare165 krpetit tartare parisienneextra","tartare 165 kr",false],["tartare165 krunknown","tartare 165 kr",false],["tartare165 krpetit tartare parisienne","brandade 165 kr",false],["manzanillaoliver65 krx","manzanillaoliver 65 kr",false]] as const;for(const [actual,expected,result] of cases)it(actual+" / "+expected,()=>expect(hommageOfferMatches(actual,expected)).toBe(result));});

describe("Hommage observed main courses and unpriced board",()=>{const cases=[["tartiflette295 krgräddstekt potatis och rotselleri, champinjoner","tartiflette 295 kr",true],["tartare295 krparisienne, sallad, rostad baguette","tartare 295 kr",true],["bavette350 krsteak au poivre, grönpepparsås","bavette 350 kr",true],["entrecôte455 krsvensk hängmörad, rödvinssås","entrecôte 455 kr",true],["canardse tavlafransk anka, puylinser","canard se tavla",true],["poissonse tavlakvällens fisk, inlagd citron","poisson se tavla",true],["tartiflette295 krgräddstekt potatis och rotselleri, champinjoner","légumes 295 kr",false],["tartare295 krparisienne, sallad","tartare 165 kr",false],["canardse tavlafransk anka, 295 kr","canard se tavla",false],["bavette351 krsteak au poivre, grönpepparsås","bavette 350 kr",false],["poissonse tavlakvällens fisk, 250 kr","poisson se tavla",false],["tartiflette295 krgräddstekt potatis och rotselleriextra","tartiflette 295 kr",false]] as const;for(const [actual,expected,result] of cases)it(actual+" / "+expected,()=>expect(hommageOfferMatches(actual,expected)).toBe(result));});

describe("Hommage price-bearing description tails",()=>{
 const cases=[
  ["manzanillaoliver 65 kr extra 20 kr","manzanillaoliver 65 kr",false],
  ["manzanillaoliver65 kr extra 20 sek","manzanillaoliver 65 kr",false],
  ["tre sorters charcuterier75/pp extra 25/pp","tre sorters charcuterier 75/pp",false],
  ["ostron - fine de claire40/st - 105/för 3st extra 45/st","ostron - fine de claire 40/st - 105/för 3st",false],
  ["canard se tavla 295 kr","canard se tavla",false],
  ["poissonse tavlakvällens fisk, 250/pp","poisson se tavla",false],
  ["tartare165 krpetit tartare parisienne, 50/pp","tartare 165 kr",false],
  ["manzanillaoliver65 kr extra","manzanillaoliver 65 kr",true],
  ["manzanillaoliver 65 kr 3 sorters oliver","manzanillaoliver 65 kr",true]
 ] as const;
 for(const [actual,expected,result] of cases)it(actual,()=>expect(hommageOfferMatches(actual,expected)).toBe(result));
});

describe("Hommage held rows from December 15",()=>{
 it("identifies both withheld rows without accepting historical equivalence",()=>{
  expect(hommageHeldHorsDoeuvres(["manzanillaoliver65⠀","charcuterier75/pp","ostron - fine de claire40/st - 105/för 3st"])).toEqual([0,1]);
  expect(hommageOfferMatches("charcuterier75/pp","tre sorters charcuterier 75/pp")).toBe(false);
  expect(hommageOfferMatches("manzanillaoliver65⠀","manzanillaoliver 65 kr")).toBe(false);
 });
 it.each([
  ["manzanillaoliver66⠀","charcuterier75/pp"],
  ["manzanillaoliver65⠀","charcuterier76/pp"],
  ["manzanillaoliver65⠀","charcuterier75/st"],
  ["manzanillaoliver65⠀","charcuterier75/pp","charcuterier75/pp"],
  ["manzanillaoliver65⠀ extra","charcuterier75/pp"],
  ["charcuterier75/pp"]
 ])("rejects changed or incomplete held rows",(...lines)=>expect(()=>hommageHeldHorsDoeuvres(lines)).toThrow());
});

describe("Hommage extra held starter candidates",()=>{
 const rows=["rökt laxrillette45/st","anklevermousse, vinteräpplen55/st"];
 it("consumes exactly two candidate exclusions, not historical dish matches",()=>{
  expect(hommageExtraHeldStarters(["other",...rows])).toEqual([1,2]);
  expect(hommageExtraHeldStarters(["rökt laxrillette 45/st","anklevermousse, vinteräpplen 55/st"])).toEqual([0,1]);
  expect(hommageOfferMatches(rows[0]!,"tre sorters charcuterier 75/pp")).toBe(false);
 });
 it.each([
  ["rökt laxrillette46/st",rows[1]!],
  [rows[0]!,"anklevermousse, vinteräpplen55/pp"],
  [rows[0]!,rows[1]!,rows[0]!],
  [rows[0]!],
  [rows[0]!,"anklevermousse, vinteräpplen55/st extra 20 kr"]
 ])("rejects changed, ambiguous or missing extra starter candidates",(...lines)=>expect(()=>hommageExtraHeldStarters(lines)).toThrow());
});

describe("Hommage revised entree layout, observed December 16",()=>{
 const pairs=[
 ["bisque195⠀hummersoppa, krabba, räkor, krutonger","bisque 195 kr"],
 ["oeuf180⠀ostronskivling, bakat ägg, jordärtskocka","oeuf 180 kr"],
 ["rillettes145⠀mörbakade ankvingar och svensk gårdsgris, persiljesallad, dijon","rillettes 145 kr"],
 ["fromage de la maison135⠀kronärtskockshjärta, husets färskost, grillad paprika","fromage de la maison 135 kr"]
 ] as const;
 for(const [actual,expected] of pairs)it(expected,()=>{
  expect(hommageRevisedEntreeMatches(actual,expected)).toBe(true);
  expect(hommageOfferMatches(actual,expected)).toBe(false);
  expect(hommageRevisedEntreeMatches(actual.replace(/\d+/u,"999"),expected)).toBe(false);
  expect(hommageRevisedEntreeMatches(actual+", 50 kr",expected)).toBe(false);
  expect(hommageRevisedEntreeMatches(actual+", 50⠀",expected)).toBe(false);
 });
 it("holds the renamed starter without equating it to the historical Tartare",()=>{
  const v="petit tartare165⠀tartare parisienne";
  expect(hommageHeldPetitTartare(["other",v])).toBe(1);
  expect(hommageRevisedEntreeMatches(v,"tartare 165 kr")).toBe(false);
  expect(hommageOfferMatches(v,"tartare 165 kr")).toBe(false);
  for(const rows of [[v,v],[v.replace("165","166")],[v+" extra 50 kr"]])expect(()=>hommageHeldPetitTartare(rows)).toThrow();
 });
});

describe("Hommage revised main and dessert price layout",()=>{
 const cases=[
 ["tartiflette295⠀gräddstekt potatis och rotselleri, champinjoner","tartiflette 295 kr"],
 ["tartare295⠀parisienne, sallad","tartare 295 kr"],
 ["bavette350⠀steak au poivre","bavette 350 kr"],
 ["crème brûlée125⠀","crème brûlée 125 kr"],
 ["frangipane, körsbärskompott, vaniljglass120⠀","frangipane, körsbärskompott, vaniljglass 120 kr"],
 ["meringue suisse med kolasås125⠀","meringue suisse med kolasås 125 kr"],
 ["1 bit ost, äppelkompott70⠀","1 bit ost, äppelkompott 70 kr"],
 ["ktc - kaffe, tryffel, cognac160⠀","ktc - kaffe, tryffel, cognac 160 kr"]
 ] as const;
 for(const [actual,expected] of cases)it(expected,()=>{
  expect(hommageRevisedOtherMatches(actual,expected)).toBe(true);
  expect(hommageRevisedOtherMatches(actual.replace(/\d+(?=⠀)/u,"999"),expected)).toBe(false);
  expect(hommageRevisedOtherMatches(actual+", 50 kr",expected)).toBe(false);
 });
 it("holds only the reviewed new or ambiguous identities",()=>{
  const starters=["petit tartare165⠀tartare parisienne","blinier185/pp löjrom, smörstekta blinis"];
  expect(hommageRevisedSectionExclusions(starters,"Les Entrées")).toEqual([0,1]);
  expect(()=>hommageRevisedSectionExclusions([starters[0]!,starters[1]!.replace("/pp","/st")],"Les Entrées")).toThrow();
  const main="entrecôte - tète á téte455 - 355/pp svensk hängmörad";
  expect(hommageRevisedSectionExclusions([main],"Les Plats Principaux")).toEqual([0]);
  expect(()=>hommageRevisedSectionExclusions([main.replace("355","350")],"Les Plats Principaux")).toThrow();
  const desserts=["coupe colonel115⠀","kvällens urval av glass eller sorbet55⠀"];
  expect(hommageRevisedSectionExclusions(desserts,"Les Desserts")).toEqual([0,1]);
  expect(()=>hommageRevisedSectionExclusions([...desserts,desserts[0]!],"Les Desserts")).toThrow();
 });
});
