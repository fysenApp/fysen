import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Kalaallisut working drafts with provisional loanwords.
// Native linguistic and culinary review required before any display or runtime activation.
export const greenlandicArticleReview5 = {
  "sambar": {
    "summary": "Indiap kujataani linset, naatitat, tamarind mamarsaatissallu atorlugit igaliaq.",
    "body": {
      "overview": "Toor dal nerisassamut kinertussuseqartitsivoq, tamarindilu seernassuseqartitsilluni.",
      "history": "Sambar Indiap kujataani riisinut, idlimut dosamullu nalinginnaasumik illulerutigineqartarpoq.",
      "flavor": "Seernartoq, mamarsaatilik kinertorlu.",
      "technique": "Linset aqilisinissaasa tungaanut uukkit tamarind ilanngutinnginnerani. Mamarsaatissat immikkut siakkit.",
      "essentials": [
        "200 g toor dal",
        "300 g naatitat",
        "1 ss tamarindpasta"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 45",
        "ingredients": [
          "200 g toor dal",
          "300 g naatitat",
          "1 ss tamarindpasta",
          "2 tsk sambar masala",
          "1 tsk sennepsfrø",
          "karryblade",
          "uulia taratsullu"
        ],
        "steps": [
          "Linset imermi aqilinissaasa tungaanut uukkit.",
          "Naatitat mamarsaatissanik tamarindimillu akullugit uukkit.",
          "Linset akuliullugit mamassusaa naleqqussaruk.",
          "Sennepsfrø karrybladillu uuliamut siakkit qaavanullu kuillugit."
        ]
      },
      "variants": [
        "Udupi-sambar aamma kokosinik akullit."
      ],
      "serving": [
        "Riisit, dosa imaluunniit idli ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Linset aqilinissaat sioqqullugu tamarind ilanngunnaveersaaruk."
      ]
    }
  },
  "idli": {
    "summary": "Riisinik urad dal-imillu fermenterikkamik aalamik uutsilluni kaagiliat aqitsut.",
    "body": {
      "overview": "Akussat fermenterikkat formit mikisut atorlugit aalamik uunneqartarput, qaavat kajortinneqarnani.",
      "history": "Idli Indiap kujataani ullaakkorsiutitut ileqquuvoq.",
      "flavor": "Seernilaarpoq pullassimaartuullunilu.",
      "technique": "Akussat aalamik uutsinnagit fermenterikkit.",
      "essentials": [
        "300 g idliriisit",
        "100 g urad dal",
        "imeq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 45 + imermut kinitsineq fermenteriinerlu",
        "ingredients": [
          "300 g idliriisit",
          "100 g urad dal",
          "imeq",
          "taratsut"
        ],
        "steps": [
          "Riisit dal-ilu immikkut nalunaaquttap akunnerini sisamani imermut kinikkit.",
          "Immikkut imermik akullugit aserortikkit, kingornalu akulerullugit.",
          "Akussat pullassimaleqqissaarnissaat tikillugu fermenterikkit.",
          "Formini tanitani minutsit 10–15 aalamik uukkit."
        ]
      },
      "variants": [
        "Rava idli semuljemik sanaaq."
      ],
      "serving": [
        "Kissartillugit sambar kokoschutney-lu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Formit ulikkaavinnaveersaakkit."
      ]
    }
  },
  "vada": {
    "summary": "Indiap kujataani bønninik uuliamut qalaartillugu siatat seqummarissut, amerlanertigut qeqqi putoqarlutik.",
    "body": {
      "overview": "Medu vada urad dal-imik aserortikkamik sanaavoq. Vada allat bønninik allanik sanaapput.",
      "history": "Vada Indiap kujataani tamulugassatut ullaakkorsiutitullu nalinginnaavoq.",
      "flavor": "Qaava seqummarissoq, ilua aqitsoq mamarsaatilillu.",
      "technique": "Dal aserortillugu imeq sapinngisamik annikitsumik atoruk.",
      "essentials": [
        "250 g urad dal",
        "1 chili qorsuk",
        "ingefær"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 45 + imermut kinitsineq",
        "ingredients": [
          "250 g urad dal",
          "1 chili qorsuk",
          "ingefær",
          "karryblade",
          "taratsut",
          "uulia frituremut atugassaq"
        ],
        "steps": [
          "Dal nalunaaquttap akunnerini sisamani imermut kiniguk imialu kuutsillugu.",
          "Kinertunngorlugu aserortiguk mamarsaatissallu akuliullugit.",
          "Assatit isugutatsillugit ringit mikisut sanakkit.",
          "Immikkoortukkaarlugit uuliamut qalaartillugit siakkit, kajortillutillu uulluarsimaleqqissaarnissaasa tungaanut."
        ]
      },
      "variants": [
        "Masala vada chana dal-imik sanaaq."
      ],
      "serving": [
        "Chutney imaluunniit sambar ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Akussat imerpallaarpata ringiliornissaq ajornakusoornerulissaaq."
      ]
    }
  },
  "yakitori": {
    "summary": "Japanimi kukkukuup neqaanik spyd-inut ikkussanik grillikkat.",
    "body": {
      "overview": "Kukkukuup neqaa mikisunngorlugu aggugaq taratsunik imaluunniit tare-mik miseqqalerlugu grillinneqartarpoq.",
      "history": "Yakitori Japanimi izakaya-ni grillinillu immikkut neriniartarfinni nalinginnaavoq.",
      "flavor": "Siatamik mamaqarpoq, isugutappoq, tarajorpoq imaluunniit tungusunnippoq.",
      "technique": "Neqi angeqqatigiinnik aggoruk grillillugulu uulluarsimaleqqissaartillugu.",
      "essentials": [
        "600 g kukkukuup siffia saaneqanngitsoq",
        "forårsløg",
        "3 ss sojasovs"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 45",
        "ingredients": [
          "600 g kukkukuup siffia saaneqanngitsoq",
          "forårsløg",
          "3 ss sojasovs",
          "3 ss mirin",
          "1 ss sioraasat"
        ],
        "steps": [
          "Sojasovs, mirin sioraasallu qalaartikkit miseqqanngorlugit kinilaarlugit.",
          "Kukkukuup neqaa forårsløgilu spyd-inut ikkukkit.",
          "Grillikkit akulikitsumillu mumillugit.",
          "Siannerup naalernerani miseqqamik tanikkit, neqilu uulluarsimaleqqissaarlugu."
        ]
      },
      "variants": [
        "Shio taratsulik aamma tare miseqqalik."
      ],
      "serving": [
        "Citroni imaluunniit shichimi ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Miseqqaq kukkukuup neqaanut uunneqanngitsumut attuussimasoq neqimut uutaasumut taninnaveersaaruk."
      ]
    }
  },
  "udon": {
    "summary": "Japanimi qajuusanik nudlit issusuut nikerarsinnaasut.",
    "body": {
      "overview": "Udon qajumi kissartumi, nillertillugit miseqqamut misullugit imaluunniit siatat sassaalliutigineqartarput.",
      "history": "Udon Japanimi sivisuumik ileqquuvoq, ilaatigut sanuki udon sumiiffinni assigiinngitsuuvoq.",
      "flavor": "Qajuusat mamassusiat sakkukitsoq, aqitsoq sukangalaartorlu.",
      "technique": "Nudlit immikkut uukkit, pisariaqarpallu errortorlugit.",
      "essentials": [
        "400 g udon",
        "800 ml dashi",
        "2 ss sojasovs"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 2–4-nut miss.",
        "time": "Miss. minutsit 30–45",
        "ingredients": [
          "400 g udon",
          "800 ml dashi",
          "2 ss sojasovs",
          "2 ss mirin",
          "forårsløg"
        ],
        "steps": [
          "Nudlit puuani ilitsersuut naapertorlugu uukkit.",
          "Dashi sojasovs-imik mirinimillu akullugu kissaguk.",
          "Nudlit skålinut agguakkit qajorlu qaavanut kuillugu."
        ]
      },
      "variants": [
        "Kake udon aamma yaki udon."
      ],
      "serving": [
        "Forårsløg imaluunniit tempura ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Nudlit qajumi kissartumi sivisuumik uninngaannarnaveersaakkit."
      ]
    }
  },
  "dumplings": {
    "summary": "Naqittakkamik puussiat mikisut imallit, uutat, aalamik uutat imaluunniit siatat.",
    "body": {
      "overview": "Kinami jiaozi amerlanertigut neqimik naatitanillu imaqarpoq.",
      "history": "Jiaozi ilaatigut Kinami ukiortaarsiornernut attuumassuteqarpoq.",
      "flavor": "Imaa isugutattoq, naqittagaa aqitsoq imaluunniit seqummarissoq.",
      "technique": "Sinaavi uutsinnagit matulluakkit.",
      "essentials": [
        "24 dumplingark",
        "300 g puulukip neqaa aserortigaq",
        "150 g kinakål"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 2–4-nut miss.",
        "time": "Miss. minutsit 30–45",
        "ingredients": [
          "24 dumplingark",
          "300 g puulukip neqaa aserortigaq",
          "150 g kinakål",
          "ingefær",
          "sojasovs"
        ],
        "steps": [
          "Kåli mikisunngorlugu aggoruk imialu naqillugu peeruk.",
          "Neqimut mamarsaatissanullu akuliuguk.",
          "Naqittakkap saattortai immikkit sinaavilu matulluarlugit.",
          "Imai uulluarsimaleqqissaarnissaasa tungaanut uukkit."
        ]
      },
      "variants": [
        "Shuijiao aamma guotie."
      ],
      "serving": [
        "Eddike qernertoq sojasovs-ilu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Naqittagaq annertuallaamik immernaveersaaruk."
      ]
    }
  },
  "palak-paneer": {
    "summary": "Indiap avannaani paneer spinatinik mamarsaatitalimmik miseqqalik.",
    "body": {
      "overview": "Spinat aserortillugu miseqqanngorlugu qorsunngortinneqartarpoq, immussuaq nutaaq aggugaq miseqqamut akuliunneqartarluni.",
      "history": "Palak paneer Indiap avannaani, pingaartumik Punjabimi, nerisassiornermut attuumassuteqarpoq.",
      "flavor": "Mamassusaa sakkukippoq, spinatip mamassusia kinertorlu.",
      "technique": "Spinat sivikitsumik uuguk qalipaataa attatiinnarniarlugu.",
      "essentials": [
        "400 g spinat",
        "250 g paneer",
        "1 uanitsoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 40–60",
        "ingredients": [
          "400 g spinat",
          "250 g paneer",
          "1 uanitsoq",
          "2 fed hvidløg",
          "ingefær",
          "spidskommen",
          "garam masala",
          "uulia"
        ],
        "steps": [
          "Spinat sivikitsumik uuguk aserorterlugulu.",
          "Uanitsoq, hvidløg, ingefær mamarsaatissallu siakkit.",
          "Spinat akuliuguk sivikitsumik sakkukitsumik qalaartillugu.",
          "Paneer akuliuguk tamaallu kissatseqqissaarlugu."
        ]
      },
      "variants": [
        "Saag paneer spinatiunngitsunik naasunik qorsunnik aamma akoqarsinnaavoq."
      ],
      "serving": [
        "Roti, naan imaluunniit riisit ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Spinat pisariaqanngitsumik sivisuumik uunnaveersaaruk."
      ]
    }
  },
  "aloo-gobi": {
    "summary": "Indiami naatitanik nerisassiaq naatsiialik, blomkålelik mamarsaatilillu.",
    "body": {
      "overview": "Naatsiat blomkålilu mamarsaatissanik akullugit siarneqartarput imaluunniit uunneqartarlutik.",
      "history": "Aloo gobi Indiap avannaani Pakistanimilu angerlarsimaffinni nalinginnaavoq.",
      "flavor": "Naatitat mamassusaat, sakkukitsumik kimittartoq mamarsaatilillu.",
      "technique": "Uutsinerup sivisussusia blomkålip ilusaanik attassiinnarsinnaanngorlugu naleqqussaruk.",
      "essentials": [
        "400 g naatsiiat",
        "1 blomkål mikisoq",
        "1 uanitsoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 40–60",
        "ingredients": [
          "400 g naatsiiat",
          "1 blomkål mikisoq",
          "1 uanitsoq",
          "2 tomatit",
          "ingefær",
          "spidskommen",
          "gurkemeje",
          "koriander",
          "uulia"
        ],
        "steps": [
          "Spidskommen, uanitsoq ingefærilu siakkit.",
          "Tomatit mamarsaatissallu ilanngukkit.",
          "Naatsiat aggukkat imerlu annikitsoq akuliukkit, matullugu sakkukitsumik qalaartillugu.",
          "Blomkål akuliuguk naatitat aqilinissaasa tungaanut uullugit."
        ]
      },
      "variants": [
        "Panernerusut miseqqanerusullu sananeqartarput."
      ],
      "serving": [
        "Roti dal-ilu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Imermik annertuallaamik akuliunnaveersaarit blomkålilu seqummarlunilu nungunnissaata tungaanut uunnagu."
      ]
    }
  },
  "gnocchi-al-pesto": {
    "summary": "Naatsianik gnocchi aqitsut basilikumimik pesto-mik akussat.",
    "body": {
      "overview": "Naatsianik naqittakkamik sanaliat basilikum, pinjekerner, immussuaq olivenuuliallu atorlugit pesto-mik akoorneqartarput.",
      "history": "Pesto alla genovese Liguriami aallaaveqarpoq, gnocchi-lu Italiap immikkoortuini arlalinni ilisimaneqarpoq.",
      "flavor": "Naasut nutaat mamassusaat, qaqqortarissatut mamaqartoq aqitsorlu.",
      "technique": "Naatsianik naqittakkamut qajuusat annikitsut atukkit, pesto-lu assut kissartinngikkaluarlugu akuliullugu.",
      "essentials": [
        "600 g naatsiiat uukkamik aserortikkuminartut",
        "150 g qajuusat, miss.",
        "1 mannik"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 60",
        "ingredients": [
          "600 g naatsiiat uukkamik aserortikkuminartut",
          "150 g qajuusat, miss.",
          "1 mannik",
          "40 g basilikum",
          "25 g pinjekerner",
          "50 g parmesan",
          "1 fed hvidløg",
          "olivenuulia"
        ],
        "steps": [
          "Naatsiat aqilinissaasa tungaanut uukkit, qalipaajarlugit aserorterlugillu.",
          "Mianersortumik mannik qajuusallu akuliukkit, naqittagaq ilusiilersorneqarsinnaanngorlugu.",
          "Naqittagaq siaaruk aggorlugulu, qajumi puttallalernissaasa tungaanut uullugit.",
          "Pestomut akussat aserortillugit imaluunniit aalaterummut akulerullugit, imermik uutsivigineqarsimasumik annikitsumik gnocchi-nut akuliullugit."
        ]
      },
      "variants": [
        "Pesto parmesanip saniatigut pecorino-mik akoqarsinnaavoq."
      ],
      "serving": [
        "Immussuaq aserortigaq qaavanut ilallugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Qajuusat annertuallaamik akuliunnaveersaakkit gnocchi oqimaatsunngoqqunagit."
      ]
    }
  },
  "tiramisu": {
    "summary": "Italiami naggataarut kaffi, savoiardi, mascarpone kakao-lu atorlugit sanaaq.",
    "body": {
      "overview": "Kiksit kaffimut sivikitsumik misutsinneqartarput mascarponemillu kinertumik qaleriiaarlugit ilineqarlutik.",
      "history": "Tiramisu pingaartumik Italiap avannaata kangianut attuumassuteqarpoq. Sumit aallaaveqarnera oqallisigineqarpoq.",
      "flavor": "Kinertoq, tungusunnilaarpoq, kaffi kakao-lu tungusunnitsumik seernalaartumillu mamaqartitsipput.",
      "technique": "Kaffi nillortitaq atorlugu naggataarut nillataartitsivimmi aalajangersisiguk.",
      "essentials": [
        "250 g savoiardi",
        "500 g mascarpone",
        "250 ml piskefløde"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 25 + nalunaaquttap akunneri 4 nillortitsineq",
        "ingredients": [
          "250 g savoiardi",
          "500 g mascarpone",
          "250 ml piskefløde",
          "70 g sioraasat",
          "250 ml kaffi kimittuunik sanaaq",
          "kakao"
        ],
        "steps": [
          "Immuup qalipaa sioraasallu aalaterukkit mascarponelu mianersortumik akuliullugu.",
          "Kiksit kaffimut nillertumut sivikitsumik misutsikkit.",
          "Kiksit krem-ilu formimut qaleriiaarlugit ilikkit.",
          "Minnerpaamik nalunaaquttap akunnerini sisamani nillortiguk kakaolu sassaalliutilinnginnerani nakkalatserlugu."
        ]
      },
      "variants": [
        "Angerlarsimaffimmi sanariaaseq manna mannilinnik uunneqanngitsunik akoqanngilaq. Ileqquusumik sanani manniit atorneqakkajupput."
      ],
      "serving": [
        "Nillertillugu aggorlugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Kiksit sivisuallaamik kinisinaveersaakkit, seqummarlutillu nungoqqunagit."
      ]
    }
  },
  "ratatouille": {
    "summary": "Frankrigimi naatitanik igaliaq aubergine, squash, paprika tomatillu atorlugit sanaaq.",
    "body": {
      "overview": "Naatitat siat tomatinik mamarsaatitalimmik miseqqamut akoorneqartarput.",
      "history": "Ratatouille Frankrigip kujataani, pingaartumik Nicemi Provencemilu, nerisassiornermut attuumassuteqarpoq.",
      "flavor": "Tomatit mamassusaat, sakkukitsoq naasunillu mamaqartoq.",
      "technique": "Naatitat immikkoortukkaarlugit siakkit ilusaat attatiinnarniarlugu.",
      "essentials": [
        "1 aubergine",
        "2 squash",
        "2 paprika"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 50",
        "ingredients": [
          "1 aubergine",
          "2 squash",
          "2 paprika",
          "400 g tomatit",
          "1 uanitsoq",
          "3 fed hvidløg",
          "olivenuulia",
          "basilikum"
        ],
        "steps": [
          "Naatitat aggorukkit.",
          "Aubergine, squash paprika-lu immikkut kajortillugit siakkit.",
          "Uanitsoq hvidløgilu siakkit tomatillu akuliullugit.",
          "Naatitat akulerullugit aqilinissaasa tungaanut sakkukitsumik qalaartikkit. Basilikumimik mamassusaa naleqqussaruk."
        ]
      },
      "variants": [
        "Aggugaasinnaapput imaluunniit kissarsuutikkut uunneqarsinnaallutik."
      ],
      "serving": [
        "Nerisassatut pingaarnerusutut iffiaq ilagalugu imaluunniit illulerutitut sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Naatitat tamaasa aserortikkatut aqilisinissaasa tungaanut uunnaveersaakkit."
      ]
    }
  },
  "croque-monsieur": {
    "summary": "Frankrigimi iffiaq kissartoq immussuarmik skinkemillu akulik, amerlanertigut béchamel-imik qaavatigut kajortitaq.",
    "body": {
      "overview": "Iffiat saattunngorlugit aggukkat skinkemik immussuarmillu immerneqartarput, miseqqamik qaavalersorneqarlutik kissarsuutikkullu kajortinneqarlutik.",
      "history": "Croque monsieur Frankrigimi café-ni bistromilu ilisimaneqarluarpoq.",
      "flavor": "Iffiaq seqummarissoq, skinke tarajortoq immussuarlu aatsitaq.",
      "technique": "Béchamel kinertoq atorlugu iffiaq imerpallaalinnginnissaa isumagiuk.",
      "essentials": [
        "8 iffiamik saattunngorlugit aggukkat",
        "150 g skinke uutaq",
        "160 g gruyère"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30",
        "ingredients": [
          "8 iffiamik saattunngorlugit aggukkat",
          "150 g skinke uutaq",
          "160 g gruyère",
          "25 g punneq",
          "25 g qajuusat",
          "250 ml immuk",
          "dijonsennep"
        ],
        "steps": [
          "Punneq, qajuusat immullu atorlugit béchamel kinertoq sanaguk.",
          "Iffiaq sennepimik annikitsumik taniguk, skinke immussuarlu iffianut akullugit.",
          "Béchamel immussuarlu sinneruttoq qaavanut ilikkit.",
          "220 °C-mi qaava kajortinnissaata ilualu kissarluinnalernissaata tungaanut uuguk."
        ]
      },
      "variants": [
        "Croque madame mannimik siatamik qaava ilaneqartarpoq."
      ],
      "serving": [
        "Salaati ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Miseqqaq imerpallaaq annertuallaamik atornaveersaaruk."
      ]
    }
  },
  "sinigang": {
    "summary": "Filippinerini suppaliaq seernartoq neqimik imaluunniit imarmiunik naatitanillu akulik.",
    "body": {
      "overview": "Qajoq immikkuullarissumik seernassuseqalersinneqartarpoq, amerlanertigut tamarindimit.",
      "history": "Sinigang Filippinerini suppalioriaatsinut ilaavoq, neqit aalisakkallu akussallu seernartut assigiinngitsut atorneqartarlutik.",
      "flavor": "Seernartoq, nutaaq mamassusilillu.",
      "technique": "Neqi aqilinissaata tungaanut uuguk, naatitat sivikitsumik uunneqartussat akuliutinnginneranni.",
      "essentials": [
        "600 g puulukip saaniata neqaa aggugaq",
        "1,5 l imeq",
        "2 tomatit"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 90",
        "ingredients": [
          "600 g puulukip saaniata neqaa aggugaq",
          "1,5 l imeq",
          "2 tomatit",
          "1 uanitsoq",
          "150 g radiser",
          "150 g bønnet qorsuit",
          "pak choi",
          "tamarindpasta",
          "fiskesovs"
        ],
        "steps": [
          "Neqi imeq akullugit qalaartikkit, qapua peeruk uanitsorlu tomatillu akuliullugit.",
          "Neqi aqilinissaata tungaanut sakkukitsumik qalaartiguk.",
          "Radiser, bønnet tamarindilu mamassuseq naapertorlugu akuliukkit.",
          "Pak choi kingusinnerusukkut akuliuguk fiskesovs-imillu mamassusaa naleqqussarlugu."
        ]
      },
      "variants": [
        "Raajanik, aalisakkanik imaluunniit nersussuup neqaanik akullit."
      ],
      "serving": [
        "Riisit ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Tamarind tamaat ataatsikkut akuliunnaveersaaruk mamassusaa misileqqaartinnagu."
      ]
    }
  },
  "harira": {
    "summary": "Marokkomi suppaliaq tomatilik, linsetalik, kikærtetalik naasunillu akulik.",
    "body": {
      "overview": "Bønnet assigisaallu tomatinik mamarsaatitalimmik qajumi uunneqartarput, ilaatigut qajuusanik kinersarneqarlutik.",
      "history": "Harira Ramadanimi iisinaveersaarnerup naanerani suppatut ilisimaneqarpoq, ukiulli sinnerani aamma nerineqartarpoq.",
      "flavor": "Mamassusilik, seernartoq naasunillu mamaqartoq.",
      "technique": "Linset aqilinissaasa tungaanut uukkit, qajuusanik kinersaanissaq sioqqullugu.",
      "essentials": [
        "400 g tomatit",
        "150 g linset panertut",
        "400 g kikærter uutat"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 60",
        "ingredients": [
          "400 g tomatit",
          "150 g linset panertut",
          "400 g kikærter uutat",
          "1 uanitsoq",
          "2 selleristængler",
          "1,2 l qajoq",
          "ingefær",
          "koriander",
          "persille",
          "2 ss qajuusat"
        ],
        "steps": [
          "Uanitsoq aggugaq, selleri ingefærilu siakkit.",
          "Tomatit, qajoq linsetilu akuliullugit linset aqilinissaasa tungaanut uukkit.",
          "Kikærter naasullu aggukkat ilanngukkit.",
          "Qajuusat imermut nillertumut aalaterullugit akuliukkit, suppamut annikitsukkuutaarlugit akuliullugit sakkukitsumik qalaartillugulu."
        ]
      },
      "variants": [
        "Ilaat neqimik, riisinik imaluunniit vermicelli-mik akullit."
      ],
      "serving": [
        "Citroni iffiallu ilagalugit, piumagaannilu dadlerit illulerullugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Qajuusat panertut toqqaannartumik suppamut kissartumut kinersaatissatut akuliunnaveersaakkit."
      ]
    }
  },
  "pao-de-queijo": {
    "summary": "Brasiliami immussuarmik iffiukkat mikisut maniokstivelse atorlugu sanaat.",
    "body": {
      "overview": "Polvilho, immuk, manniit, orsoq immussuarlu naqittakkatut ammalortunngorlugit iffiorneqartarput.",
      "history": "Pão de queijo pingaartumik Minas Geraisimut attuumassuteqarpoq, ullaakkorsiutitut imaluunniit kaffimut nerineqartarluni.",
      "flavor": "Immussuarmik mamaqarpoq, qaava seqummarissoq ilualu sukangalaartoq imaluunniit aqitsoq.",
      "technique": "Maniokstivelse atoruk qajuusat nalinginnaasut atornagit, manniillu naqittakkap kinertussusianut naleqquttunngorlugit akuliullugit.",
      "essentials": [
        "250 g polvilho doce (tapiokastivelse)",
        "125 ml immuk",
        "50 ml uulia mamassuseqanngitsoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Miss. 16 immussuarmik iffiukkat mikisut",
        "time": "Miss. minutsit 45",
        "ingredients": [
          "250 g polvilho doce (tapiokastivelse)",
          "125 ml immuk",
          "50 ml uulia mamassuseqanngitsoq",
          "1–2 manniit",
          "120 g immussuaq manngertoq aserortigaq",
          "½ tsk taratsut"
        ],
        "steps": [
          "Immuk, uulia taratsullu qalaalernissaasa tungaanut kissakkit.",
          "Stivelse-mut kuillugit akulerutikkit, nillorseeqqaartillugillu.",
          "Immussuaq manniillu annikitsukkuutaarlugit akuliukkit naqittagaq ilusiilersorneqarsinnaanngorlugu.",
          "Mikisunik ammalortuliukkit 200 °C-milu iffiorlugit pullatsillugit kajortillugillu, minutsit 20–30 missaani."
        ]
      },
      "variants": [
        "Polvilho azedo polvilho doce-mit allaanerusumik mamassuseqarpoq ilusilillunilu."
      ],
      "serving": [
        "Oqortumik kissartillugit kaffimut imaluunniit tamulugassatut sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Manniit tamaasa ataatsikkut akuliunnaveersaakkit."
      ]
    }
  },
  "caldo-verde": {
    "summary": "Portugalimi suppaliaq naatsiialik, kålip pilutaannik mikisunngorlugit aggukkanik amerlanertigullu chouriço-mik akulik.",
    "body": {
      "overview": "Naatsiat uanitsorlu uunneqartarput aserorterlugillu, kål qorsuk saattunngorlugu akuliunneqannginnerani.",
      "history": "Caldo verde Portugalip avannaani aallaaveqarpoq nunamilu tamarmi, ilaatigut nalliuttorsiornerni, nerineqartarluni.",
      "flavor": "Mamassusaa sakkukippoq, kinertoq qorsorlu, pølse pujuugaq allaanerusumik mamaqartitsilluni.",
      "technique": "Kål assut saatsunngorlugu aggoruk, naatsiianik suppap aserortereernerani akuliullugu.",
      "essentials": [
        "600 g naatsiiat",
        "1 uanitsoq",
        "2 fed hvidløg"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 40",
        "ingredients": [
          "600 g naatsiiat",
          "1 uanitsoq",
          "2 fed hvidløg",
          "1,2 l imeq imaluunniit qajoq",
          "200 g bladkål",
          "150 g chouriço",
          "olivenuulia"
        ],
        "steps": [
          "Naatsiat, uanitsoq hvidløgilu imermi aqilinissaasa tungaanut uukkit.",
          "Suppa manissunngorlugu aserortiguk olivenuulialu akuliullugu.",
          "Kål saatsunngorlugu aggugaq akuliuguk aqilinissaata tungaanut sakkukitsumik qalaartillugu.",
          "Pølse aggugaq suppami tamaat kissatseqqissaaruk, imaluunniit pølse nutaaq immikkut uulluarsimaleqqissaartillugu siaguk."
        ]
      },
      "variants": [
        "Naasuinnarnik sanaaq pølse-qarani sananeqarsinnaavoq."
      ],
      "serving": [
        "Iffiaq olivenuulialu annikitsoq ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Kål naatsiat peqatigalugit aserortinnaveersaaruk."
      ]
    }
  },
  "pastel-de-nata": {
    "summary": "Portugalimi butterdej-imik tærte mannik-krem-imik imalik karamellinngorsimasunillu qaavani qalipaateqartoq.",
    "body": {
      "overview": "Butterdej saattunngorlugu mannik-krem-imik immerneqartarpoq assullu kissartumi iffiorneqarluni.",
      "history": "Pastéis de nata Portugalimi tungusunnitsunik iffioriaatsinut ilaapput, pingaartumik Lissabonimi Belémimilu ilisimaneqarlutik.",
      "flavor": "Seqummarissoq, kinertoq tungusunnittorlu karamellimik mamaqalaartoq.",
      "technique": "Butterdej nillertoq kissarsuullu siumut kissarluarsimasoq atukkit. Angerlarsimaffimmi sanariaatsimut naleqqussagaavoq.",
      "essentials": [
        "300 g butterdej",
        "300 ml immuk",
        "100 g sioraasat"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Miss. 12 tærter mikisut",
        "time": "Miss. minutsit 50",
        "ingredients": [
          "300 g butterdej",
          "300 ml immuk",
          "100 g sioraasat",
          "4 manniit sungartaat",
          "1 ss majsstivelse",
          "citronip qalipaa",
          "1 kanelstang"
        ],
        "steps": [
          "Immuk citronip qalipaanik kanelimillu akullugu kissaguk. Mamarsaatissat peerukkit.",
          "Manniit sungartaat, sioraasat stivelse-lu aalaterukkit, immuk kissartoq annikitsukkuutaarlugu akuliullugu. Aalatillugu kissaguk krem kinernissaata tungaanut, nillorseeqqaartillugulu.",
          "Butterdej imullugu aggorlugu tærteformit mikisut iluannut naqillugit siaaruk.",
          "Formit immikkit 240–250 °C-milu kissarsuutip formillu kissassusissamut killiliussaat malillugit iffiorlugit, naqittagaq kajortillunilu krem aalajangersimalernissaata tungaanut."
        ]
      },
      "variants": [
        "Pastéis de Belém Belémimeersuupput immikkut tunisassiat, pastéis de nata-t tamarmik taama taaguuteqanngillat."
      ],
      "serving": [
        "Oqortumik kissartillugit kaneli kaffilu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Formit ulikkaavinnaveersaakkit butterdejilu iffiornissaq sioqqullugu kissatsinnaveersaaruk."
      ]
    }
  },
  "pierogi": {
    "summary": "Polenimi naqittakkamik puussiat tarajortumik imaluunniit tungusunnittumik imallit, nalinginnaasumik uunneqartartut.",
    "body": {
      "overview": "Qajuusanik naqittagaq saattunngorlugu imaanut peqinneqartarpoq. Uani naatsiialik immussuarmillu nutaamik imalik sananeqarpoq.",
      "history": "Pierogi Polenimi nerisassiornermi pingaaruteqarput, juullimi ilaatigut kål-imik svampinillu imallit nerineqartarlutik.",
      "flavor": "Naqittagaq aqitsoq, imaa mamassusilik sakkukitsumillu mamaqartoq.",
      "technique": "Naqittagaq naligiimmik siaaruk sinaavilu matulluarlugit.",
      "essentials": [
        "350 g qajuusat",
        "180 ml imeq kissartoq",
        "1 ss uulia"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 90",
        "ingredients": [
          "350 g qajuusat",
          "180 ml imeq kissartoq",
          "1 ss uulia",
          "400 g naatsiiat",
          "200 g twaróg imaluunniit cottage cheese imia kuutsitaq",
          "1 uanitsoq",
          "taratsut qasilitsullu"
        ],
        "steps": [
          "Qajuusat, imeq, uulia taratsullu naqillugit manissumik naqittagaliarikkit qasuersertillugulu.",
          "Naatsiat uukkit immussuaq uanitsoq siataq akuliullugit aserorterlugit.",
          "Naqittagaq siaaruk ammalortunik aggoruk, immerlugit sinaavilu matulluarlugit.",
          "Immikkoortukkaarlugit imermi tarajulimmi naqittagaq uulluarsimaleqqissaarnissaata tungaanut uukkit."
        ]
      },
      "variants": [
        "Neqimik, surkålimik svampinillu imaluunniit paarnanik allanillu inerititanik imallit."
      ],
      "serving": [
        "Uanitsoq siataq rømme-lu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Imai naqittakkap sinaanut matuneqarnissaanut akornutaasussanngorlugit ilisinaveersaarit."
      ]
    }
  },
  "varenyky": {
    "summary": "Ukrainemi naqittakkamik puussiat imallit, nalinginnaasumik uunneqartartut.",
    "body": {
      "overview": "Qajuusanik naqittagaq ilaatigut naatsiianik, immussuarmik, kål-imik imaluunniit paarnanik imalik.",
      "history": "Varenyky Ukrainemi nerisassiornermi ileqquusumik pingaaruteqartut ilagaat, Polenimilu pieroginut assingullutik.",
      "flavor": "Naqittagaq aqitsoq, naatsiialinnik imalik sakkukitsumik mamassusilik.",
      "technique": "Naqittagaq qasuersertillugu puussiallu uutsinnagit matulluakkit.",
      "essentials": [
        "350 g qajuusat",
        "180 ml imeq",
        "1 ss uulia"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 80",
        "ingredients": [
          "350 g qajuusat",
          "180 ml imeq",
          "1 ss uulia",
          "500 g naatsiiat",
          "2 uanitsut",
          "taratsut",
          "rømme sassaalliutinut"
        ],
        "steps": [
          "Qajuusat, imeq, uulia taratsullu naqillugit manissunngortikkit qasuersertillugulu.",
          "Naatsiat uukkit uanitsut siatat affaat akuliullugit aserorterlugit.",
          "Naqittagaq siaaruk ammalortunik aggoruk, imaanut nillortitamut peqillugu matullugu.",
          "Immikkoortukkaarlugit imermi tarajulimmi naqittagaq uulluarsimaleqqissaarnissaata tungaanut uukkit."
        ]
      },
      "variants": [
        "Surkålimik, immussuarmik nutaamik imaluunniit kirsebærinik imallit tarajortumik imaluunniit tungusunnattumik nerisassiarineqartarput."
      ],
      "serving": [
        "Naatsianik varenyky uanitsunik siatanik rømme-millu ilallugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Puussiat annertuallaamik immernaveersaakkit."
      ]
    }
  },
  "khachapuri": {
    "summary": "Georgiami iffiaq immussuarmik imalik.",
    "body": {
      "overview": "Sumiiffinni assigiinngitsunik ilusilersorneqartarpoq, ilaatigut ammalortumik immussuarmik imalik aamma Adsjariami umiatsiatut ilusilik.",
      "history": "Khachapuri Georgiami nerisassiornermi pingaaruteqarpoq sumiiffinni assigiinngitsunik sanariaaseqarluni.",
      "flavor": "Mamassusilik, tarajortoq aqitsorlu qaava kajortoq.",
      "technique": "Naqittagaq qapulik nikerarsinnaasoq immussuarlu aatsikkuminartoq atukkit.",
      "essentials": [
        "400 g qajuusat",
        "250 ml imeq",
        "5 g qapuk panertoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "2 iffiat",
        "time": "Miss. minutsit 45 + pullatsitsineq",
        "ingredients": [
          "400 g qajuusat",
          "250 ml imeq",
          "5 g qapuk panertoq",
          "1 tsk taratsut",
          "250 g mozzarella",
          "150 g feta",
          "2 manniit",
          "punneq"
        ],
        "steps": [
          "Qajuusat, imeq, qapuk taratsullu naqillugit akulerutikkit, marloriaatingajanngornissaata tungaanut pullatsillugit.",
          "Marlunnut agguaruk, siaaruk umiatsiatullu ilusilersorlugu sinaavi qullarlugit.",
          "Immussuaq aserortigaq agguarlugu ikiguk 220 °C-milu kajortinnissaata tungaanut iffiorlugu.",
          "Iffiornerup naalernerani umiatsiat tamarmik immikkut mannimik aserortillugit ikikkit, manniit aalajangersimalernissaasa tungaanut iffioqqillugit. Punneq annikitsoq qaavanut iliguk."
        ]
      },
      "variants": [
        "Imeruli ammalortuuvoq immussuarmillu imaqarluni. Adjaruli umiatsiatut ammasutut iluseqarpoq. Mozzarella feta-lu Georgiamiut immussuannut angerlarsimaffimmi taarsiutitut atorneqarput."
      ],
      "serving": [
        "Kissartillugu sassaalliutigiuk, amerlanernut agguarneqarsinnaavoq."
      ],
      "commonMistakes": [
        "Iffiat immussuaq kuunnginniassammat annertuallaamik immernaveersaakkit."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
