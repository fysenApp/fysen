import {describe,it,expect} from "vitest";
import {grodanPriceAmounts,grodanLunchService,grodanKalixRoeLine,grodanCaviarLine,grodanLunchJoinedPrice,grodanEscargotLine,grodanObservedJoinedLine} from "./nordic-grodan-price-layout.js";

describe("Grodan source-specific price grammar",()=>{
 it("price case 1",()=>expect(grodanPriceAmounts("335 / 425 kr","30 g|50 g")).toEqual([335,425]));
 it("price case 2",()=>expect(grodanPriceAmounts("365 / 435 kr","30 g roe|50 g roe")).toEqual([365,435]));
 it("price case 3",()=>expect(grodanPriceAmounts("35 kr/st | 6st - 195 kr","1 pc|6 pcs")).toEqual([35,195]));
 it("price case 4",()=>expect(grodanPriceAmounts("50 kr/st | 6 st – 285 kr","1 pc|6 pcs")).toEqual([50,285]));
 it("price case 5",()=>expect(grodanPriceAmounts("90 kr eller 50 kr per kula","2 scoops|per scoop")).toEqual([90,50]));
 it("price case 6",()=>expect(grodanPriceAmounts("215 kr / (315 kr)","without fries|with fries")).toEqual([215,315]));
 it("price case 7",()=>expect(grodanPriceAmounts("255 kr / 275 kr","chicken|shrimp")).toEqual([255,275]));
 it("price case 8",()=>expect(grodanPriceAmounts("285","")).toEqual([285]));
 it("price case 9",()=>expect(grodanPriceAmounts("455 kr","20 g")).toEqual([455]));
 it("price case 10",()=>expect(grodanPriceAmounts("335 / 425 kr extra","30 g|50 g")).toEqual(null));
 it("price case 11",()=>expect(grodanPriceAmounts("35 kr/st | 5st - 195 kr","1 pc|6 pcs")).toEqual(null));
 it("price case 12",()=>expect(grodanPriceAmounts("90 kr eller 50 kr per portion","2 scoops|per scoop")).toEqual(null));
 it("price case 13",()=>expect(grodanPriceAmounts("215 kr / 315 kr","without fries|with fries")).toEqual(null));
 it("price case 14",()=>expect(grodanPriceAmounts("335 / 425 EUR","30 g|50 g")).toEqual(null));
 it("price case 15",()=>expect(grodanPriceAmounts("285 kr från","")).toEqual(null));
 it("lunch service case 1",()=>expect(grodanLunchService(["195 kr","Serveras vardagar 11.00-14.00"])).toBe(true));
 it("lunch service case 2",()=>expect(grodanLunchService(["195kr","Serveras vardagar 11:00 – 14:00"])).toBe(true));
 it("lunch service case 3",()=>expect(grodanLunchService(["195 kr","Serveras helger 11.00-14.00"])).toBe(false));
 it("lunch service case 4",()=>expect(grodanLunchService(["195 kr","Serveras vardagar 11.00-15.00"])).toBe(false));
 it("lunch service case 5",()=>expect(grodanLunchService(["195 kr","Serveras vardagar 11.00-14.00 endast torsdag"])).toBe(false));
});

describe("Kalix roe flattened source line",()=>{
 it("retains price and portion evidence separately from live CI",()=>{
  const parsed=grodanKalixRoeLine("335 / 425 krlöjrom (30g/50g), gräddfil, rödlök, brioche");
  expect(parsed).toEqual({price:"335 / 425 kr",description:"löjrom (30g/50g), gräddfil, rödlök, brioche"});
  expect(grodanPriceAmounts(parsed!.price,"30 g|50 g")).toEqual([335,425]);
 });
 it("rejects altered portions",()=>expect(grodanKalixRoeLine("335 / 425 krlöjrom (30g/60g), gräddfil, rödlök, brioche")).toBeNull());
 it("rejects additional price",()=>expect(grodanKalixRoeLine("335 / 425 krlöjrom (30g/50g), gräddfil, rödlök, brioche 50 kr")).toBeNull());
 it("rejects missing currency",()=>expect(grodanKalixRoeLine("335 / 425 löjrom (30g/50g), gräddfil, rödlök, brioche")).toBeNull());
 it("rejects unrelated dish",()=>expect(grodanKalixRoeLine("335 / 425 kr ost (30g/50g), gräddfil, rödlök, brioche")).toBeNull());
});

