import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Kalaallisut working drafts. Native linguistic and culinary review required; never import into public resolvers before approval.
// Terminology references only: https://mamarisavut.gl/opskrifter/kapisilik-amiagut-siataq-sellerimik-salaati-pupiligaq-naatsiiallu-aserortilaakkat/ ; https://mamarisavut.gl/opskrifter/kapisilik-uagutsitoorlugu/ ; https://mamarisavut.gl/opskrifter/paarnanit-suppiliaq/ . Recipes derive from canonical Norwegian articles, not those references.
export const greenlandicArticleReview2 = {
  "farikal": {
    "summary": "Savaaqqap imaluunniit savap neqaa kålilimmik qasilitsunillu ilivitsunik iganeqartartoq.",
    "body": {
      "overview": "Neqi kålillu qaleriiaarlugit igamut imermik annikitsumik ilineqartarput.",
      "history": "Fårikål Norgemi nerisassiat nunamut ilisarnaataasut ilagaat, pingaartumik ukiakkut savaaqqat neqaannik nerisoqarnerani.",
      "flavor": "Kålip tungusunninnera, neqip mamassusia qasilitsullu.",
      "technique": "Igaq matullugu sakkukitsumik qalaartillugu neqi saanimit kaanngaruminarsinissaata tungaanut igajuk.",
      "essentials": [
        "1,2 kg savap neqaa fårikålimut atugassaq",
        "1,2 kg hvidkål",
        "2 tsk qasilitsut qernertut ilivitsut"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunneri 2,5",
        "ingredients": [
          "1,2 kg savap neqaa fårikålimut atugassaq",
          "1,2 kg hvidkål",
          "2 tsk qasilitsut qernertut ilivitsut",
          "taratsut",
          "300 ml imeq"
        ],
        "steps": [
          "Kåli immikkoortukkaarlugu aggoruk.",
          "Neqi kålilu qaleriiaarlugit ikikkit, taratserlugit qasilitsulerlugillu.",
          "Imeq akuliuguk matullugulu nalunaaquttap akunneri marluk missaanni sakkukitsumik qalaartillugu neqi aqilisinissaata tungaanut.",
          "Taratsunik mamassusaa naleqqussaruk."
        ]
      },
      "variants": [
        "Ilaat qajua qajuusanik kinersartarpaat."
      ],
      "serving": [
        "Naatsiianik uutassanik illulerlugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Sakkortuumik qalaartitsinaveersaarit imermillu annertuallaamik atuinaveersaarit."
      ]
    }
  },
  "lohikeitto": {
    "summary": "Finlandimi kapisilimmik suppaliaq naatsiialik, dildilik amerlanertigullu immuup qalipaanik akulik.",
    "body": {
      "overview": "Naatsiiat naatitallu qajumi uunneqartarput, kapisilillu kingusinnerusukkut ilanngunneqartarluni.",
      "history": "Lohikeitto Finlandimi aalisakkanik suppaliaavoq, immuup qalipaanik akulik aamma qajuinnaq atorlugu sanaaq.",
      "flavor": "Mamassusaa sakkukippoq, kinertuuvoq dildillu mamassusaa malunnarpoq.",
      "technique": "Kapisilik sivikitsumik sakkukitsumillu uuguk.",
      "essentials": [
        "500 g kapisillip nerpia saaneqanngitsoq",
        "500 g naatsiiat",
        "1 porre"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 35",
        "ingredients": [
          "500 g kapisillip nerpia saaneqanngitsoq",
          "500 g naatsiiat",
          "1 porre",
          "2 gulerødder",
          "800 ml aalisakkat qajuat",
          "200 ml immuup qalipaa",
          "dild",
          "punneq"
        ],
        "steps": [
          "Porre punnermut siaguk.",
          "Qajoq, naatsiiat gulerøddillu akuliullugit aqilinissaasa tungaanut uukkit.",
          "Immuup qalipaa kapisillillu aggorikkat akuliukkit. Aalisagaq uulluarsimalesillugu sakkukitsumik igajuk.",
          "Mamassusaa naleqqussarlugu dildi akuliuguk."
        ]
      },
      "variants": [
        "Kainuumi immuup qalipaanik akoqanngitsumik aamma sanasoqartarpoq."
      ],
      "serving": [
        "Rugbrød ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Kapisilik sivisuallaamik uunnaveersaaruk, panertunngoqqunagu."
      ]
    }
  },
  "plokkfiskur": {
    "summary": "Islandimi nerisassiaq aalisakkamik qaqortumik uukkamik, naatsiianik miseqqamillu qaamasumik akulik.",
    "body": {
      "overview": "Aalisagaq aggugaq naatsiaallu uanitsulik miseqqamut kinertumut akoorneqartarput.",
      "history": "Plokkfiskur Islandimi ulluinnarni nerisassiaavoq ileqquusoq, aalisakkallu sinnikuinik atuinissamut naleqqulluni.",
      "flavor": "Mamassusaa sakkukippoq, kinertuuvoq qaarsillarnarlunilu.",
      "technique": "Aalisagaq mianersortumik miseqqamut akuliuguk, nerpiata ilusaa attatiinnarniarlugu.",
      "essentials": [
        "500 g saarullik imaluunniit kuller",
        "500 g naatsiiat",
        "1 uanitsoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 40",
        "ingredients": [
          "500 g saarullik imaluunniit kuller",
          "500 g naatsiiat",
          "1 uanitsoq",
          "40 g punneq",
          "40 g qajuusat",
          "400 ml immuk",
          "taratsut qasilitsullu"
        ],
        "steps": [
          "Naatsiiat aqilinissaasa tungaanut uukkit, aalisagarlu uulluarsimalesillugu igallugu.",
          "Uanitsoq punnermut siaguk qajuusallu akuliullugit.",
          "Immuk annikitsukkuutaarlugu akuliuguk miseqqarlu sakkukitsumik qalaartillugu.",
          "Naatsiiat aalisakkallu aggukkat akuliukkit, kissatseqqissaarlugit mamassusiallu naleqqussarlugu."
        ]
      },
      "variants": [
        "Ilaatigut immussuarmik qaavatigut qallikkamik kissarsuutikkut uunneqartarpoq."
      ],
      "serving": [
        "Islandimi rugbrød imaluunniit iffiaq taartoq ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Aalisagaq seqummarlullugu sakkortuumik aalatinaveersaaruk."
      ]
    }
  },
  "gazpacho": {
    "summary": "Spaniami naatitanik suppaliaq nillertoq tomatilik, agurkiligaq paprikalillu.",
    "body": {
      "overview": "Naatitat uunneqanngitsut uuliamik, eddikke-mik pisariaqarpallu iffiamik akullugit aserorterneqartarput.",
      "history": "Gazpacho pingaartumik Andalusiami nerisassiornermut attuumassuteqarpoq, silalu kiatsillugu nerineqartarluni.",
      "flavor": "Nutaap mamassusia, seernartoq tomatillu mamassusaat.",
      "technique": "Tomatit inereersut atukkit suppalu sassaalliutiginnginnerani nillortillugu.",
      "essentials": [
        "800 g tomatit inereersut",
        "1 agurki",
        "1 paprika qorsuk"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 20 + nillortitsineq",
        "ingredients": [
          "800 g tomatit inereersut",
          "1 agurki",
          "1 paprika qorsuk",
          "1 fed hvidløg",
          "40 g iffiaq, piumagaanni",
          "3 ss olivenuulia",
          "1–2 ss vineddike",
          "taratsut",
          "imeq nillertoq pisariaqartitsineq naapertorlugu"
        ],
        "steps": [
          "Naatitat errortorlugit aggorukkit.",
          "Iffiaq atorneqassappat imermut kiniguk.",
          "Naatitat, iffiaq, uulia eddikkelu akullugit aserorterut atorlugu suppanngorlugit.",
          "Mamassusaa naleqqussaruk imermik akullugu, nillortillugulu."
        ]
      },
      "variants": [
        "Salmorejo assingusumik tomatinik suppaliaavoq kinernerusoq."
      ],
      "serving": [
        "Nillertillugu naatitanik mikisunngorlugit aggukkanik qaavalersorlugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Tomatit inereernikut mamassusiat kissaatigigukku tomatit inereersimanngitsut atornaveersaakkit."
      ]
    }
  },
  "brigadeiro": {
    "summary": "Brasiliami sjokoladimik ammalortuliat mikisut, immummik kinersakkamik sukkulimmik, kakaomik punnermillu sanaat.",
    "body": {
      "overview": "Akussat uullugit kinersarneqartarput, nillortinneqarlutik ammalortuliarineqarlutillu, amerlanertigut sjokoladekrymmel-inik qalligaallutik.",
      "history": "Brigadeiro Brasiliami inuuissiornerni nalliuttorsiornernilu ilisimaneqarluartut ilagaat.",
      "flavor": "Tungusunnippoq, aqippoq, kimittarluni sjokoladimillu mamaqarluni.",
      "technique": "Igaq sakkukitsumik imaluunniit akunnattumik kissassuseqarluni akussat igap naqqanut nipputissaarutissaasa tungaanut aalaterukkit.",
      "essentials": [
        "1 dåse immuk kinersagaq sukkulik (miss. 395 g)",
        "2 ss kakao sukkulikaanngitsoq",
        "1 ss punneq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Miss. 20 ammalortut",
        "time": "Miss. minutsit 25 + nillortitsineq",
        "ingredients": [
          "1 dåse immuk kinersagaq sukkulik (miss. 395 g)",
          "2 ss kakao sukkulikaanngitsoq",
          "1 ss punneq",
          "sjokoladekrymmel"
        ],
        "steps": [
          "Immuk kinersagaq, kakao punnerlu igamut naqqa issusuumut akuliukkit.",
          "Sakkukitsumik kissakkit aalatiuaannarlugit, kinernissaasa tungaanut, aalaterummik titartukkanni igap naqqa takuneqarsinnaalersillugu.",
          "Puuguttamut punnermik tanitamut kuiguk nillortillugulu.",
          "Assatit punnermik tanillugit mikisunik ammalortuliorit sjokoladekrymmelinullu assakaatillugit."
        ]
      },
      "variants": [
        "Brigadeiro de colher aqinneruvoq alussaatimillu nerineqartarluni."
      ],
      "serving": [
        "Pappialanit formimut mikisunut ikillugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Immuk kinersagaq sukkulik immummik evaporeret-imik sukkulikaanngitsumik taarsernaveersaaruk."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
