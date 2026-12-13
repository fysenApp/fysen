# Northern Sami encyclopedia review — phase 1

Date: 2026-12-03. PR #1475. Language: Davvisámegiella (se).

## Inventory and mechanical comparisons

- 19 review-only TypeScript files; 200 distinct dish IDs.
- All 167 entries from `articles/additional-dishes.ts` represented.
- All 33 individually imported articles represented.
- Checked array lengths (essentials, ingredients, steps, variants, serving, common mistakes), numeric tokens in ingredients and steps, and numeric tokens in yields and times. The comparison reported no differences except the explicit additional 74 °C poultry check in biryani's last step.
- Numeric token comparison is not a unit conversion, a semantic or linguistic check, or a check of numbers written as words. Matching array lengths do not prove completeness.
- Ramen and sushi required handling quoted property names in the comparison.
- Biryani safety clarification is a proposed source change, not an approved translation of the original. Review and align the Norwegian source before activation. Review added refrigeration/food-safety wording elsewhere as well.

## Confirmed correction

- Sisig: the overview used `vuoiŋŋama` for liver. Replaced with `vuoivasa` in review file 14 (commit 3526ccdbf6e56093a0682e1e0eb34b0bec7f8c0f). This is a targeted lexical correction, not a complete sentence approval.

## Terminology references (not full translation validation)

