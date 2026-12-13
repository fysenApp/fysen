import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Unreviewed Faroese working drafts, not used by the public locale resolvers.
export const faroeseArticleReview8 = {
  "feijoada": {
    "summary": "Brasilianskur grýturættur við svørtum bønum og ymiskum sløgum av svínakjøti.",
    "body": {
      "overview": "Bønirnar verða kókaðar saman við kjøti og angandi tilfari til eitt tjúkt, myrkt soð.",
      "history": "Feijoada er ein kendur brasilianskur rættur til felagsmáltíðir. Ósemja er um nágreiniliga upprunan.",
      "flavor": "Fyldigt, salt og jarðkent, ofta við royksmakki.",
      "technique": "Legg turrar bønir á blot og kóka tær væl moyrar. Smakka til við salti móti endanum.",
      "essentials": [
        "350 g turrar svartar bønir",
        "400 g svínanakkakjøt",
        "150 g roykt pylsa"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 2–3 tímar + blotlegging",
        "ingredients": [
          "350 g turrar svartar bønir",
          "400 g svínanakkakjøt",
          "150 g roykt pylsa",
          "100 g bacon",
          "1 leykur",
          "3 hvítleyksgeirar",
          "2 leyberjabløð",
          "vatn"
        ],
        "steps": [
          "Legg bønirnar á blot náttina yvir í køliskápi, stoyt vatnið av og skola tær.",
          "Brúna kjøt, bacon og leyk lætt í grýtu.",
          "Lat bønir, hvítleyk, leyberjabløð og vatn í, so vatnið fjalir tilfarið. Kóka við nógvum hita í minsta lagi 10 minuttir, lækka hitan og lat smákóka, til bønir og kjøt eru moyr.",
          "Lat pylsuna í móti endanum, kóka, til hon er heit ígjøgnum, og smakka til."
        ]
      },
      "variants": [
        "Ymisk kjøtstykki og saltaðar kjøtvørur verða nýtt. Hetta er ein einfaldur heimavariantur."
      ],
      "serving": [
        "Borðreið við rísi, farofa, fínt skornum grønkáli og appelsin."
      ],
      "commonMistakes": [
        "Salta ikki grýtuna tíðliga, um kjøtið longu er salt."
      ]
    }
  },
  "moqueca": {
    "summary": "Brasilianskur fiskarættur við tomati, leyki, koriander og ymiskum økissløgum.",
    "body": {
      "overview": "Fiskur verður kókaður varliga saman við grønmeti. Henda uppskriftin er íblást av moqueca baiana við kokosmjólk og dendê.",
      "history": "Bahia og Espírito Santo hava hvør sínar moquecasiðir, sum ikki eiga at blandast saman.",
      "flavor": "Sevjumikil fiskur, fruktkendur tomatur og fyldigur kokossmakkur í Bahia-slagnum.",
      "technique": "Ger grønmetisgrundarlagið klárt, áðrenn fiskurin verður latin í. Rør ikki harðliga.",
      "essentials": [
        "600 g fastur hvítur fiskur",
        "1 lime",
        "2 tomatar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 40 min",
        "ingredients": [
          "600 g fastur hvítur fiskur",
          "1 lime",
          "2 tomatar",
          "1 leykur",
          "1 paprika",
          "200 ml kokosmjólk",
          "1–2 ss dendê (reyð pálmaolja)",
          "koriander",
          "salt"
        ],
        "steps": [
          "Sker fiskin í stór stykki og vend við lime og eitt sindur av salti.",
          "Legg leyk, papriku og tomat í løg í grýtu.",
          "Lat kokosmjólk og dendê í og lat grønmetið verða bleytt.",
          "Legg fiskin í grýtuna og lat smákóka undir loki, til hann er gjøgnumkókaður. Legg koriander omaná."
        ]
      },
      "variants": [
        "Moqueca capixaba nýtir hvørki dendê ella kokosmjólk. Urucum og olivinolja geva annan smakk."
      ],
      "serving": [
        "Borðreið við rísi og møguliga pirão."
      ],
      "commonMistakes": [
        "Rør ikki so harðliga í grýtuni, at fiskastykkini fara sundur."
      ]
    }
  },
  "coxinha": {
    "summary": "Dropaskapað brasiliansk krokett við fyllu úr rivnum høsnarungakjøti.",
    "body": {
      "overview": "Kókað mjøldeiggj verður lagt um kryddaðan høsnarunga, áðrenn bitarnir verða paneraðir og friterðir.",
      "history": "Coxinha er ein vanligur brasilianskur salgadinho, kendur úr bakaríum, matstovum og veitslum.",
      "flavor": "Broyskin panering og bleytt deiggj við sevjumiklum høsnarunga.",
      "technique": "Køl deiggj og fyllu fyri forming og lat skoytið væl aftur.",
      "essentials": [
        "300 g kókaður, rivin høsnarungi",
        "1 leykur",
        "2 hvítleyksgeirar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 12 smáar coxinhas",
        "time": "uml. 75 min",
        "ingredients": [
          "300 g kókaður, rivin høsnarungi",
          "1 leykur",
          "2 hvítleyksgeirar",
          "300 ml høsnarungasoð",
          "200 g hveitimjøl",
          "25 g smør",
          "1 egg",
          "breyðmolar",
          "frityrolja"
        ],
        "steps": [
          "Steik leyk og hvítleyk, blanda høsnarungan í og smakka til. Køl.",
          "Kóka soð og smør upp, rør mjølið í og arbeið deiggið, til tað sleppur grýtuni. Køl, til tað kann handfarast.",
          "Forma smáar deiggjskálar, fyll og lat aftur í dropaskapi.",
          "Vend í samanpískaðum eggi og breyðmolum og fritera við umleið 170 °C, til tær eru gullinbrúnar og heitar ígjøgnum."
        ]
      },
      "variants": [
        "Coxinha við rómaosti í fylluni er eitt vælumtókt slag."
      ],
      "serving": [
        "Borðreið heita sum smárætt."
      ],
      "commonMistakes": [
        "Forðast váta fyllu og hol í deigginum."
      ]
    }
  },
  "pao-de-queijo": {
    "summary": "Smá brasiliansk ostabreyð bakað við maniokstívilsi.",
    "body": {
      "overview": "Deiggj úr polvilho, mjólk, eggjum, feitti og osti verður formað til bollar og bakað.",
      "history": "Pão de queijo verður serliga sett í samband við Minas Gerais og verður ofta etið til morgunmat ella kaffi.",
      "flavor": "Ostasmakkur, eitt sindur broyskið uttan og seigt ella bleytt innan.",
      "technique": "Nýt maniokstívilsi, ikki vanligt hveitimjøl, og tillaga eggjanøgdina til konsistensin á deigginum.",
      "essentials": [
        "250 g polvilho doce (tapiokastívilsi)",
        "125 ml mjólk",
        "50 ml olja við neutralum smakki"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 16 smá ostabreyð",
        "time": "uml. 45 min",
        "ingredients": [
          "250 g polvilho doce (tapiokastívilsi)",
          "125 ml mjólk",
          "50 ml olja við neutralum smakki",
          "1–2 egg",
          "120 g rivin fastur ostur",
          "½ tsk salt"
        ],
        "steps": [
          "Hita mjólk, olju og salt til kókipunktið.",
          "Stoyt oman á stívilsið og blanda. Lat kólna eitt sindur.",
          "Arbeið ost og egg í so við og við til deiggj, ið kann formast.",
          "Forma smáar bollar og baka við 200 °C, til teir eru gingnir og gullinbrúnir, umleið 20–30 minuttir."
        ]
      },
      "variants": [
        "Polvilho azedo gevur annan smakk og konsistens enn polvilho doce."
      ],
      "serving": [
        "Borðreið flógv til kaffi ella sum millummála."
      ],
      "commonMistakes": [
        "Lat ikki øll eggini í í senn."
      ]
    }
  },
  "acaraje": {
    "summary": "Afrobrasilianskar friterðar bønukøkur úr bønum við svørtum eyga, leyki og salti.",
    "body": {
      "overview": "Ein luftmikil bønublanding verður friterð í dendê og ofta borðreidd við vatapá, turkaðum rækjum og chili.",
      "history": "Acarajé hevur vesturafrikanskar røtur og er tætt knýtt at afrobrasilianskari mentan og átrúnaðarligum siðum. Handverkið hjá baianas do acarajé er viðurkent sum brasilianskur mentanararvur.",
      "flavor": "Broyskið, nøtakent og angandi.",
      "technique": "Tak skalini av bønunum og píska blandingina luftmikla fyri fritering.",
      "essentials": [
        "300 g turrar bønir við svørtum eyga",
        "1 lítil leykur",
        "salt"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 8 smáar køkur",
        "time": "uml. 60 min + blotlegging",
        "ingredients": [
          "300 g turrar bønir við svørtum eyga",
          "1 lítil leykur",
          "salt",
          "dendê (reyð pálmaolja) til fritering",
          "vatapá ella rækjufylla eftir ynski"
        ],
        "steps": [
          "Legg bønirnar á blot í køliskápi, gníggj skalini av og skola.",
          "Mal bønurnar, sum vatnið er runnið frá, við leyki og so lítlum vatni sum gjørligt.",
          "Píska blandingina luftmikla og smakka til við salti.",
          "Forma við skeið og fritera í smáum skamtum við uml. 170 °C, til køkurnar eru gullinbrúnar og gjøgnumstoknar.",
          "Být køkurnar sundur og fyll við vatapá ella liðugt gjørdari rækjufyllu."
        ]
      },
      "variants": [
        "Abará er ein skyldur rættur, ið verður dampkókaður í bløðum í staðin fyri at verða friterður."
      ],
      "serving": [
        "Borðreið nýstoknar við fyllu og chilisós."
      ],
      "commonMistakes": [
        "Lat ikki so nógv vatn í, at blandingin verður ov leys."
      ]
    }
  },
  "brigadeiro": {
    "summary": "Smáar brasilianskar sjokulátakúlur úr søtaðari kondenseraðari mjólk, kakao og smøri.",
    "body": {
      "overview": "Blandingin verður kókað inn, køld, rullað til kúlur og ofta dekkað við sjokulátakrymmli.",
      "history": "Brigadeiro er ein vælkendur partur av brasilianskum føðingardøgum og øðrum veitslum.",
      "flavor": "Søtt, bleytt, seigt og við sjokulátasmakki.",
      "technique": "Rør alla tíðina við lítlum til miðalhita, til blandingin sleppur botninum.",
      "essentials": [
        "1 dós av søtaðari kondenseraðari mjólk (uml. 395 g)",
        "2 ss ósøtað kakao",
        "1 ss smør"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 20 kúlur",
        "time": "uml. 25 min + køling",
        "ingredients": [
          "1 dós av søtaðari kondenseraðari mjólk (uml. 395 g)",
          "2 ss ósøtað kakao",
          "1 ss smør",
          "sjokulátakrymmil"
        ],
        "steps": [
          "Blanda kondenseraða mjólk, kakao og smør í grýtu við tjúkkum botni.",
          "Hita varliga og rør alla tíðina, til blandingin tjúknar og botnurin sæst, tá ið tú dregur sleivina ígjøgnum.",
          "Stoyt á smurt tallerk og køl.",
          "Rulla smáar kúlur við smurdum hondum og vend í sjokulátakrymmli."
        ]
      },
      "variants": [
        "Brigadeiro de colher verður borðreitt bleytari við skeið."
      ],
      "serving": [
        "Borðreið í smáum pappírsformum."
      ],
      "commonMistakes": [
        "Nýt ikki ósøtaða innkókaða mjólk í staðin fyri søtaða kondenseraða mjólk."
      ]
    }
  },
  "bacalhau-a-bras": {
    "summary": "Portugisiskur klippfiskarættur við tunnum eplastrimlum, leyki og eggjum.",
    "body": {
      "overview": "Útvatnaður klippfiskur verður býttur í fløgur og blandaður við stoknum leyki, broysknum eplum og eggjum.",
      "history": "Rætturin verður serliga settur í samband við Lissabon og umfatandi portugisiska klippfiskasiðin.",
      "flavor": "Salt, fyldigt og kremut við mildum leyksøtleika.",
      "technique": "Nýt liðugt útvatnaðan klippfisk og lat eggini stívna varliga.",
      "essentials": [
        "400 g liðugt útvatnaður klippfiskur",
        "300 g epli",
        "1 stórur leykur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min við útvatnaðum fiski",
        "ingredients": [
          "400 g liðugt útvatnaður klippfiskur",
          "300 g epli",
          "1 stórur leykur",
          "2 hvítleyksgeirar",
          "5 egg",
          "olivinolja",
          "svart olivin",
          "persilla"
        ],
        "steps": [
          "Kóka fiskin varliga, til hann er gjøgnumkókaður, tak bein og skinn burtur og být í fløgur.",
          "Sker eplini í tunnar strimlar og steik, til teir eru broysknir.",
          "Steik leyk og hvítleyk í olju og blanda fisk og epli í.",
          "Lat samanpískað egg í og rør við lítlum hita, til tey eru stívnað.",
          "Legg persillu og olivin omaná."
        ]
      },
      "variants": [
        "Liðug batata palha kann nýtast fyri at spara tíð."
      ],
      "serving": [
        "Borðreið beinanvegin við grønum salati."
      ],
      "commonMistakes": [
        "Nýt ikki klippfisk, sum enn er ov saltur."
      ]
    }
  },
  "francesinha": {
    "summary": "Heitt portugisiskt smyrjibreyð við kjøti, bráðnaðum osti og fyldigari sós.",
    "body": {
      "overview": "Breyð verður fylt við stoknum kjøti, skinku og pylsu, dekkað við osti og borðreitt við heitari sós.",
      "history": "Francesinha er serliga knýtt at Porto og kafé- og matstovumentanini í býnum.",
      "flavor": "Kraftmikið, salt, fyldigt og eitt sindur sterkt kryddað.",
      "technique": "Ger kjøt og sós til hvør sær, áðrenn smyrjibreyðið verður gratinerað.",
      "essentials": [
        "8 tjúkkar breyðflísar",
        "4 tunnar neytabúffar",
        "150 g kókað skinka"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 50 min",
        "ingredients": [
          "8 tjúkkar breyðflísar",
          "4 tunnar neytabúffar",
          "150 g kókað skinka",
          "200 g fesk pylsa",
          "200 g ostur í flísum",
          "300 ml soð",
          "200 ml øl ella alkoholfrítt øl",
          "150 g tomatpuré/passata",
          "chili eftir smakki"
        ],
        "steps": [
          "Kóka soð, øl og tomat til fyldiga sós og smakka til við chili.",
          "Steik búff og pylsu, til tey eru liðug. Pylsan skal vera heilt gjøgnumstokt.",
          "Legg kjøt og skinku millum breyðflísar og dekka við osti.",
          "Gratinera við 220 °C, til osturin bráðnar, og stoyt heita sós omaná."
        ]
      },
      "variants": [
        "Francesinha especial verður ofta borðreidd við stoknum eggi og pommes frites."
      ],
      "serving": [
        "Borðreið heitt við knívi og gafli."
      ],
      "commonMistakes": [
        "Ger ikki sósina so tunna, at breyðið fer heilt í upploysn."
      ]
    }
  },
  "caldo-verde": {
    "summary": "Portugisisk súpan við eplum, fínt skornum blaðkáli og ofta chouriço.",
    "body": {
      "overview": "Epli og leykur verða kókað og mosað til slætt grundarlag, áðrenn grønir kálstrimlar verða latnir í.",
      "history": "Caldo verde hevur røtur í Norðurportugal og verður borðreidd um alt landið, eisini á fólkaveitslum.",
      "flavor": "Milt, fyldigt og grønt við royktri pylsu sum mótsetningi.",
      "technique": "Sker kálið sera fínt og lat tað í, eftir at eplagrundarlagið er mosað.",
      "essentials": [
        "600 g epli",
        "1 leykur",
        "2 hvítleyksgeirar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 40 min",
        "ingredients": [
          "600 g epli",
          "1 leykur",
          "2 hvítleyksgeirar",
          "1,2 l vatn ella soð",
          "200 g blaðkál",
          "150 g chouriço",
          "olivinolja"
        ],
        "steps": [
          "Kóka epli, leyk og hvítleyk í vatni, til tey eru moyr.",
          "Mosa súpuna slætta og lat olivinolju í.",
          "Lat fínt skorið kál í og smákóka, til tað er moyrt.",
          "Hita pylsuflísarnar í súpuni, til tær eru heitar ígjøgnum, ella steik feska pylsu gjøgnum fyri seg."
        ]
      },
      "variants": [
        "Eitt plantugrundað slag kann gerast uttan pylsu."
      ],
      "serving": [
        "Borðreið við breyði og eitt sindur av olivinolju."
      ],
      "commonMistakes": [
        "Mosa ikki kálið saman við eplunum."
      ]
    }
  },
  "arroz-de-marisco": {
    "summary": "Sevjumikið portugisiskt rís við skeljadjórum, tomati og sjómatsoði.",
    "body": {
      "overview": "Rísið verður kókað í nógvum angandi soði. Sjómatin verður latin í eftir kókitíð.",
      "history": "Arroz de marisco hoyrir til portugisiskar matsiðir fram við strondini.",
      "flavor": "Fyldigt, við sjósmakki og frískum koriander.",
      "technique": "Varðveit sevjuna í rættinum og lat rækjur og annan sjómat í móti endanum.",
      "essentials": [
        "300 g rundkornað rís",
        "250 g ráar reinsaðar rækjur",
        "300 g kræklingur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min",
        "ingredients": [
          "300 g rundkornað rís",
          "250 g ráar reinsaðar rækjur",
          "300 g kræklingur",
          "200 g høgguslokkur í bitum",
          "400 g tomatar",
          "1 leykur",
          "2 hvítleyksgeirar",
          "1 l sjómatsoð",
          "koriander",
          "olivinolja"
        ],
        "steps": [
          "Steik leyk og hvítleyk í olju og lat tomatar í.",
          "Lat soð, rís og høgguslokk í og lat smákóka, til rísið næstan er moyrt.",
          "Lat reinsaðan krækling og rækjur í og kóka, til sjómaturin er liðugur. Blaka skeljar burtur, ið ikki lata seg upp.",
          "Tillaga við heitum soði til sevjumikla konsistens og legg koriander omaná."
        ]
      },
      "variants": [
        "Samansetingin av sjómati er ymisk eftir, hvat fæst."
      ],
      "serving": [
        "Borðreið beinanvegin á djúpum tallerkum."
      ],
      "commonMistakes": [
        "Lat ikki rísið trekkja, til øll vætan er burtur."
      ]
    }
  },
  "bifana": {
    "summary": "Portugisiskt smyrjibreyð við tunnum, kryddaðum flísum av svínakjøti.",
    "body": {
      "overview": "Kjøtið verður ofta marinerað við hvítleyki og víni, áðrenn tað verður stokið ella kókað varliga í sós.",
      "history": "Bifana er vanligur portugisiskur kafé- og gøtumatur við staðbundnum sløgum, millum annað í Porto og Vendas Novas.",
      "flavor": "Sevjumikið, salt og angandi.",
      "technique": "Sker kjøtið tunt og forðast óneyðuga langa steiking.",
      "essentials": [
        "500 g svínafilet ella svínakamur í tunnum flísum",
        "3 hvítleyksgeirar",
        "100 ml hvítvín ella alkoholfrítt hvítvín"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30 min + marinering",
        "ingredients": [
          "500 g svínafilet ella svínakamur í tunnum flísum",
          "3 hvítleyksgeirar",
          "100 ml hvítvín ella alkoholfrítt hvítvín",
          "1 tsk paprikapulvur",
          "1 leyberjablað",
          "olja",
          "4 rundstykki",
          "sinnopur eftir smakki"
        ],
        "steps": [
          "Marinera svínakjøtið við víni, hvítleyki, papriku og leyberjablaði í køliskápi.",
          "Steik kjøtið í smáum skamtum, til tað er í minsta lagi 63 °C, við trimum minuttum av hvíld fyri heil kjøtstykki.",
          "Kóka marinaduna upp fyri seg, um hon skal nýtast sum sós, og lat hana kóka væl ígjøgnum.",
          "Být kjøtið í heit rundstykki og borðreið."
        ]
      },
      "variants": [
        "Porto-sløg verða ofta borðreidd við kjøti í kryddaðari sós."
      ],
      "serving": [
        "Borðreið við sinnopi ella eitt sindur av chilisós."
      ],
      "commonMistakes": [
        "Borðreið ikki marinadu, ið hevur nortið við rátt kjøt, uttan at kóka hana."
      ]
    }
  },
  "pastel-de-nata": {
    "summary": "Portugisisk smørdeiggjsterta við eggjakremi og karamelliseraðum blettum.",
    "body": {
      "overview": "Tunt smørdeiggj verður fylt við eggjakremi og bakað við nógvum hita.",
      "history": "Pastéis de nata hoyra til portugisiska køkusiðin og eru serliga kend úr Lissabon og Belém.",
      "flavor": "Broyskið, kremut og søtt við løttum karamellsmakki.",
      "technique": "Nýt kalt smørdeiggj og væl forhitaðan ovn. Hetta er ein tillagaður heimavariantur.",
      "essentials": [
        "300 g smørdeiggj",
        "300 ml mjólk",
        "100 g sukur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 12 smáar tertur",
        "time": "uml. 50 min",
        "ingredients": [
          "300 g smørdeiggj",
          "300 ml mjólk",
          "100 g sukur",
          "4 eggjablommur",
          "1 ss maisstívilsi",
          "sitrónskal",
          "1 kanelstong"
        ],
        "steps": [
          "Hita mjólk við sitrónskali og kaneli. Tak kryddið úr.",
          "Píska blommur, sukur og stívilsi, lat heita mjólk í so við og við og hita meðan tú rørir, til kremið tjúknar. Køl eitt sindur.",
          "Rulla smørdeiggið saman, sker í flísar og trýst út í smáar tertuformar.",
          "Fyll formarnar og baka við 240–250 °C, innan fyri hitamarkið hjá ovninum og formunum, til deiggið er gullinbrúnt og kremið stívnað."
        ]
      },
      "variants": [
        "Pastéis de Belém eru ein serstøk vøra úr Belém, ikki eitt felagsheiti fyri allar pastéis de nata."
      ],
      "serving": [
        "Borðreið flógvar við kaneli og kaffi."
      ],
      "commonMistakes": [
        "Fyll ikki formarnar heilt og lat ikki smørdeiggið verða heitt fyri baking."
      ]
    }
  },
  "pierogi": {
    "summary": "Polskir deiggjpakkar við saltari ella søtari fyllu, vanliga kókaðir.",
    "body": {
      "overview": "Tunt mjøldeiggj verður lagt um fylluna. Hesin heimavarianturin nýtir epli og feskost.",
      "history": "Pierogi hava ein týðandi leiklut í polskari matgerð, millum annað við kál- og soppafyllu á jólum.",
      "flavor": "Bleytt deiggj og mild, fyldig fylla.",
      "technique": "Rulla deiggið javnt og klemm kantarnar væl saman.",
      "essentials": [
        "350 g hveitimjøl",
        "180 ml heitt vatn",
        "1 ss olja"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 90 min",
        "ingredients": [
          "350 g hveitimjøl",
          "180 ml heitt vatn",
          "1 ss olja",
          "400 g epli",
          "200 g twaróg ella cottage cheese, ið er runnið frá",
          "1 leykur",
          "salt og pipar"
        ],
        "steps": [
          "Elt mjøl, vatn, olju og salt til slætt deiggj og lat hvíla.",
          "Kóka eplini og mosa tey við ostinum og stoknum leyki.",
          "Rulla deiggið út, sker rundar bitar, fyll og lat aftur.",
          "Kóka í smáum skamtum í saltaðum vatni, til deiggið er gjøgnumkókað."
        ]
      },
      "variants": [
        "Pierogi við kjøti, súrkáli og soppum ella frukt eru onnur sløg."
      ],
      "serving": [
        "Borðreið við stoknum leyki og súrróma."
      ],
      "commonMistakes": [
        "Lat ikki fyllu koma í skoytið, tá ið deiggið verður latið aftur."
      ]
    }
  },
  "bigos": {
    "summary": "Polskur grýturættur, kókaður leingi við súrkáli, feskum káli og kjøti.",
    "body": {
      "overview": "Kál og kjøt verða kókað saman við soppum og kryddi til ein kraftmiklan grýturætt.",
      "history": "Bigos hevur langa søgu í polskari matgerð og er serliga kendur sum vetrar- og veitslumatur.",
      "flavor": "Súrligt, fyldigt og ofta við royksmakki.",
      "technique": "Lat grýtuna smákóka varliga leingi.",
      "essentials": [
        "500 g súrkál",
        "400 g høvuðskál",
        "400 g svínanakkakjøt"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 3 tímar",
        "ingredients": [
          "500 g súrkál",
          "400 g høvuðskál",
          "400 g svínanakkakjøt",
          "200 g roykt pylsa",
          "1 leykur",
          "20 g turkaðir soppar",
          "2 leyberjabløð",
          "pipar",
          "vatn ella soð"
        ],
        "steps": [
          "Legg sopparnar á blot í heitum vatni.",
          "Brúna kjøt og leyk.",
          "Lat hakkað kál, súrkál, soppar, krydd og eitt sindur av soði í.",
          "Lat smákóka undir loki, til kjøt og kál eru moyr. Lat pylsuna í móti endanum og hita væl ígjøgnum."
        ]
      },
      "variants": [
        "Turkaðar sviskur og ymisk kjøtsløg verða nýtt í summum sløgum."
      ],
      "serving": [
        "Borðreið við grovum breyði."
      ],
      "commonMistakes": [
        "Lat ikki ov nógv salt í, áðrenn tú hevur smakkað súrkálið og pylsuna til."
      ]
    }
  },
  "zurek": {
    "summary": "Polsk súrlig súpan grundað á fermenterað mjøl, ofta rugmjøl.",
    "body": {
      "overview": "Soðið fær smakk frá zakwas og verður ofta borðreitt við pylsu og eggjum.",
      "history": "Żur og żurek hava sterkar siðir í Póllandi, eisini á páskum. Heiti og mjølslag eru ymisk eftir øki.",
      "flavor": "Súrligt, fyldigt og angandi við merian.",
      "technique": "Nýt lidnan zakwas, ið hóskar til súpu, og smakka til so við og við.",
      "essentials": [
        "1 l soð",
        "300 ml liðugur rugzakwas til súpu",
        "300 g fesk hvít pylsa"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min",
        "ingredients": [
          "1 l soð",
          "300 ml liðugur rugzakwas til súpu",
          "300 g fesk hvít pylsa",
          "300 g epli",
          "2 hvítleyksgeirar",
          "merian",
          "4 harðkókað egg",
          "súrrómi eftir smakki"
        ],
        "steps": [
          "Kóka eplini í soðinum, til tey eru moyr.",
          "Kóka pylsuna varliga, til hon er gjøgnumkókað, og sker hana í flísar.",
          "Rør zakwas í so við og við og lat súpuna smákóka.",
          "Smakka til við hvítleyki, merian og møguliga súrróma. Borðreið við eggjum og pylsu."
        ]
      },
      "variants": [
        "Sløg við royktum kjøti ella uttan kjøt finnast. Hvít barszcz er ein skyld súpan."
      ],
      "serving": [
        "Borðreið við breyði."
      ],
      "commonMistakes": [
        "Lat ikki allan zakwas í uttan at smakka súrleikan til."
      ]
    }
  },
  "golabki": {
    "summary": "Polskar kálarullur við fyllu úr kjøti og rísi.",
    "body": {
      "overview": "Bleyt kálbløð verða løgd um fylluna og kókað varliga í soði ella sós.",
      "history": "Gołąbki er eitt vanligt polskt slag av fyltum kálbløðum, ein siðvenja, ið finst í mongum evropeiskum køkum.",
      "flavor": "Mildur kálsøtleiki, fyldigur kjøtsmakkur og súrlig tomatsós.",
      "technique": "Ger bløðini bleyt og sker tjúkku miðæðrina niður fyri rulling.",
      "essentials": [
        "1 høvuðskál",
        "500 g malið kjøt",
        "150 g kókað rís"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 90 min",
        "ingredients": [
          "1 høvuðskál",
          "500 g malið kjøt",
          "150 g kókað rís",
          "1 leykur",
          "400 g passata",
          "200 ml soð",
          "salt og pipar"
        ],
        "steps": [
          "Stuttkóka kálbløðini, til tey kunnu bendast.",
          "Blanda malið kjøt, kókað rís, smátt hakkaðan leyk og krydd.",
          "Být fylluna á bløðini, legg síðurnar inn og rulla.",
          "Legg rullurnar í grýtu við skoytinum niðureftir, lat soð og passata í og smákóka undir loki, til fyllan er gjøgnumstoktin (í minsta lagi 71 °C fyri malið neyta- ella svínakjøt)."
        ]
      },
      "variants": [
        "Fylla við bókhveiti ella soppum er eitt annað slag."
      ],
      "serving": [
        "Borðreið við tomatsós ella soppasós."
      ],
      "commonMistakes": [
        "Skræð ikki bløðini við at noyða stív kálbløð um fylluna."
      ]
    }
  },
  "borsjtsj": {
    "summary": "Súpan grundað á reyðrøtur við soði, grønmeti og ofta kjøti.",
    "body": {
      "overview": "Reyðrøturnar geva súpuni lit og eyðkenni. Hesin heimavarianturin hevur epli, kál og bønir.",
      "history": "Mentanini kring ukrainskt borsjtsj varð í 2022 givið pláss á lista UNESCO yvir óítøkiligan mentanararv, ið tørvar skjóta verju. Skyldar súpur finnast í fleiri londum.",
      "flavor": "Søtligt, súrligt og jarðkent.",
      "technique": "Smakka súrleikan til so við og við og lat grønmetið varðveita nakað av konsistensinum.",
      "essentials": [
        "400 g reyðrøtur",
        "300 g epli",
        "200 g kál"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 60 min",
        "ingredients": [
          "400 g reyðrøtur",
          "300 g epli",
          "200 g kál",
          "1 gularót",
          "1 leykur",
          "200 g kókaðar bønir",
          "1,2 l grønmetissoð",
          "2 ss tomatpuré",
          "edikur eftir smakki",
          "dill"
        ],
        "steps": [
          "Steik leyk, gularót og rivnar reyðrøtur í eitt sindur av olju við tomatpuré.",
          "Lat soð og epli í og kóka, til eplini næstan eru moyr.",
          "Lat kál, reyðrótablanding og bønir í og smákóka, til grønmetið er moyrt.",
          "Smakka til við ediki, salti og dill."
        ]
      },
      "variants": [
        "Sløg við kjøtsoði, svínakjøti ella uttan djóratilfar finnast."
      ],
      "serving": [
        "Borðreið við súrróma og breyði ella hvítleyksbollum."
      ],
      "commonMistakes": [
        "Lat ikki nógv edik í uttan at smakka til so við og við."
      ]
    }
  },
  "varenyky": {
    "summary": "Ukrainskir fyltir deiggjpakkar, sum vanliga verða kókaðir.",
    "body": {
      "overview": "Mjøldeiggj verður lagt um fyllu úr millum annað eplum, osti, káli ella berjum.",
      "history": "Varenyky er ein týðandi ukrainskur matsiður og hevur felags eyðkenni við polskum pierogi.",
      "flavor": "Bleytt deiggj og fyldigur, mildur smakkur í eplavariantinum.",
      "technique": "Lat deiggið hvíla og lat pakkarnar væl aftur fyri kóking.",
      "essentials": [
        "350 g hveitimjøl",
        "180 ml vatn",
        "1 ss olja"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 80 min",
        "ingredients": [
          "350 g hveitimjøl",
          "180 ml vatn",
          "1 ss olja",
          "500 g epli",
          "2 leykir",
          "salt",
          "súrrómi til borðreiðslu"
        ],
        "steps": [
          "Elt mjøl, vatn, olju og salt til slætt deiggj og lat hvíla.",
          "Kóka eplini og mosa tey við helvtini av stokna leykinum.",
          "Rulla deiggið út, sker rundar bitar og legg teir um kølda fyllu.",
          "Kóka í smáum skamtum í saltaðum vatni, til deiggið er gjøgnumkókað."
        ]
      },
      "variants": [
        "Fylla við súrkáli, feskosti ella kirsuberjum gevur ymiskar saltar og søtar rættir."
      ],
      "serving": [
        "Borðreið eplavarenyky við stoknum leyki og súrróma."
      ],
      "commonMistakes": [
        "Fyll ikki pakkarnar ov nógv."
      ]
    }
  },
  "khachapuri": {
    "summary": "Georgiskt breyð fylt við osti.",
    "body": {
      "overview": "Fleiri økissnið finnast, millum annað rund ostafyllt breyð og bátaskapað breyð úr Adsjaria.",
      "history": "Khachapuri er ein týðandi partur av georgiskari matgerð við týðiligum staðbundnum eyðkennum.",
      "flavor": "Fyldigt, salt og bleytt við gullinbrúnari breyðskorpu.",
      "technique": "Nýt gerdeiggj, ið kann toyggjast, og ost, ið bráðnar væl.",
      "essentials": [
        "400 g hveitimjøl",
        "250 ml vatn",
        "5 g turrger"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "2 breyð",
        "time": "uml. 45 min + gongd hjá deigginum",
        "ingredients": [
          "400 g hveitimjøl",
          "250 ml vatn",
          "5 g turrger",
          "1 tsk salt",
          "250 g mozzarella",
          "150 g fetaostur",
          "2 egg",
          "smør"
        ],
        "steps": [
          "Elt mjøl, vatn, ger og salt og lat deiggið ganga til umleið tvífalda stødd.",
          "Být í tveir partar, rulla út og forma bátaskapað breyð við upprullaðum kantum.",
          "Být rivnan ost á breyðini og baka við 220 °C, til tey eru gullinbrún.",
          "Brót eitt egg í hvønn bát móti endanum og baka víðari, til eggið stívnar. Legg eitt sindur av smøri omaná."
        ]
      },
      "variants": [
        "Imeruli er runt og fylt við osti, meðan adjaruli hevur opið bátaskap. Mozzarella og fetaostur eru heimakostir í staðin fyri georgiskar ostar."
      ],
      "serving": [
        "Borðreið heitt, gjarna býtt millum fleiri."
      ],
      "commonMistakes": [
        "Fyll ikki breyðini so nógv, at osturin rennur út."
      ]
    }
  },
  "khinkali": {
    "summary": "Stórir kókaðir georgiskir deiggjpakkar við sevjumiklari fyllu og soði innaní.",
    "body": {
      "overview": "Fast mjøldeiggj verður lagt í foldir um kjøtfyllu við ílatnari vætu.",
      "history": "Khinkali hevur sterkar siðir í georgiskum fjallaøkjum og finst í fleiri økissløgum.",
      "flavor": "Sevjumikið, við piparsmakki og fyldigt.",
      "technique": "Lat deiggið væl aftur og halt kjøtfylluna kalda undir forming.",
      "essentials": [
        "400 g hveitimjøl",
        "200 ml vatn",
        "1 tsk salt"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 90 min",
        "ingredients": [
          "400 g hveitimjøl",
          "200 ml vatn",
          "1 tsk salt",
          "400 g malið kjøt",
          "1 leykur",
          "100 ml kalt soð",
          "pipar",
          "koriander eftir smakki"
        ],
        "steps": [
          "Elt mjøl, vatn og salt til fast deiggj og lat hvíla.",
          "Blanda malið kjøt, smátt hakkaðan leyk og krydd og lat kalda soðið í so við og við.",
          "Rulla deiggið út, sker stórar rundar bitar, fyll og savna kantarnar í foldir.",
          "Kóka í smáum skamtum í saltaðum vatni, til deiggj og kjøtfylla eru gjøgnumkókað (í minsta lagi 71 °C fyri malið neyta- ella svínakjøt)."
        ]
      },
      "variants": [
        "Fjalla- og býarsløg kunnu hava ymiskar kryddurtir og kjøtsløg. Soppafyllur finnast eisini."
      ],
      "serving": [
        "Borðreið við svørtum pipari. Lat soðið kólna eitt sindur fyri fyrsta bitan."
      ],
      "commonMistakes": [
        "Forðast hol í deigginum og ov nógva vætu í fylluni."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
