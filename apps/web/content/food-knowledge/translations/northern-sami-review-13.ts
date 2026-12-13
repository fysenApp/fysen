import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted review drafts, NOT approved translations.
// Source: articles/additional-dishes.ts. Qualified Northern Sami review of terminology, grammar, ingredients and cooking instructions required.
// Do not import into public runtime before approval.
export const northernSamiArticleReview13 = {
  "mie-goreng": {
    "summary": "Basson nisojáffonudelat ruotnasiiguin, maniiguin ja máisttalaš sovssain.",
    "body": {
      "overview": "Nudelat bassojuvvojit wokas máisttaiguin ja sovssain; njálggis sojasovsa lea dábálaš Indonesia málle mielde.",
      "history": "Basson nudelat gávdnojit máŋgga Máttanuorta-Asia árbevierus, earret eará Indonesia mie goreng ja Malaysia mee goreng.",
      "flavor": "Njálggis-sálttis, hádját ja veahá garra.",
      "technique": "Ráhkat nudeliid ja sovssa ovdal go ligget woka.",
      "essentials": [
        "350 g nisojáffonudelat",
        "2 mani",
        "200 g kála"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30 min",
        "ingredients": [
          "350 g nisojáffonudelat",
          "2 mani",
          "200 g kála",
          "1 rušpi",
          "2 vilgeslávkbana",
          "2 ss kecap manis",
          "1 ss sojasovsa",
          "chili",
          "olju"
        ],
        "steps": [
          "Vuošša nudeliid bagadusa mielde ja divtte čázi golgat eret.",
          "Báistte vilgeslávkki, chili ja ruotnasiid.",
          "Lasit maniid ja báistte dassážii go leat gárvvisat.",
          "Seagut nudeliid ja sovssa mielde ja báistte jođánit alla lieggas."
        ]
      },
      "variants": [
        "Malaysia mee goreng mamak lea sierra máiste- ja ávdnasárbevierru."
      ],
      "serving": [
        "Guossut limein ja giđđalávkkiin."
      ],
      "commonMistakes": [
        "Ale vuošša nudeliid menddo guhkit iige deavdde woka menddo ollu."
      ]
    }
  },
  "rendang": {
    "summary": "Guhkit vuššon biergu kokosmielkkiin ja máisttaiguin dassážii go borramuš lea nana ja sevdnjes.",
    "body": {
      "overview": "Biergu vuššojuvvo hiljit hádját kokosmielkkis mii suohku dađistaga.",
      "history": "Rendang lea boahtán Minangkabau álbmoga biebmokultuvrras Oarje-Sumatras ja čatnasa feasttaide ja guossohepmái.",
      "flavor": "Nana, máisttalaš, suohkat ja hádját.",
      "technique": "Divtte čázi vuoššat eret hiljit ja seagut dávjjibut loahpas.",
      "essentials": [
        "700 g gusabiergu ruitobiebmui",
        "600 ml kokosmielki",
        "4 sjalottalávkki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 3–4 diimmu",
        "ingredients": [
          "700 g gusabiergu ruitobiebmui",
          "600 ml kokosmielki",
          "4 sjalottalávkki",
          "3 vilgeslávkbana",
          "galangal",
          "ingefær",
          "sitrovnnarássi",
          "chili",
          "makrutlimelasttat"
        ],
        "steps": [
          "Molle lávkkiid, vilgeslávkki, galangal, ingefær ja chili pastan.",
          "Báistte pasta ja lasit kokosmielkki, bierggu, sitrovnnarássi ja limelasttaid.",
          "Vuošša hiljit dassážii go biergu lea dipma ja čáhci lea unnánan.",
          "Seagut dávjá loahpas dassážii go sovsa gokčá bierggu bures."
        ]
      },
      "variants": [
        "Kalio:s lea eambbo sovsa go goikebut rendang:s."
      ],
      "serving": [
        "Guossut riissain ja ruotnasiiguin."
      ],
      "commonMistakes": [
        "Ale geavat nu alla liegga ahte máisttaseaguhus buollá."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
