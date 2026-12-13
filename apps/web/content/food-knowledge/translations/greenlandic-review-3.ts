import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Kalaallisut working drafts, including provisional borrowed culinary terms.
// Native linguistic and culinary review required before any display or runtime activation.
export const greenlandicArticleReview3 = {
  "burrito": {
    "summary": "Qajuusanik tortilla neqimik, bønninik imaluunniit allanik imalik.",
    "body": {
      "overview": "Tortilla angisooq aqitsoq mamarsakkamik imalik poortorlugu nerineqartarpoq.",
      "history": "Burrito Mexicop avannaanut attuumassuteqarpoq, USA-milu assigiinngitsorpassuarnik sanariaaseqarpoq.",
      "flavor": "Aqitsoq, mamassusilik mamarsaatissanillu akulik.",
      "technique": "Tortilla kissariarlugu sinaavi ilummut peqikkit, aatsaat imumallugu.",
      "essentials": [
        "4 tortilla angisuut qajuusanik sanaat",
        "300 g bønnet uutat",
        "300 g neqi aserortigaq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30",
        "ingredients": [
          "4 tortilla angisuut qajuusanik sanaat",
          "300 g bønnet uutat",
          "300 g neqi aserortigaq",
          "1 uanitsoq",
          "spidskommen",
          "salsa"
        ],
        "steps": [
          "Uanitsoq neqilu aserortigaq siakkit, neqi uulluarsimaleqqissaartillugu.",
          "Mamarsaatissat bønnet ilanngukkit.",
          "Tortillat kissakkit.",
          "Imai salsa-lu agguarlugit ilikkit, tortilla-lu sukanganermik imullugu."
        ]
      },
      "variants": [
        "Mission-burrito amerlanertigut riisinik illulerutinillu arlalinnik imaqarpoq."
      ],
      "serving": [
        "Salsa ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Imai imerpallaartut annertuallaamik atornaveersaakkit."
      ]
    }
  },
  "chilaquiles": {
    "summary": "Majsinik tortilla-chips miseqqamik aappalaartumik imaluunniit qorsummik akussat.",
    "body": {
      "overview": "Tortillat seqummarissut salsa kissartumi ilaannakortumik aqilisinneqartarput.",
      "history": "Chilaquiles Mexicomi ullaakkorsiutitut ilisimaneqarpoq.",
      "flavor": "Seqummarissoq aqitsorlu, seernartoq mamarsaatissanillu akulik.",
      "technique": "Chipsit sassaalliutilinngitsiarlugit miseqqamut akuliukkit, seqummarissusiat ilaannakortumik attatiinnarniarlugu.",
      "essentials": [
        "200 g tortilla-chipsit",
        "400 ml salsa roja imaluunniit verde",
        "4 manniit"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 20",
        "ingredients": [
          "200 g tortilla-chipsit",
          "400 ml salsa roja imaluunniit verde",
          "4 manniit",
          "100 g queso fresco",
          "crema",
          "uanitsoq"
        ],
        "steps": [
          "Salsa siatsivimmi kissaguk.",
          "Manniit immikkut siakkit.",
          "Chipsit miseqqamut kissartumut akuliukkit.",
          "Manniit, immussuaq, crema uanitsorlu qaavanut ilikkit."
        ]
      },
      "variants": [
        "Aappalaartumik qorsummilluunniit miseqqallit, mannilit imaluunniit kukkukuup neqitalit."
      ],
      "serving": [
        "Ingerlaannaq sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Chipsit seqummarissuutiinnarniarukkit sivisuumik uunnaveersaakkit."
      ]
    }
  },
  "baba-ganoush": {
    "summary": "Auberginemik miseqqaliaq pujoqqap mamassusaanik, citronimik amerlanertigut tahinimillu akulik.",
    "body": {
      "overview": "Aubergine grillimut imaluunniit kissarsuutikkut aqilisinneqartarpoq, mamarsaatissanillu akoorneqartarluni.",
      "history": "Nerisassiaq Levantimi meze-tut nerisassanik sassaalliisarnerup ilagaa. Taaguutit akussallu sumiiffinni assigiinngillat.",
      "flavor": "Pujoqqap mamassusaa, seernartoq aqitsorlu.",
      "technique": "Aubergine uutaq imia kuutsillugu peeruk, aserortinnginnerani.",
      "essentials": [
        "2 auberginet angisuut",
        "2 ss tahini",
        "1 citroni"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 50",
        "ingredients": [
          "2 auberginet angisuut",
          "2 ss tahini",
          "1 citroni",
          "1 fed hvidløg",
          "olivenuulia",
          "taratsut"
        ],
        "steps": [
          "Auberginet kapillugit putulaarukkit 230 °C-milu aqilluinnarnissaasa tungaanut uullugit.",
          "Nillorseeqqaariarlugit aggukkit, iluilu alussaammik peerlugit.",
          "Imerpalasoq sinneruttoq kuutsillugu peeruk.",
          "Tahini, citroni, hvidløg taratsullu akullugit aserortikkit, uuliamillu qaavalersorlugu."
        ]
      },
      "variants": [
        "Tahininik akullit Levantip ilaani mutabbal-imik aamma taaneqartarput."
      ],
      "serving": [
        "Pitabrød nerisassiallu mikisut allat ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Aubergine suli iluani manngertoq atornaveersaaruk."
      ]
    }
  },
  "tabbouleh": {
    "summary": "Levantimi naasunik salaatiliaq persillelik, tomatilik, bulgurilik citronilillu.",
    "body": {
      "overview": "Naasut mikisunngorlugit aggukkat bulgurimik annikitsumik, citronip isseranik uuliamillu akoorneqartarput.",
      "history": "Tabbouleh pingaartumik Libanonimi Syriamilu nerisassiornermi ilisimaneqarpoq, meze-tullu sassaalliutigineqartarluni.",
      "flavor": "Nutaap mamassusia, seernartoq naasunillu mamaqartoq.",
      "technique": "Naasut errortoriarlugit panersikkit savimmillu ipittumik mikisunngorlugit aggorlugit.",
      "essentials": [
        "2 persillebundtit angisuut (bladpersille)",
        "1 myntebundti mikisoq",
        "3 tomatit"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 25",
        "ingredients": [
          "2 persillebundtit angisuut (bladpersille)",
          "1 myntebundti mikisoq",
          "3 tomatit",
          "50 g bulgur aserorterluagaq",
          "2 forårsløg",
          "1–2 citronit",
          "3 ss olivenuulia",
          "taratsut"
        ],
        "steps": [
          "Bulgur puuani ilitsersuut naapertorlugu piareersaruk imerlu sinneruttoq kuutsillugu.",
          "Naasut errortorlugit panersikkit, mikisunngorlugillu aggukkit.",
          "Tomatit forårsløgillu mikisunngorlugit aggukkit.",
          "Tamarmik citronip isseranik, olivenuuliamik taratsunillu akulerutikkit."
        ]
      },
      "variants": [
        "Bulgurip naasullu annertussusii allanngorarsinnaavoq. Levantimi assigiinngitsuni persille annerusumik atorneqartarpoq."
      ],
      "serving": [
        "Nillataartillugu meze-tut imaluunniit grillikkanut illulerlugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Naasut mamassusiat kissaatigigukku bulgur annerpaamik akuliunnaveersaaruk."
      ]
    }
  },
  "kjottkaker": {
    "summary": "Norgemi neqimik kaagiliaq kajortumik miseqqalik, naatsiialik ileqquusumillu illulerutilik.",
    "body": {
      "overview": "Neqi aserortigaq mamarsaatissalik saattunngorlugu ilusiilersorneqartarpoq, siatseriarlugulu miseqqami uunneqarluni.",
      "history": "Kjøttkaker kajortumik miseqqallit Norgemi ulluinnarni nerisassiornermut ilaapput.",
      "flavor": "Neqip mamassusia, mamarsaatit sakkukitsut miseqqarlu kajortoq.",
      "technique": "Neqi aserortigaq immummik nillertumik annikitsukkuutaarlugu akooruk, kaagillu miseqqamut ikitinnagit kajortillugit siakkit.",
      "essentials": [
        "500 g neqi aserortigaq",
        "1 tsk taratsut",
        "2 ss naatsiianik qajuusaliaq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 45",
        "ingredients": [
          "500 g neqi aserortigaq",
          "1 tsk taratsut",
          "2 ss naatsiianik qajuusaliaq",
          "150 ml immuk",
          "qasilitsut muskatilu",
          "punneq",
          "3 ss qajuusat",
          "500 ml neqip qajua"
        ],
        "steps": [
          "Neqi aserortigaq taratsunik, naatsiianik qajuusalianik mamarsaatissanillu akuleruguk, immuk annikitsukkuutaarlugu akuliullugu.",
          "Kaagiliukkit punnermilu kajortillugit siakkit.",
          "Qajuusat punnermut kajortillugit siakkit, qajoq annikitsukkuutaarlugu aalatillugulu akuliullugu.",
          "Neqimik kaagiliat miseqqami sakkukitsumik qalaartillugit uulluarsimaleqqissaarnissaasa tungaanut igakkit."
        ]
      },
      "variants": [
        "Ilaatigut kålstuing imaluunniit ertestuing illulerutigineqartarpoq."
      ],
      "serving": [
        "Naatsiiat aamma tyttebærrit ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Immuk tamaat ataatsikkut akuliunnaveersaaruk."
      ]
    }
  },
  "kottbullar": {
    "summary": "Sverigemi neqimik ammalortuliat mikisut, amerlanertigut immuup qalipaanik miseqqallit, naatsiianik aserortikkanik tyttebærrinillu illulerutillit.",
    "body": {
      "overview": "Neqi aserortigaq uanitsulik iffiamillu kinisimasumik akulik ammalortunngorlugu sananeqartarpoq.",
      "history": "Köttbullar Sverigemi ulluinnarni nerisassanut ilaavoq juullimilu aamma nerineqartarluni.",
      "flavor": "Isugutattoq, mamarsaatissanillu sakkukitsunik akulik.",
      "technique": "Mikisunik ammalortuliat angeqqatigiit sanakkit, immikkoortukkaarlugit siallugit.",
      "essentials": [
        "500 g neqi aserortigaq",
        "1 uanitsoq mikisoq",
        "50 g iffiaq aserortigaq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 45",
        "ingredients": [
          "500 g neqi aserortigaq",
          "1 uanitsoq mikisoq",
          "50 g iffiaq aserortigaq",
          "100 ml immuk",
          "1 mannik",
          "taratsut qasilitsullu",
          "punneq",
          "200 ml immuup qalipaa",
          "200 ml neqip qajua"
        ],
        "steps": [
          "Iffiaq aserortigaq immummut kiniguk.",
          "Neqi, uanitsoq mikisunngorlugu aggugaq, mannik mamarsaatissallu akulerutikkit.",
          "Mikisunik ammalortuliukkit uulluarsimaleqqissaarnissaasa tungaanut siarlugit.",
          "Siatsivimmi sinnikut qajumik immuullu qalipaanik akullugit qalaartikkit miseqqanngorlugit."
        ]
      },
      "variants": [
        "Nersussuup puulukillu neqaasa aserortikkat akuleriit atorneqartarput."
      ],
      "serving": [
        "Naatsiat aserortikkat, tyttebærrit, piumagaannilu agurki ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Siatsivik ulikkaavinnaveersaaruk."
      ]
    }
  },
  "patatas-bravas": {
    "summary": "Naatsiat seqummarissut aggukkat bravas-mik mamarsaatitalimmik miseqqallit.",
    "body": {
      "overview": "Naatsiat siat imaluunniit uuliamut qalaartillugit siat paprikamik chilimillu miseqqamik qaavalersorneqartarput.",
      "history": "Patatas bravas Spaniami barini tapas-itut nuannarineqarluartarpoq.",
      "flavor": "Seqummarissoq, tungusunnilaarluni miseqqamilu sakkortuumik mamaqarluni.",
      "technique": "Naatsiat siatinnagit panersikkit, miseqqarlu aatsaat sassaalliutilinngitsiarlugu qaavanut ilillugu.",
      "essentials": [
        "700 g naatsiiat",
        "uulia",
        "1 ss olivenuulia"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 45",
        "ingredients": [
          "700 g naatsiiat",
          "uulia",
          "1 ss olivenuulia",
          "1 ss qajuusat",
          "1 tsk paprikap pulveria sakkukitsoq",
          "paprikap pulveria sakkortooq mamassuseq naapertorlugu",
          "200 ml qajoq",
          "taratsut"
        ],
        "steps": [
          "Naatsiiat aggorlugit panersikkit.",
          "Uuliamik annikitsumik tanikkit 220 °C-milu kajortillutillu aqilinissaasa tungaanut uullugit.",
          "Olivenuulia kissaguk qajuusat paprika-lu akulerullugit, mamarsaatissat ikuallatsinnagit.",
          "Qajoq annikitsukkuutaarlugu akuliuguk miseqqarlu kinernissaata tungaanut sakkukitsumik qalaartillugu.",
          "Miseqqamik naatsiat qaavalersukkit."
        ]
      },
      "variants": [
        "Ilaat tomatinik miseqqamik, aiolimik imaluunniit taakkuninnga marluusunik sassaalliisarput."
      ],
      "serving": [
        "Kissartillugit tapas-itut sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Sassaalliutiginnginneranni sivisuumik miseqqamik qaavalersuinaveersaarit."
      ]
    }
  },
  "tortilla-espanola": {
    "summary": "Spaniami manninnik iffioqqaliaq issusujaaq naatsiialik, piumagaannilu uanitsulik.",
    "body": {
      "overview": "Naatsiat saattunngorlugit aggukkat uuliamut aqilisinneqartarput, manninnillu akoorneqartarlutik siatinnagit.",
      "history": "Naatsianik omelet Spaniami ulluinnarni nerisassiaavoq ilisimaneqartoq. Uanitsunik atuineq oqallisigineqartarpoq.",
      "flavor": "Mamassusaa sakkukippoq, isugutappoq qaarsillarnarlunilu.",
      "technique": "Naatsiat sakkukitsumik siakkit manninnut akuliutinnginneranni.",
      "essentials": [
        "600 g naatsiiat",
        "6 manniit",
        "1 uanitsoq, piumagaanni"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 45",
        "ingredients": [
          "600 g naatsiiat",
          "6 manniit",
          "1 uanitsoq, piumagaanni",
          "olivenuulia",
          "taratsut"
        ],
        "steps": [
          "Naatsiiat qalipaajarlugit saatsunngorlugit aggorukkit.",
          "Naatsiiat uanitsorlu piumagaanni uuliamut sakkukitsumik aqilinissaasa tungaanut siakkit, uulialu sinneruttoq kuutsillugu.",
          "Manniit aalatitat taratsullu akulerutikkit.",
          "Siatsivimmi akunnattumik sakkukitsumik kissassusilimmi siaguk, puuguttamik ikiorlutit mumillugu, manniillu aalajangersimalernissaasa tungaanut siallugu."
        ]
      },
      "variants": [
        "Uanitsulik imaluunniit uanitsoqanngitsoq, issussusialu assigiinngissinnaavoq."
      ],
      "serving": [
        "Sakkukitsumik kissartillugu aggorlugu imaluunniit tapas-itut sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Assut kissartumi siatinaveersaaruk, qaava ikuallannaveersaarlugu iluata uunnginnerani."
      ]
    }
  },
  "gambas-al-ajillo": {
    "summary": "Raajat olivenuuliamut hvidløgilerlugit chililerlugillu siatat.",
    "body": {
      "overview": "Raajat uuliamut mamarsaatitalimmut sukkasuumik siarneqartarput kissartillugillu sassaalliutigineqarlutik.",
      "history": "Gambas al ajillo Spaniami tapas-inik nerisassiornermi ilaavoq, soorlu Madridimi.",
      "flavor": "Imarmiup nerisassap tungusunninnera, hvidløg chilillu sakkukitsumik mamassusia.",
      "technique": "Uulia hvidløgilerlugu sakkukitsumik kissaguk raajat ilanngutinnginneranni.",
      "essentials": [
        "400 g raajat uunneqanngitsut qalipaajakkat",
        "5 fed hvidløg",
        "60 ml olivenuulia"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 15",
        "ingredients": [
          "400 g raajat uunneqanngitsut qalipaajakkat",
          "5 fed hvidløg",
          "60 ml olivenuulia",
          "chili panertoq",
          "taratsut",
          "persille"
        ],
        "steps": [
          "Raajat panersikkit hvidløgilu saattunngorlugit aggorlugit.",
          "Uulia hvidløgilerlugu chililerlugulu kissaguk, hvidløg ikuallatsinnagu.",
          "Raajat ilanngukkit uulluarsimaleqqissaarnissaasa tungaanut siarlugit.",
          "Taratsunik persillemillu mamassusaa naleqqussaruk."
        ]
      },
      "variants": [
        "Chilip annertussusianik allanngortitsinikkut mamassusia naleqqussarneqarsinnaavoq."
      ],
      "serving": [
        "Iffiaq uuliamut misullugu nerisassaq ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Raajat sivisuallaamik siatinaveersaarlugit, sukangalinnginnissaat pillugu."
      ]
    }
  },
  "nasi-goreng": {
    "summary": "Indonesiami riisit siatat sojasovs-imik tungusunnittumik mamarsaatissanillu akullit, amerlanertigut mannimik siatamik illulerlugit.",
    "body": {
      "overview": "Riisit uutat wok-imi mamarsaatissanik, kecap manis-imik proteinitalimmillu piumasaq malillugu siarneqartarput.",
      "history": "Nasi goreng Indonesiami ulluinnarni nerisassiaavoq, sumiiffinnilu assigiinngitsorpassuarnik sanariaaseqarpoq.",
      "flavor": "Tungusunnilaarpoq, tarajornermik siatamillu mamaqarluni, chili piumasaq naapertorlugu.",
      "technique": "Riisit uutat nillortinneqarsimasut isumannaatsumik toqqorneqarsimasut atukkit, immikkoortukkaarlugit siallugit.",
      "essentials": [
        "600 g riisit uutat",
        "2 skalotteløg",
        "2 fed hvidløg"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 25",
        "ingredients": [
          "600 g riisit uutat",
          "2 skalotteløg",
          "2 fed hvidløg",
          "2 ss kecap manis",
          "chili",
          "4 manniit",
          "uulia",
          "agurki"
        ],
        "steps": [
          "Uanitsoq, hvidløg chili-lu aggukkat siakkit.",
          "Riisit akuliullugit aalaqalerlutik kissartunngornissaasa tungaanut siakkit.",
          "Kecap manis akuliuguk mamassusiallu naleqqussarlugu.",
          "Manniit immikkut siakkit riisit agurki ilagalugit sassaalliutigiuk."
        ]
      },
      "variants": [
        "Kukkukuup neqaanik, imarmiunik imaluunniit savaasap neqaanik akullit aamma sananeqartarput."
      ],
      "serving": [
        "Manniit siatat, agurki krupuk-ilu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Riisit sivisuumik inip kissassusiani uninngasimasut atornaveersaakkit."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
