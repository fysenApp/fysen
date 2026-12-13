import type { FoodKnowledgeArticle } from "../types.ts";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted review drafts only; terminology and safety instructions require qualified review.
// Source: articles/additional-dishes.ts. Norwegian terms retained where uncertain.
// Reference: https://www.matprat.no/oppdelingsguiden/norsk---samisk-ordliste-med-stykningsdeler-for-reinsdyr/
export const northernSamiArticleReview18 = {
  "asado": {
    "summary": "Mátta-Amerihká grillenárbevierru, mas biergu bassojuvvo hiillagiid badjel.",
    "body": {
      "overview": "Iešguđetlágan biergobihtát grillejuvvojit dárkilit stivrejuvvon lieggas; asado namuhit maiddái oktasaš málli.",
      "history": "Argentinas asado čatnasa gauchokultuvrii ja oktasaš málliide.",
      "flavor": "Basson, njálggis ja nana biergomáhcu.",
      "technique": "Geavat bures dollon hiillagiid ja heivet áiggi ja liegga juohke biergobihtái.",
      "essentials": [
        "800 g gusabiergu, omd. entrecôte",
        "stuorra sáltečuolmmit (grovt salt)",
        "persilla"
      ],
      "recipe": {
        "label": "Ruovttumálle",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 min",
        "ingredients": [
          "800 g gusabiergu, omd. entrecôte",
          "stuorra sáltečuolmmit (grovt salt)",
          "persilla",
          "2 vilgeslávkbana",
          "3 ss ruksesviidnaeddik",
          "5 ss oliivaolju",
          "oregano"
        ],
        "steps": [
          "Ráhkat chimichurri čuhppojuvvon persillas, vilgeslávkkis, eddihkis, oljjus ja oreganos.",
          "Ráhkat grilla njuolga ja eahpenjuolga lieggain.",
          "Sálte bierggu ja grille dorvvolaš siskkáldas temperatuvrii; olles gusabiergobihtát unnimusat 63 °C ja golbma minuhta vuoigŋan.",
          "Divtte bierggu vuoigŋat ja guossut láhkiin chimichurriin."
        ]
      },
      "variants": [
        "Árbevirolaš asados sáhttet leat ribbe, márffit ja siskkáldas orgánat; dát lea álkkis ruovttumálle."
      ],
      "serving": [
        "Guossut láibbiin, saláhtain ja chimichurriin."
      ],
      "commonMistakes": [
        "Ale divtte dola buolttit bierggu ovdal go siskkobealli lea gárvvis."
      ]
    }
  },
  "pastel-de-choclo": {
    "summary": "Čiile ommanbiebmu mollejuvvon maisain máisttalaš biergodeavdda alde.",
    "body": {
      "overview": "Biergo- ja lávkedeavdda, dávjá vuoncábiergguin, moniiguin ja oliivaiguin, gokčojuvvo maisapuréin ja bassojuvvo.",
      "history": "Pastel de choclo lea Čiile árbevirolaš borramuš mas maisa lea guovddážis.",
      "flavor": "Veahá njálggis maisa, nana biergu ja geahppes urtamáhcu.",
      "technique": "Vuošša maisaseaguhusa suohkadin ovdal deavdda gokčama.",
      "essentials": [
        "700 g maisagordne",
        "100 ml mielki",
        "basilika"
      ],
      "recipe": {
        "label": "Ruovttumálle",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 75 min",
        "ingredients": [
          "700 g maisagordne",
          "100 ml mielki",
          "basilika",
          "400 g biergodáigi",
          "2 lávkki",
          "200 g vuššon vuoncábiergu",
          "2 garrasat vuššon moni",
          "čáhppes oliivat",
          "spisskummen",
          "olju"
        ],
        "steps": [
          "Báistte lávkkiid ja biergodáiggi ollásit gárvásin, lasit spisskummen.",
          "Molle maisa mielkkiin ja basilikain ja vuošša suohkat purén.",
          "Juoge biergodeavdda, vuoncábierggu, moni ja oliivaid ommanhápmái. Gokča maisapuréin.",
          "Báistte 200 °C temperatuvrras fiskesruškadin ja ollásit lieggasin, unnimusat 74 °C guovddážis."
        ]
      },
      "variants": [
        "Rosiinnat ja veahá sohkar alde gullet muhtun málleide."
      ],
      "serving": [
        "Guossut lieggasin, vejolaččat tomáhtasaláhtain."
      ],
      "commonMistakes": [
        "Ale geavat nu golggi maisapuré ahte dat golgá deavdda sisa."
      ]
    }
  },
  "kibbeh": {
    "summary": "Máisttalaš borramuš bulgurain ja biergguin, dávjá deavdojuvvon basson krokettaid hámi mielde.",
    "body": {
      "overview": "Bulgur ja smávvát mollejuvvon biergu hábmejit olggobeali máisttalaš biergodeavdda birra. Dát ruovttumálle bassojuvvo hámi siste ommanis.",
      "history": "Kibbeh lea nana árbevierru earret eará Syrias ja Libanonas, máŋgga hámi ja ráhkadanvuogi mielde.",
      "flavor": "Nuohtamáhcu, hádját ja nana.",
      "technique": "Geavat smávva bulgura ja deaddil gearddagiiguin dássedit, muhto ale menddo garrasit.",
      "essentials": [
        "200 g smávva bulgur",
        "500 g lábbá- dahje gusabiergodáigi",
        "2 lávkki"
      ],
      "recipe": {
        "label": "Ruovttumálle",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 75 min",
        "ingredients": [
          "200 g smávva bulgur",
          "500 g lábbá- dahje gusabiergodáigi",
          "2 lávkki",
          "50 g pinjekjerner",
          "allehånde",
          "spisskummen",
          "sálti",
          "olju"
        ],
        "steps": [
          "Njuoskat bulgura bagadusa mielde ja deaddil liigečázi eret.",
          "Seagut bierggu beali bulgurin, smávvát riibbojuvvon lávkkiin ja máisttaiguin.",
          "Báistte báhcán bierggu čuhppojuvvon lávkkiin, máisttaiguin ja pinjekjerner ollásit gárvásin.",
          "Juoge bulgurseaguhusa beali voiddasuvvon hápmái, bija deavdda ala ja gokča báhcán seaguhusain. Voiddas oljjuin.",
          "Báistte 190 °C temperatuvrras fiskesruškadin ja unnimusat 71 °C biergoseaguhusas."
        ]
      },
      "variants": [
        "Oljjus basson kibbeh ja jogurttasovssas ráhkaduvvon kibbeh leat eará mállet."
      ],
      "serving": [
        "Guossut jogurttain ja fattoushain."
      ],
      "commonMistakes": [
        "Ale geavat grova bulgura almmá dáiggi heiveheami haga."
      ]
    }
  },
  "fattoush": {
    "summary": "Levantta varas saláhta garas duolba láibbiin, ruotnasiiguin ja sumakain.",
    "body": {
      "overview": "Tomáhta, gurká ja urtat seaguhuvvojit suvrra sovssain ja basson láibebihtáiguin.",
      "history": "Fattoush lea dovddus Levantta biebmokultuvrras, earret eará Libanonas, ja lea vuohki geavahit báhcán láibbi.",
      "flavor": "Varas, suvrra, urtamáhcu ja garas.",
      "technique": "Lasit láibbi easka guossuheami ovdal vai dat bissá garasin.",
      "essentials": [
        "2 pitaláibbi",
        "3 tomáhta",
        "1 gurká"
      ],
      "recipe": {
        "label": "Ruovttumálle",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 25 min",
        "ingredients": [
          "2 pitaláibbi",
          "3 tomáhta",
          "1 gurká",
          "6 reddik",
          "1 hjertesalat",
          "persilla",
          "mynte",
          "2 ss sitrovnnasáhppi",
          "3 ss oliivaolju",
          "1 ts sumak"
        ],
        "steps": [
          "Juoge láibbi bihtáide, seagut veahá oljjuin ja báistte ommanis garasin.",
          "Basa ja čuohpa ruotnasiid, ja čuohpa urtaid smávvát.",
          "Fiero sitrovnna, oljju, sumaka ja sáltti sovssan.",
          "Seagut saláhta sovssain ja lasit láibbi guossuheami áigge."
        ]
      },
      "variants": [
        "Granáhtaeppelmelássa sáhttá addit eambbo suvrra ja njálggis mágu."
      ],
      "serving": [
        "Guossut grillabiepmu dahje meze lusa."
      ],
      "commonMistakes": [
        "Ale divtte láibbi guhkit njuoskat sovssas."
      ]
    }
  },
  "masgouf": {
    "summary": "Irak grillabiebmu olles rabas guolis, árbevirolaččat sáivačázeguolis nugo karpe.",
    "body": {
      "overview": "Guolli rahppojuvvo ja bassojuvvo hiljit hiillagiid lahka; ruovttus sáhttá geavahit grilla gokčasiin.",
      "history": "Masgouf čatnasa erenoamážit Bagdad ja Tigris johkii ja gohčoduvvo dávjá Irak našunálabiebmun.",
      "flavor": "Njálggis guolli basson olggobealiin ja varas sitrusain.",
      "technique": "Geavat eahpenjuolga grillenliegga ja heivet áiggi guoli assodaga mielde.",
      "essentials": [
        "1 olles buhtistuvvon karpe dahje eará heivvolaš olles guolli (sullii 1,2 kg)",
        "2 ss olju",
        "1 ts gurkemeie"
      ],
      "recipe": {
        "label": "Ruovttumálle",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 60 min",
        "ingredients": [
          "1 olles buhtistuvvon karpe dahje eará heivvolaš olles guolli (sullii 1,2 kg)",
          "2 ss olju",
          "1 ts gurkemeie",
          "sálti ja bihppor",
          "1 sitrovdna",
          "2 tomáhta",
          "1 lávki"
        ],
        "steps": [
          "Ánut guollevuovdi rahpat guoli nu ahte dat sáhttá leat duolbbasin.",
          "Voiddas oljjuin ja lasit sáltti, bihppora ja gurkemeie.",
          "Grille eahpenjuolga lieggas gokčasa vuolde dassážii go guolli lea ollásit vuššon, sullii 63 °C assámus oasis.",
          "Guossut sitrovnnain, tomáhtaiguin ja lávkkiin."
        ]
      },
      "variants": [
        "Tomáhtavuođđosaš lasáhus ja tamarinda geavahuvvojit muhtun málle mielde."
      ],
      "serving": [
        "Guossut duolba láibbiin, urtaiguin ja ruotnasiiguin."
      ],
      "commonMistakes": [
        "Ale bija assás guoli njuolga alla liegga ala olles bassanáiggi."
      ]
    }
  },
  "kabsa": {
    "summary": "Máisttalaš guhkes gordne riisa biergguin dahje vuoncábiergguin, dovddus Saudi-Arábias.",
    "body": {
      "overview": "Riisa vuššojuvvo hádját liemis máisttaiguin; vuoncábiergu ja tomáhtat gullet máŋgga mállii.",
      "history": "Kabsa lea guovddáš Saudi-Arábia biebmoárbevierru guovllulaš málleiguin.",
      "flavor": "Hádját máisttat, nana ja veahá suvrra.",
      "technique": "Heivet liemimeari riisa mielde ja divtte riissa vuoigŋat ovdal guossuheami.",
      "essentials": [
        "350 g basmatiriisa",
        "800 g kyllinglår",
        "1 lávki"
      ],
      "recipe": {
        "label": "Ruovttumálle",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 75 min",
        "ingredients": [
          "350 g basmatiriisa",
          "800 g kyllinglår",
          "1 lávki",
          "2 tomáhta",
          "2 vilgeslávkbana",
          "kardemumma",
          "kanel",
          "spisskummen",
          "1 goikaduvvon lime",
          "600 ml liemi, sullii",
          "olju"
        ],
        "steps": [
          "Basa riissa bures.",
          "Báistte lávkki, vilgeslávkki ja máisttaid ja báistte vuoncábierggu veahá ruškadin.",
          "Lasit tomáhtaid ja liema ja vuošša vuoncábierggu hiljit ollásit gárvásin (unnimusat 74 °C).",
          "Váldde vuoncábierggu eret, vuošša riissa mihtiduvvon liemis gokčasa vuolde dipmán ja divtte vuoigŋat.",
          "Guossut vuoncábierggu riissa alde, vejolaččat oanehis ommanbassima maŋŋá."
        ]
      },
      "variants": [
        "Lábbábiergu ja eará biergošlájat geavahuvvojit maiddái; máisttaseaguhus molsašuddá."
      ],
      "serving": [
        "Guossut stuorra láhtis saláhtain."
      ],
      "commonMistakes": [
        "Ale lasit menddo olu liema almmá riisašlája váldima vuhtii."
      ]
    }
  },
  "mandi": {
    "summary": "Riisaborramuš hiljit basson biergguin ja hádját máisttaiguin, árbevirolaččat suovvamáhcuin.",
    "body": {
      "overview": "Árbevirolaš mandi ráhkaduvvo gitta ommanis dahje roggis. Ruovttumálle geavaha ommana iige atte ollásit seamma suovvamágu.",
      "history": "Mandi čatnasa erenoamážit Hadramaut guvlui Jemenis ja lea viidát leavvan Arába njuolgganjárggas.",
      "flavor": "Geahppes máisttat, njálggis ja hádját.",
      "technique": "Báistte bierggu dárkilit riissa badjel vai biergoliemi addá mágu.",
      "essentials": [
        "350 g basmatiriisa",
        "800 g kyllinglår",
        "1 lávki"
      ],
      "recipe": {
        "label": "Ruovttumálle",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 80 min",
        "ingredients": [
          "350 g basmatiriisa",
          "800 g kyllinglår",
          "1 lávki",
          "kardemumma",
          "spisskummen",
          "gurkemeie",
          "kanel",
          "600 ml liemi, sullii",
          "olju",
          "sálti"
        ],
        "steps": [
          "Basa riissa ja báistte lávkki ja máisttaid veahá oljjus.",
          "Juoge riissa, lávkki ja heivvolaš liemimeari ommanhápmái.",
          "Máiste vuoncábierggu ja bija ruvttii hámi badjel dahje njuolga riissa ala.",
          "Gokča luovvasit foliin ja báistte 190 °C temperatuvrras dassážii go riisa lea dipma ja vuoncábiergu olaha unnimusat 74 °C. Váldde folia eret loahpas fiskesruškes olggobeali várás.",
          "Divtte biepmu vuoigŋat oanehaččat ovdal guossuheami."
        ]
      },
      "variants": [
        "Lábbábiergu lea maiddái dábálaš. Árbevirolaš roggiomman addá eará mágu go dábálaš omman."
      ],
      "serving": [
        "Guossut tomáhta- ja chilisovssain."
      ],
      "commonMistakes": [
        "Ale geavat báhkka hiillagiid siskkobealde suovvamágu ráhkadeapmái."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
