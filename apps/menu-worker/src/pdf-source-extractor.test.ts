import { describe, expect, it } from "vitest";
import {
  extractMenuItemsFromPdfLines,
  extractMenuItemsFromPdfPages,
} from "./pdf-extractor.js";
import {
  PDF_SOURCE_EXTRACTOR_VERSION,
  deduplicateTranslatedPdfPages,
  disambiguateConflictingPdfSourceKeys,
  filterPdfConflictMetadataItems,
  recoverExplicitLowPerItemPdfRows,
  scopePdfMenuItems,
} from "./pdf-source-extractor.js";

describe("PDF source scope", () => {
  it("excludes generic beverage sections and resumes at a later dessert section", () => {
    const lines = [
      "MÓN NƯỚC / NOODLE SOUPS",
      "Phở bò tái / Pho beef noodle soup 229",
      "BIA VÀ RƯỢU / BEER & SPIRITS",
      "Saigon bottle 0,33L *Hvetemel, sulfit 119",
      "GIẢI KHÁT / NON-ALCOHOL",
      "Cà Phê Sữa Đá / Iced coffee 75",
      "RƯỢU PHA / COCKTAILS",
      "Rosegarden 155",
      "Yuzu Sake Sour 165",
      "KHÔNG CỒN / MOCKTAILS",
      "Mango daquiri 105",
      "ĐỒ NGỌT / DESSERT",
      "Kem yuzu / Yuzu ice cream 69",
    ];
    const visibleText = lines.join("\n");
    const parsed = extractMenuItemsFromPdfLines(lines);
    const scoped = scopePdfMenuItems(visibleText, parsed);

    expect(PDF_SOURCE_EXTRACTOR_VERSION).toBe("pdf-text-v48");
    expect(scoped.map((item) => item.name)).toEqual([
      "Phở bò tái / Pho beef noodle soup",
      "Kem yuzu / Yuzu ice cream",
    ]);
    expect(scoped.map((item) => item.position)).toEqual([0, 1]);
  });

  it("scopes two-line beverage titles under a letter-spaced drinks heading", () => {
    const pages = [
      ["Gyoza 145 kr"],
      ["D r i n k s M e n u"],
      ["Okinawa 165 kr"],
      ["Nikka Yoichi,", "single malt", "195 kr"],
      ["DESSERT", "Matcha-is 95 kr"],
    ];
    const parsed = extractMenuItemsFromPdfPages(pages);
    expect(parsed.map((item) => item.name)).toContain("Nikka Yoichi, single malt");
    expect(scopePdfMenuItems(pages.flat().join("\n"), parsed).map((item) => item.name))
      .toEqual(["Gyoza", "Matcha-is"]);
  });

  it("drops bottle and vintage-price labels that are not dish names", () => {
    const lines = [
      "SPECIALS",
      "fl 1065,-",
      "1997 fl 5690,-",
      "fl 835,-/gl 185,-",
      "Roasted lamb 495,-",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const scoped = scopePdfMenuItems(lines.join("\n"), parsed);

    expect(scoped.map((item) => item.name)).toEqual(["Roasted lamb"]);
  });

  it("drops bilingual food section headings that the low-level PDF parser can price-bind", () => {
    const lines = [
      "HOVEDRETTER / MAIN COURSES",
      "495,-",
      "Roasted lamb 495,-",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    expect(parsed.map((item) => item.name)).toContain(
      "HOVEDRETTER / MAIN COURSES",
    );

    const scoped = scopePdfMenuItems(lines.join("\n"), parsed);
    expect(scoped.map((item) => item.name)).toEqual(["Roasted lamb"]);
  });

  it("disambiguates a same-name PDF dish with conflicting prices only when distinct nearby menu sections exist", () => {
    const lines = [
      "KLASSISK Sashimi",
      "LAKS 139",
      "Klassisk Nigiri",
      "LAKS 159",
      "Maki",
      "TEMPURA MAKI 189",
    ];
    const visibleText = lines.join("\n");
    const parsed = extractMenuItemsFromPdfLines(lines);
    const salmon = parsed.filter((item) => item.normalizedName === "laks");

    expect(salmon).toHaveLength(2);
    expect(new Set(salmon.map((item) => item.sourceKey)).size).toBe(1);

    const disambiguated = disambiguateConflictingPdfSourceKeys(
      visibleText,
      parsed,
    );
    const scopedSalmon = disambiguated.filter(
      (item) => item.normalizedName === "laks",
    );
    expect(
      scopedSalmon.map((item) => [item.sectionName, item.priceMinor]),
    ).toEqual([
      ["KLASSISK Sashimi", 13900],
      ["Klassisk Nigiri", 15900],
    ]);
    expect(new Set(scopedSalmon.map((item) => item.sourceKey)).size).toBe(2);
  });

  it("disambiguates same-name lunch and dinner PDF dishes by service context", () => {
    const lines = [
      "LUNSJMENY, 11:30 – 22:00",
      "ANTIPASTI",
      "KRABBE 195",
      "KVELDSMENY 17:00-22:00",
      "ANTIPASTI",
      "KRABBE 210",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const crab = parsed.filter((item) => item.normalizedName === "krabbe");
    expect(new Set(crab.map((item) => item.sourceKey)).size).toBe(1);

    const disambiguated = disambiguateConflictingPdfSourceKeys(
      lines.join("\n"),
      parsed,
    );
    const scopedCrab = disambiguated.filter(
      (item) => item.normalizedName === "krabbe",
    );
    expect(
      scopedCrab.map((item) => [item.sectionName, item.priceMinor]),
    ).toEqual([
      ["LUNSJMENY, 11:30 – 22:00", 19500],
      ["KVELDSMENY 17:00-22:00", 21000],
    ]);
    expect(new Set(scopedCrab.map((item) => item.sourceKey)).size).toBe(2);
  });

  it("drops PDF ABV-volume rows and lowercase sentence fragments without hiding real dishes", () => {
    const lines = [
      "HOVEDRETTER",
      "Grisens burger 295",
      "Grisens Bayer 5,0% 0,25/0,4 95 / 137",
      "Små Vesen Vette 4,7% Hveteøl 0,25/0,4 95 / 137",
      "Bådin Kjerringøy 4,7% Pale Ale 0,33 139",
      "Add bacon to any dish for 35",
      "marinated in Erling Skakke XO Cognac. 265",
      "tartar sauce. 295",
      "Beer battered fish 249",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const scoped = scopePdfMenuItems(lines.join("\n"), parsed);
    expect(scoped.map((item) => item.name)).toEqual([
      "Grisens burger",
      "Beer battered fish",
    ]);
  });

  it("drops parenthetical allergen-only PDF rows without hiding real dishes", () => {
    const lines = [
      "PIZZA AL FORNO DA LEGNA",
      "DI MARE 220",
      "(Fisk, skalldyr) 220",
      "SKUR 33 185",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const scoped = scopePdfMenuItems(lines.join("\n"), parsed);

    expect(scoped.some((item) => item.name === "(Fisk, skalldyr)")).toBe(false);
    expect(scoped.some((item) => item.name === "DI MARE")).toBe(true);
    expect(scoped.some((item) => item.name === "SKUR 33")).toBe(true);
  });

  it("strips trailing parenthetical allergen-code metadata from priced PDF dish lines", () => {
    const lines = [
      "SNACKS",
      "Østers pr stk – Nước mắm chấm (bl,f,su) 65",
      "French Toast – Pata Negra, ostekrem, balsamico (h,e,m) 195",
      "Biff tartar – Sprø sjalottløk og beinmarg (h,m,e,su,sen) 275",
      "Norsk breiflabb – Neper og sellerirotpure (f,m,so,sel,su) 535",
      "Ostetralle – 5 oster og tilbehør (m,h,r,b,v) 295",
      "Marcona Mandler 40g (ma) 65",
      "Pasta (vegan) 245",
      "Vegetarrett (V) 255",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const scoped = scopePdfMenuItems(lines.join("\n"), parsed);

    expect(scoped.map((item) => item.name)).toEqual([
      "Østers pr stk – Nước mắm chấm",
      "French Toast – Pata Negra, ostekrem, balsamico",
      "Biff tartar – Sprø sjalottløk og beinmarg",
      "Norsk breiflabb – Neper og sellerirotpure",
      "Ostetralle – 5 oster og tilbehør",
      "Marcona Mandler 40g",
      "Pasta (vegan)",
      "Vegetarrett (V)",
    ]);
  });

  it("filters split parenthetical allergen-code fragments before source-key conflict resolution", () => {
    const lines = [
      "RESTAURANT MENU",
      "(M, 189",
      "(M, 255",
      "Braised duck 325",
      "Apple tart 165",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const fragments = parsed.filter((item) => item.name === "(M,");
    expect(fragments).toHaveLength(2);
    expect(new Set(fragments.map((item) => item.sourceKey)).size).toBe(1);

    const eligible = filterPdfConflictMetadataItems(parsed);
    expect(eligible.some((item) => item.name === "(M,")).toBe(false);
    expect(eligible.map((item) => item.name)).toContain("Braised duck");
    expect(eligible.map((item) => item.name)).toContain("Apple tart");

    const disambiguated = disambiguateConflictingPdfSourceKeys(
      lines.join("\n"),
      eligible,
    );
    expect(disambiguated.map((item) => item.name)).toEqual([
      "Braised duck",
      "Apple tart",
    ]);
  });

  it("recognizes documented Norwegian allergen abbreviations in split parenthetical fragments", () => {
    const lines = [
      "(H, R, BY, 190",
      "(HN, VN, SP, C, LU, S, 210",
      "Braised duck 325",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    expect(parsed.map((item) => item.name)).toEqual([
      "(H, R, BY,",
      "(HN, VN, SP, C, LU, S,",
      "Braised duck",
    ]);

    const eligible = filterPdfConflictMetadataItems(parsed);
    expect(eligible.map((item) => item.name)).toEqual(["Braised duck"]);
  });

  it("does not move ordinary description filtering ahead of source-key conflict resolution", () => {
    const lines = [
      "Add bacon to any dish for 35",
      "marinated in Erling Skakke XO Cognac. 265",
      "Braised duck 325",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const eligible = filterPdfConflictMetadataItems(parsed);

    expect(eligible.map((item) => item.name)).toEqual(
      parsed.map((item) => item.name),
    );
  });

  it("keeps ordinary unresolved dish conflicts fail-closed after metadata prefiltering", () => {
    const lines = ["LAKS 139", "LAKS 159"];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const eligible = filterPdfConflictMetadataItems(parsed);
    expect(eligible).toHaveLength(2);
    const disambiguated = disambiguateConflictingPdfSourceKeys(
      lines.join("\n"),
      eligible,
    );
    expect(disambiguated.map((item) => item.sourceKey)).toEqual(
      eligible.map((item) => item.sourceKey),
    );
  });

  it("fails closed when conflicting same-name prices cannot be bound to distinct menu sections", () => {
    const lines = ["LAKS 139", "LAKS 159"];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const disambiguated = disambiguateConflictingPdfSourceKeys(
      lines.join("\n"),
      parsed,
    );

    expect(disambiguated.map((item) => item.sourceKey)).toEqual(
      parsed.map((item) => item.sourceKey),
    );
  });

  it("does not apply split-fragment-only allergen codes to low-price dish-name recovery", () => {
    const visibleText = [
      "DESSERT",
      "Special BY",
      "35,-",
    ].join("\n");

    const recovered = recoverExplicitLowPerItemPdfRows(visibleText, []);
    expect(recovered.map((item) => item.name)).toEqual(["Special BY"]);
  });

  it("recovers an explicit low per-item price from the next PDF text line", () => {
    const visibleText = [
      "DESSERT // Dessert",
      "178. Noe søtt til kaffe? Macaron HNE",
      "kr.35 (pr.stk)",
      "(spør gjerne servitøren din om dagens utvalg)",
    ].join("\n");

    const recovered = recoverExplicitLowPerItemPdfRows(visibleText, []);
    expect(recovered.map((item) => [item.name, item.priceMinor])).toEqual([
      ["Noe søtt til kaffe? Macaron", 3500],
    ]);
  });

  it("recovers an explicit low PDF price with a visible currency-style suffix", () => {
    const visibleText = [
      "ALL DAY",
      "BISCOTTO",
      "35,-",
    ].join("\n");

    const recovered = recoverExplicitLowPerItemPdfRows(visibleText, []);
    expect(recovered.map((item) => [item.name, item.priceMinor])).toEqual([
      ["BISCOTTO", 3500],
    ]);
  });

  it("does not recover low bare-number or non-per-item price lines", () => {
    const visibleText = [
      "DESSERT",
      "Cheap metadata",
      "35",
      "Ordinary low line",
      "kr.35",
    ].join("\n");
    expect(recoverExplicitLowPerItemPdfRows(visibleText, [])).toEqual([]);
  });

  it("excludes a child-drink section and resumes at Italian desserts", () => {
    const lines = [
      "Menu per bambini",
      "Bambino Margerita 95",
      "Barnedrinker",
      "Smurf 68",
      "Villa Paradiso 68",
      "Dolci",
      "Tiramisù 145",
      "Panna cotta 145",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const scoped = scopePdfMenuItems(lines.join("\n"), parsed);

    expect(scoped.map((item) => item.name)).toEqual([
      "Bambino Margerita",
      "Tiramisù",
      "Panna cotta",
    ]);
  });

  it("drops generic per-person pricing metadata without restaurant-specific rules", () => {
    const lines = [
      "SHARING MENU",
      "Minimum 2 personer, pris per person 479",
      "1 pers 355,- 2 pers 675,- 3 pers 989,-",
      "Cà ri gà / Chicken curry 239",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const scoped = scopePdfMenuItems(lines.join("\n"), parsed);

    expect(scoped.map((item) => item.name)).toEqual([
      "Cà ri gà / Chicken curry",
    ]);
  });

  it("does not reopen beverage scope when a spirit name completes a food-pairing phrase", () => {
    const lines = [
      "S N A C K S",
      "GRILLED FOCACCIA 105,-",
      "P E R F E C T W I T H",
      "V O D K A !",
      "PIGGVAR - TURBOT 595,-",
      "RICOTTA RAVIOLI 245,-",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const scoped = scopePdfMenuItems(lines.join("\n"), parsed);

    expect(scoped.map((item) => item.name)).toEqual([
      "GRILLED FOCACCIA",
      "PIGGVAR - TURBOT",
      "RICOTTA RAVIOLI",
    ]);
  });

  it("resumes food scope at service headings and blocks common spirit section families", () => {
    const lines = [
      "SPECIALS",
      "225,-",
      "COCKTAILS",
      "House Martini 195",
      "ALL DAY",
      "Avocado Toast 279",
      "Chicken Caesar Salad 325",
      "SINGLE MALT WHISKY",
      "Highland 12y 215",
      "VODKA",
      "House Vodka 135",
      "GIN",
      "London Dry 145",
      "RUM",
      "Dark Rum 155",
      "TEQUILA & MEZCAL",
      "Reposado 165",
      "AQUAVIT",
      "Linie 145",
      "LIQUEURS",
      "Amaretto 109",
      "CALVADOS",
      "Apple Brandy 129",
      "ARMAGNAC",
      "House Armagnac 155",
      "GRAPPA",
      "Aged Grappa 169",
      "EVENING",
      "Salted Cucumber 95",
      "Spanish Anchovies 125",
      "WINE BY THE GLASS",
      "House White 175",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const scoped = scopePdfMenuItems(lines.join("\n"), parsed);

    expect(scoped.map((item) => item.name)).toEqual([
      "Avocado Toast",
      "Chicken Caesar Salad",
      "Salted Cucumber",
      "Spanish Anchovies",
    ]);
  });

  it("blocks interleaved wine recommendation/pairing rows and resumes at bilingual course headings", () => {
    const lines = [
      "Vinanbefaling / Wine recomendation",
      "Riesling Charm Georg Breuer Rheingau Germany 178 NOK",
      "Forrett / Starter",
      "Beef tenderloin 445 NOK",
      "VINPAKKE / WINE PAIRING",
      "Pinot Grigio Elena Walch Alto Adige Italy 178 NOK",
      "Mellomrett / Middle course",
      "Pan fried cod 395 NOK",
      "Wine recommendation",
      "Barbera d’Alba Paolo Scavino Italy 178 NOK",
      "Hovedrett / Main course",
      "Roasted lamb 495 NOK",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const scoped = scopePdfMenuItems(lines.join("\n"), parsed);

    expect(scoped.map((item) => item.name)).toEqual([
      "Beef tenderloin",
      "Pan fried cod",
      "Roasted lamb",
    ]);
  });

  it("blocks bilingual beverage sections and resumes at a bilingual dinner-menu heading", () => {
    const lines = [
      "Musserende / Sparkling Glass Bottle",
      "House Brut 155",
      "Hvitvin / White Wine Glass Bottle",
      "House White 165",
      "Rødvin / Red Wine Glass Bottle",
      "House Red 175",
      "Øl / Beer",
      "House Lager 129",
      "Alkoholfrie alternativ / Non-Alcoholic alternative Glass Bottle",
      "House Zero 89",
      "Varm drikke / Hot beverage",
      "House Coffee 65",
      "Middagsmeny / Dinner menu",
      "Beef tartare 295",
      "Roasted cod 395",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const scoped = scopePdfMenuItems(lines.join("\n"), parsed);

    expect(scoped.map((item) => item.name)).toEqual([
      "Beef tartare",
      "Roasted cod",
    ]);
  });

  it("drops generic fixed-course menu prices while preserving priced dishes", () => {
    const lines = [
      "Middagsmeny / Dinner menu",
      "3 retters middagsmeny 845",
      "3 course dinner menu 845",
      "Crudo av kveite 259",
      "5 retters middag 1190",
      "5 course dinner 1190",
      "Sjokoladeterte 189",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const scoped = scopePdfMenuItems(lines.join("\n"), parsed);

    expect(scoped.map((item) => item.name)).toEqual([
      "Crudo av kveite",
      "Sjokoladeterte",
    ]);
  });

  it("excludes branded cocktail sections, quantity-price fragments and resumes at sides", () => {
    const lines = [
      "Oysters",
      "1 for 50,-",
      "12 for 600,-",
      "Atlas Cocktails",
      "Spicy Peach Margarita 189,-",
      "Negroni 189,-",
      "Sides",
      "Romano Salad 75,-",
      "Truffle Mac & Cheese 149,-",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const scoped = scopePdfMenuItems(lines.join("\n"), parsed);

    expect(scoped.map((item) => item.name)).toEqual([
      "Romano Salad",
      "Truffle Mac & Cheese",
    ]);
  });

  it("filters fractional-dozen oyster quantity rows before source-key conflict validation", () => {
    // Grotto’s first-party menu uses `1/2 doz.` as an oyster portion label, not a dish name.
    const lines = [
      "ØSTERS",
      "Saint-Vaast no.3",
      "Normandie, Frankrike (su)",
      "1/2 doz. 445",
      "Utah Beach no. 2",
      "Camargue, Frankrike (su)",
      "1/2 doz. 465",
      "FORRETTER",
      "Vårsalat & Feta 185",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const quantityRows = parsed.filter((item) => item.name === "1/2 doz.");
    expect(quantityRows).toHaveLength(2);
    expect(new Set(quantityRows.map((item) => item.sourceKey)).size).toBe(1);

    const eligible = filterPdfConflictMetadataItems(parsed);
    const disambiguated = disambiguateConflictingPdfSourceKeys(
      lines.join("\n"),
      eligible,
    );
    const scoped = scopePdfMenuItems(lines.join("\n"), disambiguated);

    expect(scoped.some((item) => item.name === "1/2 doz.")).toBe(false);
    expect(scoped.map((item) => item.name)).toContain("Vårsalat & Feta");
  });

  it("blocks aperitif sections before resuming at food", () => {
    const lines = [
      "APÉRITIF",
      "Champagne Pol Roger NV 299",
      "Pastis (Ricard) 95",
      "Campari Soda 125",
      "FORRETTER",
      "Vårsalat & Feta (m) 195",
      "Biff Tartar Garniture Classique (e,f,se,gh) 265",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const scoped = scopePdfMenuItems(lines.join("\n"), parsed);

    expect(scoped.map((item) => item.name)).toEqual([
      "Vårsalat & Feta (m)",
      "Biff Tartar Garniture Classique (e,f,se,gh)",
    ]);
  });

  it("resumes food at seafood-bar headings after interleaved aperitifs", () => {
    const lines = [
      "APÉRITIF",
      "Campari Soda 125",
      "COCKTAILS",
      "Negroni 195",
      "- FRA SJØMATBAREN -",
      "Rekecocktail (sk,f) 195",
      "FORRETTER",
      "Vårsalat & Feta (m) 195",
      "APÉRITIF",
      "Pastis (Ricard) 95",
      "- FROM THE SEAFOOD BAR -",
      "Shrimp Cocktail (cr,f) 195",
      "STARTERS",
      "Spring Vegetable Salad & Feta (m) 195",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const scoped = scopePdfMenuItems(lines.join("\n"), parsed);

    expect(scoped.map((item) => item.name)).toEqual([
      "Rekecocktail",
      "Vårsalat & Feta (m)",
      "Shrimp Cocktail",
      "Spring Vegetable Salad & Feta (m)",
    ]);
  });

  it("does not interpret a PDF year range as a priced dish", () => {
    const lines = [
      "FORRETTER",
      "Vårsalat & Feta 220",
      "KONG HARALD V 1937 - 2026",
      "STARTERS",
      "Spring Vegetable Salad & Feta 220",
      "KING HARALD V 1937 - 2026",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    expect(parsed.filter((item) => /HARALD/u.test(item.name))).toHaveLength(2);
    expect(scopePdfMenuItems(lines.join("\n"), parsed).map((item) => item.name)).toEqual([
      "Vårsalat & Feta",
      "Spring Vegetable Salad & Feta",
    ]);
  });

  it("collapses aligned translated PDF pages with the same prices", () => {
    const norwegian = [
      "FORRETTER",
      "Vårsalat & Feta 195",
      "Biff Tartar Garniture Classique 265",
      "Asparges, Gribiche & Kalix Løyrom 285",
      "Krabbeomelett 275",
      "Dampede Knivskjell & Chermoula 215",
      "Fylt Tomat Florentine 325",
      "Grillet Nyretapp & Hvitløkssmør 415",
      "Grillet Poussin & Aïoli 425",
    ];
    const english = [
      "STARTERS",
      "Spring Vegetable Salad & Feta 195",
      "Steak Tartare Garniture Classique 265",
      "Asparagus, Gribiche & Kalix Løyrom 285",
      "Crab Omelette 275",
      "Steamed Razor Clams & Chermoula 215",
      "Filled Tomato Florentine 325",
      "Grilled Hanger Steak & Garlic Butter 415",
      "Roasted Poussin & Aïoli 425",
    ];
    const items = extractMenuItemsFromPdfPages([norwegian, english]);
    const scoped = scopePdfMenuItems(
      [...norwegian, ...english].join("\n"),
      items,
    );

    expect(items).toHaveLength(16);
    expect(scoped).toHaveLength(8);
    expect(scoped.map((item) => item.position)).toEqual([
      0, 1, 2, 3, 4, 5, 6, 7,
    ]);
    expect(scoped.map((item) => item.name)).toEqual(
      norwegian.slice(1).map((line) => line.replace(/ \d+$/u, "")),
    );

    const conflicting = extractMenuItemsFromPdfPages([
      [
        ...norwegian.slice(0, 5),
        "Dampede Knivskjell & Chermoula 275",
        ...norwegian.slice(6),
      ],
      english,
    ]);
    expect(() => deduplicateTranslatedPdfPages(conflicting)).toThrow(
      /Dampede Knivskjell & Chermoula \/ Steamed Razor Clams & Chermoula: 27500 \/ 21500/u,
    );

    const changedDish = extractMenuItemsFromPdfPages([
      norwegian,
      [
        ...english.slice(0, 5),
        "Grilled Porkchop with Peaches 375",
        ...english.slice(6),
      ],
    ]);
    expect(() => deduplicateTranslatedPdfPages(changedDish)).toThrow(
      /disagree on row for Dampede Knivskjell & Chermoula \/ Grilled Porkchop with Peaches/u,
    );

    const norwegianWithFragment = [norwegian[0]!, "FOR 2 1350", ...norwegian.slice(1)];
    const englishWithFragments = [
      english[0]!,
      "(f,su,mu,mo) 295",
      "(cr,f,su,m,e,c,mo,mu) 1350",
      ...english.slice(1),
    ];
    const pagesWithFragments = [norwegianWithFragment, englishWithFragments];
    const fragmentItems = filterPdfConflictMetadataItems(
      extractMenuItemsFromPdfPages(pagesWithFragments),
    );
    expect(
      scopePdfMenuItems(pagesWithFragments.flat().join("\n"), fragmentItems),
    ).toHaveLength(8);

    const conflictingWithFragments = [
      [
        ...norwegianWithFragment.slice(0, 6),
        "Dampede Knivskjell & Chermoula 275",
        ...norwegianWithFragment.slice(7),
      ],
      englishWithFragments,
    ];
    expect(() =>
      scopePdfMenuItems(
        conflictingWithFragments.flat().join("\n"),
        filterPdfConflictMetadataItems(
          extractMenuItemsFromPdfPages(conflictingWithFragments),
        ),
      ),
    ).toThrow(/Dampede Knivskjell & Chermoula \/ Steamed Razor Clams/u);
  });

  it("preserves distinct PDF pages even when many prices coincide", () => {
    const first = [
      "MAINS",
      "Salmon with potato 195",
      "Beef with rice 265",
      "Duck with beans 285",
      "Chicken with lemon 275",
      "Lamb with mint 215",
      "Cod with butter 325",
      "Pasta with mushrooms 415",
      "Pie with apples 425",
    ];
    const second = [
      "MAINS",
      "Tuna with potato 195",
      "Pork with rice 265",
      "Goose with lentils 285",
      "Turkey with pepper 275",
      "Venison with garlic 215",
      "Haddock with cream 325",
      "Risotto with herbs 415",
      "Cake with cherries 425",
    ];
    const items = extractMenuItemsFromPdfPages([first, second]);
    expect(deduplicateTranslatedPdfPages(items)).toHaveLength(16);
  });

  it("rejects a changed dish across Grotto-style translated pages after removing a year-range heading", () => {
    const norwegian = [
      "FRA SJØMATBAREN",
      "Rekecocktail 195",
      "Krabbesalat 225",
      "Snøkrabbe 565",
      "Oliven Tapenade 110",
      "Chévre & Artisjokkdipp 120",
      "Chipolatas & Aprikossennep 125",
      "Kyllingleverterrine 165",
      "Røkt Koljerillettes 155",
      "Tomat, Melon & Fetasalat 220",
      "Biff Tartar Garniture Classique 265",
      "Sellerigrateng m/ Roquefort & Valnøtter 265",
      "Kremet Villsopp, Speilegg & Kalix Løyrom 285",
      "Indrefilet m/ Peppersaus 625",
      "Grillet Poussin & Aïoli 425",
      "And & Plommer for 2-3 1195",
      "Torsk m/ Skorsonnerrot & Oliven Beurre Blanc 375",
      "Kveite Meunière for 2 850",
      "KONG HARALD V 1937 - 2026",
    ];
    const english = [
      "FROM THE SEAFOOD BAR",
      "Shrimp Cocktail 195",
      "Crab Salad 225",
      "Snow Crab 565",
      "Olive Tapenade 110",
      "Goat Cheese & Artichoke Dip 120",
      "Chipolatas & Apricot Mustard 125",
      "Chicken Liver Terrine 165",
      "Smoked Haddock Rillettes 155",
      "Tomato, Melon & Feta Salad 220",
      "Steak Tartare Garniture Classique 265",
      "Celery Gratin w/ Roquefort & Walnuts 265",
      "Grilled Porkchop w/ Peaches & Mustard Gastrique 375",
      "Steak au Poivre 625",
      "Roasted Poussin & Aïoli 425",
      "Duck & Plums for 2-3 1195",
      "Cod w/ Salsify & Black Olive Beurre Blanc 375",
      "Halibut Meunière for 2 850",
      "KING HARALD V 1937 - 2026",
    ];
    const pages = [norwegian, english];
    const items = extractMenuItemsFromPdfPages(pages);
    expect(() => scopePdfMenuItems(pages.flat().join("\n"), items)).toThrow(
      /disagree on row for Kremet Villsopp, Speilegg & Kalix Løyrom \/ Grilled Porkchop/u,
    );

    const aligned = [
      norwegian,
      [
        ...english.slice(0, 12),
        "Creamed Wild Mushrooms, Fried Egg & Kalix Roe 285",
        ...english.slice(13),
      ],
    ];
    expect(
      scopePdfMenuItems(
        aligned.flat().join("\n"),
        extractMenuItemsFromPdfPages(aligned),
      ),
    ).toHaveLength(17);
  });

  it("recognizes letter-spaced predrinks and rejects compound wine-pairing price rows", () => {
    const lines = [
      "M A I N S",
      "Norda steak & fries 535,-",
      "P R E D R I N K S 1 8 9 ,-",
      "Dry Martini 189,-",
      "SET M E N U S",
      "Chef’s 3 course menu 935,- / Wine pairing 595,-",
      "Chef’s 5 course menu 1185,- / Wine pairing 825,-",
      "ST A R TE R S",
      "Marinated kingfish 295,-",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const scoped = scopePdfMenuItems(lines.join("\n"), parsed);

    expect(scoped.map((item) => item.name)).toEqual([
      "Norda steak & fries",
      "Marinated kingfish",
    ]);
  });

  it("does not remove an ordinary priced dish merely because its name contains drink-like words", () => {
    const lines = [
      "HOVEDRETTER",
      "Beer battered fish 249",
      "DESSERT",
      "Coffee caramel cake 129",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const scoped = scopePdfMenuItems(lines.join("\n"), parsed);

    expect(scoped.map((item) => item.name)).toEqual([
      "Beer battered fish",
      "Coffee caramel cake",
    ]);
  });

  it("strips trailing sharing taglines while preserving semantic sharing words inside a dish name", () => {
    const lines = [
      "ANTIPASTI",
      "Antipasto all’Italiana Perfekt å dele! 299",
      "Sharing platter 349",
      "Perfect for sharing pie 259",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const scoped = scopePdfMenuItems(lines.join("\n"), parsed);

    expect(scoped.map((item) => item.name)).toEqual([
      "Antipasto all’Italiana",
      "Sharing platter",
      "Perfect for sharing pie",
    ]);
  });

  it("treats labeled allergen rows as metadata between a PDF dish title and separate price", () => {
    const lines = [
      "DAGENS UTVALGTE OSTER",
      "TODAYS SELECTION OF CHEESE",
      "Allergener: MELK, HVETE",
      "295",
      "L`Etivaz Tunnel de la Collogne 45g per bit, kumelk, fra Swiss Alps.",
      "Allergener: MELK, HVETE",
      "85",
    ];
    const visibleText = lines.join("\n");
    const parsed = extractMenuItemsFromPdfLines(lines);
    const recovered = recoverExplicitLowPerItemPdfRows(visibleText, parsed);
    const scoped = scopePdfMenuItems(visibleText, recovered);

    expect(scoped.map((item) => [item.name, item.priceMinor])).toEqual([
      ["TODAYS SELECTION OF CHEESE", 29500],
      ["L`Etivaz Tunnel de la Collogne 45g per bit, kumelk, fra Swiss Alps.", 8500],
    ]);
    expect(scoped.some((item) => /^Allergener:/iu.test(item.name))).toBe(false);
  });


  it("normalizes asymmetric PDF punctuation spacing without collapsing real separators", () => {
    const lines = [
      "HOVEDRETTER",
      "WILD -CAUGHT FISH “ON THE BONE ” WITH BEET ROOTS AND SAUCE HOLLANDAISE 695",
      "PIGGVAR - TURBOT 595",
      "DESSERTER",
      "KAFFE IS – COFFEE ICE -CREAM 85",
      "MOULES «À LA CRÈME » 285",
      "TERRINE « À PARTAGER » 235",
    ];
    const parsed = extractMenuItemsFromPdfLines(lines);
    const scoped = scopePdfMenuItems(lines.join("\n"), parsed);

    expect(scoped.map((item) => item.name)).toEqual([
      "WILD-CAUGHT FISH “ON THE BONE” WITH BEET ROOTS AND SAUCE HOLLANDAISE",
      "PIGGVAR - TURBOT",
      "KAFFE IS – COFFEE ICE-CREAM",
      "MOULES «À LA CRÈME»",
      "TERRINE « À PARTAGER »",
    ]);
  });

});
