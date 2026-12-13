import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Kalaallisut working drafts with provisional loanwords.
// Native linguistic and culinary review required before any display or runtime activation.
export const greenlandicArticleReview10 = {
  "pastilla": {
    "summary": "Marokkomi pai seqummarissoq qaleriiaanik naqittakkamik sanaaq, amerlanertigut kukkukuup neqaanik mandlerinillu mamarsaatitalinnik imalik.",
    "body": {
      "overview": "Naqittakkap saattortai saattut isugutattumik imaqarput. Neqitalinni tarajortoq tungusunnittorlu akulerunneqakkajupput.",
      "history": "Pastilla Marokkomi nalliuttorsiornermi ilisimaneqarpoq, ilaatigut tuaviup, kukkukuup neqaanik imarmiunillu sananeqartarluni.",
      "flavor": "Seqummarissoq, mamarsaatilik tungusunnittoq tarajortorlu.",
      "technique": "Imai kinernissaasa tungaanut qalaartikkit nillortillugillu naqittakkamut ikinnginneranni.",
      "essentials": [
        "250 g filodej",
        "500 g kukkukuup siffiata neqaa saaneqanngitsoq",
        "2 uanitsut"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 90",
        "ingredients": [
          "250 g filodej",
          "500 g kukkukuup siffiata neqaa saaneqanngitsoq",
          "2 uanitsut",
          "3 manniit",
          "100 g mandler",
          "kanel",
          "ingefær",
          "persille",
          "punneq",
          "flormelis mamassuseq naapertorlugu"
        ],
        "steps": [
          "Uanitsut mamarsaatissallu siakkit kukkukuup neqaa imerlu annikitsoq akuliullugit, neqi uulluarsimaleqqissaartillugu sakkukitsumik qalaartillugit.",
          "Neqi mikisunut avissaartiguk miseqqarlu kinersarlugu. Manniit akuliukkit aalajangersimalernissaasa tungaanut aalatillugit.",
          "Imai nillortikkit mandlerillu siatsivimmi panertumi siarlugit aggorlugillu.",
          "Filodej-ip saattortai punnermik tanitat formimut ilikkit, neqimik, manninnik mandlerinillu immerlugit peqillugillu.",
          "190 °C-mi kajortinnissaata tamaallu kissarluinnalernissaata tungaanut iffioruk."
        ]
      },
      "variants": [
        "Imarmiunik pastilla amerlanertigut tungusunnippallaanngitsumik imaqarpoq."
      ],
      "serving": [
        "Oqortumik kissartillugu, piumagaannilu flormelis kanelilu annikitsut qaavanut ilillugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Naqittagaq miseqqamik kissartumik imerpalavallaartumillu immernaveersaaruk."
      ]
    }
  },
  "merguez": {
    "summary": "Afrikap avannaani pølse mamarsaatilik, nalinginnaasumik savaaqqap imaluunniit nersussuup neqaanik sanaaq.",
    "body": {
      "overview": "Pølse ilaatigut chilimik, paprikamik spidskommen-imillu akullugu grillinneqartarpoq imaluunniit siatsivimmi siarneqarluni.",
      "history": "Merguez Afrikap avannaani nerisassiornermi ileqquuvoq shakshuka-mullu nerisassianullu allanut atorneqartarluni.",
      "flavor": "Kimittoq mamarsaatilik siatamillu mamaqartoq.",
      "technique": "Pølsit nutaat akunnattumik kissassusilimmi uulluarsimaleqqissaartillugit siakkit.",
      "essentials": [
        "500 g merguezpølsit nutaat",
        "1 uanitsoq",
        "2 paprika"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30",
        "ingredients": [
          "500 g merguezpølsit nutaat",
          "1 uanitsoq",
          "2 paprika",
          "1 ss olivenuulia",
          "citroni",
          "iffiaq"
        ],
        "steps": [
          "Uanitsoq paprikallu takisuunngorlugit saattunngorlugillu aggukkit.",
          "Naatitat uuliamut aqilinissaasa tungaanut siakkit.",
          "Pølsit grillikkit imaluunniit siatsivimmi uulluarsimaleqqissaartillugit siakkit, savaaqqap imaluunniit nersussuup neqaa aserortigaq minnerpaamik 71 °C-nngorlugu.",
          "Naatitat, citroni iffiallu ilagalugit sassaalliutigiuk."
        ]
      },
      "variants": [
        "Merguez couscous-imut illulerutitut imaluunniit igalianut akussatut atorneqarsinnaavoq."
      ],
      "serving": [
        "Harissa mamassuseq naapertorlugu ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Pølsit assut kissartumi siatinaveersaakkit ilui uunnginneranni qaavi ikuallatsinnagit."
      ]
    }
  },
  "feijoada": {
    "summary": "Brasiliami igaliaq bønnenik qernertunik puulukillu neqaanik assigiinngitsunik akulik.",
    "body": {
      "overview": "Bønnet neqimut mamarsaatissanullu akullugit uunneqartarput qajunngorlugit kinertumik taartumillu.",
      "history": "Feijoada Brasiliami ataatsimoorluni nerinermi ilisimaneqarpoq. Sumit aallaaveqarnera eqqoqqissaarlugu oqallisigineqarpoq.",
      "flavor": "Mamassusilik, tarajortoq, nunap mamassusiattut ittumik amerlanertigullu pujoqqamik mamaqartoq.",
      "technique": "Bønnet panertut imermut kinikkit aqilluinnarnissaasalu tungaanut uullugit, naggataatungaani taratsunik mamassusaa naleqqussarlugu.",
      "essentials": [
        "350 g bønnet qernertut panertut",
        "400 g puulukip qungasiata neqaa",
        "150 g pølse pujuugaq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunneri 2–3 + imermut kinitsineq",
        "ingredients": [
          "350 g bønnet qernertut panertut",
          "400 g puulukip qungasiata neqaa",
          "150 g pølse pujuugaq",
          "100 g bacon",
          "1 uanitsoq",
          "3 fed hvidløg",
          "2 laurbærblade",
          "imeq"
        ],
        "steps": [
          "Bønnet unnuaq naallugu nillataartitsivimmi imermut kinikkit, imeq kuiguk bønnet errortorlugit.",
          "Neqi, bacon uanitsorlu igami annikitsumik kajortillugit siakkit.",
          "Bønnet, hvidløg, laurbærblade imerlu akuliukkit qallerlugit. Minnerpaamik minutsit 10 sakkortuumik qalaartikkit, kissassusia appartillugu bønnet neqillu aqilinissaasa tungaanut sakkukitsumik qalaartillugit.",
          "Pølse naggataatungaani akuliuguk tamaat kissarluinnalernissaata tungaanut uullugu mamassusialu naleqqussarlugu."
        ]
      },
      "variants": [
        "Neqit assigiinngitsut neqillu tarajulikkat atorneqartarput. Uani sanariaaseq angerlarsimaffimmut pisariillisaataavoq."
      ],
      "serving": [
        "Riisit, farofa, grønkål saattunngorlugu aggugaq appelsiinilu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Neqi tarajoreerpat igaliaq siusissukkut tarajorpallaarsertinnaveersaaruk."
      ]
    }
  },
  "moqueca": {
    "summary": "Brasiliami aalisakkanik nerisassiaq tomatinik, uanitsunik korianderimillu akulik, sumiiffinnilu assigiinngitsunik sanariaasilik.",
    "body": {
      "overview": "Aalisagaq naatitanik akullugu mianersortumik uunneqartarpoq. Uani moqueca baiana kokosip immuanik dendê-millu akulik tunngavigineqarpoq.",
      "history": "Bahia Espírito Santo-lu immikkut moqueca-liornermik ileqqoqarput paarlaanneqassanngitsunik.",
      "flavor": "Aalisagaq isugutattoq, tomatip mamassusia Bahia-milu sanani kokosip mamassusia.",
      "technique": "Naatitat siumut piareersakkit aalisagaq akuliutinnginnerani, sakkortuumillu aalatinaveersaaruk.",
      "essentials": [
        "600 g aalisagaq qaqortoq nerpia sukangasoq",
        "1 lime",
        "2 tomatit"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 40",
        "ingredients": [
          "600 g aalisagaq qaqortoq nerpia sukangasoq",
          "1 lime",
          "2 tomatit",
          "1 uanitsoq",
          "1 paprika",
          "200 ml kokosip immua",
          "1–2 ss dendê (palmeuulia aappalaartoq)",
          "koriander",
          "taratsut"
        ],
        "steps": [
          "Aalisagaq angisuunik aggoruk lime-mik taratsunillu annikitsunik akuliullugu.",
          "Uanitsoq, paprika tomatillu igamut qaleriiaarlugit ikikkit.",
          "Kokosip immua dendê-lu akuliukkit naatitat aqilinissaannut uullugit.",
          "Aalisagaq igamut iliguk matulerlugu uulluarsimaleqqissaartillugu sakkukitsumik qalaartillugu. Koriander qaavanut iliguk."
        ]
      },
      "variants": [
        "Moqueca capixaba dendê-mik kokosillu immuanik akoqanngilaq. Urucum olivenuulialu allaanerusumik mamassuseqartitsipput."
      ],
      "serving": [
        "Riisit piumagaannilu pirão ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Igami sakkortuumik aalatinaveersaaruk aalisagaq seqummarlunilu nungoqqunagu."
      ]
    }
  },
  "coxinha": {
    "summary": "Brasiliami kroket kuseriassatut ilusilik kukkukuup neqaanik avissaartitamik imalik.",
    "body": {
      "overview": "Qajuusanik naqittagaq uutaq kukkukuup neqaanut mamarsaatitalimmut poortuutigineqartarpoq, qallerneqarluni uuliamullu qalaartillugu siarneqarluni.",
      "history": "Coxinha Brasiliami salgadinho-tut iffiorfinni, tamulugassanik neriniartarfinni nalliuttorsiornernilu ilisimaneqarpoq.",
      "flavor": "Qaava seqummarissoq, naqittagaa aqitsoq kukkukuullu neqaa isugutattoq.",
      "technique": "Naqittagaq imassaalu nillortikkit ilusiilersulinnginneranni sinaavilu matulluarlugit.",
      "essentials": [
        "300 g kukkukuup neqaa uutaq avissaartitaq",
        "1 uanitsoq",
        "2 fed hvidløg"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Miss. 12 coxinhat mikisut",
        "time": "Miss. minutsit 75",
        "ingredients": [
          "300 g kukkukuup neqaa uutaq avissaartitaq",
          "1 uanitsoq",
          "2 fed hvidløg",
          "300 ml kukkukuup qajua",
          "200 g qajuusat",
          "25 g punneq",
          "1 mannik",
          "iffiaq aserortigaq",
          "uulia frituremut atugassaq"
        ],
        "steps": [
          "Uanitsoq hvidløgilu siakkit kukkukuup neqaa akuliullugu mamassusialu naleqqussarlugu. Nillortiguk.",
          "Qajoq punnerlu qalaartikkit qajuusat akuliullugit naqittagaq igamut nipputaarunnaarnissaata tungaanut aalaterlugu. Tiguneqarsinnaalernissaata tungaanut nillortiguk.",
          "Naqittakkamik skålit mikisut sanakkit, immerlugit kuseriassatut ilusilersorlugit matullugit.",
          "Mannimmut aalatitamut iffiamullu aserortikkamut misutsikkit, 170 °C missaani uuliamut qalaartillugit kajortinnissaasa tamaallu kissarluinnalernissaasa tungaanut siarlugit."
        ]
      },
      "variants": [
        "Coxinha immussuarmik aqitsumik imalik nuannarineqarluarpoq."
      ],
      "serving": [
        "Kissartillugu nerisassiatut mikisutut sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Imai imerpallaartut naqittakkamilu putut pinaveersaakkit."
      ]
    }
  },
  "acaraje": {
    "summary": "Afrobrasiliami bønninik qernertumik isillit, uanitsunik taratsunillu sanaat uuliamut qalaartillugit siatat.",
    "body": {
      "overview": "Bønnet aserortikkat pullassimasut dendê-mut siarneqartarput amerlanertigut vatapá, raajat panertut chili-lu ilagalugit sassaalliutigineqarlutik.",
      "history": "Acarajé Afrikap kitaani aallaaveqarpoq afrobrasiliamiut kulturiannut upperisarsiornikkullu ileqquinut qanimut attuumassuteqarluni. Baianas do acarajé-p suleriaasiat Brasiliap kulturikkut kingornussatut akuerineqarpoq.",
      "flavor": "Seqummarissoq qaqqortarissatut mamaqartoq mamarsaatilillu.",
      "technique": "Bønnet qalipaajakkit akussallu pullassimalernissaasa tungaanut aalaterlugit siatinnagit.",
      "essentials": [
        "300 g bønnet qernertumik isillit panertut",
        "1 uanitsoq mikisoq",
        "taratsut"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Miss. 8 kaagit mikisut",
        "time": "Miss. minutsit 60 + imermut kinitsineq",
        "ingredients": [
          "300 g bønnet qernertumik isillit panertut",
          "1 uanitsoq mikisoq",
          "taratsut",
          "dendê (palmeuulia aappalaartoq) frituremut",
          "vatapá imaluunniit raajanik imassat piumasaq naapertorlugu"
        ],
        "steps": [
          "Bønnet nillataartitsivimmi imermut kinikkit, qalipaat rub-erlugit peerukkit errortorlugillu.",
          "Bønnet imia kuutsitaq uanitsumik imermillu sapinngisamik annikitsumik akullugit aserortikkit.",
          "Akussat pullassimalernissaasa tungaanut aalaterukkit taratsunillu mamassusaat naleqqussarlugit.",
          "Alussaat atorlugu ilusiilersukkit immikkoortukkaarlugillu 170 °C missaani uuliamut qalaartillugit kajortinnissaasa uulluarsimaleqqissaarnissaasalu tungaanut siarlugit.",
          "Aggorlugit vatapá-mik imaluunniit raajanik imassanik piareeriikkanik immikkit."
        ]
      },
      "variants": [
        "Abará assingusumik nerisassiaavoq pilutani aalamik uutaq uuliamut siataanngitsoq."
      ],
      "serving": [
        "Siariikkat kissartut imaat chilimillu miseqqaq ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Imermik annertuallaamik akuliunnaveersaarit akussat imerpallaannginniassammata."
      ]
    }
  },
  "bacalhau-a-bras": {
    "summary": "Portugalimi saarullimmik panertumik tarajulikkamik nerisassiaq naatsianik saattunngorlugit aggukkanik, uanitsunik manninnillu akulik.",
    "body": {
      "overview": "Aalisagaq imermut kinisitaq avissaartinneqartarpoq uanitsunut siatanut, naatsianut seqummarissunut manninnullu akoorneqarluni.",
      "history": "Nerisassiaq pingaartumik Lissabonimut Portugalimilu klipfisk-imik nerisassiornermut attuumassuteqarpoq.",
      "flavor": "Tarajortoq, mamassusilik kinertorlu uanitsup tungusunninneranik akulik.",
      "technique": "Klipfisk imermut kinisitaareersoq atoruk manniillu mianersortumik aalajangersimalertillugit.",
      "essentials": [
        "400 g klipfisk imermut kinisitaareersoq",
        "300 g naatsiiat",
        "1 uanitsoq angisooq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 45 aalisagaq imermut kinisitaareersoq atorlugu",
        "ingredients": [
          "400 g klipfisk imermut kinisitaareersoq",
          "300 g naatsiiat",
          "1 uanitsoq angisooq",
          "2 fed hvidløg",
          "5 manniit",
          "olivenuulia",
          "olivenit qernertut",
          "persille"
        ],
        "steps": [
          "Aalisagaq uulluarsimaleqqissaartillugu uuguk saanii amialu peerukkit, nerpialu avissaartillugu.",
          "Naatsiat saattunik takisuunik aggukkit seqummarissunngorlugillu siarlugit.",
          "Uanitsoq hvidløgilu uuliamut siakkit aalisagaq naatsiallu akuliullugit.",
          "Manniit aalatitat akuliukkit sakkukitsumillu kissartumi aalajangersimalernissaasa tungaanut aalatillugit.",
          "Persille olivenillu qaavanut ilikkit."
        ]
      },
      "variants": [
        "Batata palha piareeriigaq piffissamik sipaarniarluni atorneqarsinnaavoq."
      ],
      "serving": [
        "Ingerlaannaq salaati qorsuk ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Klipfisk suli tarajorpallaartoq atornaveersaaruk."
      ]
    }
  },
  "francesinha": {
    "summary": "Portugalimi sandwich kissartoq neqimik, immussuarmik aatsitamik miseqqamillu kinertumik akulik.",
    "body": {
      "overview": "Iffiaq neqimik siatamik, skinkemik pølse-millu immerneqartarpoq immussuarmik qalligaalluni miseqqamillu kissartumik sassaalliutigineqarluni.",
      "history": "Francesinha pingaartumik Portomut illoqarfiullu café-nut neriniartarfiinullu attuumassuteqarpoq.",
      "flavor": "Kimittulaartoq, tarajortoq mamassusilillu.",
      "technique": "Neqi miseqqarlu immikkut piareersakkit sandwich qaavatigut kajortinnginnerani.",
      "essentials": [
        "8 skiver iffiaq issusuut",
        "4 nersussuup neqaanik bøfit saattut",
        "150 g skinke uutaq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 50",
        "ingredients": [
          "8 skiver iffiaq issusuut",
          "4 nersussuup neqaanik bøfit saattut",
          "150 g skinke uutaq",
          "200 g pølse nutaaq",
          "200 g immussuaq saattunngorlugu aggugaq",
          "300 ml qajoq",
          "200 ml immiaaraq imaluunniit immiaaraq alkoholitaqanngitsoq",
          "150 g tomatpuré/passata",
          "chili mamassuseq naapertorlugu"
        ],
        "steps": [
          "Qajoq, immiaaraq tomatilu kinertumik miseqqanngorlugit qalaartikkit chilimillu mamassusaa naleqqussarlugu.",
          "Bøfit pølse-lu siakkit piareernissaasa tungaanut, pølse uulluarsimaleqqissaartillugu.",
          "Neqi skinkelu iffiat akornanni ilikkit immussuarmillu qallillugit.",
          "220 °C-mi immussuup aatsinnissaata tungaanut uuguk miseqqarlu kissartoq qaavanut kuillugu."
        ]
      },
      "variants": [
        "Francesinha especial amerlanertigut mannimik siatamik pommes frites-inillu ilaneqartarpoq."
      ],
      "serving": [
        "Kissartillugu savik ajassaallu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Miseqqaq imerpallaalinnginniassammat iffiaq seqummarluni nungunngitsoq isumagiuk."
      ]
    }
  },
  "arroz-de-marisco": {
    "summary": "Portugalimi riisit isugutattut uillunik raajanillu, tomatinik imarmiullu qajuannik akullit.",
    "body": {
      "overview": "Riisit qajumi mamarsaatitalimmi annertuumi uunneqartarput. Imarmiut uutsinerup sivisussusia naapertorlugu ilanngunneqartarput.",
      "history": "Arroz de marisco Portugalip sineriaani nerisassiornermut ileqqunut ilaavoq.",
      "flavor": "Mamassusilik, imarmiunik nutaamillu mamaqartoq korianderilik.",
      "technique": "Riisit isugutattuutikkit raajat imarmiullu allat naggataatungaani ilanngullugit.",
      "essentials": [
        "300 g riisit ammalortunik karrillit",
        "250 g raajat uunneqanngitsut qalipaajakkat",
        "300 g blåmuslingit"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 45",
        "ingredients": [
          "300 g riisit ammalortunik karrillit",
          "250 g raajat uunneqanngitsut qalipaajakkat",
          "300 g blåmuslingit",
          "200 g blæksprutte aggugaq",
          "400 g tomatit",
          "1 uanitsoq",
          "2 fed hvidløg",
          "1 l imarmiut qajuat",
          "koriander",
          "olivenuulia"
        ],
        "steps": [
          "Uanitsoq hvidløgilu uuliamut siakkit tomatillu akuliullugit.",
          "Qajoq, riisit blæksprutte-lu akuliukkit riisit aqilingajannissaasa tungaanut sakkukitsumik qalaartillugit.",
          "Blåmuslingit salikkat raajallu akuliukkit imarmiut uulluarsimaleqqissaarnissaasa tungaanut uullugit. Uillut ammanngitsut igikkit.",
          "Qajumik kissartumik akuliullugu isugutattussusia naleqqussaruk koriander-ilu qaavanut ilillugu."
        ]
      },
      "variants": [
        "Imarmiut assigiinngitsut pissarsiarineqarsinnaasut atorneqartarput."
      ],
      "serving": [
        "Ingerlaannaq puuguttani itisuuni sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Imerpalasoq tamaat nungunnissaata tungaanut riisit uunnaveersaakkit."
      ]
    }
  },
  "bifana": {
    "summary": "Portugalimi sandwich puulukip neqaanik saattunngorlugu aggukkamik mamarsaatitalimmik imalik.",
    "body": {
      "overview": "Neqi amerlanertigut hvidløg-imik viinnimillu marinadelersorneqartarpoq siatinnagu imaluunniit miseqqami uutsinnagu.",
      "history": "Bifana Portugalimi café-ni aqqusinernilu nerisassiatut nalinginnaavoq, ilaatigut Porto-mi Vendas Novas-imilu assigiinngitsunik sanariaaseqarluni.",
      "flavor": "Isugutattoq, tarajortoq mamarsaatilillu.",
      "technique": "Neqi saattunngorlugu aggoruk pisariaqanngitsumillu sivisuumik siatinaveersaarlugu.",
      "essentials": [
        "500 g puulukip filet-ia imaluunniit kam-ia saattunngorlugu aggugaq",
        "3 fed hvidløg",
        "100 ml hvidvin imaluunniit hvidvin alkoholitaqanngitsoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30 + marinadelersuineq",
        "ingredients": [
          "500 g puulukip filet-ia imaluunniit kam-ia saattunngorlugu aggugaq",
          "3 fed hvidløg",
          "100 ml hvidvin imaluunniit hvidvin alkoholitaqanngitsoq",
          "1 tsk paprikap pulveria",
          "1 laurbærblad",
          "uulia",
          "4 rundstykker",
          "sennep mamassuseq naapertorlugu"
        ],
        "steps": [
          "Puulukip neqaa viinnimik, hvidløg-imik, paprikamik laurbærblad-imillu akullugu nillataartitsivimmi marinadelersoruk.",
          "Neqi immikkoortukkaarlugu siaguk. Neqit ilivitsut qeqqi minnerpaamik 63 °C-nngortikkit minnerpaamillu minutsit pingasut uninngatillugit.",
          "Marinade miseqqatut atorneqassappat immikkut igami qalaatikkukku uulluarsimaleqqissaaruk.",
          "Neqi rundstykkerinut kissartunut agguaruk sassaalliutigalugulu."
        ]
      },
      "variants": [
        "Portomi sanariaatsimi neqi mamarsaatitalimmik miseqqalerlugu sassaalliutigineqakkajuppoq."
      ],
      "serving": [
        "Sennep imaluunniit chilimillu miseqqaq annikitsoq ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Marinade neqimut uunneqanngitsumut attuussimasoq qalaartinnagu sassaalliutiginaveersaaruk."
      ]
    }
  },
  "bigos": {
    "summary": "Polenimi igaliaq sivisuumik uutaq surkålimik, kål-imik nutaamik neqimillu akulik.",
    "body": {
      "overview": "Kål neqilu svampinik mamarsaatissanillu akullugit kinertumik igalianngortillugit uunneqartarput.",
      "history": "Bigos Polenimi nerisassiornermi oqaluttuarisaanikkut sivisuumik ileqquuvoq, pingaartumik ukiukkut nalliuttorsiornernilu nerineqartarluni.",
      "flavor": "Seernartoq mamassusilik amerlanertigullu pujoqqamik mamaqartoq.",
      "technique": "Igaq sivisuumik sakkukitsumik qalaartiguk.",
      "essentials": [
        "500 g surkål",
        "400 g hodekål",
        "400 g puulukip qungasiata neqaa"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunneri 3",
        "ingredients": [
          "500 g surkål",
          "400 g hodekål",
          "400 g puulukip qungasiata neqaa",
          "200 g pølse pujuugaq",
          "1 uanitsoq",
          "20 g svampit panertut",
          "2 laurbærblade",
          "qasilitsut",
          "imeq imaluunniit qajoq"
        ],
        "steps": [
          "Svampit imermut kissartumut kinikkit.",
          "Neqi uanitsorlu kajortillugit siakkit.",
          "Kål aggugaq, surkål, svampit, mamarsaatissat qajorlu annikitsoq akuliukkit.",
          "Matulerlugu neqip kålillu aqilinissaasa tungaanut sakkukitsumik qalaartiguk. Pølse naggataatungaani akuliuguk tamaallu kissatseqqissaarlugu."
        ]
      },
      "variants": [
        "Ilaatigut sveskit panertut neqillu assigiinngitsut atorneqartarput."
      ],
      "serving": [
        "Iffiaq karrinik ilivitsunik sanaaq ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Surkål pølse-lu mamassusaat misileqqaartinnagit taratsunik annertuallaamik akuliunnaveersaarit."
      ]
    }
  },
  "zurek": {
    "summary": "Polenimi suppaliaq seernartoq qajuusanik fermenterikkanik, amerlanertigut rug-imik sanaanik tunngavilik.",
    "body": {
      "overview": "Qajoq zakwas-imik mamarsarneqartarpoq amerlanertigut pølse manniillu ilagalugit sassaalliutigineqarluni.",
      "history": "Żur żurek-ilu Polenimi ileqquupput, aamma poorskimi. Taaguutit qajuusallu suussusii sumiiffinni assigiinngillat.",
      "flavor": "Seernartoq, mamassusilik merianimillu mamarsaatilik.",
      "technique": "Zakwas piareeriigaq naleqquttoq atoruk mamassusialu annikitsukkuutaarlugu naleqqussarlugu.",
      "essentials": [
        "1 l qajoq",
        "300 ml rugzakwas suppamut piareeriigaq",
        "300 g pølse qaqortoq nutaaq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 45",
        "ingredients": [
          "1 l qajoq",
          "300 ml rugzakwas suppamut piareeriigaq",
          "300 g pølse qaqortoq nutaaq",
          "300 g naatsiiat",
          "2 fed hvidløg",
          "merian",
          "4 manniit manngertunngorlugit uutat",
          "rømme mamassuseq naapertorlugu"
        ],
        "steps": [
          "Naatsiat qajumi aqilinissaasa tungaanut uukkit.",
          "Pølse uulluarsimaleqqissaartillugu uuguk saattunngorlugulu aggorlugu.",
          "Zakwas annikitsukkuutaarlugu akuliuguk suppalu sakkukitsumik qalaartillugu.",
          "Hvidløg, merian piumagaannilu rømme atorlugit mamassusaa naleqqussaruk manniillu pølse-lu ilagalugit sassaalliutigalugu."
        ]
      },
      "variants": [
        "Neqimik pujuukkamik akullit neqitaqanngitsullu nassaassaapput. Barszcz qaqortoq suppaliamut tassunga assinguvoq."
      ],
      "serving": [
        "Iffiaq ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Zakwas tamaat akuliunnaveersaaruk seernassusia misileqqaartinnagu."
      ]
    }
  },
  "golabki": {
    "summary": "Polenimi kålip pilutai imusat neqimik riisinillu imallit.",
    "body": {
      "overview": "Kålip pilutai aqitsut imaanut peqinneqartarput qajumi imaluunniit miseqqami matoqqasumi uunneqarlutik.",
      "history": "Gołąbki Polenimi kålip pilutaanik immeruinermik ileqquuvoq Europap nunaani arlalinni assingusunik sanariaaseqartoq.",
      "flavor": "Kålip tungusunninnera sakkukitsoq, neqip mamassusia tomatinillu miseqqaq seernartoq.",
      "technique": "Pilutat aqilisikkit qeqqisa issunersaat saannerulersillugu imulinnginneranni.",
      "essentials": [
        "1 hodekål",
        "500 g neqi aserortigaq",
        "150 g riisit uutat"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 90",
        "ingredients": [
          "1 hodekål",
          "500 g neqi aserortigaq",
          "150 g riisit uutat",
          "1 uanitsoq",
          "400 g passata",
          "200 ml qajoq",
          "taratsut qasilitsullu"
        ],
        "steps": [
          "Kålip pilutai sivikitsumik uukkit peqinneqarsinnaalernissaasa tungaanut.",
          "Neqi aserortigaq, riisit uutat, uanitsoq mikisunngorlugu aggugaq mamarsaatissallu akulerutikkit.",
          "Imai pilutanut agguakkit sinaavi ilummut peqillugit imullugillu.",
          "Imusat matuneqarfiat ammut sammitillugit igamut ikikkit, qajoq passata-lu akuliullugit matulerlugillu, imaat uulluarsimaleqqissaarnissaasa tungaanut uullugit (nersussuup imaluunniit puulukip neqaa aserortigaq minnerpaamik 71 °C)."
        ]
      },
      "variants": [
        "Boghvede-mik imaluunniit svampinik imallit aamma sananeqartarput."
      ],
      "serving": [
        "Tomatinik imaluunniit svampinik miseqqaq ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Kålip pilutai manngertut pinngitsaalillugit imaanut peqinnaveersaakkit alittunnginniassammata."
      ]
    }
  },
  "borsjtsj": {
    "summary": "Rødbede-nik suppaliaq qajulik, naatitalik amerlanertigullu neqitalik.",
    "body": {
      "overview": "Rødbeder suppamut qalipaammik mamassusermillu immikkut ittumik pilersitsipput. Uani naatsiat, kål bønnetilu akuliunneqarput.",
      "history": "Ukrainemi borsjtsj-imut atatillugu kulturi UNESCO-p tigussaanngitsumik kulturikkut kingornussat piaartumik illersorneqarnissamik pisariaqartitsisut allattorsimaffiannut 2022-mi ilanngunneqarpoq. Suppat assingusut nunani arlalinni nassaassaapput.",
      "flavor": "Tungusunnilaarpoq, seernarluni nunap mamassusiattut mamaqarluni.",
      "technique": "Seernassusia annikitsukkuutaarlugu naleqqussaruk naatitat ilusaat ilaannakortumik attatiinnarlugit.",
      "essentials": [
        "400 g rødbeder",
        "300 g naatsiiat",
        "200 g kål"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 60",
        "ingredients": [
          "400 g rødbeder",
          "300 g naatsiiat",
          "200 g kål",
          "1 gulerod",
          "1 uanitsoq",
          "200 g bønnet uutat",
          "1,2 l naatitat qajuat",
          "2 ss tomatpuré",
          "eddike mamassuseq naapertorlugu",
          "dild"
        ],
        "steps": [
          "Uanitsoq, gulerod rødbederilu aserortikkat uuliamut annikitsumut tomatpuré-mik akullugit siakkit.",
          "Qajoq naatsiallu akuliukkit aqilingajannissaasa tungaanut uullugit.",
          "Kål, rødbeder akussat bønnetilu akuliukkit naatitat aqilinissaasa tungaanut sakkukitsumik qalaartillugit.",
          "Eddike, taratsut dildilu atorlugit mamassusaa naleqqussaruk."
        ]
      },
      "variants": [
        "Neqip qajuanik, puulukip neqaanik akullit imaluunniit uumasuneersunik akoqanngitsut sananeqartarput."
      ],
      "serving": [
        "Rømme iffiallu imaluunniit hvidløgilik boller ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Eddike annertuallaamik akuliunnaveersaaruk mamassusaa misileqqaarlugu."
      ]
    }
  },
  "khinkali": {
    "summary": "Georgiami naqittakkamik puussiat angisuut uutat isugutattumik imallit qajumillu ilullit.",
    "body": {
      "overview": "Qajuusanik naqittagaq sukangasoq neqimik imaanut imerpalasumik akulimmut peqittaartillugu matuneqartarpoq.",
      "history": "Khinkali Georgiap qaqqalittortaani ileqquuvoq sumiiffinnilu assigiinngitsunik sanariaaseqarluni.",
      "flavor": "Isugutattoq, qasilitsunik mamaqartoq mamassusilillu.",
      "technique": "Naqittagaq matulluakkit neqimillu imaat nillataartillugit ilusiilersuinermi.",
      "essentials": [
        "400 g qajuusat",
        "200 ml imeq",
        "1 tsk taratsut"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 90",
        "ingredients": [
          "400 g qajuusat",
          "200 ml imeq",
          "1 tsk taratsut",
          "400 g neqi aserortigaq",
          "1 uanitsoq",
          "100 ml qajoq nillertoq",
          "qasilitsut",
          "koriander mamassuseq naapertorlugu"
        ],
        "steps": [
          "Qajuusat, imeq taratsullu naqillugit sukangasumik naqittagaliarikkit qasuersertillugulu.",
          "Neqi aserortigaq, uanitsoq mikisunngorlugu aggugaq mamarsaatissallu akuliukkit qajorlu nillertoq annikitsukkuutaarlugu ilanngullugu.",
          "Naqittagaq siaaruk ammalortunik angisuunik aggoruk, immerlugit sinaavilu peqittarlugit katersorlugit matullugit.",
          "Immikkoortukkaarlugit imermi tarajulimmi naqittagaq neqimillu imaat uulluarsimaleqqissaarnissaasa tungaanut uukkit (nersussuup imaluunniit puulukip neqaa aserortigaq minnerpaamik 71 °C)."
        ]
      },
      "variants": [
        "Qaqqalittortani illoqarfinnilu sanariaatsit naasunik neqillu suussusiinik assigiinngitsunik atuiffiusinnaapput. Svampinillu imallit nassaassaapput."
      ],
      "serving": [
        "Qasilitsut qernertut ilagalugit sassaalliutigiuk. Siullerpaamik nerilinnginnermi qajoq nillorseeqqaartiguk."
      ],
      "commonMistakes": [
        "Naqittakkami putut imaanilu imerpalasoq annertuallaartoq pinaveersaakkit."
      ]
    }
  },
  "chakhokhbili": {
    "summary": "Georgiami kukkukuup neqaanik igaliaq tomatinik, uanitsunik naasunillu nutaanik akulik.",
    "body": {
      "overview": "Kukkukuup neqaa kajortillugu siarneqartarpoq tomatinik miseqqami uunneqarluni naggataatungaanilu naasunik akuliussiffigineqarluni.",
      "history": "Chakhokhbili Georgiami igalianik nerisassiornermi ileqqunut ilaavoq.",
      "flavor": "Tomatip mamassusia, kukkukuup neqaa isugutattoq naasullu nutaat.",
      "technique": "Kukkukuup neqaa kajortillugu siaguk miseqqami uullugu piareersalinnginnerani.",
      "essentials": [
        "800 g kukkukuup siffii",
        "3 uanitsut",
        "600 g tomatit"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 60",
        "ingredients": [
          "800 g kukkukuup siffii",
          "3 uanitsut",
          "600 g tomatit",
          "3 fed hvidløg",
          "koriander nutaaq",
          "basilikum",
          "chili mamassuseq naapertorlugu",
          "uulia"
        ],
        "steps": [
          "Kukkukuup neqaa igami kajortillugu siaguk.",
          "Uanitsut aqilinissaasa tungaanut siakkit tomat aggugaq, hvidløg chili-lu akuliullugit.",
          "Kukkukuup neqaa igamut utertiguk matulerlugu uulluarsimaleqqissaartillugu aqilinissaata tungaanut sakkukitsumik qalaartillugu.",
          "Pisariaqarpat mataa peeruk miseqqaq annikillisillugu qalaartillugu, naasullu naggataatungaani akuliullugit."
        ]
      },
      "variants": [
        "Chilip annertussusia naasullu atorneqartut assigiinngissinnaapput."
      ],
      "serving": [
        "Iffiaq imaluunniit riisit ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Naasut nutaat pisariaqanngitsumik sivisuumik uunnaveersaakkit."
      ]
    }
  },
  "khorovats": {
    "summary": "Armenia-mi grillikkat, amerlanertigut neqi spyd-imut ikkussaq naatitanillu grillikkanik illulerutilik.",
    "body": {
      "overview": "Neqi assut kissartumi grillinneqartarpoq amerlanertigut iffiaq, uanitsoq naasullu ilagalugit sassaalliutigineqarluni.",
      "history": "Khorovats Armenia-mi grillinermik ileqquuvoq pingaarutilik immikkut nerisassanut nalliuttorsiornernik peqartoq.",
      "flavor": "Siatamik mamaqartoq, isugutattoq mamarsaatilillu.",
      "technique": "Neqi angeqqatigiinnik aggoruk kissassuseq nakkutigalugu piareernissaata tungaanut grillillugu.",
      "essentials": [
        "700 g puulukip qungasiata neqaa aggugaq",
        "2 uanitsut",
        "taratsut qasilitsullu"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 40 + marinadelersuineq",
        "ingredients": [
          "700 g puulukip qungasiata neqaa aggugaq",
          "2 uanitsut",
          "taratsut qasilitsullu",
          "2 paprika",
          "1 aubergine",
          "lavash"
        ],
        "steps": [
          "Neqi uanitsunut aggukkanut mamarsaatissanullu akuliuguk nillataartillugulu marinadelersorlugu.",
          "Neqi spyd-inut ikkuguk akunnattumik imaluunniit sakkortuumik kissartumi grillillugu.",
          "Puulukip neqai ilivitsut qeqqi minnerpaamik 63 °C-nngornersut misissukkit, minnerpaamillu minutsit pingasut uninngatillugit.",
          "Naatitat immikkut grillikkit lavash-ilu ilagalugu sassaalliutigiuk."
        ]
      },
      "variants": [
        "Nersussuup neqaa, savaaqqap neqaa naatitat grillikkallu aamma atorneqartarput."
      ],
      "serving": [
        "Lavash, uanitsoq naasullu nutaat ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Marinade neqimut uunneqanngitsumut attuussimasoq neqimut grillikkamut piareersimasumut atornaveersaaruk."
      ]
    }
  },
  "dolma": {
    "summary": "Viinnip naasuata pilutai imaluunniit naatitat imallit. Uani Armenia-mi sanariaaseq neqimik riisinillu imalik tunngavigineqarpoq.",
    "body": {
      "overview": "Viinnip pilutai mamarsaatitalimmik imaanut peqinneqartarput igamilu sakkukitsumik uunneqarlutik.",
      "history": "Tolma Armenia-mi ileqquusumik nerisassiaavoq. Dolmat assingusut Kaukasusimi, Kangiani Qiterlermi Middelhavillu nunaani nassaassaapput.",
      "flavor": "Naasunik mamaqartoq mamassusilik seernilaartorlu.",
      "technique": "Viinnip pilutai tarajulikkat errortorluakkit riisillu pullatsinneqarnissaat inissaqartillugu imullugit.",
      "essentials": [
        "30 viinnip pilutai igalaaminermiittut",
        "400 g neqi aserortigaq",
        "80 g riisit"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 90",
        "ingredients": [
          "30 viinnip pilutai igalaaminermiittut",
          "400 g neqi aserortigaq",
          "80 g riisit",
          "1 uanitsoq",
          "persille",
          "mynte",
          "400 ml qajoq",
          "citroni"
        ],
        "steps": [
          "Viinnip pilutai errortukkit kanaartaalu manngertut peerlugit.",
          "Neqi aserortigaq riisinut errortukkanut, uanitsumut mikisunngorlugu aggukkamut naasunullu akuliuguk.",
          "Pilutat tamarmik immikkut annikitsumik immikkit, mikisunik imusanngorlugit peqillugit.",
          "Imusat igamut eqillugit inissikkit qajoq akuliullugu matulerlugulu riisit aqilinissaasa neqillu uulluarsimaleqqissaarnissaata tungaanut uullugit (nersussuup imaluunniit puulukip neqaa aserortigaq minnerpaamik 71 °C)."
        ]
      },
      "variants": [
        "Riisinik, bønninik imaluunniit linsetinik naasuinnarnik imallit nassaassaapput, ilaatigut Armenia-mi pasuts tolma."
      ],
      "serving": [
        "Jogurti citronilu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Sukangavillugit imunnaveersaakkit riisit pullanneranni pilutat qupinnginniassammata."
      ]
    }
  },
  "ghormeh-sabzi": {
    "summary": "Persiamiut naasunik igaliaat neqimik, bønninik lime-millu panertumik akulik.",
    "body": {
      "overview": "Naasut mikisunngorlugit aggukkat siarneqartarput neqimut bønninullu akullugit kinertumik igalianngortillugit uunneqarlutik.",
      "history": "Ghormeh sabzi Iranimi khoresh-itut ileqquuvoq, nalinginnaasumik riisit ilagalugit sassaalliutigineqarluni.",
      "flavor": "Naasunik mamaqartoq, seernartoq mamassusilillu.",
      "technique": "Naasut mianersortumik siakkit igarlu neqip aqilinissaata tungaanut sakkukitsumik qalaartillugu.",
      "essentials": [
        "500 g savaaqqap neqaa igassiaq",
        "300 g persille, koriander forårsløg-ilu",
        "1 tsk bukkehornkløver panertoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunneri 2,5",
        "ingredients": [
          "500 g savaaqqap neqaa igassiaq",
          "300 g persille, koriander forårsløg-ilu",
          "1 tsk bukkehornkløver panertoq",
          "250 g kidneybønnet uutat",
          "2 lime panertut",
          "1 uanitsoq",
          "gurkemeje",
          "uulia",
          "imeq"
        ],
        "steps": [
          "Uanitsoq neqilu gurkemejemik akullugit kajortillugit siakkit.",
          "Naasut mikisunngorlugit aggukkit immikkut uuliamut siarlugit.",
          "Naasut, lime panertut putulikkat imerlu neqimut akuliukkit. Neqi aqilinissaata tungaanut sakkukitsumik qalaartiguk.",
          "Bønnet uutat naggataatungaani akuliukkit mamassusialu naleqqussarlugu."
        ]
      },
      "variants": [
        "Savaaqqap neqaa nersussuup neqaanik taarserneqarsinnaavoq naasunillu akussat assigiinngissinnaallutik."
      ],
      "serving": [
        "Basmatiriisit ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Naasut ikuallatsinnaveersaakkit bukkehornkløver-ilu annertuallaamik atornagu."
      ]
    }
  },
  "fesenjan": {
    "summary": "Persiamiut igaliaat valnødderinik aserortikkanik granatæblemelasse-millu akulik.",
    "body": {
      "overview": "Kukkukuup neqaa qaqqortarissanik miseqqami kinertumi taartumi inerititat seernassusiannik akulimmi uunneqartarpoq.",
      "history": "Fesenjan Iranimi khoresh-itut ileqquuvoq, amerlanertigut nalliuttorsiornermi nerisassianut attuumassuteqartoq.",
      "flavor": "Tungusunnittoq seernartorlu, qaqqortarissatut mamaqartoq mamassusilillu.",
      "technique": "Valnødder mikisunngorlugit aserortikkit miseqqarlu akulikitsumik aalatillugu sakkukitsumik qalaartillugu.",
      "essentials": [
        "600 g kukkukuup siffii",
        "200 g valnødder",
        "1 uanitsoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 90",
        "ingredients": [
          "600 g kukkukuup siffii",
          "200 g valnødder",
          "1 uanitsoq",
          "4 ss granatæblemelasse",
          "500 ml imeq",
          "gurkemeje",
          "taratsut",
          "uulia"
        ],
        "steps": [
          "Valnødder mikisunngorlugit aserortikkit.",
          "Uanitsoq kukkukuullu neqaa uuliamut annikitsumut kajortillugit siakkit.",
          "Valnødder, imeq granatæblemelasse-lu akuliukkit kukkukuup neqaa uulluarsimaleqqissaarnissaata miseqqallu kinernissaata tungaanut sakkukitsumik qalaartillugit.",
          "Pisariaqarpat granatæblemelasse-mik imaluunniit sioraasanik annikitsunik mamassusaa naleqqussaruk."
        ]
      },
      "variants": [
        "Qiterliap neqaa imaluunniit neqimik ammalortuliat aamma atorneqartarput. Tungusunninnera seernassusialu assigiinngillat."
      ],
      "serving": [
        "Persiamiut riisiaat ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Assut kissartumi qaqqortarissanik miseqqaq ikuallatsinnaveersaaruk."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
