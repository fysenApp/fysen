import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Kalaallisut working drafts with provisional loanwords.
// Native linguistic and culinary review required before any display or runtime activation.
export const greenlandicArticleReview9 = {
  "bun-bo-hue": {
    "summary": "Vietnamimi nudlinik suppaliaq kimittuq nersussuup neqaanik, citrongræs-imik chilimillu akulik.",
    "body": {
      "overview": "Riisinik nudlit ammalortut neqip qajua mamarsaatitalik ilagalugu sassaalliutigineqartarput, amerlanertigut raajanik pastamik fermenterikkamik akulimmik.",
      "history": "Nerisassiaq Vietnamip qiterpasissuani Huế-mut attuumassuteqarpoq.",
      "flavor": "Kimittoq, mamassusilik citrus-inillu mamaqartoq.",
      "technique": "Qajoq citrongræs-imik akullugu sakkukitsumik qalaartiguk mamassusialu annikitsukkuutaarlugu naleqqussarlugu.",
      "essentials": [
        "500 g nersussuup neqaa uugassaq",
        "1,5 l qajoq",
        "3 citrongræsstængler"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunneri 2",
        "ingredients": [
          "500 g nersussuup neqaa uugassaq",
          "1,5 l qajoq",
          "3 citrongræsstængler",
          "300 g riisinik nudlit issusuut",
          "chiliuulia",
          "fiskesovs",
          "raajanik pasta mamassuseq naapertorlugu"
        ],
        "steps": [
          "Neqi qajumi citrongræs-imik aserortilaarneqartumik akulimmi aqilinissaata tungaanut sakkukitsumik qalaartiguk.",
          "Fiskesovs, chili raajanillu pasta annikitsoq atorlugit mamassusaa naleqqussaruk.",
          "Nudlit immikkut uukkit.",
          "Neqi aggoruk qajumi nudlit ilagalugit sassaalliutigalugu."
        ]
      },
      "variants": [
        "Ileqquusumik sanani puulukip neqaa neqillu allat aamma atorneqarsinnaapput."
      ],
      "serving": [
        "Lime, naasut uanitsorlu saattunngorlugu aggugaq ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Raajanik pasta annertuallaamik akuliunnaveersaaruk qajup mamassusia tungaannarsinnginniassammat."
      ]
    }
  },
  "rogan-josh": {
    "summary": "Kashmirimi neqimik igaliaq mamarsaatilik, amerlanertigut savaaqqap imaluunniit savaasap neqaanik sanaaq.",
    "body": {
      "overview": "Neqi mamarsaatissanik chilimillu akullugu matoqqasumi uunneqartarpoq, miseqqaq aappaluttunngortinneqarluni.",
      "history": "Rogan josh Kashmirimi nerisassiornermi pingaaruteqarpoq, mamarsaatissanillu atuineq assigiinngisitaalluni.",
      "flavor": "Mamassusilik mamarsaatilillu, kimittuusinnaasoq assulli kimittariaqanngitsoq.",
      "technique": "Neqi sakkukitsumik kissassusilimmi aqilinissaata tungaanut igajuk.",
      "essentials": [
        "600 g savaaqqap neqaa igassiaq",
        "150 g jogurti",
        "2 tsk kashmirchili"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunneri 2",
        "ingredients": [
          "600 g savaaqqap neqaa igassiaq",
          "150 g jogurti",
          "2 tsk kashmirchili",
          "1 tsk fennikelfrø",
          "ingefær panertoq",
          "kardemomme",
          "nellike",
          "uulia"
        ],
        "steps": [
          "Neqi uuliamut kajortillugu siaguk.",
          "Mamarsaatissat mianersortumik siakkit.",
          "Jogurti annikitsukkuutaarlugu akuliuguk imerlu annikitsoq ilanngullugu.",
          "Matulerlugu neqip aqilinissaata tungaanut sakkukitsumik qalaartiguk."
        ]
      },
      "variants": [
        "Kashmirimi sanariaatsit ilaatigut uanitsunik hvidløgimillu atuinermikkut assigiinngillat."
      ],
      "serving": [
        "Riisit ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Mamarsaatissat uuliami ikuallatsinnaveersaakkit."
      ]
    }
  },
  "vindaloo": {
    "summary": "Goami igaliaq seernartoq mamarsaatilillu, ileqquusumik amerlanertigut puulukip neqaanik sanaaq.",
    "body": {
      "overview": "Eddike, hvidløg chili-lu marinadimut miseqqamullu mamassuseqartitsipput.",
      "history": "Vindaloo Portugalimi marinadelersuinermik ileqqunut attuumassuteqarpoq, Goami akussanut mamarsaatissanullu naleqqussarneqarsimalluni.",
      "flavor": "Seernartoq, kimittoq mamarsaatilillu.",
      "technique": "Neqi marinadelersoruk matoqqasumilu sakkukitsumik igallugu.",
      "essentials": [
        "600 g puulukip neqaa igassiaq",
        "3 ss eddike",
        "5 fed hvidløg"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunneri 2 + marinadelersuineq",
        "ingredients": [
          "600 g puulukip neqaa igassiaq",
          "3 ss eddike",
          "5 fed hvidløg",
          "chili panertoq",
          "spidskommen",
          "korianderfrø",
          "1 uanitsoq",
          "uulia"
        ],
        "steps": [
          "Chili mamarsaatissallu eddike-mik hvidløgimillu akullugit aserortikkit.",
          "Neqi nillataartitsivimmi marinadelersoruk.",
          "Uanitsoq siaguk neqi marinadelu akuliullugit.",
          "Imeq annikitsoq akuliuguk matoqqasumilu neqip aqilinissaata tungaanut igallugu."
        ]
      },
      "variants": [
        "Neriniartarfinni kukkukuup imaluunniit savaaqqap neqaanik aamma sananeqartarpoq."
      ],
      "serving": [
        "Riisit imaluunniit iffiaq ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Chilimillu kimittumik miseqqaannanngortinnaveersaaruk, seernassusia pingaaruteqarpoq."
      ]
    }
  },
  "malai-kofta": {
    "summary": "Indiami nerisassiaq naatitanik imaluunniit paneer-imik ammalortulianik aqitsunik miseqqamilu kinertumi akulik.",
    "body": {
      "overview": "Naatsianik paneer-imillu ammalortuliat siatsivimmi imaluunniit uuliamut qalaartillugit siarneqartarput kinertumillu miseqqalerlugit.",
      "history": "Nerisassiaq Indiap avannaani neriniartarfinni nalliuttorsiornernilu ilisimaneqarpoq.",
      "flavor": "Sakkukitsumik mamarsaatilik, kinertoq aqitsorlu.",
      "technique": "Koftat siatinnagit imerpalasortaat annikitsuutikkit.",
      "essentials": [
        "300 g naatsiiat uutat",
        "200 g paneer",
        "2 ss majsstivelse"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 40–60",
        "ingredients": [
          "300 g naatsiiat uutat",
          "200 g paneer",
          "2 ss majsstivelse",
          "1 uanitsoq",
          "300 g tomatit",
          "50 g cashewnødder",
          "100 ml immuup qalipaa",
          "garam masala",
          "uulia"
        ],
        "steps": [
          "Naatsiat paneer-ilu aserortikkit stivelse-mik akulerullugit ammalortuliorlutillu.",
          "Ammalortut kajortinnissaasa tungaanut siatsivimmi imaluunniit uuliamut qalaartillugit siakkit.",
          "Uanitsoq, tomatit cashewnødderilu uukkit manissunngorlugillu aserorterlugit.",
          "Miseqqap mamassusia mamarsaatissanik immuullu qalipaanik naleqqussaruk, ammalortullu aatsaat sassaalliutilinngitsiarlugit ikillugit."
        ]
      },
      "variants": [
        "Kofta naatitanik allanik aamma sananeqarsinnaavoq."
      ],
      "serving": [
        "Naan imaluunniit riisit ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Ammalortut sassaalliutiginnginneranni miseqqami sivisuumik uninngaannartinnaveersaakkit."
      ]
    }
  },
  "mie-goreng": {
    "summary": "Qajuusanik nudlit siatat naatitanik, manninnik mamarsaatitalimmillu miseqqamik akullit.",
    "body": {
      "overview": "Nudlit wok-imi mamarsaatissanik miseqqamillu akullugit siarneqartarput, Indonesiami amerlanertigut sojasovs tungusunnittoq atorneqarluni.",
      "history": "Nudlit siatat Asiap kujataata kangiani assigiinngitsuni ileqquupput, ilaatigut Indonesiami mie goreng aamma Malaysiami mee goreng.",
      "flavor": "Tungusunnittoq tarajortoq, mamarsaatilik kimittulaartorlu.",
      "technique": "Nudlit miseqqarlu wok kissartinnginnerani piareersakkit.",
      "essentials": [
        "350 g qajuusanik nudlit",
        "2 manniit",
        "200 g kål"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30",
        "ingredients": [
          "350 g qajuusanik nudlit",
          "2 manniit",
          "200 g kål",
          "1 gulerod",
          "2 fed hvidløg",
          "2 ss kecap manis",
          "1 ss sojasovs",
          "chili",
          "uulia"
        ],
        "steps": [
          "Nudlit puuani ilitsersuut naapertorlugu uukkit imialu kuutsillugu.",
          "Hvidløg, chili naatitallu siakkit.",
          "Manniit akuliukkit aalajangersimalernissaasa tungaanut siarlugit.",
          "Nudlit miseqqallu akuliukkit assut kissartumi sukkasuumik siarlugit."
        ]
      },
      "variants": [
        "Malaysiami mee goreng mamak immikkut mamarsaatissanik akussanillu atuiffiuvoq."
      ],
      "serving": [
        "Lime forårsløg-ilu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Nudlit sivisuallaamik uunnaveersaakkit wok-ilu ulikkaavinnaveersaaruk."
      ]
    }
  },
  "rendang": {
    "summary": "Neqi kokosip immuanik mamarsaatissanillu akullugu sivisuumik uutaq, kinertoq taartorlu.",
    "body": {
      "overview": "Neqi kokosip immuani mamarsaatitalimmi sakkukitsumik uunneqartarpoq imerpalasortaa annikilliartortillugu.",
      "history": "Rendang Sumatra-p kitaani Minangkabau-miut nerisassiornermit aallaaveqarpoq nalliuttorsiornernut pulaartunik tikilluaqqusisarnermullu attuumassuteqarluni.",
      "flavor": "Mamassuseqarluartoq, mamarsaatilik kinertorlu.",
      "technique": "Imerpalasoq sakkukitsumik annikilliartortiguk naggataatungaanilu akulikinnerusumik aalatarlugu.",
      "essentials": [
        "700 g nersussuup neqaa igassiaq",
        "600 ml kokosip immua",
        "4 skalotteløg"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunneri 3–4",
        "ingredients": [
          "700 g nersussuup neqaa igassiaq",
          "600 ml kokosip immua",
          "4 skalotteløg",
          "3 fed hvidløg",
          "galangal",
          "ingefær",
          "citrongræs",
          "chili",
          "makrutlimeblade"
        ],
        "steps": [
          "Uanitsoq, hvidløg, galangal, ingefær chili-lu pastanngorlugit aserortikkit.",
          "Pasta siaguk kokosip immua, neqi, citrongræs limep pilutaalu akuliullugit.",
          "Neqi aqilinissaata imerpalasortaatalu annikillinissaata tungaanut sakkukitsumik qalaartiguk.",
          "Naggataatungaani akulikitsumik aalatiguk miseqqaq neqimut nipilluarnissaata tungaanut."
        ]
      },
      "variants": [
        "Kalio rendang panernermit miseqqaneruvoq."
      ],
      "serving": [
        "Riisit naatitallu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Mamarsaatissat kinertunngorsimasut assut kissartumi ikuallatsinnaveersaakkit."
      ]
    }
  },
  "satay": {
    "summary": "Neqinik spyd-inut ikkussanik mikisunik grillikkat, amerlanertigut mamarsaatitalimmik miseqqallit.",
    "body": {
      "overview": "Neqi marinadeligaq spyd-inut ikkullugu grillinneqartarpoq. Jordnøddesovs nalinginnaavoq, sumiiffinnili tamani atorneqarnani.",
      "history": "Sate Indonesiami ileqquuvoq siammasissoq, satay-lu Malaysiami Asiallu kujataata kangiani allani nuannarineqarluarpoq.",
      "flavor": "Siatamik mamaqartoq mamarsaatilik isugutattorlu.",
      "technique": "Neqi angeqqatigiinnik aggoruk marinadelu neqimut uunneqanngitsumut attuussimasoq miseqqamit piareersimasumit immikkoortillugu.",
      "essentials": [
        "600 g kukkukuup siffiata neqaa saaneqanngitsoq",
        "2 ss kecap manis",
        "1 tsk korianderfrø"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 35 + marinadelersuineq",
        "ingredients": [
          "600 g kukkukuup siffiata neqaa saaneqanngitsoq",
          "2 ss kecap manis",
          "1 tsk korianderfrø",
          "hvidløg",
          "1 ss uulia",
          "100 g jordnøddesmør",
          "150 ml kokosip immua",
          "lime",
          "chili"
        ],
        "steps": [
          "Neqi sojasovs, koriander, hvidløg uulialu akullugit nillataartitsivimmi marinadelersoruk.",
          "Neqi spyd-inut ikkuguk grillillugulu uulluarsimaleqqissaartillugu.",
          "Jordnøddesmør, kokosip immua chili-lu igami allami kissakkit.",
          "Lime atorlugu miseqqap mamassusia naleqqussaruk grillikkallu ilagalugit sassaalliutigiuk."
        ]
      },
      "variants": [
        "Sate Padang aamma Balimi sate lilit sumiiffinni immikkut sanariaasiupput."
      ],
      "serving": [
        "Riisit, agurki uanitsorlu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Marinade neqimut uunneqanngitsumut attuussimasoq misugassatut sassaalliutiginaveersaaruk."
      ]
    }
  },
  "nasi-lemak": {
    "summary": "Riisit kokosip immuanik uutat, sambal, manniit, agurki, jordnødder amerlanertigullu ansjos panertoq ilagalugit sassaalliutigineqartartut.",
    "body": {
      "overview": "Kokosimik riisit nerisassamut tunngaviupput. Illulerutit assigiinngitsunik mamassuseqarlutillu ilusillit.",
      "history": "Nasi lemak Malaysiami immikkut ilisimaneqarpoq ullaakkorsiutitullu nalinginnaalluni.",
      "flavor": "Kinertoq, tarajortoq, kimittoq qaqqortarissanillu mamaqartoq.",
      "technique": "Imerpalasup annertussusia riisinut naleqqussaruk riisillu matulerlugit uninngatillugit.",
      "essentials": [
        "300 g riisit",
        "200 ml kokosip immua",
        "imeq pisariaqartitsineq naapertorlugu"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 40",
        "ingredients": [
          "300 g riisit",
          "200 ml kokosip immua",
          "imeq pisariaqartitsineq naapertorlugu",
          "1 pandanblad, piumagaanni",
          "4 manniit",
          "1 agurki",
          "60 g jordnødder",
          "50 g ikan bilis",
          "sambal"
        ],
        "steps": [
          "Riisit errortukkit kokosip immua, imeq, taratsut piumagaannilu pandan akuliullugit uullugit.",
          "Manniit manngertunngornissaasa tungaanut uukkit.",
          "Jordnødder siatsivimmi panertumi siakkit ansjosilu panertoq seqummarissunngorlugu siarlugu.",
          "Kokosimik riisit sambal, agurki, manniit illulerutillu allat ilagalugit sassaalliutigiuk."
        ]
      },
      "variants": [
        "Rendang imaluunniit kukkukuup neqaa siataq aamma illulerutigineqarsinnaapput."
      ],
      "serving": [
        "Illulerutit riisit kaajallallugit ilikkit."
      ],
      "commonMistakes": [
        "Sambal-ip kokosimik riisit mamassusaat sakkukitsoq tungaannarsinngortinnaveersaaruk."
      ]
    }
  },
  "laksa": {
    "summary": "Nudlinik suppaliaq mamarsaatitalimmik qajulik, ilaannilu kokosip immuanik akulik.",
    "body": {
      "overview": "Laksa suppalioriaatsinut assigiinngitsunut taaguutaavoq. Uani curry laksa tunngavigineqarpoq.",
      "history": "Malaysiami laksa assigiinngitsut ilisimaneqarput, ilaatigut assam laksa seernartoq aamma Sarawak laksa.",
      "flavor": "Curry laksa kinertoq mamarsaatilillu amerlanertigullu kimittuuvoq. Assam laksa aalisakkanik seernartumillu allaanerusumik mamaqarpoq.",
      "technique": "Qajoq nudlillu immikkut uukkit ilusaat attatiinnarniarlugit.",
      "essentials": [
        "300 g riisinik nudlit",
        "400 ml kokosip immua",
        "600 ml qajoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 40",
        "ingredients": [
          "300 g riisinik nudlit",
          "400 ml kokosip immua",
          "600 ml qajoq",
          "2 ss laksapasta imaluunniit currypasta",
          "250 g raajat uunneqanngitsut qalipaajakkat",
          "150 g tofu",
          "bønnespirer",
          "lime"
        ],
        "steps": [
          "Pasta uuliamut annikitsumut siaguk.",
          "Qajoq kokosip immualu akuliukkit sakkukitsumillu qalaartillugit.",
          "Tofu raajallu akuliukkit raajat uulluarsimaleqqissaarnissaasa tungaanut uullugit.",
          "Nudlit immikkut uukkit suppa, bønnespirer lime-lu ilagalugit sassaalliutigiuk."
        ]
      },
      "variants": [
        "Assam laksa, curry laksa Sarawak laksa-lu assigiinngitsunik sanariaaseqarput."
      ],
      "serving": [
        "Lime naasullu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Laksa-t tamarmik kokosip immuanik akoqarnerannik naatsorsuutiginnaveersaarit."
      ]
    }
  },
  "pork-adobo": {
    "summary": "Filippinerini neqimik nerisassiaq eddike-mik, hvidløgimik, qasilitsunik amerlanertigullu sojasovs-imik akulik.",
    "body": {
      "overview": "Puulukip neqaa miseqqami tarajortumi seernartumilu aqilinissaata tungaanut uunneqartarpoq.",
      "history": "Adobo Filippinerini sanariaasiuvoq aalisakkanut, kukkukuup neqaanut naatitanullu aamma atorneqartartoq.",
      "flavor": "Seernartoq, tarajortoq mamassusilillu.",
      "technique": "Neqi sakkukitsumik qalaartiguk miseqqarlu annikillisinneqareerpat mamassusaa naleqqussarlugu.",
      "essentials": [
        "600 g puulukip qungasiata neqaa",
        "60 ml eddike",
        "50 ml sojasovs"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 90",
        "ingredients": [
          "600 g puulukip qungasiata neqaa",
          "60 ml eddike",
          "50 ml sojasovs",
          "5 fed hvidløg",
          "2 laurbærblade",
          "1 tsk qasilitsut ilivitsut",
          "200 ml imeq"
        ],
        "steps": [
          "Neqi aggoruk annikitsumillu kajortillugu siarlugu.",
          "Eddike, sojasovs, hvidløg, laurbærblade imerlu akuliukkit.",
          "Matulerlugu neqip aqilinissaata tungaanut sakkukitsumik qalaartiguk.",
          "Mataa peeruk miseqqarlu mamassuseq naapertorlugu annikillillugu qalaartillugu."
        ]
      },
      "variants": [
        "Adobong puti sojasovs-eqanngilaq, kukkukuup neqaanik adobo aamma nalinginnaavoq."
      ],
      "serving": [
        "Riisit aalamik uutat ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Miseqqaq annikillisinneqartinnagu taratsernaveersaaruk."
      ]
    }
  },
  "sisig": {
    "summary": "Neqi mikisunngorlugu aggugaq siataq imaluunniit grilligaq uanitsunik, chilimik citrus-inillu akulik.",
    "body": {
      "overview": "Puulukip neqaanik sisig ileqquusoq niaquanik tinguanillu akoqarsinnaavoq. Uani puulukip neqaa pissarsiarineqarsinnaasoq atorneqarpoq.",
      "history": "Sisig Kapampangan-imiut nerisassiornerannut attuumassuteqarpoq nutaanillu assigiinngitsunik sanariaaseqarluni.",
      "flavor": "Siatamik mamaqartoq, seernartoq kimittulaartorlu.",
      "technique": "Neqi seqummarissunngorlugu siaguk aatsaat mikisunngorlugu aggorlugu nutaanik akuliussiffigalugu.",
      "essentials": [
        "500 g puulukip naavata neqaa",
        "1 uanitsoq aappalaartoq",
        "chili mamassuseq naapertorlugu"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 60",
        "ingredients": [
          "500 g puulukip naavata neqaa",
          "1 uanitsoq aappalaartoq",
          "chili mamassuseq naapertorlugu",
          "2 ss calamansip issera imaluunniit lime",
          "1 ss sojasovs",
          "uulia"
        ],
        "steps": [
          "Puulukip neqaa kajortillunilu uulluarsimaleqqissaarnissaata tungaanut siaguk.",
          "Neqi mikisunngorlugu aggoruk.",
          "Uanitsoq chili-lu mikisunngorlugit aggukkit neqimut citrus-inullu akuliullugit.",
          "Siatsivimmi sivikitsumik kissaguk sojasovs-imillu mamassusaa naleqqussarlugu."
        ]
      },
      "variants": [
        "Kukkukuup neqaanik, aalisakkanik imaluunniit tofu-mik akullit."
      ],
      "serving": [
        "Riisit ilagalugit imaluunniit nerisassiatut mikisutut sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Imerpalasumik annertuallaamik akuliunnaveersaarit neqi seqummarissutsiiminik annaasaqannginniassammat."
      ]
    }
  },
  "lechon": {
    "summary": "Filippinerini puuluki ilivitsoq siataq amia seqummarissoq neqialu isugutattoq.",
    "body": {
      "overview": "Puuluki ilivitsoq ileqquusumik spyd-imi siarneqartarpoq. Uani puulukip naavata neqaa kissarsuutikkut siataq atorneqarpoq.",
      "history": "Lechon Filippinerini ilaatigut Cebu-mi nalliuttorsiornermi nerisassiatut ilisimaneqarpoq.",
      "flavor": "Amia seqummarissoq tarajortoq neqialu mamassusilik.",
      "technique": "Amia panerseqqissaaruk neqi sakkukitsumik siarlugu naggataatungaanilu kissassusia qaffallugu.",
      "essentials": [
        "1,2 kg puulukip naavata neqaa amilik",
        "taratsut",
        "qasilitsut"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunneri 3",
        "ingredients": [
          "1,2 kg puulukip naavata neqaa amilik",
          "taratsut",
          "qasilitsut",
          "hvidløg",
          "2 citrongræsstængler"
        ],
        "steps": [
          "Amia panersaruk neqitaalu taratsunik qasilitsunik mamarsaatissanillu akullugu.",
          "Neqi formimut amia qummut sammitillugu iliguk.",
          "160 °C-mi neqip aqilinissaata uulluarsimaleqqissaarnissaata tungaanut uuguk.",
          "Naggataatungaani kissassusia qaffaguk amia seqummarissunngornissaata tungaanut nakkutigalugu."
        ]
      },
      "variants": [
        "Lechon sa hurno kissarsuutikkut siataavoq, lechon kawali-lu immikkut uuliamut qalaartillugu siataalluni."
      ],
      "serving": [
        "Riisit miseqqarlu toqqagaq ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Naggataatungaani assut kissartumi amia ikuallatsinnaveersaaruk."
      ]
    }
  },
  "pancit": {
    "summary": "Filippinerini nudlinik nerisassiat naatitanik, neqimik imaluunniit imarmiunik akullit.",
    "body": {
      "overview": "Pancit nerisassianut arlalinnut taaguutaavoq. Uani pancit bihon riisinik nudlitalik angerlarsimaffimmi sanariaatsimut naleqqussagaavoq.",
      "history": "Pancit assigisaallu Filippinerini ulluinnarni nalliuttorsiornernilu nalinginnaapput.",
      "flavor": "Tarajortoq, mamarsaatilik annikitsumillu siatamik mamaqartoq.",
      "technique": "Nudlit qajumi mamarluartumi aqiliallannissaasa tungaanut uukkit.",
      "essentials": [
        "250 g bihon riisinik nudlit",
        "250 g kukkukuup neqaa",
        "1 gulerod"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 40",
        "ingredients": [
          "250 g bihon riisinik nudlit",
          "250 g kukkukuup neqaa",
          "1 gulerod",
          "200 g kål",
          "1 uanitsoq",
          "2 fed hvidløg",
          "400 ml qajoq",
          "sojasovs",
          "lime"
        ],
        "steps": [
          "Kukkukuup neqaa naatitallu mikisunngorlugit aggukkit.",
          "Uanitsoq, hvidløg kukkukuullu neqaa siakkit neqi uulluarsimaleqqissaartillugu, naatitallu akuliullugit.",
          "Qajoq sojasovs-ilu akuliukkit riisinillu nudlit puuani ilitsersuut naapertorlugu qajumut kinillugit uullugit.",
          "Tamarmik akulerutikkit lime-millu mamassusaa naleqqussarlugu."
        ]
      },
      "variants": [
        "Pancit canton qajuusanik nudlitaqarpoq, pancit palabok allaanerusumik miseqqarlunilu qaavalersugaavoq."
      ],
      "serving": [
        "Calamansi imaluunniit lime ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Nudlit seqummarlutik nungunnissaasa tungaanut uunnaveersaakkit."
      ]
    }
  },
  "kare-kare": {
    "summary": "Filippinerini igaliaq naatitalik jordnøddesovs-imillu kinertumik akulik.",
    "body": {
      "overview": "Neqi aqitsoq naatitallu qaqqortarissanik miseqqaliamut akullugit sassaalliutigineqartarput, amerlanertigut raajanik pastamik fermenterikkamik illulerlugit.",
      "history": "Kare-kare Filippinerini ileqquusumik igaliaavoq, amerlanertigut nersussuup pamiuanik sanaajulluni.",
      "flavor": "Sakkukitsumik mamaqartoq, qaqqortarissatut mamaqartoq kinertorlu.",
      "technique": "Neqi immikkut aqilinissaata tungaanut uuguk miseqqaq piareersalinnginnerani.",
      "essentials": [
        "800 g nersussuup pamiua",
        "1 aubergine",
        "150 g bønnet takisuut"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunneri 3",
        "ingredients": [
          "800 g nersussuup pamiua",
          "1 aubergine",
          "150 g bønnet takisuut",
          "pak choi",
          "100 g jordnøddesmør sukkulikaanngitsoq",
          "1 uanitsoq",
          "2 fed hvidløg",
          "600 ml qajoq",
          "2 ss riisinik qajuusaliaq",
          "bagoong mamassuseq naapertorlugu"
        ],
        "steps": [
          "Nersussuup pamiua imermi aqilinissaata tungaanut uuguk qajorlu toqqorlugu.",
          "Uanitsoq hvidløgilu siakkit qajoq jordnøddesmør-ilu akuliullugit.",
          "Riisinik qajuusaliaq imerpalasumut akulerullugu kinersaasiariguk sakkukitsumillu qalaartillugu.",
          "Neqi naatitallu akuliukkit naatitat aqilinissaasa tungaanut uullugit."
        ]
      },
      "variants": [
        "Naasuinnarnik sanani tofu svampillu, naatitat qajuat naasunillu sanaamik illulerutit bagoong-imut taarsiullugit atorneqarsinnaapput."
      ],
      "serving": [
        "Riisit piumagaannilu bagoong ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Miseqqaq ikuallannginniassammat sakkortuumik qalaartinnaveersaaruk."
      ]
    }
  },
  "injera": {
    "summary": "Iffiaq saattunngorlugu sanaaq aqitsoq putoralaalik seernartorlu, ileqquusumik teff-imik sanaaq.",
    "body": {
      "overview": "Akussat fermenterikkat illuinnaatigut siarneqartarput qaavani putoralaat pilersillugit.",
      "history": "Injera Etiopiami Eritreamilu nerisassanut tunngaviuvoq, nerisassanut ataatigut ilineqartarluni igalianillu nerinermi atorneqartarluni.",
      "flavor": "Seernartoq qaqqortarissatut mamaqalaartoq svampitut aqitsoq.",
      "technique": "Akussat manissut atukkit matulerlugulu illuinnaatigut siaguk.",
      "essentials": [
        "300 g teffmel",
        "100 g teffsurdej uumassusilik",
        "500–650 ml imeq pisariaqartitsineq naapertorlugu"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 45 + fermenteriineq",
        "ingredients": [
          "300 g teffmel",
          "100 g teffsurdej uumassusilik",
          "500–650 ml imeq pisariaqartitsineq naapertorlugu",
          "taratsut"
        ],
        "steps": [
          "Qajuusat, surdej imerlu skålimi saligaatsumi akulerutikkit.",
          "Akussat seernarlutillu qapoqalernissaasa tungaanut fermenterikkit, ullup unnuallu ataatsip imaluunniit arlallit ingerlaneranni surdeji kissassuserlu apeqqutaallutik.",
          "Pandekagimut akussatut imerpalasunngorlugu naleqqussaruk taratsunillu annikitsumik akuliullugu.",
          "Siatsivimmut kissartumut nipputinngitsumut saatsunngorlugu kuiguk, putoralaat saqqummerpata matuleruk qaava aalajangersimalernissaata tungaanut siarlugu.",
          "Iffiaq muminnagu qaqiguk immikkut nillortillugulu."
        ]
      },
      "variants": [
        "Karrit allat teff-imut akuliunneqarsinnaapput. Uani surdejimik sanariaaseq pisariillisaataavoq."
      ],
      "serving": [
        "Wat, shiro imaluunniit zigni ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Iffiaq muminnaveersaaruk isugutappat kissarpallu qaleriiaarnaveersaakkit. Akussat oqulerpata igikkit."
      ]
    }
  },
  "doro-wat": {
    "summary": "Etiopiami kukkukuup neqaanik igaliaq berbere-mik, uanitsunik manninnillu uukkanik akulik.",
    "body": {
      "overview": "Uanitsoq mikisunngorlugu aggugaq kinernissaata tungaanut uunneqartarpoq kukkukuup neqaa mamarsaatissallu akuliutinnginneranni.",
      "history": "Doro wat Etiopiami nalliuttorsiornermi nerisassianut attuumassuteqarpoq.",
      "flavor": "Mamassusilik, kimittoq mamarsaatilillu.",
      "technique": "Uanitsoq aqilisillugu annikillillugu qalaartiguk mamarsaatissat kukkukuullu neqaa akuliutinnginneranni.",
      "essentials": [
        "800 g kukkukuup siffii",
        "4 uanitsut",
        "3 fed hvidløg"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunneri 2",
        "ingredients": [
          "800 g kukkukuup siffii",
          "4 uanitsut",
          "3 fed hvidløg",
          "ingefær",
          "2 ss berbere, imaluunniit mamassuseq naapertorlugu",
          "3 ss niter kibbeh imaluunniit punneq",
          "300 ml imeq",
          "4 manniit manngertunngorlugit uutat"
        ],
        "steps": [
          "Uanitsut mikisunngorlugit aggukkit igamilu aalatillugit aqilisillugit.",
          "Punneq, hvidløg, ingefær berberelu akuliukkit.",
          "Kukkukuup neqaa imerlu akuliukkit matulerlugu neqi uulluarsimaleqqissaartillugu aqilinissaata tungaanut sakkukitsumik qalaartillugu.",
          "Manniit manngertut qalipaajakkat ikikkit tamaallu kissatseqqissaarlugit."
        ]
      },
      "variants": [
        "Alicha doro wat sakkukinnerusumik mamassuseqarpoq ilaatigut gurkemejemik akoqarluni."
      ],
      "serving": [
        "Injera ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Uanitsoq berbere-lu ikuallatsinnaveersaakkit."
      ]
    }
  },
  "tibs": {
    "summary": "Neqi aggugaq siataq uanitsunik, chilimik mamarsaatissanillu akulik.",
    "body": {
      "overview": "Nersussuup imaluunniit savaaqqap neqaa mikisunngorlugu aggugaq naatitanik orsumillu mamarsaatitalimmik akullugu siarneqartarpoq.",
      "history": "Tibs Etiopiami neqimik nerisassiatut ilisimaneqarpoq assigiinngitsorpassuarnillu sanariaaseqarluni.",
      "flavor": "Siatamik mamaqartoq, isugutattoq mamarsaatilillu.",
      "technique": "Neqi immikkoortukkaarlugu siaguk siatsivik kissartuutiinnarniarlugu.",
      "essentials": [
        "600 g nersussuup neqaa",
        "2 uanitsut",
        "2 fed hvidløg"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30",
        "ingredients": [
          "600 g nersussuup neqaa",
          "2 uanitsut",
          "2 fed hvidløg",
          "1 chili qorsuk",
          "2 ss uulia imaluunniit niter kibbeh",
          "rosmarin",
          "taratsut"
        ],
        "steps": [
          "Neqi angeqqatigiinnik aggoruk qaavalu panersarlugu.",
          "Neqi immikkoortukkaarlugu isumannaatsumik uulluarsimaleqqissaartillugu siaguk.",
          "Uanitsut, hvidløg, chili rosmarinilu siakkit.",
          "Neqi siatsivimmut utertiguk mamassusialu naleqqussarlugu."
        ]
      },
      "variants": [
        "Awaze tibs chilimik mamarsaatitalimmik miseqqaqarpoq. Tibs savaaqqap neqaanik aamma sananeqarsinnaavoq."
      ],
      "serving": [
        "Injera naatitallu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Siatsivik ulikkaavinnaveersaaruk."
      ]
    }
  },
  "kitfo": {
    "summary": "Nersussuup neqaa mikisunngorlugu aserortigaq punnermik mamarsaatitalimmik mitmita-millu akulik.",
    "body": {
      "overview": "Kitfo ileqquusoq uunneqanngitsumik imaluunniit annikitsumik uukkamik sassaalliutigineqarsinnaavoq. Uani neqi uulluarsimaleqqissaartoq atorneqarpoq.",
      "history": "Kitfo pingaartumik Etiopiami Gurage-miut nerisassiornerannut attuumassuteqarpoq.",
      "flavor": "Mamassusilik, punnermik mamaqartoq kimittoq.",
      "technique": "Neqi aserortigaq nutaaq atoruk neqip tamarmi minnerpaamik 71 °C-nngornissaata tungaanut siarlugu.",
      "essentials": [
        "500 g nersussuup neqaa aserortigaq",
        "3 ss niter kibbeh imaluunniit punneq",
        "mitmita mamassuseq naapertorlugu"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 20",
        "ingredients": [
          "500 g nersussuup neqaa aserortigaq",
          "3 ss niter kibbeh imaluunniit punneq",
          "mitmita mamassuseq naapertorlugu",
          "taratsut"
        ],
        "steps": [
          "Punneq mianersortumik aatsiguk.",
          "Mitmita neqilu aserortigaq akuliukkit.",
          "Aalatillugu neqi uulluarsimaleqqissaartillugu siaguk.",
          "Mamassusaa naleqqussaruk kissartillugulu sassaalliutigalugu."
        ]
      },
      "variants": [
        "Leb leb annikitsumik uukkamik sanaavoq. Neqi aserortigaq uunneqanngitsoq imaluunniit naammattumik uunneqarsimanngitsoq napparsimalersitsisinnaavoq."
      ],
      "serving": [
        "Injera, ayib naatitat pilutaat qorsuit ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Mamarsaatissat imaluunniit punneq kissartoq neqimik uunneqanngitsumik isumannaatsunngortitsinerannik naatsorsuutiginnaveersaarit."
      ]
    }
  },
  "zigni": {
    "summary": "Eritreami neqimik igaliaq kimittoq berbere-mik, uanitsunik tomatinillu akulik.",
    "body": {
      "overview": "Neqi sivisuumik miseqqami aappalaartumi kinertumi mamarsaatitalimmi uunneqartarpoq.",
      "history": "Zigni Eritreami igaliatut ilisimaneqarpoq, injera ilagalugu sassaalliutigineqakkajulluni.",
      "flavor": "Mamassuseqarluartoq, kimittoq kinertorlu.",
      "technique": "Uanitsut annikillisillugit qalaartikkit neqi imerpalasorlu akuliutinnginneranni.",
      "essentials": [
        "700 g nersussuup neqaa igassiaq",
        "3 uanitsut",
        "3 fed hvidløg"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunneri 2",
        "ingredients": [
          "700 g nersussuup neqaa igassiaq",
          "3 uanitsut",
          "3 fed hvidløg",
          "2 ss berbere, imaluunniit mamassuseq naapertorlugu",
          "400 g tomatit",
          "300 ml imeq",
          "3 ss uulia"
        ],
        "steps": [
          "Uanitsut mikisunngorlugit aggukkit uuliamut aqilisillugit.",
          "Hvidløg, berbere tomatillu akuliukkit annikillisillugit qalaartillugit.",
          "Neqi imerlu akuliukkit matulerlugu neqi aqilinissaata tungaanut sakkukitsumik qalaartillugu.",
          "Miseqqaq pisariaqartitsineq naapertorlugu annikillisiguk taratsunillu mamassusaa naleqqussarlugu."
        ]
      },
      "variants": [
        "Neqit allat atorlugit aamma sananeqartarpoq."
      ],
      "serving": [
        "Injera ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Imerpalasoq akuliutinnginnerani mamarsaatissat ikuallatsinnaveersaakkit."
      ]
    }
  },
  "tajine": {
    "summary": "Marokkomi igaliaq sakkukitsumik sivisuumik uutaq, igamut portusuumik qeqqata tungaanut matulimmut atsiunneqarsimasoq.",
    "body": {
      "overview": "Neqi imaluunniit naatitat mamarsaatissanik akullugit matoqqasumi uunneqartarput. Uani kukkukuup neqaa, olivenit citronilu tarajuligaq atorneqarput.",
      "history": "Tajine Marokkomi nerisassiornermi ileqquuvoq pingaarutilik sumiiffinnilu assigiinngitsunik sanariaaseqarluni.",
      "flavor": "Mamarsaatilik, tarajortoq seernartorlu mamassusilillu.",
      "technique": "Igaq matulluarsinnaasoq atoruk akussallu sakkukitsumik qalaartillugit.",
      "essentials": [
        "800 g kukkukuup siffii",
        "2 uanitsut",
        "3 fed hvidløg"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 75",
        "ingredients": [
          "800 g kukkukuup siffii",
          "2 uanitsut",
          "3 fed hvidløg",
          "1 tsk ingefær",
          "1 tsk gurkemeje",
          "100 g olivenit",
          "½ citroni tarajuligaq",
          "200 ml imeq",
          "olivenuulia"
        ],
        "steps": [
          "Uanitsut hvidløgilu uuliamut siakkit.",
          "Mamarsaatissat, kukkukuup neqaa imerlu akuliukkit.",
          "Matulerlugu kukkukuup neqaa uulluarsimaleqqissaartillugu aqilinissaata tungaanut sakkukitsumik qalaartiguk.",
          "Olivenit citronilu tarajuligaq naggataatungaani akuliukkit."
        ]
      },
      "variants": [
        "Savaaqqap neqaanik sveskenik akulik aamma naatitanik tajine allat sanariaasiupput."
      ],
      "serving": [
        "Iffiaq ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Sakkortuumik qalaartitsinaveersaarit pisariaqanngitsumillu imermik annertuallaamik atuinaveersaarlutit."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