| Norwegian | Northern Sami headword | Source |
| --- | --- | --- |
| kjøttdeig | biergodáigi | [MatPrat meat-cut glossary](https://www.matprat.no/oppdelingsguiden/norsk---samisk-ordliste-med-stykningsdeler-for-reinsdyr/) |
| gulrot | rušpi | [Skolehager / Artsdatabanken](https://skolehager.no/plante/gulrot/) |
| lever | vuoivvas | [Máret Rávdná Buljo bilingual recipe](https://www.tine.no/presserom/nyhetsarkiv/de-er-samisk-sprakuke--test-en-tradisjonsrik-samisk-rett) |
| fløte | lákca | same bilingual recipe |
| hvitløk | vilgeslávki | [Efferus plant entry](https://gammel.efferus.no/Allium%20sativum.html) |

Use [UiT Giellatekno / Northern Sami dictionaries](https://giellatekno.uit.no/dicts/smedicts.nob.html) for lexical and inflection checks. Do not blindly replace declined forms with headwords.

## Priority review queue

1. Ingredient identity and allergens: distinguish organ meat, animal species/cuts, dairy products, fish/shellfish, nuts/legumes, and specialized ingredients; resolve retained Norwegian words.
2. Food safety: check every time, temperature, storage, fermentation, reheating and raw-meat instruction against the source. Prioritize poultry, ground meat, organ meat, shellfish and beans. Compare quantities together with units and number words.
3. Semantic fidelity: compare every field and list entry against the complete Norwegian source; restore omitted nuance and instructions. Do not treat numeric or array-length checks as sufficient.
4. Language: native Northern Sami review of spelling, morphology, case, idiom, culinary register, and readability. Do not label machine-assisted texts as approved.
5. Runtime: only approved articles may enter the public translation resolver. Until approval, retain the existing Norwegian source/fallback. Do not infer approval from presence of a review file.

## Approval status

200 draft articles; 0 articles approved through this review. No merge, runtime activation, or public deployment. No build or browser tests were run in phase 1. Review status must be recorded per article and per revision before activation.

## Phase 2 — targeted terminology corrections

- Corrected 60 occurrences of `lákcá` or `biergodeahki` and its inflected forms in 13 files. Replaced with `lákca` and `biergodáigi` respectively, using appropriate provisional inflections in identified contexts; retained valid `lávcca` and `lávccain` forms.
- References: [MatPrat](https://www.matprat.no/oppdelingsguiden/norsk---samisk-ordliste-med-stykningsdeler-for-reinsdyr/), [Biebmu — Málesteapmi](https://calliidlagadus.org/biebmu/kapihttalat/oassi-2-kapihtalbagadus/kap-2-malesteapmi/), [Biebmu — Jávreguollemálli](https://calliidlagadus.org/biebmu/biebmorahkadanneavvagat/geasset/javreguollemalli/), [Buljo bilingual recipe](https://www.tine.no/presserom/nyhetsarkiv/de-er-samisk-sprakuke--test-en-tradisjonsrik-samisk-rett).
- Read all 19 files back and parsed their JSON-shaped export objects: 200 unique IDs, zero remaining matches for the two targeted erroneous spellings/stems. This check does not establish grammatical correctness of all replacement forms.
- Remaining priorities: egg and cucumber forms, sour cream versus cream, species/cuts of meat, retained Norwegian terminology, and semantic comparison. Native-speaker review still required; no runtime activation or build/browser tests.

## Phase 3 — cucumber, sour cream and egg terminology

- Replaced 46 occurrences of provisional cucumber and sour cream forms in 12 files, using documented headwords `gurká` and `loahppelákca` and provisional contextual inflections.
- Source: [Biebmu glossary](https://calliidlagadus.org/biebmu/kapihttalat/oassi-2-kapihtalbagadus/kap-2-malesteapmi/) and [Suovasbiergu pitaláibbis](https://calliidlagadus.org/biebmu/biebmorahkadanneavvagat/cakcat/suovasbiergu-pitalaibbis/) (attested `gurkká`, `loahppelávcca`).
- [UiT Oahpa food vocabulary](https://kursa.oahpa.no/2013/01/15/biepmut-3/) confirms both monni/moni and manni/mani; no blanket replacement of these variants. Egg yolk terminology and case agreement still require review.
- Read-back: 200 distinct IDs; no remaining agurk/rømme strings in the draft exports. Checked aligned ingredient, step, serving, essentials and variant entries containing rømme in all 167 additional-dishes source articles: all had the sour-cream term in the corresponding draft entry. This is a lexical presence check, not semantic approval.
- Remaining: other dairy products, egg yolk, meat species/cuts, specialist ingredient terms, full source fidelity and native grammar. No runtime activation or build/browser tests.

## Phase 4 — ingredient identity

- Corrected six occurrences of the unsupported duck term in Peking duck to provisional forms based on suorsa/suorsi (Varanger Sami Museum and Bioforsk, [bird names](https://nibio.no/tema/landskap/fugleturisme/_/attachment/inline/d808c1ac-1a72-471a-a829-9cb34f6d08f8%3A9102c52204c5b6acfc0a79ed43d061c5f2b01628/Fuglenavn.pdf)); retained Norwegian and in the ingredient line for review. Inflections require native review.
- Corrected four mussel-related occurrences in arroz de marisco, using bohkkáskálžu as documented by [Artsdatabanken](https://artsdatabanken.no/arter/takson/67545); retained Norwegian ingredient identity. Confirm plural and case forms.
- Source-backed terms dorski (cod), vuoncábiergu (chicken meat), and species-specific áhpehirrát (Pandalus borealis) documented in [Artsdatabanken](https://artsdatabanken.no/arter/takson/26275), [Biebmu](https://calliidlagadus.org/biebmu/biebmorahkadanneavvagat/cakcat/vuoncabiergu-brokkolisalahtain-ja-diehppegallariseniiguin/), and [Artsdatabanken shrimp entry](https://artsdatabanken.no/arter/takson/14283). Do not substitute a species-specific name for generic shrimp.
- Created [ingredient review A](./northern-sami-ingredient-review-a.md) and [ingredient review B](./northern-sami-ingredient-review-b.md): 60 selected ingredient lines in 54 dishes, with original Norwegian and draft Sami side by side. All pending semantic/linguistic review; keyword selection is not exhaustive and covers only additional-dishes.ts. Review 33 individual articles separately.
- Readback verified 200 unique IDs after article edits. No runtime activation, merge or browser/build tests. No articles approved by this phase.

## Phase 5 — dairy, wheat flour, herbs and spices

- Changed 80 term occurrences across 16 files: 65 wheat-flour stems (`nissujáff-` to `nisojáff-`), 7 bay-leaf stems (`laurbærlast-` to `lágermuorralast-`), and 8 cream-related Norwegian loan forms in dal makhani (`lákca` / provisional contextual forms).
- Sources: [Biebmu — Báhtegáhkku](https://calliidlagadus.org/biebmu/biebmorahkadanneavvagat/giddat/bahtegahkku/), [Liepmaláibi](https://calliidlagadus.org/biebmu/biebmorahkadanneavvagat/dalvet/liepmalaibi/), [Jávreguollemálli](https://calliidlagadus.org/biebmu/biebmorahkadanneavvagat/geasset/javreguollemalli/), [traditional food vocabulary](https://calliidlagadus.org/biebmu/kapihttalat/oassi-2-kapihtalbagadus/kap-4-arbevirolas-borranbaikkit-ja-borrandabit/). The latter also attests milk, cheese, butter and cream terminology. [Málesteapmi](https://calliidlagadus.org/biebmu/kapihttalat/oassi-2-kapihtalbagadus/kap-2-malesteapmi/) explicitly gives máistta = krydder; do not treat all máistta inflections as erroneous.
- Read-back parsed all 19 exports, 200 unique entries, zero residual matches of the three targeted stems/forms. This is normalization to attested terminology, not proof that all prior spellings were invalid or that contextual inflections are correct.
- Ingredient-only inventory: 81 dishes contain selected specialized nut, herb or spice strings. Most frequent: cumin/spisskummen (25 plus two seed forms), ginger (25), coriander (24 plus two seed forms), parsley (13 plus one chopped form), turmeric (10). Other matches include peanut/peanut butter, walnut, almond, cashew, pine nuts, mint, cardamom and marjoram. Keep specific identities pending reliable lexical evidence; do not generalize allergenic nuts. This inventory uses a keyword filter, not a complete allergen audit.
- 0 articles approved for activation. Full native grammatical and culinary review remains necessary. No public activation or build/browser tests.

## Phase 6 — vegetables, legumes and nuts

- Changed 42 term occurrences in six review files: 36 chickpea stems/forms and six almond forms. Attested terms: kikearttaid and mándelat/mándeliid in [ReinSunnhet — Hummus mas leat mándelat](https://samikraft.no/2016/08/16/hummus/). Other replacement inflections and compounds remain provisional.
- [Biebmu food groups](https://calliidlagadus.org/biebmu/kapihttalat/oassi-2-kapihtalbagadus/kap-5-biebmoavdnasat-eallindabit-ja-dearvvasvuohta/) attests rušpi, buđet/buđehat, ruotnasat, gordne, mándelat, and peaniehtit. [Artsdatabanken](https://artsdatabanken.no/arter/takson/222040) attests gálla (Brassica oleracea); [Biebmu preservation chapter](https://calliidlagadus.org/biebmu/kapihttalat/oassi-2-kapihtalbagadus/kap-3-riibadit-ja-vurket-biepmu/) attests gála and suvrragálla. Do not conflate different cabbage cultivars or replace contextual case forms indiscriminately.
- Screened 91 keyword-matched ingredient lines in 71 additional-dishes articles, including potatoes, carrot, cabbage, beans, lentils, corn, rice and nuts. This is a targeted source/draft comparison, not a semantic approval. Retain specific bean and nut identities; do not conflate peanuts with tree nuts. [NAAF allergen guidance](https://www.naaf.no/allergi/matallergi/merking-av-allergener-i-mat).
- Readback across 19 files: 200 unique IDs; zero residual matches of the two targeted old stems. 36 chickpea and 6 almond occurrences after normalization. No build/browser tests, merge or activation.
- Remaining: exact terminology for specific beans, cabbage cultivars, grains, cooking verbs and inflections, full source fidelity and native linguistic review. Zero articles have been approved for public activation.

## Phase 7 — cooking actions and storage instructions

- Five targeted changes across review files 12, 14, 17: melting butter or cheese uses the attested culinary imperative šolgat. See [Biebmu fish soup recipe](https://calliidlagadus.org/biebmu/biebmorahkadanneavvagat/geasset/javreguollemalli/) and [Málesteapmi terminology](https://calliidlagadus.org/biebmu/kapihttalat/oassi-2-kapihtalbagadus/kap-2-malesteapmi/). The sugar/salt dissolution step in sushi was deliberately not changed, because dissolving in liquid differs from melting fat.
- Replaced 24 occurrences of galbmaásskis with the documented refrigerator locative galmmihanskábes in eleven review files. Source: [Biebmu storage chapter](https://calliidlagadus.org/biebmu/kapihttalat/oassi-2-kapihtalbagadus/kap-3-riibadit-ja-vurket-biepmu/) and [blood pancakes recipe](https://calliidlagadus.org/biebmu/biebmorahkadanneavvagat/dalvet/varrabannogahkut/). Compound describing fridge-cold sushi rice remains pending.
- Screened 120 source/draft recipe-step pairs in 100 additional-dishes articles using food-safety keywords; selected refrigeration, raw marinade and vigorous bean boiling instructions inspected. This is not a complete food-safety audit or semantic approval.
- Reference verbs: vuoššat (transitive boil), duoldat (intransitive boil), see [UiT Oahpa](https://kursa.oahpa.no/2013/01/15/dollagattis-3/); smávvet (chop), cáhpat (slice), mollet (mash), šolgadit (melt), see Biebmu terminology. Biebmu recipes attest Seagut (mix), Fiero (whisk), Lasit (add), Guossot and Dárjjo (serve). Do not automatically replace every variant of cooking verbs; check semantic context and inflection.
- 29 targeted changes across twelve distinct review files. No build/browser tests, merge or public activation. Native language and complete culinary review still required.

## Phase 8 — article-level source comparison, first 15 articles

- Compared all public text fields and recipe steps of the first 15 articles with their Norwegian source; also inspected full ingredient lists for the first five and six selected articles in file 2. Remaining ingredient/list comparisons in file 2 and native-language validation are pending.
- Changed 27 text fields in seven articles: pizza marinara (5), naan, focaccia, köttbullar, patatas bravas, tzatziki and brigadeiro (22 combined). Changes address dough terminology, yeast identity, dough rising, kneading/rolling, a residual minced-meat term, preventing scorched spices, lemon juice, and continuous stirring rather than whisking.
- Direct evidence: [Biebmu — Liepmaláibi](https://calliidlagadus.org/biebmu/biebmorahkadanneavvagat/dalvet/liepmalaibi/) attests goikejeasta, jeastta, soatkat and geavvat; [Biebmu — Málesteapmi](https://calliidlagadus.org/biebmu/kapihttalat/oassi-2-kapihtalbagadus/kap-2-malesteapmi/) distinguishes kneading, rising, rolling and other baking actions. Other new sentence forms are provisional machine-assisted revisions, not native-reviewed translations.
- Confirmed unchanged source quantities in the modified ingredient lines by inspection; parsed JSON-shaped objects before writing. Further check all bread articles for yeast, rising and dough terminology; do not blindly replace every occurrence of gáhkku or deahki because context matters.
- Review status: source comparison started for 15/200, not 15 approved articles. No runtime activation or build/browser tests. Full native-language and culinary review remains necessary.

## Phase 9 — article-level comparison, files 3–4

- Source/draft inspection of the next fifteen individual articles: pizza margherita, carbonara, cacio e pepe, hummus, falafel, arancini, pasta alla norma, manakish, pide, koshari, smashburger, fish taco, dosa, bánh mì, gyoza. This is a preliminary comparison, not a complete semantic or native review. Some descriptions remain substantially shorter than their source, notably historical context, texture, technique and common mistakes.
- Changed 32 text fields in ten articles. File 3: 17 fields (commit 33f343085bb37c5b27c24353ce4256792d097fd0); file 4: 15 fields (commit 2c445ba7d2fd2e58a8230cf926183f109e328ba0). Focus: yeast, fermentation versus rising, lukewarm water, egg yolks, handful measures, chickpea consistency, minced meat, neutral frying oil, dipping fish in batter and head cabbage identity.
- Evidence: [Biebmu Báhtegáhkku](https://calliidlagadus.org/biebmu/biebmorahkadanneavvagat/giddat/bahtegahkku/) and [Liepmaláibi](https://calliidlagadus.org/biebmu/biebmorahkadanneavvagat/dalvet/liepmalaibi/) attest goikejeasta, jeastta, soatkka, geavvat and loika čáhci; [Čáhppesmuorjebajáluš](https://calliidlagadus.org/biebmu/biebmorahkadanneavvagat/cakcat/cahppesmuorjebajalus/) attests monnefiskadasa and distinguishes egg yolk and white. Other phrase revisions and inflections are provisional. Norwegian identity retained for egg yolks and head cabbage.
- Review started for 30/200 articles; zero articles approved. Preserve source quantities and verify all temperature, duration, ingredient and semantic details before activation. No build/browser tests, merge or public activation.

## Phase 10 — article-level comparison, files 5–6

- Compared the five individual articles bao, mapo tofu, pad thai, tom yum and chana masala, and the summaries, descriptive fields, ingredient lists and steps of ten additional-dishes articles: sambar, idli, vada, yakitori, green curry, udon, dumplings, pad kra pao, bun cha and Vietnamese spring rolls. The remaining list fields of the latter ten require a separate semantic pass.
- Changed 32 text fields in ten articles: 23 in file 5 (01107bc4429405ac98b8b1bb25ebf7c1e8c828a4), nine in file 6 (5aadea69be995397c4b6c9f4c53bfd8c6daf0cb6). Focus: dough rising and yeast, lukewarm water, neutral oil, peeled shrimp, citrus juice, coconut milk, historical/contextual omissions and exact ingredient identities.
- [Biebmu — Báhtegáhkku](https://calliidlagadus.org/biebmu/biebmorahkadanneavvagat/giddat/bahtegahkku/) and [Liepmaláibi](https://calliidlagadus.org/biebmu/biebmorahkadanneavvagat/dalvet/liepmalaibi/) directly attest goikejeasta, loika čáhci, soatkka and geavvat. [Mattilsynet](https://www.mattilsynet.no/mat-og-drikke/forbrukere/rad-og-advarsler-til-gravide/urtete-og-kosttilskudd-med-hellig-basilikum-tulsi) and [SNL](https://snl.no/basilikum) identify holy basil as Ocimum tenuiflorum (distinct from common and Thai basil); retained the exact botanical identity in pad kra pao rather than claiming a verified Northern Sami plant name. Other rewritten Northern Sami sentences and inflections remain provisional. The long history/flavor/technique passages in the standalone articles still need complete semantic review.
- Readback of files 5–6: 15 unique dish IDs. Cumulative article-level comparison started for 45/200, with zero approvals. No automated build, browser tests, merge or public activation.

## Phase 11 — article-level comparison, file 7 and first ten entries of file 8

- Inspected full source/draft pairs for ramen, sushi, katsu, pho and butter chicken, and the summary, descriptive fields, ingredients and recipe steps of peking duck, dan dan noodles, amatriciana, saltimbocca, cannoli, quesadilla, bibimbap, bulgogi, japchae and kimchi jjigae. Other list fields of these ten additional-dishes articles remain pending.
- Changed 28 distinct text fields in eleven articles: 20 fields in file 7 (db1645427b0fc32b690f7818e57966f61b115915); eight fields in file 8 (b294f5789ca203c020d0c4d7c3deb495785020aa), including a subsequent refinement of the japchae summary (2b0b965c4be967461d78627d2fa617b10a34c3f5).
- Main changes: recover descriptive context in ramen, sushi and pho, clarify neutral frying oil and uneven cooking in katsu, preserve exact chicken cuts and cream identity, retain Norwegian ingredient identities for calf meat and sweet potato starch instead of asserting uncertain Sami terms, and correct a residual wheat-flour stem. Added explicit refrigeration to butter chicken's marinade as a proposed safety clarification (not an approved change to the original).
- Dictionary resources consulted: [Divvun Northern Sami dictionaries](https://www.divvun.no/smedicts.nob.html), [Davvi Girji Norwegian–Northern Sami dictionary](https://533.davvi.no/ordbok_norsam.php?finn=%25al%25), [MatPrat reindeer cuts glossary](https://www.matprat.no/oppdelingsguiden/norsk---samisk-ordliste-med-stykningsdeler-for-reinsdyr/). The latter is not authority for poultry or beef cuts. All revised sentences and compounds remain provisional; exact Norwegian ingredient terms are retained for review where necessary.
- Readback confirms both files parse, and the 15 inspected IDs are distinct. Cumulative article-level comparison started for 60/200. Next entries in file 8: tteokbokki, samgyeopsal, banh-xeo, bun-bo-hue, cao-lau. Zero articles approved; no public activation, merge, build or browser tests.

## Phase 12 — article-level comparison, remainder of file 8 and first ten entries in file 9

- Compared summaries, descriptions, ingredients, steps, essentials, variants, serving and common mistakes for 15 articles: tteokbokki, samgyeopsal, banh-xeo, bun-bo-hue, cao-lau, com-tam, bun-rieu, banh-cuon, massaman-curry, panang-curry, som-tam, tom-kha-gai, pad-see-ew, khao-pad and chicken-tikka-masala-pakistan.
- Updated 22 text fields in 13 articles across two files (commits 45c66a4929331a2b0a82f16c10fa20860d82420d and 7c6d69ddbcca9b52e0be4af906f1299a04eae971). Focus: recipe clarity, coconut milk, palm sugar, makrut lime leaves, lime juice, peanuts, and explicit Norwegian ingredient identities where terminology is uncertain. Biebmu attests peaniehtit and sáhppi; contextual forms still require native review. Sources: https://calliidlagadus.org/biebmu/kapihttalat/oassi-2-kapihtalbagadus/kap-5-biebmoavdnasat-eallindabit-ja-dearvvasvuohta/ and https://calliidlagadus.org/biebmu/biebmorahkadanneavvagat/cakcat/vuoncabiergu-brokkolisalahtain-ja-diehppegallariseniiguin/.
- Khao pad: proposed explicit rapid cooling and refrigeration of cooked rice, consistent with Mattilsynet (https://www.mattilsynet.no/mat-og-drikke/forbrukere/kokt-ris-og-pasta-som-star-fremme-kan-lage-giftstoffer). This is a safety clarification of the original's safe-storage instruction. Bun bo Hue: fermentation already specified in source overview, now explicit in ingredients and steps.
- Preliminary comparison now covers 75/200 distinct article IDs. Next: palak-paneer, rogan-josh, vindaloo, malai-kofta, aloo-gobi, followed by first ten entries in file 10. All drafts remain unapproved; no build/browser test, merge or activation. Full native linguistic and culinary review remains required.