describe("Swedish sturgeon caviar flattened source line",()=>{
 it("separates exact CI-observed price and description",()=>{
  const parsed=grodanCaviarLine("455 kr gräddfil, rödlök, smörstekt brioche, citron");
  expect(parsed).toEqual({price:"455 kr",description:"gräddfil, rödlök, smörstekt brioche, citron"});
  expect(grodanPriceAmounts(parsed!.price,"20 g")).toEqual([455]);
 });
 it("rejects extra prices, changed currency or missing ingredients",()=>{
  for(const text of ["455 kr gräddfil, rödlök, smörstekt brioche, citron 50 kr","455 EUR gräddfil, rödlök, smörstekt brioche, citron","455 kr gräddfil, rödlök, citron","455 kr gräddfil, rödlök, smörstekt brioche, citron 30 g"])expect(grodanCaviarLine(text)).toBeNull();
 });
});

describe("Grodan exact source diagnostic from 9 December",()=>{
 it("handles joined lunch time and four individually priced lunches",()=>{
  expect(grodanLunchService(["195 krserveras vardagar 11.00-14.00"])).toBe(true);
  for(const [line,name,price] of [
   ["225 krboeuf bourguignon med morot","Boeuf Bourguignon",225],
   ["225 krgnocchi med tomat","Gnocchi",225],
   ["265 krångad kolja med piperade","Ångad kolja",265],
   ["295krräksallad med kokt ägg","Räksallad",295]
  ] as const){
   const joined=grodanLunchJoinedPrice(line,name);
   expect(grodanPriceAmounts(joined!.price,"")).toEqual([price]);
  }
 });
 it("rejects changed service or ambiguous price layout",()=>{
  expect(grodanLunchService(["195 krserveras vardagar 11.00-15.00"])).toBe(false);
  expect(grodanLunchService(["205 krserveras vardagar 11.00-14.00"])).toBe(false);
  expect(grodanLunchJoinedPrice("225 krgnocchi extra 50 kr","Gnocchi")).toBeNull();
  expect(grodanLunchJoinedPrice("225 krgnocchiburger","Gnocchi")).toBeNull();
  expect(grodanLunchJoinedPrice("225 EUR gnocchi med tomat","Gnocchi")).toBeNull();
 });
 it("recognizes the exact escargot layout but rejects changed description",()=>{
  expect(grodanEscargotLine("195 krroquefort, persilja, surdegsbaguette")).toEqual({price:"195 kr",description:"roquefort, persilja, surdegsbaguette"});
  expect(grodanEscargotLine("195 krroquefort, persilja, surdegsbaguette 50 kr")).toBeNull();
 });
});

