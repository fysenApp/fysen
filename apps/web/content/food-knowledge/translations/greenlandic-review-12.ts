import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Kalaallisut working drafts with provisional loanwords.
// Native linguistic and culinary review required before any display or runtime activation.
export const greenlandicArticleReview12 = {
  "ramen": {
    "summary": "Japanimi nudlinik suppaliaq qajumik, tare-mik, nudlinik, uuliamik mamarsaatitalimmik qaavanullu ilisanik immikkut piareersakkanik sanaaq.",
    "body": {
      "overview": "Ramen nudlinik suppaliat assigiinngitsut ataatsimut taaguutigaat, ataasiinnarmik sanariaaseqanngilaq. Qajup kinertussusia, tare-p tarajortup umamillillu mamassusia, nudlit sukangalaartuunerat uuliallu mamarsaatillip tipaanik mamassusaanillu ataqatigiissaarinera oqimaaqatigiissinneqartarput.",
      "history": "Ramen Japanimi ineriartortinneqarpoq Kinami qajuusanik nudlinit sunnerneqarluni. 1900-kkunni Japanip immikkoortuini assigiinngitsunik sanariaaseqalersimavoq. Ullumikkut shoyu shio-lu qaamasumik qajullit aamma tonkotsu miso-lu kinertumik qajullit ramen-imut ilaapput.",
      "flavor": "Tarajortumik sakkukitsumik, fermenterikkamik imaluunniit kinertumik mamassuseqarsinnaavoq. Umami, suppap kissassusia, nudlit sukangalaartuunerat qaavanullu ilitat assigiinngissusiat pingaaruteqarput.",
      "technique": "Qajoq, tare uulialu mamarsaatilik immikkut sanakkit skålimilu mamassusaat naleqqussarlugit. Nudlit aatsaat naggataatigut uukkit, sassaalliutiginnginneranni suppami sivisuumik uninngatinnagit.",
      "essentials": [
        "Kukkukuup neqaanik, puulukimik, imarmiunik, svampinik imaluunniit naatitanik qajoq.",
        "Tare – sojasovs, miso imaluunniit taratsut atorlugit mamarsaatissaq kimittoq.",
        "Qajuusanik nudlit alkalisk-it sukangalaartut.",
        "Uulia mamarsaatilik qaavanullu manniit, forårsløg, nori, svampit imaluunniit neqi."
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi shoyu tunngavigalugu sanaaq",
        "yield": "Inunnut 4-nut",
        "time": "Miss. minutsit 60",
        "ingredients": [
          "1,5 l kukkukuup imaluunniit naatitat qajuat",
          "30 g ingefær saattunngorlugu aggugaq",
          "4 fed hvidløg aserortilaarneqartut",
          "150 g shiitake imaluunniit svampit allat",
          "5 ss sojasovs",
          "1 ss riseddike",
          "1 tsk sesamuulia",
          "400 g ramen-nudlit imaluunniit qajuusanik nudlit",
          "4 manniit, piumagaanni",
          "forårsløg, nori qaavanullu ilitassat toqqakkat"
        ],
        "steps": [
          "Qajoq, ingefær, hvidløg svampillu minutsit 25–30 sakkukitsumik qalaartikkit.",
          "Sojasovs, riseddike sesamuulialu akulerutikkit tare-tut skålinut sisamanut agguarlugit.",
          "Qaavanut ilitassat piareersakkit manniillu atorneqassappata minutsit 6–7 uullugit sukkasuumik nillortillugit.",
          "Nudlit immikkut sassaalliutilinngitsiarlugit uukkit imialu kuutsilluarlugu.",
          "Qajoq kissartoq tare-mut kuiguk, nudlit qaavanullu ilitassat ikillugit. Mamassusaa misileqqaaruk taratsunik ilasinnginnermi."
        ]
      },
      "variants": [
        "Shoyu: sojasovs-imik tare, amerlanertigut qajoq ersarissoq.",
        "Miso: fermenterikkamik mamassuseqarnerusoq qajorlu kinernerusoq.",
        "Tonkotsu: puulukip qajua orsullu akulerulluarsimasut, kinertumik mamaqartoq.",
        "Shio: taratsunik tare sakkukitsumik ersarissumillu mamaqartoq."
      ],
      "serving": [
        "Assut kissartillugu sassaalliutigiuk nudlit suppamut ikineqarneranni ingerlaannaq nerillugit.",
        "Qaavanut ilitat assigiinngitsumik ilusillit atukkit, soorlu mannik aqitsoq, forårsløg nutaaq nori seqummarissoq."
      ],
      "commonMistakes": [
        "Nudlit qajumi uullugit suppaq stivelse-mik akoqalersillugu.",
        "Qajoq tare ilanngutinnginnerani tarajorpallaalersillugu.",
        "Qaavanut annertuallaamik ilillugit suppap mamassusiata oqimaaqatigiinnera aserorlugu."
      ]
    }
  },
  "sushi": {
    "summary": "Japanimi nerisassiat riseddike-mik mamarsakkamik riisilik aalisakkanik, imarmiunik, naatitanik imaluunniit akussanik allanik ilalik.",
    "body": {
      "overview": "Sushi-mi riisit pingaarnerpaapput. Riisit mamarsakkat nigiri, maki, chirashi allarpassuarnullu tunngaviupput. Aalisagaq uunneqanngitsoq qaavanut imaluunniit imassatut periarfissat ilagiinnarpaat.",
      "history": "Sushi oqaluttuarisaanikkut aalisakkanik riisinik fermenterikkanik toqqortarinnittarnermut attuumassuteqarpoq. Edomae-sushi nutaanerusoq Edo-mi, ullumikkut Tokyo-mi, sukkasuumik sassaalliutigineqartussatut akussanik nutaanerusunik ineriartortinneqarpoq. Ullumikkut ileqquusumik nutaanillu sanariaaseqarpoq.",
      "flavor": "Riisit seernassusiat tungusunninnerallu taratsut, umami akussallu namminneq mamassusiat oqimaaqatigiissinneqartarput. Kissassusia ilusialu mamassusianit pingaaruteqannginnerunngillat.",
      "technique": "Riisit errortukkit eqqorluartumik uullugit eddike-mik akussamut mianersortumik akuliullugit seqummartinnagit. Nigiri aqitsumik ilusiilersoruk ataatsimoorsinnaassalluni sukangavallaarnani.",
      "essentials": [
        "Japanimi riisit naatsunik karrillit naleqquttumik nipittut.",
        "Riseddike, sioraasat taratsullu riisit suli kissartillugit akuliunneqartut.",
        "Aalisagaq, imarmiut nerisassaat, manniit imaluunniit naatitat sanariaaseq naapertorlugu toqqakkat.",
        "Nori, wasabi, sojasovs qaavanullu ilitassat annikitsumik atorneqartut."
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi maki pisariitsoq",
        "yield": "4 imusat",
        "time": "Miss. minutsit 50",
        "ingredients": [
          "300 g sushiriisit",
          "3,5 dl imeq",
          "4 ss riseddike",
          "2 ss sioraasat",
          "1 tsk taratsut",
          "4 noriark",
          "avocado agurkilu takisuunngorlugit aggukkat",
          "200 g kapisilik uutaq imaluunniit allanik isumannaatsunik qaavanut ilitassat",
          "sojasovs ingefærilu syltet"
        ],
        "steps": [
          "Riisit imia ersarissingajannissaata tungaanut errortukkit uutsinnagillu imia kuutsillugu.",
          "Riisit puuani ilitsersuut naapertorlugu uukkit matulerlugit uninngatillugillu.",
          "Sioraasat taratsullu riseddike-mi aatsikkit riisinullu kissartunut mianersortumik akuliullugit.",
          "Riisit saatsunngorlugit nori-mut siaaruk imassat tulleriiaarlugit ilillugit bambusmåtte imaluunniit bagepapir atorlugu imullugu.",
          "Imusat minutsit marluk missaanni uninngatikkit savimmillu ipittumik isugutattumik aggorlugit."
        ]
      },
      "variants": [
        "Nigiri: riisit assannik ilusiilersukkat qaavanut ilitallit.",
        "Maki: riisit imassaallu nori-mut imusat.",
        "Chirashi: sushiriisit skålimi qaavanut ilitassanik siammarteriffigisat.",
        "Temaki: nori assannik imusarlugu kegle-tut ilusilersugaq."
      ],
      "serving": [
        "Sushi riisit nillataartitsivimmit nillerpallaanngippata pitsaanerusarpoq.",
        "Sojasovs mamarsaatitut atoruk, sushi tamaat kinisinagu. Nerisassat sakkukitsumik mamaqartut annikitsuinnarmik pisariaqartitsipput."
      ],
      "commonMistakes": [
        "Riisit imerpallaarlugit kinertunngortillugit.",
        "Maki-mut riisinik annertuallaamik ilillugit.",
        "Riisit sakkortuumik naqillugit ilusaat annaallugu."
      ]
    }
  },
  "gyoza": {
    "summary": "Japanimi naqittakkamik puussiat saattunik qallillit isugutattumik imallit, amerlanertigut ataat seqummarissunngorlugu siariarlugu siatsivimmi tassani aalamik uutat.",
    "body": {
      "overview": "Gyoza-p ataa kajortoq seqummarissoq, qaava aalamik uutaq aqitsoq. Puulukip neqaa kålilu imassatut nalinginnaapput, naatitanik, kukkukuup neqaanik imarmiunillu akullit aamma nalinginnaallutik.",
      "history": "Japanimi gyoza Kinami jiaozi-mut assinguvoq. 1900-kkunni Japanimi siammasissumik nerineqalersimavoq, saannerusumik naqittagartaqarlunilu hvidløgimik mamaqarnerulersimalluni.",
      "flavor": "Imaa isugutattoq tarajortoq mamarsaatilillu naqittakkamut sakkukitsumik mamaqartumut siatamullu seqummarissumut akerliuvoq. Sojasovs eddike-lu misugassatut seernassutsimik oqimaaqatigiisitsinermillu ilasaataapput.",
      "technique": "Siatsivimmi ileqquusumik siatsineq aalamillu uutsineq ataatsimoortinneqarput: siullermik uuliamut kajortitsineq, kingornalu imeq annikitsoq matulerlugu, naggataatigullu imia nungullugu seqummarissutsip utertinnissaa.",
      "essentials": [
        "Gyoza imaluunniit dumpling-ark saattut.",
        "Kål mikisunngorlugu aggugaq ingefær, hvidløg forårsløgilu.",
        "Puulukip neqaanik, kukkukuup neqaanik, svampinik imaluunniit naatitanik imassat.",
        "Sojasovs, sesamuulia riseddike-lu mamarsaatissatut misugassatullu."
      ],
      "recipe": {
        "label": "Gyoza siatsivimmi siatat",
        "yield": "Miss. 28 stk.",
        "time": "Miss. minutsit 55",
        "ingredients": [
          "28 gyozaark",
          "300 g puulukip neqaa aserortigaq",
          "200 g hvidkål saattunngorlugu aggugaq",
          "2 forårsløg",
          "1 ss ingefær aserortigaq",
          "1 fed hvidløg",
          "1,5 ss sojasovs",
          "1 tsk sesamuulia",
          "uulia mamassuseqanngitsoq",
          "1 dl imeq"
        ],
        "steps": [
          "Kål annikitsumik taratseruk minutsit qulit uninngatiguk imialu sinneruttoq naqillugu peeruk.",
          "Kål, neqi, forårsløg, ingefær, hvidløg, sojasovs sesamuulialu akulerutikkit.",
          "Naqittakkap saattortaanut tamanut imassamik alussaat mikisoq iliguk sinaavi isugutsertillugit peqillugillu matulluarlugit.",
          "Gyoza uuliamut ataasa kajortinnissaata tungaanut siakkit imeq akuliullugu matulerlugulu.",
          "Imai uulluarsimaleqqissaartillugit aalamik uukkit mataalu peeruk ataasa seqummarissunngoqqinnissaat tikillugu."
        ]
      },
      "variants": [
        "Yaki gyoza: siatsivimmi siataq aalamillu uutaq.",
        "Sui gyoza: imermi imaluunniit qajumi uutaq.",
        "Age gyoza: uuliamut qalaartillugu siataq tamarmi seqummarissoq."
      ],
      "serving": [
        "Siatsivimmit toqqaannartumik sojasovs riseddike-lu ilagalugit sassaalliutigiuk.",
        "Chiliuulia misugassamut ilanngullugu kiminnerulersinneqarsinnaavoq."
      ],
      "commonMistakes": [
        "Imassamik annertuallaamik ilillugit matulluarsinnaajunnaarlugit.",
        "Kål imerpallaaq siannerup nalaani naqittakkamik qupisaasoq.",
        "Naggataatigut imia nungullugu siatsinngitsoorneq taamaalillunilu ataa seqummarissuunngitsoq."
      ]
    }
  },
  "katsu": {
    "summary": "Japanimi koteleti imaluunniit fileti qallerlugu uuliamut qalaartillugu siataq panko-mik seqummarissumik qallilik isugutattumillu ilulik.",
    "body": {
      "overview": "Katsu Japanimi ulluinnarni nerisassiornermi pingaaruteqarpoq. Neqi imaluunniit akussaq alla qajuusanik, mannimmik panko-millu qallerneqartarpoq uuliamut qalaartillugu imaluunniit siatsivimmi siarneqartinnagu. Tonkatsu puulukip neqaanik chicken katsu-lu ilisimaneqarluarnerupput.",
      "history": "Katsu Japanimi nerisassiornerup kitaamiut yōshoku-mik nerisassiornerannut attuumassuteqarneratigut 1800-kkut naalerneranni 1900-kkullu aallartinneranni ineriartortinneqarpoq. Periuseq Japanimi akussanut, sassaalliisarnermut miseqqanullu naleqqussarneqarpoq.",
      "flavor": "Ilua sakkukitsumik mamaqarpoq isugutallunilu, panko-lu panertumik oqitsumillu seqummarissuseqartitsivoq. Tonkatsusovs tungusunninnermik, seernarnermik mamarsaatissanillu ilasaataavoq.",
      "technique": "Neqip issussusia naligiissuussaaq uuliallu kissassusia naleqqussagaassaaq. Panko sakkortuumik naqinnagu qalliullugu silaannaa attatiinnaruk.",
      "essentials": [
        "Puulukip filetia, koteleti imaluunniit kukkukuup neqaa naligiimmik issussusilik.",
        "Qajuusat manniillu qallersuutip nipinnissaanut.",
        "Panko angisuunik karrilik qallersuutip oqillunilu seqummarinnissaanut.",
        "Tonkatsusovs kålilu saattunngorlugu aggugaq ileqquusumik illulerutit."
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi chicken katsu",
        "yield": "Inunnut 4-nut",
        "time": "Miss. minutsit 35",
        "ingredients": [
          "4 kukkukuup filetii mikisut",
          "taratsut qasilitsullu",
          "60 g qajuusat",
          "2 manniit",
          "120 g panko",
          "uulia mamassuseqanngitsoq siatsinermut",
          "kål saattunngorlugu aggugaq",
          "tonkatsusovs imaluunniit miseqqaq kajortoq tungusunnittorlu seernartorlu"
        ],
        "steps": [
          "Kukkukuup neqaa mianersortumik kasuttarlugu naligiimmik issussuseqalersiguk mamarsaatilerlugulu.",
          "Siullermik qajuusanut, kingornalu manninnut naggataatigullu panko-mut misutsiguk.",
          "Uulia akunnattumik sakkortuumilluunniit kissassuseqalersiguk fileti-illu illugiillugit kajortillugit siakkit.",
          "Kukkukuup neqaa uulluarsimaleqqissaarnersoq qulakkeeruk ristimilu sivikitsumik uninngatiguk.",
          "Saattunngorlugit aggukkit kål miseqqarlu ilagalugit sassaalliutigiuk."
        ]
      },
      "variants": [
        "Tonkatsu: puulukip kotelet-ia imaluunniit filetia.",
        "Chicken katsu: kukkukuup neqaa taamatut qallerlugu siataq.",
        "Katsu curry: katsu Japanimi curry-mik riisinillu ilalik.",
        "Katsu sando: katsu seqummarissoq iffiamut aqitsumut ikisaq."
      ],
      "serving": [
        "Sassaalliutilinnginnermi takisuunngorlugit aggortarneqartarpoq.",
        "Kål saattunngorlugu aggugaq nutaamik mamassuseqartitsivoq qallersuut siataq akerlianik ilusilik."
      ],
      "commonMistakes": [
        "Uulia nillerpallaaq qallersuut orsoqarpallaalersillugu.",
        "Issussusia naligiinngitsoq sinaat panertillugit ilualu uunneqanngitsoq.",
        "Katsu siataq saattumik inissillugu aalamit qallersuut aqilisinneqartoq."
      ]
    }
  },
  "bao": {
    "summary": "Kinami qajuusanik iffiaasat aqitsut aalamik uutat, immerlugit matoqqasut imaluunniit neqimik, tofu-mik naatitanillu imallit ammasut.",
    "body": {
      "overview": "Bao nunani assigiinngitsuni iffiaasanut aalamik uukkanut ataatsimut taaguutaavoq. Baozi imaanut matuneqartarpoq, neriniartarfiilli bao-mik ammasumik peqitamik taagaat amerlanertigut gua bao-mut assingusarpoq.",
      "history": "Qajuusanik iffiaasat aalamik uutat Kinami sivisuumik ileqquupput sumiiffinnilu assigiinngitsunik sanariaaseqarlutik. Kinap avataani neriniartarfiit bao-mik taaguut siammasinnerusumik atortarpaat.",
      "flavor": "Naqittagaq sakkukitsumik tungusunnilaartumik mamaqarpoq pullassimaartuullunilu. Imai tarajortut, mamarsaatillit imaluunniit seernartut akerliannik aqitsumik ilusilik.",
      "technique": "Naqittagaq pullatseqqissaaruk mianersortumillu aalamik uullugu. Mataa iminnguannik kuserpat iffiaasat isugutassinnaapput, taamaattumik mataa iggavimmi allarterummik saligaatsumik poortorneqarsinnaavoq.",
      "essentials": [
        "Qajuusanik naqittagaq qapulik amerlanertigullu sioraasanik annikitsumik akulik.",
        "Kissarsuutikkut iffiorneq pinnagu aalamik uutsineq.",
        "Imai tarajortut, seernartut imaluunniit mamarsaatillit.",
        "Agurki, naasut nutaat imaluunniit naatitat syltet-it."
      ],
      "recipe": {
        "label": "Bao pisariitsut peqitat",
        "yield": "10–12 stk.",
        "time": "Miss. nalunaaquttap akunneri 2",
        "ingredients": [
          "350 g qajuusat",
          "7 g qapuk panertoq",
          "2 ss sioraasat",
          "2 dl imeq kissarpallaanngitsoq",
          "1 ss uulia mamassuseqanngitsoq",
          "1/2 tsk taratsut",
          "sesamuulia tanissutissaq",
          "tofu, puulukip neqaa imaluunniit svampit imassatut toqqakkat",
          "agurki forårsløgilu",
          "hoisin imaluunniit chilisovs"
        ],
        "steps": [
          "Qajuusat, qapuk, sioraasat, imeq, uulia taratsullu naqillugit manissunngortikkit marloriaatingajanngornissaata tungaanut pullatsillugit.",
          "Naqittagaq immikkoortukkuutaarlugu agguaruk oval-itut siaarlugu uuliamik annikitsumik taniguk peqitsinnagu.",
          "Bagepapir-ip immikkoortuinut mikisunut minutsit 20–30 pullatseqqissikkit.",
          "Iffiaasat immikkoortukkaarlugit aalamik uukkit pullatsillutillu uulluarsimaleqqissaarnissaasa tungaanut.",
          "Aatsaat sassaalliutilinngitsiarlugit immikkit naqittagaq aqitsuutillugulu oqitsuutillugu."
        ]
      },
      "variants": [
        "Baozi: iffiaasaq matoqqasoq imalik.",
        "Gua bao-mut assingusut ammasut aalamik uutsereernerup kingorna immerneqartut.",
        "Bao tungusunnittut bønninik pastamik imaluunniit naggataarutitut allanik imallit."
      ],
      "serving": [
        "Aalamik uutsivimmit toqqaannartumik kissartillugit sassaalliutigiuk.",
        "Naatitat syltet-it naasullu nutaat imassap kinertup mamassusianik oqimaaqatigiissaaripput."
      ],
      "commonMistakes": [
        "Aalamik uutsivik ulikkaarlugu iffiaasat imminnut nipitillugit.",
        "Sivikippallaamik pullatsitsineq naqittagaq sukangavallaalersillugu.",
        "Aalamik uutsinermi mataa arlaleriarluni ammartarlugu kissassutsip naligiinnera annaallugu."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
