import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Kalaallisut working drafts. Not approved for display or runtime resolution.
// Terminology references: https://daka.gl/2018-kal-eng/ ; https://mamarisavut.gl/opskrifter/pizza-naatsiiartalik/ ; https://paarisa.gl/emner/det-gode-liv/atualiliiv/mad?sc_lang=kl-gl
// Borrowed culinary terms and measurements need native-speaker review. Preserve the Norwegian originals.
export const greenlandicArticleReview1 = {
  "naan": {
    "summary": "Qajuusanik sanaaq iffiaq saattuusoq aqitsoq kissarsuutikkut iffiorneqartartoq.",
    "body": {
      "overview": "Naqittagaq pullatsinneqartarpoq kissartumilu sukkasuumik uunneqartarluni.",
      "history": "Naan Asiami kitaani, qiterpasissumi kujataanilu iffioriaatsini assigiinngitsuni nerineqartarpoq.",
      "flavor": "Aqippoq, qaavanilu kajortunik qalipaateqarluni.",
      "technique": "Siatsivik assut kissartoq tandoorip kissassusianut assingusumik atorneqarsinnaavoq.",
      "essentials": [
        "400 g qajuusat",
        "150 g jogurti",
        "100 ml imeq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 40 + pullatsitsineq",
        "ingredients": [
          "400 g qajuusat",
          "150 g jogurti",
          "100 ml imeq",
          "1 tsk qapuk panertoq",
          "1 tsk taratsut",
          "punneq"
        ],
        "steps": [
          "Qajuusat, jogurti, imeq, qapuk taratsullu akulerullugit naqikkit.",
          "Naqittagaq pullatsillugu qatsissaruk.",
          "Naqittagaq arfineq-pingasunut agguarlugu saatsunngorlugu siaaruk.",
          "Siatsivimmi kissartumi illugiillugit siakkit punnermillu tanillugit."
        ]
      },
      "variants": [
        "Garlic naan hvidløgilik aamma butter naan punnerlik."
      ],
      "serving": [
        "Kissartillugu igaanernut illulerlugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Siatsivik nillataarpallaartoq atornaveersaartiguk."
      ]
    }
  },
  "pizza-marinara": {
    "summary": "Napolimi pizza tomatilik, hvidløgilik, oreganolik olivenuulialillu, immussuaqarnani.",
    "body": {
      "overview": "Pizza pisariitsoq tomatilik, naqittagaq akussallu pingaarnerullutik.",
      "history": "Marinara Napolimi pizzanik sanariaatsit ileqquusut ilagaat.",
      "flavor": "Tomatit mamassusaat, hvidløg aamma naqittagaq iffiorneqarsimasoq.",
      "technique": "Pizza ujaqqami imaluunniit saviminiusami assut kissartumi uunneqassaaq.",
      "essentials": [
        "500 g pizzamut naqittagaq",
        "250 g tomatit aserortikkat",
        "2 fed hvidløg"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 2–4-nut miss.",
        "time": "Miss. minutsit 30–45",
        "ingredients": [
          "500 g pizzamut naqittagaq",
          "250 g tomatit aserortikkat",
          "2 fed hvidløg",
          "oregano",
          "olivenuulia"
        ],
        "steps": [
          "Naqittagaq agguarlugu ilusiilersoruk.",
          "Tomatit, hvidløg oregano-lu qaavanut siammarterukkit.",
          "Uulia annikitsoq qaavanut kuiguk.",
          "Saviminiusami siumut kissartinneqarsimasumi kissarsuutip kissassusiata annerpaaffiani pizza uuguk, piareernissaata tungaanut."
        ]
      },
      "variants": [
        "Tomatit suussusii hvidløgillu annertussusii assigiinngissinnaapput."
      ],
      "serving": [
        "Iffiornerup kingorna ingerlaannaq sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Miseqqamik imerpallaartumik annertuallaamik qaavanut ilisinaveersaarit."
      ]
    }
  },
  "focaccia": {
    "summary": "Italiami iffiaq saattuusoq olivenuulialik, qaava amerlanertigut taratsunik nakkalataagaalluni.",
    "body": {
      "overview": "Naqittagaq pullatsinneqarsimasoq uuliamik tanitamut siaarneqartarpoq, qaavanilu itersanik sanaasoqartarluni.",
      "history": "Focaccia Italiap immikkoortuini arlalinni nerineqartarpoq. Genovameersoq immikkut ilisimaneqarpoq.",
      "flavor": "Aqippoq, pullassimavoq, tarajornermik mamassuseqarluni qaavalu kajortoq.",
      "technique": "Naqittagaq pullatseqqissaaruk formimilu olivenuulia atorlugu.",
      "essentials": [
        "500 g qajuusat",
        "380 ml imeq",
        "5 g qapuk panertoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 40 + pullatsitsineq",
        "ingredients": [
          "500 g qajuusat",
          "380 ml imeq",
          "5 g qapuk panertoq",
          "10 g taratsut",
          "olivenuulia",
          "flaksalt"
        ],
        "steps": [
          "Qajuusat, imeq, qapuk taratsullu akulerutikkit naqittaganngorlugit nipittartumik.",
          "Naqittagaq pullatsillugu qatsissaruk, ilaatigut peqittarlugu.",
          "Formimut uuliamik tanitamut siaaruk pullatseqqillugulu.",
          "Inussat uuliamik tanillugit qaavanut itersaliukkit, uulialerlugu taratsunillu nakkalatserlugu.",
          "220 °C-mi iffioruk, kajortinnissaata tungaanut."
        ]
      },
      "variants": [
        "Focaccia barese amerlanertigut tomatinik oliveninillu qaavanut ilisisarpoq."
      ],
      "serving": [
        "Nerisassanut illulerlugu imaluunniit tamulugassatut sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Naqittagaq ilusiilersorlugu silaannaa tamaat anisinaveersaaruk."
      ]
    }
  },
  "smorrebrod": {
    "summary": "Danmarkimi iffiaq tanitaq ammasoq, amerlanertigut rugbrød nerisassanik qaava ilallugu.",
    "body": {
      "overview": "Iffiap qaavanut aalisakkat, neqit, manniit imaluunniit naatitat imminnut naleqquttut ilineqartarput.",
      "history": "Smørrebrød Danmarkimi ullup qeqqanut nerisassiat neriniartarfiillu nerisassaasa pingaarutillit ilagaat.",
      "flavor": "Rugbrødip mamassusia, qaavanut ilineqartut aqitsut aamma illulerutit nutaat imaluunniit seernartut assigiinngitsut.",
      "technique": "Qaavanut ilineqartussat imminnut tulluartut toqqakkit, sassaalliutilinnginnerani piareersarlugit.",
      "essentials": [
        "4 skiver rugbrød",
        "punneq",
        "2 manniit uutat"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 20",
        "ingredients": [
          "4 skiver rugbrød",
          "punneq",
          "2 manniit uutat",
          "150 g raajat uutat",
          "mayonnaise",
          "citroni",
          "dild"
        ],
        "steps": [
          "Rugbrød punnermik taniguk.",
          "Manniit saattunngorlugit aggorlugit iffiap qaavanut ilikkit.",
          "Raajat mayonnaise-lu annikitsoq qaavanut siammarterukkit.",
          "Dildimik citronimillu pinnersaruk."
        ]
      },
      "variants": [
        "Sild, roastbeef remouladelik aamma leverpostej allatut atorneqarsinnaapput."
      ],
      "serving": [
        "Ullup qeqqanut savimmik ajassaatimillu nerisassatut sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Iffiap qaavanut ilineqartut isugutattut sivisuumik iffiap qaavaniitinaveersaakkit."
      ]
    }
  },
  "tzatziki": {
    "summary": "Grækenlandimi jogurtimik miseraq nillertoq, agurkiligaq hvidløgiligarlu.",
    "body": {
      "overview": "Jogurti kinertoq agurkimik aserortikkamik imerujunnaarsitamik mamarsaatissanillu akoorneqartarpoq.",
      "history": "Tzatziki Grækenlandimi meze-tut aammalu grillikkat illulerlugit nerineqartarpoq. Jogurtimik miseqqat assingusut nunap immikkoortuini allani aamma nassaassaapput.",
      "flavor": "Nutaap mamassusaa, aqitsoq, seernartoq hvidløgillu mamassusaa.",
      "technique": "Agurkip imeq sinneruttoq peeruk, akuliutinnginnerani.",
      "essentials": [
        "400 g græsk jogurti",
        "1 agurki",
        "1–2 fed hvidløg"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 15",
        "ingredients": [
          "400 g græsk jogurti",
          "1 agurki",
          "1–2 fed hvidløg",
          "1 ss olivenuulia",
          "1 ss citronip issera",
          "dild, piumagaanni",
          "taratsut"
        ],
        "steps": [
          "Agurki aserortiguk imia naqillugu peeruk.",
          "Jogurti, agurki hvidløgillu aserortikkat akulerullugit aalatikkit.",
          "Uulia, citronip issera taratsullu mamassusia malillugu akulerutikkit.",
          "Sassaalliutilernissaata tungaanut nillataartillugu toqqoruk."
        ]
      },
      "variants": [
        "Dild, mynta imaluunniit eddike assigiinngitsuni atorneqartarput."
      ],
      "serving": [
        "Iffiamut, naatitanut, souvlaki-mut imaluunniit gyros-imut illulerlugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Agurki imerujunnaarsinngikkukku akuliunnaveersaaruk."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