describe("Grodan complete observed joined inventory",()=>{
 const fixtures=[
  [
    "förrätter",
    "burrata",
    "195 kr melon, koriander, jalapeño, grön tomat, pinjenötter",
    "",
    [
      195
    ]
  ],
  [
    "förrätter",
    "klassisk biff tartar",
    "215 kr / (315 kr)silverlök, rödbetor, kapris, dijonnaise (pommes frites)",
    "without fries|with fries",
    [
      215,
      315
    ]
  ],
  [
    "förrätter",
    "s.o.s",
    "215 krguldklimpost, smör, knäckebröd, kokt potatis [kväll]",
    "",
    [
      215
    ]
  ],
  [
    "förrätter",
    "färska räkor",
    "225kraioli, bröd",
    "",
    [
      225
    ]
  ],
  [
    "förrätter",
    "tonfisk crudo",
    "215 kravokado, gurka, sesamfrön, jordnötter, salsa macha",
    "",
    [
      215
    ]
  ],
  [
    "ostron",
    "huîtres super chironfils nr 3",
    "50 kr/st | 6st - 285 krserveras med mignonette, citron & grodans hotsauce",
    "1 pc|6 pcs",
    [
      50,
      285
    ]
  ],
  [
    "hors d'œuvre",
    "txistorra",
    "95 krbaskisk chorizo",
    "",
    [
      95
    ]
  ],
  [
    "hors d'œuvre",
    "chips med kalix löjrom",
    "155 krsyrad grädde",
    "",
    [
      155
    ]
  ],
  [
    "kött",
    "biff rydberg",
    "475 krtärnad stekt oxfilé, tärnad stekt potatis, bräserad lök, rödvinssås, senapscrème, äggula",
    "",
    [
      475
    ]
  ],
  [
    "kött",
    "entrecôte",
    "545 krtomatsallad, rödvinssås, bearnaisesås, pommes frites",
    "",
    [
      545
    ]
  ],
  [
    "kött",
    "kryddstekt hjortytterfilé",
    "445 krharicots verts, spenat, pepparsås, pommes anna [kväll]",
    "",
    [
      445
    ]
  ],
  [
    "kött",
    "köttbullar",
    "285gräddsås, pressgurka, rårörda lingon, potatispuré",
    "",
    [
      285
    ]
  ],
  [
    "alltid på grodan",
    "klassisk raggmunk",
    "225 krrimmat fläsk, rårörda lingon",
    "",
    [
      225
    ]
  ],
  [
    "alltid på grodan",
    "lövbiff",
    "275 krfärskriven pepparrot, äggula, pommes frites",
    "",
    [
      275
    ]
  ],
  [
    "alltid på grodan",
    "kalvlever",
    "295 krchampinjoner, bacon, kaprisbär, äpple, portvinssås, potatispuré",
    "",
    [
      295
    ]
  ],
  [
    "alltid på grodan",
    "fiskgryta",
    "305 krräkor, musslor, aioli, krutonger",
    "",
    [
      305
    ]
  ],
  [
    "fisk",
    "hjälmargös",
    "425 krtomat, saffran, blomkål, räkor, mandel, skaldjurssås [kväll]",
    "",
    [
      425
    ]
  ],
  [
    "fisk",
    "bakad fjällröding",
    "345 krhummeraioli, röd chili, blåmusselsås, vårlök, krispig lök, potatispuré",
    "",
    [
      345
    ]
  ],
  [
    "fisk",
    "raggmunk med kalix löjrom",
    "365 / 435 krlöjrom (30g/50g), gräddfil, rödlök, citron",
    "30 g roe|50 g roe",
    [
      365,
      435
    ]
  ],
  [
    "fisk",
    "grodans skaldjurspasta",
    "295krlinguini, vitt vin, räkor, musslor, tomat, örter, citron",
    "",
    [
      295
    ]
  ],
  [
    "fisk",
    "moules marinière",
    "195 kr / (285 kr) blåmusslor, schalottenlök, vitt vin, vitlök, grädde, aioli, (pommes frites)",
    "without fries|with fries",
    [
      195,
      285
    ]
  ],
  [
    "sallad & vego",
    "caesarsallad",
    "255 kr / 275 krmajskyckling eller räkor.",
    "chicken|shrimp",
    [
      255,
      275
    ]
  ],
  [
    "sallad & vego",
    "gröna raggmunken",
    "265 krchampinjon, ostronskivling, rårörda svarta vinbär, västerbottensost",
    "",
    [
      265
    ]
  ],
  [
    "sallad & vego",
    "kroppkakor",
    "295 krfyllda med karljohansvamp, ostronskivling, parmesan, rökt sojasmör, vitlöksfräst spenat, gröna bönor, örter [kväll]",
    "",
    [
      295
    ]
  ],
  [
    "dessert",
    "pavlova",
    "145 krpassionsfruktcurd, hallon, lättvispad grädde",
    "",
    [
      145
    ]
  ],
  [
    "dessert",
    "crème brûlée",
    "125 krbourbonvanilj",
    "",
    [
      125
    ]
  ],
  [
    "dessert",
    "glass coupe",
    "90 kr eller 50 kr per kula2 kulor valfri glass/sorbet med knäckflarn",
    "2 scoops|per scoop",
    [
      90,
      50
    ]
  ],
  [
    "dessert",
    "rårörda hjortron",
    "155 krmandelkaka, havtorn, vaniljglass, karamelliserade nötter",
    "",
    [
      155
    ]
  ],
  [
    "dessert",
    "osttallrik",
    "180 kr3 ostar med tillbehör",
    "",
    [
      180
    ]
  ]
] as const;
 for(const [section,title,line,portions,amounts] of fixtures){
  it(section+" / "+title,()=>{
   const parsed=grodanObservedJoinedLine(section,title,line);
   expect(parsed).not.toBeNull();
   expect(grodanPriceAmounts(parsed!.price,portions)).toEqual([...amounts]);
  });
 }
 it("preserves held cake and toast price groups and the duplicate tartar",()=>{
  expect(grodanObservedJoinedLine("förrätter","toast skagen","235 kr/345krstekt bröd, citron, kalix löjrom")?.price).toBe("235 kr/345kr");
  expect(grodanObservedJoinedLine("dessert","tryffel","45 kr / 55kr per styck chokladtryffel gjord på choklad")?.price).toBe("45 kr / 55kr per styck");
  expect(grodanObservedJoinedLine("kött","klassisk biff tartar","215 kr / (315 kr)silverlök, rödbetor, kapris, dijonnaise ( pommes frites )")?.price).toBe("215 kr / (315 kr)");
 });
 it("fails closed on unknown titles, wrong section, repeated anchors and extra currency evidence",()=>{
  for(const [section,title,line] of [
   ["fisk","burrata","195 kr melon, koriander"],
   ["förrätter","unknown","195 kr melon, koriander"],
   ["förrätter","burrata","195 kr melon, melon, koriander"],
   ["förrätter","burrata","195 kr melon, koriander 25 kr"],
   ["förrätter","burrata","195 melon, koriander"],
   ["kött","köttbullar","285 EUR gräddsås, pressgurka"]
  ] as const)expect(grodanObservedJoinedLine(section,title,line)).toBeNull();
 });
});
