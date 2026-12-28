import { foodDishCatalog } from "./catalog";
import type { FoodDishCatalogEntry } from "./types";

const productionBackedMatlystDishes: readonly FoodDishCatalogEntry[] = [
  {
    id: "mandu",
    name: "Mandu",
    query: "mandu",
    aliases: ["deep-fried mandu", "deep fried mandu"],
    cuisine: "Koreansk",
    region: "Korea",
    explorerPriority: 86,
  },
  {
    id: "chicken-inasal",
    name: "Chicken inasal",
    query: "chicken inasal",
    aliases: ["inasal"],
    cuisine: "Filippinsk",
    region: "Filippinene",
    explorerPriority: 96,
  },
  {
    id: "sinuglaw",
    name: "Sinuglaw",
    query: "sinuglaw",
    aliases: [],
    cuisine: "Filippinsk",
    region: "Filippinene",
    explorerPriority: 84,
  },
  {
    id: "siomai",
    name: "Siomai",
    query: "siomai",
    aliases: [],
    cuisine: "Filippinsk",
    region: "Filippinene",
    explorerPriority: 82,
  },
  {
    id: "pinakbet",
    name: "Pinakbet",
    query: "pinakbet",
    aliases: [],
    cuisine: "Filippinsk",
    region: "Filippinene",
    explorerPriority: 78,
  },
  {
    id: "bolinhos-de-bacalhau",
    name: "Bolinhos de bacalhau",
    query: "bolinhos de bacalhau",
    aliases: ["bolinho de bacalhau"],
    cuisine: "Brasiliansk",
    region: "Brasil",
    explorerPriority: 92,
  },
  {
    id: "mandioca-frita",
    name: "Mandioca frita",
    query: "mandioca frita",
    aliases: [],
    cuisine: "Brasiliansk",
    region: "Brasil",
    explorerPriority: 88,
  },
  {
    id: "frango-a-passarinho",
    name: "Frango a passarinho",
    query: "frango a passarinho",
    aliases: [],
    cuisine: "Brasiliansk",
    region: "Brasil",
    explorerPriority: 86,
  },
  {
    id: "camarao-alho-oleo",
    name: "Camarão ao alho e óleo",
    query: "camarao ao alho e oleo",
    aliases: ["camarão ao alho e óleo"],
    cuisine: "Brasiliansk",
    region: "Brasil",
    explorerPriority: 82,
  },
  {
    id: "momo",
    name: "Momo",
    query: "momo",
    aliases: ["mo mo", "chicken mo mo", "green mo mo", "chicken mo mo dumplings"],
    cuisine: "Nepalsk",
    region: "Nepal",
    explorerPriority: 100,
  },
  {
    id: "jhol-momo",
    name: "Jhol momo",
    query: "jhol momo",
    aliases: ["jhol mo mo", "chicken jhol mo mo", "green jhol mo mo"],
    cuisine: "Nepalsk",
    region: "Nepal",
    explorerPriority: 96,
  },
  {
    id: "nepali-chowmein",
    name: "Chowmein",
    query: "chowmein",
    aliases: ["chicken chowmein", "veg chowmein"],
    cuisine: "Nepalsk",
    region: "Nepal",
    explorerPriority: 88,
  },
  {
    id: "sekuwa",
    name: "Sekuwa",
    query: "sekuwa",
    aliases: ["pork sekuwa"],
    cuisine: "Nepalsk",
    region: "Nepal",
    explorerPriority: 86,
  },
  {
    id: "choila",
    name: "Choila",
    query: "choila",
    aliases: ["choila chicken"],
    cuisine: "Nepalsk",
    region: "Nepal",
    explorerPriority: 82,
  },
  {
    id: "jhaneko-dal",
    name: "Jhaneko dal",
    query: "jhaneko dal",
    aliases: [],
    cuisine: "Nepalsk",
    region: "Nepal",
    explorerPriority: 78,
  },
  {
    id: "lahori-karahi",
    name: "Lahori karahi",
    query: "lahori karahi",
    aliases: ["lahori lam karahi fresh", "karahi"],
    cuisine: "Pakistansk",
    region: "Lahore",
    explorerPriority: 98,
  },
  {
    id: "chapli-kebab",
    name: "Chapli kebab",
    query: "chapli kebab",
    aliases: [],
    cuisine: "Pakistansk",
    region: "Lahore",
    explorerPriority: 94,
  },
  {
    id: "saag-paneer",
    name: "Saag paneer",
    query: "saag paneer",
    aliases: [],
    cuisine: "Pakistansk",
    region: "Lahore",
    explorerPriority: 86,
  },
  {
    id: "pakistani-mix-grill",
    name: "Mix grill",
    query: "mix grill",
    aliases: ["mixed grill"],
    cuisine: "Pakistansk",
    region: "Lahore",
    explorerPriority: 82,
  },
  {
    id: "koobideh",
    name: "Koobideh",
    query: "koobideh",
    aliases: [],
    cuisine: "Persisk",
    region: "Iran",
    explorerPriority: 100,
  },
  {
    id: "zereshk-polo",
    name: "Zereshk polo",
    query: "zereshk polo",
    aliases: ["zereshk polo ba morgh"],
    cuisine: "Persisk",
    region: "Iran",
    explorerPriority: 94,
  },
  {
    id: "kashke-bademjan",
    name: "Kashke bademjan",
    query: "kashke bademjan",
    aliases: [],
    cuisine: "Persisk",
    region: "Iran",
    explorerPriority: 90,
  },
  {
    id: "mirza-ghasemi",
    name: "Mirza ghasemi",
    query: "mirza ghasemi",
    aliases: [],
    cuisine: "Persisk",
    region: "Iran",
    explorerPriority: 86,
  },
  {
    id: "joojeh",
    name: "Joojeh",
    query: "joojeh",
    aliases: [],
    cuisine: "Persisk",
    region: "Iran",
    explorerPriority: 82,
  },
  {
    id: "baghali-polo",
    name: "Baghali polo",
    query: "baghali polo",
    aliases: ["baghali polo ba mahiche", "baghali polo ba gardan", "baghali polo ba mahiche gardan"],
    cuisine: "Persisk",
    region: "Iran",
    explorerPriority: 78,
  },
  {
    id: "uzbek-plov",
    name: "Usbekisk plov",
    query: "usbekisk plov",
    aliases: ["plov", "vegetar usbekisk plov"],
    cuisine: "Usbekisk",
    region: "Usbekistan",
    explorerPriority: 100,
  },
  {
    id: "lagman",
    name: "Lagman",
    query: "lagman",
    aliases: ["stekt lagman"],
    cuisine: "Usbekisk",
    region: "Usbekistan",
    explorerPriority: 96,
  },
  {
    id: "qazon-kebab",
    name: "Qazon kebab",
    query: "qazon kebab",
    aliases: ["usbekisk qazon kebab", "oksehale qazon kebab", "kylling qazon kebab"],
    cuisine: "Usbekisk",
    region: "Usbekistan",
    explorerPriority: 92,
  },
  {
    id: "manty",
    name: "Manty",
    query: "manty",
    aliases: ["stekt manty"],
    cuisine: "Usbekisk",
    region: "Usbekistan",
    explorerPriority: 88,
  },
  {
    id: "uzbek-samosa",
    name: "Samosa",
    query: "samosa",
    aliases: ["biff samosa"],
    cuisine: "Usbekisk",
    region: "Usbekistan",
    explorerPriority: 80,
  },
  {
    id: "kotlet-schabowy",
    name: "Kotlet schabowy",
    query: "kotlet schabowy",
    aliases: ["kotlet schabowy panierowany"],
    cuisine: "Polsk",
    region: "Polen",
    explorerPriority: 92,
  },
  {
    id: "nalesniki",
    name: "Naleśniki",
    query: "nalesniki",
    aliases: ["naleśniki", "nalesniki z serem"],
    cuisine: "Polsk",
    region: "Polen",
    explorerPriority: 84,
  },
  {
    id: "kielbasa",
    name: "Kiełbasa",
    query: "kielbasa",
    aliases: ["kiełbasa", "kiełbasa z grilla z cebulką pieczywo"],
    cuisine: "Polsk",
    region: "Polen",
    explorerPriority: 80,
  },
  {"id":"banh-hoi-thit-nuong","name":"Bánh hỏi thịt nướng","query":"banh hoi thit nuong","aliases":["bánh hỏi thịt nướng","banh hoi thit nuong"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"mi-quang","name":"Mì Quảng","query":"mi quang","aliases":["mì quảng","my quang"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"banh-khot","name":"Bánh khọt","query":"banh khot","aliases":["bánh khọt"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"causa","name":"Causa","query":"causa","aliases":["causa limeña","causa limena","causa rellena"],"cuisine":"Peruansk","region":"Peru","explorerPriority":80},
  {"id":"papa-a-la-huancaina","name":"Papa a la huancaína","query":"papa a la huancaina","aliases":["papa a la huancaína","papas a la huancaina"],"cuisine":"Peruansk","region":"Peru","explorerPriority":80},
  {"id":"canh-chua-ca","name":"Canh chua cá","query":"canh chua ca","aliases":["canh chua cá"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"xoi-ga","name":"Xôi gà","query":"xoi ga","aliases":["xôi gà"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"nem-nuong","name":"Nem nướng","query":"nem nuong","aliases":["nem nướng"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"che-bap","name":"Chè bắp","query":"che bap","aliases":["chè bắp"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"che-chuoi","name":"Chè chuối","query":"che chuoi","aliases":["chè chuối"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"banh-beo","name":"Bánh bèo","query":"banh beo","aliases":["bánh bèo"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"banh-da-lon","name":"Bánh da lợn","query":"banh da lon","aliases":["bánh da lợn"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"bo-luc-lac","name":"Bò lúc lắc","query":"bo luc lac","aliases":["bò lúc lắc"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"ca-kho-to","name":"Cá kho tộ","query":"ca kho to","aliases":["cá kho tộ"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"che-dau-do","name":"Chè đậu đỏ","query":"che dau do","aliases":["chè đậu đỏ"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"banh-bao","name":"Bánh bao","query":"banh bao","aliases":["bánh bao","banh bao thit"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"bun-mam","name":"Bún mắm","query":"bun mam","aliases":["bún mắm"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"bun-thang","name":"Bún thang","query":"bun thang","aliases":["bún thang"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"banh-gio","name":"Bánh giò","query":"banh gio","aliases":["bánh giò"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"banh-pia","name":"Bánh pía","query":"banh pia","aliases":["bánh pía"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"banh-tieu","name":"Bánh tiêu","query":"banh tieu","aliases":["bánh tiêu"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"bot-chien","name":"Bột chiên","query":"bot chien","aliases":["bột chiên"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"banh-flan","name":"Bánh flan","query":"banh flan","aliases":["bánh flan"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"banh-duc","name":"Bánh đúc nóng","query":"banh duc nong","aliases":["bánh đúc nóng","banh duc"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"bun-oc","name":"Bún ốc","query":"bun oc","aliases":["bún ốc"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"banh-canh-cua","name":"Bánh canh cua","query":"banh canh cua","aliases":["bánh canh cua"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"banh-com","name":"Bánh cốm","query":"banh com","aliases":["bánh cốm"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"xoi-xeo","name":"Xôi xéo","query":"xoi xeo","aliases":["xôi xéo"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"banh-it","name":"Bánh ít","query":"banh it","aliases":["bánh ít"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  {"id":"bun-moc","name":"Bún mọc","query":"bun moc","aliases":["bún mọc"],"cuisine":"Asiatisk","region":"Vietnam","explorerPriority":80},
  { id: "sinigang-na-baboy", name: "Sinigang na baboy", query: "sinigang na baboy", aliases: ["pork sinigang"], cuisine: "Asiatisk", region: "Filippinene", explorerPriority: 80 },
  { id: "enchiladas-verdes", name: "Enchiladas verdes", query: "enchiladas verdes", aliases: ["green enchiladas"], cuisine: "Meksikansk", region: "Mexico", explorerPriority: 80 },
  {"id":"lapskaus","name":"Lapskaus","query":"lapskaus","aliases":[],"cuisine":"Norsk","region":"Norge","explorerPriority":80},
  // https://www.spain.info/en/recipe/fabada/
  { id: "fabada", name: "Fabada asturiana", query: "fabada asturiana", aliases: [], cuisine: "Spansk", region: "Asturias, Spania", explorerPriority: 80 },
  // https://www.spain.info/en/recipe/cod-pil-pil/
  { id: "bacalao-al-pil-pil", name: "Bacalao al pil-pil", query: "bacalao al pil pil", aliases: [], cuisine: "Spansk", region: "Baskerland, Spania", explorerPriority: 80 },
  // https://www.spain.info/en/recipe/salmorejo/
  { id: "salmorejo", name: "Salmorejo", query: "salmorejo", aliases: [], cuisine: "Spansk", region: "Andalusia, Spania", explorerPriority: 80 },
  // https://www.spain.info/en/recipe/pulpo-feira/
  { id: "pulpo-a-feira", name: "Pulpo a feira", query: "pulpo a feira", aliases: [], cuisine: "Spansk", region: "Galicia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/escalivada/
  { id: "escalivada", name: "Escalivada", query: "escalivada", aliases: [], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/migas-perolico/
  { id: "migas-en-perolico", name: "Migas en perolico", query: "migas en perolico", aliases: [], cuisine: "Spansk", region: "Aragón, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/pisto-manchego-con-huevos/
  { id: "pisto-manchego", name: "Pisto manchego", query: "pisto manchego", aliases: [], cuisine: "Spansk", region: "Castilla-La Mancha, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/marmitako/
  { id: "marmitako", name: "Marmitako", query: "marmitako", aliases: [], cuisine: "Spansk", region: "Baskerland, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/fideua/
  { id: "fideua", name: "Fideuà", query: "fideua", aliases: [], cuisine: "Spansk", region: "Valencia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/merluza-salsa-verde/
  { id: "merluza-en-salsa-verde", name: "Merluza en salsa verde", query: "merluza en salsa verde", aliases: [], cuisine: "Spansk", region: "Baskerland, Spania", explorerPriority: 80 },
  // https://www.catalunya.com/en/continguts/article/catalan-cream-sweet-essence-1747398662894
  { id: "crema-catalana", name: "Crema catalana", query: "crema catalana", aliases: [], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/cherne-encebollado-con-papas-arrugas/
  { id: "papas-arrugadas", name: "Papas arrugadas", query: "papas arrugadas", aliases: [], cuisine: "Spansk", region: "Kanariøyene, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/patatas-la-riojana/
  { id: "patatas-a-la-riojana", name: "Patatas a la riojana", query: "patatas a la riojana", aliases: [], cuisine: "Spansk", region: "La Rioja, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/ajoblanco/
  { id: "ajoblanco", name: "Ajoblanco", query: "ajoblanco", aliases: [], cuisine: "Spansk", region: "Andalusia, Spania", explorerPriority: 80 },
  // https://turismoyaceite.dopriegodecordoba.es/wp-content/uploads/2023/04/recetario-turismo-y-aceite-2023.pdf#page=81
  { id: "flamenquin", name: "Flamenquín", query: "flamenquin", aliases: [], cuisine: "Spansk", region: "Córdoba, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/cocido-madrileno/
  { id: "cocido-madrileno", name: "Cocido madrileño", query: "cocido madrileno", aliases: [], cuisine: "Spansk", region: "Madrid, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/rabo-toro/
  { id: "rabo-de-toro", name: "Rabo de toro", query: "rabo de toro", aliases: [], cuisine: "Spansk", region: "Córdoba, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/caldo-gallego/
  { id: "caldo-gallego", name: "Caldo gallego", query: "caldo gallego", aliases: ["caldo galego"], cuisine: "Spansk", region: "Galicia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/tarta-santiago/
  { id: "tarta-de-santiago", name: "Tarta de Santiago", query: "tarta de santiago", aliases: [], cuisine: "Spansk", region: "Galicia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/escudella-carn-olla-cocido-catalan/
  { id: "escudella-catalana", name: "Escudella catalana", query: "escudella catalana", aliases: ["escudella i carn d'olla"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/empanada-millo-con-berberechos/
  { id: "empanada-de-millo-con-berberechos", name: "Empanada de millo con berberechos", query: "empanada de millo con berberechos", aliases: [], cuisine: "Spansk", region: "Galicia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/zarangollo-murciano/
  { id: "zarangollo-murciano", name: "Zarangollo murciano", query: "zarangollo murciano", aliases: ["zarangollo"], cuisine: "Spansk", region: "Murcia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/descubrir-espana/platos-gastronomia-tradicional-espana/
  { id: "michirones", name: "Michirones", query: "michirones", aliases: [], cuisine: "Spansk", region: "Murcia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/olla-pava-con-pelotas/
  { id: "olla-de-pava-con-pelotas", name: "Olla de pava con pelotas", query: "olla de pava con pelotas", aliases: [], cuisine: "Spansk", region: "Murcia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/paparajotes/
  { id: "paparajotes", name: "Paparajotes", query: "paparajotes", aliases: [], cuisine: "Spansk", region: "Murcia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/top/que-comer-en-region-de-murcia/
  { id: "marinera-murciana", name: "Marinera murciana", query: "marinera murciana", aliases: [], cuisine: "Spansk", region: "Murcia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/top/que-comer-en-region-de-murcia/
  { id: "pastel-de-carne-murciano", name: "Pastel de carne murciano", query: "pastel de carne murciano", aliases: [], cuisine: "Spansk", region: "Murcia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/descubrir-espana/platos-gastronomia-tradicional-espana/
  { id: "olla-gitana", name: "Olla gitana", query: "olla gitana", aliases: [], cuisine: "Spansk", region: "Murcia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/top/que-comer-en-region-de-murcia/
  { id: "ensalada-murciana", name: "Ensalada murciana", query: "ensalada murciana", aliases: ["mojete", "moje murciano"], cuisine: "Spansk", region: "Murcia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/top/que-comer-en-region-de-murcia/
  { id: "arroz-con-costillejas", name: "Arroz con costillejas", query: "arroz con costillejas", aliases: [], cuisine: "Spansk", region: "Murcia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/top/que-comer-en-region-de-murcia/
  { id: "asado-de-pierna", name: "Asado de pierna", query: "asado de pierna", aliases: [], cuisine: "Spansk", region: "Murcia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/arroz-caldero/
  { id: "arroz-en-caldero", name: "Arroz en caldero", query: "arroz en caldero", aliases: ["arroz del Mar Menor"], cuisine: "Spansk", region: "Murcia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/top/que-comer-en-region-de-murcia/
  { id: "pulpo-al-horno", name: "Pulpo al horno", query: "pulpo al horno", aliases: [], cuisine: "Spansk", region: "Murcia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/tocino-cielo/
  { id: "tocino-de-cielo", name: "Tocino de cielo", query: "tocino de cielo", aliases: [], cuisine: "Spansk", region: "Andalucía, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/esqueixada-bacalao/
  { id: "esqueixada-catalana", name: "Esqueixada catalana", query: "esqueixada catalana", aliases: ["esqueixada de bacallà", "esqueixada de bacalao"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.spain.info/es/receta/bacalao-con-samfaina/
  { id: "bacalao-con-samfaina", name: "Bacalao con samfaina", query: "bacalao con samfaina", aliases: ["bacallà amb samfaina"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.catalunya.com/en/continguts/article/fricando-amb-moixernons-26-1-75
  { id: "fricando-amb-moixernons", name: "Fricandó amb moixernons", query: "fricandó amb moixernons", aliases: ["fricandó"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.catalunya.com/en/continguts/article/suquet-de-peix-26-1-15
  { id: "suquet-de-peix", name: "Suquet de peix", query: "suquet de peix", aliases: ["suquet de pescado"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.barcelona.cat/culturapopular/ca/festes-i-tradicions/gastronomia/coca-de-recapte
  { id: "coca-de-recapte", name: "Coca de recapte", query: "coca de recapte", aliases: ["coca de recapte amb arengada"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://continguts-www.barcelona.cat/internationalwelcome/sites/default/files/Travel_Notebook_ENG.pdf#page=19
  { id: "botifarra-amb-mongetes", name: "Botifarra amb mongetes", query: "botifarra amb mongetes", aliases: ["butifarra con judías", "butifarra con alubias"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.catalunya.com/ca/continguts/article/setembre-arros-catalunya-1766059808521
  { id: "arros-negre", name: "Arròs negre", query: "arròs negre", aliases: ["arroz negro", "arros negre"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.gastroteca.cat/receptes/empedrat/
  { id: "empedrat", name: "Empedrat", query: "empedrat", aliases: ["empedrat de bacallà"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.spain.info/en/destination/sitges/
  { id: "xato", name: "Xató", query: "xató", aliases: ["xato"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.3cat.cat/tv3/cuines/recepta/pollastre-amb-escamarlans/1665/
  { id: "pollastre-amb-escamarlans", name: "Pollastre amb escamarlans", query: "pollastre amb escamarlans", aliases: ["pollo con cigalas"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://gremipeixaters.cat/sepia-amb-mandonguilles/
  { id: "mandonguilles-amb-sepia", name: "Mandonguilles amb sèpia", query: "mandonguilles amb sèpia", aliases: ["sèpia amb mandonguilles"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.vilanovaturisme.cat/gastronomia/all_cremat
  { id: "all-cremat", name: "All cremat", query: "all cremat", aliases: ["all cremat de peix"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.gastroteca.cat/receptes/arros-caldos-amb-llamantol/
  { id: "arros-caldos-amb-llamantol", name: "Arròs caldós amb llamàntol", query: "arròs caldós amb llamàntol", aliases: ["arroz caldoso con bogavante"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.catalunya.com/en/continguts/article/panellets-23-1-28
  { id: "panellets", name: "Panellets", query: "panellets", aliases: ["panellets de pinyons"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.catalunya.com/en/continguts/article/carquinyolis-26-1-62
  { id: "carquinyolis", name: "Carquinyolis", query: "carquinyolis", aliases: ["almond biscotti"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.catalunya.com/en/continguts/article/cargols-a-la-llauna-26-1-61
  { id: "cargols-a-la-llauna", name: "Cargols a la llauna", query: "cargols a la llauna", aliases: ["caragols a la llauna"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.3cat.cat/tv3/cuines/recepta/canelons-despinacs-a-la-catalana/9131/
  { id: "canelons-despinacs", name: "Canelons d’espinacs", query: "canelons d’espinacs", aliases: ["canelones de espinacas","canelons d'espinacs"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.gastroteca.cat/productes-agroalimentaris/calcot-de-valls/
  { id: "calcots-amb-romesco", name: "Calçots amb romesco", query: "calçots amb romesco", aliases: ["calçotada"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.gastroteca.cat/receptes/faves-ofegades/
  { id: "faves-ofegades", name: "Faves ofegades", query: "faves ofegades", aliases: ["faves a la catalana"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.catalunya.com/en/continguts/article/espinacs-a-la-catalana-26-1-70
  { id: "espinacs-a-la-catalana", name: "Espinacs a la catalana", query: "espinacs a la catalana", aliases: ["espinacas a la catalana"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.3cat.cat/tv3/cuines/recepta/cassola-de-peix-amb-romesco/296/
  { id: "romesco-de-peix", name: "Romesco de peix", query: "romesco de peix", aliases: ["romesco de pescado"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.3cat.cat/tv3/cuines/recepta/arros-a-banda/1519/
  { id: "arros-a-banda", name: "Arròs a banda", query: "arròs a banda", aliases: ["arroz a banda"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.3cat.cat/tv3/cuines/recepta/sarsuela/6302/
  { id: "sarsuela", name: "Sarsuela", query: "sarsuela", aliases: ["zarzuela de mariscos"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.gastroteca.cat/receptes/anec-amb-peres/
  { id: "anec-amb-peres", name: "Ànec amb peres", query: "ànec amb peres", aliases: ["pato con peras"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.3cat.cat/tv3/cuines/recepta/bacalla-a-la-llauna/17615/
  { id: "bacalla-a-la-llauna", name: "Bacallà a la llauna", query: "bacallà a la llauna", aliases: ["bacalao a la llauna"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.catalunya.com/ca/continguts/article/postres-catalanes-1792763030163
  { id: "mel-i-mato", name: "Mel i mató", query: "mel i mató", aliases: ["miel y mató"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.catalunya.com/ca/continguts/article/postres-catalanes-1792763030163
  { id: "xuixo-de-girona", name: "Xuixo de Girona", query: "xuixo de girona", aliases: ["xuixo"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.3cat.cat/tv3/cuines/recepta/cassola-de-tros/3915/
  { id: "cassola-de-tros", name: "Cassola de tros", query: "cassola de tros", aliases: [], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.gastroteca.cat/receptes/capipota/
  { id: "capipota-amb-cigrons", name: "Capipota amb cigrons", query: "capipota amb cigrons", aliases: ["cap i pota amb cigrons"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.gastroteca.cat/receptes/sardines-en-escabetx/
  { id: "sardines-en-escabetx", name: "Sardines en escabetx", query: "sardines en escabetx", aliases: ["sardinas en escabeche"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.gastroteca.cat/receptes/arros-a-la-cassola/
  { id: "arros-a-la-cassola", name: "Arròs a la cassola", query: "arròs a la cassola", aliases: [], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.3cat.cat/tv3/cuines/recepta/fideus-a-la-cassola/8919/
  { id: "fideus-a-la-cassola", name: "Fideus a la cassola", query: "fideus a la cassola", aliases: ["fideus a la catalana"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.catalunya.com/en/continguts/article/pa-amb-tomaquet-i-anxoves-26-1-82
  { id: "pa-amb-tomaquet-i-anxoves", name: "Pa amb tomàquet i anxoves", query: "pa amb tomàquet i anxoves", aliases: ["pa amb tomàquet amb anxoves"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.gastroteca.cat/receptes/cigrons-a-la-catalana-la-seu-durgell/
  { id: "cigrons-a-la-catalana", name: "Cigrons a la catalana", query: "cigrons a la catalana", aliases: [], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.visitcadaques.org/img/documents/Cadaques_FRA_ENG_DEU_4ta_Edicion.pdf#page=10
  { id: "taps-de-cadaques", name: "Taps de Cadaqués", query: "taps de cadaqués", aliases: ["taps de cadaques"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.gastroteca.cat/receptes/coca-de-sant-joan/
  { id: "coca-de-sant-joan", name: "Coca de Sant Joan", query: "coca de sant joan", aliases: ["coca de san juan"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.spain.info/en/recipe/menjar-blanc/
  { id: "menjar-blanc", name: "Menjar blanc", query: "menjar blanc", aliases: ["menjablanc de reus"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.gastroteca.cat/receptes/cargols-amb-peus-de-porc/
  { id: "cargols-amb-peus-de-porc", name: "Cargols amb peus de porc", query: "cargols amb peus de porc", aliases: [], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.gastroteca.cat/productes-agroalimentaris/coca-de-llardons/
  { id: "coca-de-llardons", name: "Coca de llardons", query: "coca de llardons", aliases: [], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.3cat.cat/tv3/cuines/recepta/xato/2954/
  { id: "truita-de-mongetes", name: "Truita de mongetes", query: "truita de mongetes", aliases: [], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.3cat.cat/tv3/cuines/recepta/conill-amb-cargols/8313/
  { id: "conill-amb-cargols", name: "Conill amb cargols", query: "conill amb cargols", aliases: [], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.3cat.cat/tv3/cuines/recepta/bacalla-amb-panses-pinyons-i-tapadora/320/
  { id: "bacalla-amb-panses-i-pinyons", name: "Bacallà amb panses i pinyons", query: "bacallà amb panses i pinyons", aliases: [], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.gastroteca.cat/wp-content/uploads/CAT-Apats_Catalunya-manual.pdf#page=122
  { id: "bunyols-de-vent", name: "Bunyols de vent", query: "bunyols de vent", aliases: ["buñuelos de viento"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.gastroteca.cat/receptes/arros-de-muntanya-bescaran/
  { id: "arros-de-muntanya", name: "Arròs de muntanya", query: "arròs de muntanya", aliases: [], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.3cat.cat/3cat/canelons-rostits-tradicionals-de-la-ma-del-xef-jan-fargas/video/6375452/
  { id: "canelons-de-sant-esteve", name: "Canelons de Sant Esteve", query: "canelons de sant esteve", aliases: ["canelons de rostit"], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.gastroteca.cat/productes-agroalimentaris/botifarra-de-perol/
  { id: "botifarra-de-perol", name: "Botifarra de perol", query: "botifarra de perol", aliases: [], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // https://www.3cat.cat/tv3/cuines/recepta/sopa-de-farigola/8600/
  { id: "sopa-de-farigola", name: "Sopa de farigola", query: "sopa de farigola", aliases: [], cuisine: "Spansk", region: "Catalonia, Spania", explorerPriority: 80 },
  // Menu-priority batch 393–402: reviewed distinct motifs; originals retained in assets.
  { id: "hamburger", name: "Hamburger", query: "hamburger", aliases: [], cuisine: "Amerikansk", region: "USA", explorerPriority: 90 },
  { id: "kebabtallerken", name: "Kebabtallerken", query: "kebabtallerken", aliases: ["kebab tallerken"], cuisine: "Midtøsten", region: "Norge", explorerPriority: 90 },
  { id: "pizza-pepperoni", name: "Pepperonipizza", query: "pepperonipizza", aliases: ["pizza pepperoni"], cuisine: "Italiensk", region: "Italia / USA", explorerPriority: 90 },
  { id: "pizza-capricciosa", name: "Capricciosa", query: "pizza capricciosa", aliases: ["capricciosa"], cuisine: "Italiensk", region: "Skandinavisk variant", explorerPriority: 90 },
  { id: "chicken-nuggets", name: "Chicken nuggets", query: "chicken nuggets", aliases: ["kyllingnuggets"], cuisine: "Amerikansk", region: "USA", explorerPriority: 90 },
  { id: "pizza-hawaii", name: "Hawaiipizza", query: "hawaiipizza", aliases: ["pizza hawaii"], cuisine: "Italiensk", region: "Canada", explorerPriority: 90 },
  { id: "edamame", name: "Edamame", query: "edamame", aliases: [], cuisine: "Japansk", region: "Japan", explorerPriority: 90 },
  { id: "fish-and-chips", name: "Fish and chips", query: "fish and chips", aliases: ["fish & chips"], cuisine: "Britisk", region: "Storbritannia", explorerPriority: 90 },
  { id: "chicken-korma", name: "Kylling korma", query: "kylling korma", aliases: ["chicken korma"], cuisine: "Indisk", region: "Sør-Asia", explorerPriority: 90 },
  { id: "biffsnadder", name: "Biffsnadder", query: "biffsnadder", aliases: [], cuisine: "Nordisk", region: "Norge", explorerPriority: 90 },
  // Menu-priority batch 403–412. Qualified names avoid unrelated menu dishes.
  { id: "pizza-kebab", name: "Kebabpizza", query: "kebabpizza", aliases: ["kebab pizza"], cuisine: "Italiensk", region: "Skandinavia", explorerPriority: 90 },
  { id: "pizza-diavola", name: "Pizza diavola", query: "pizza diavola", aliases: [], cuisine: "Italiensk", region: "Italia", explorerPriority: 90 },
  { id: "pizza-quattro-formaggi", name: "Quattro formaggi", query: "pizza quattro formaggi", aliases: ["quattro formaggi"], cuisine: "Italiensk", region: "Italia", explorerPriority: 90 },
  { id: "vegetar-varruller", name: "Vegetariske vårruller", query: "vegetariske vårruller", aliases: ["vegetar vårruller", "vegetarian spring rolls"], cuisine: "Asiatisk", region: "Øst-Asia", explorerPriority: 90 },
  { id: "onion-rings", name: "Løkringer", query: "løkringer", aliases: ["onion rings"], cuisine: "Amerikansk", region: "USA", explorerPriority: 90 },
  { id: "calzone", name: "Calzone", query: "calzone", aliases: [], cuisine: "Italiensk", region: "Italia", explorerPriority: 90 },
  { id: "kyllingsalat", name: "Kyllingsalat", query: "kyllingsalat", aliases: ["chicken salad"], cuisine: "Nordisk", region: "Norge", explorerPriority: 90 },
  { id: "mango-chicken-curry", name: "Kylling i mangosaus", query: "kylling i mangosaus", aliases: ["mango chicken curry"], cuisine: "Indisk", region: "Sør-Asia", explorerPriority: 90 },
  { id: "mozzarella-sticks", name: "Mozzarellasticks", query: "mozzarellasticks", aliases: ["mozzarella sticks"], cuisine: "Amerikansk", region: "USA", explorerPriority: 90 },
  { id: "gresk-salat", name: "Gresk salat", query: "gresk salat", aliases: ["greek salad", "horiatiki"], cuisine: "Gresk", region: "Hellas", explorerPriority: 90 },
  // Menu-priority batch 413–422. Qualified names avoid unrelated menu dishes.
  { id: "chili-cheese-bites", name: "Chili cheese-biter", query: "chili cheese bites", aliases: ["chili cheese-biter"], cuisine: "Amerikansk", region: "USA", explorerPriority: 90 },
  { id: "gulrotkake", name: "Gulrotkake", query: "gulrotkake", aliases: ["carrot cake"], cuisine: "Nordisk", region: "Norden", explorerPriority: 90 },
  { id: "bananbrod", name: "Bananbrød", query: "bananbrød", aliases: ["banana bread"], cuisine: "Amerikansk", region: "USA", explorerPriority: 90 },
  { id: "lamb-korma", name: "Lam korma", query: "lam korma", aliases: ["lamb korma"], cuisine: "Indisk", region: "Sør-Asia", explorerPriority: 90 },
  { id: "brownie", name: "Brownie", query: "brownie", aliases: ["brownies"], cuisine: "Amerikansk", region: "USA", explorerPriority: 90 },
  { id: "kanelbolle", name: "Kanelbolle", query: "kanelbolle", aliases: ["cinnamon bun", "kanelbulle"], cuisine: "Nordisk", region: "Norden", explorerPriority: 90 },
  { id: "sashimi", name: "Sashimi", query: "sashimi", aliases: [], cuisine: "Japansk", region: "Japan", explorerPriority: 90 },
  { id: "kyllingsnadder", name: "Kyllingsnadder", query: "kyllingsnadder", aliases: [], cuisine: "Nordisk", region: "Norge", explorerPriority: 90 },
  { id: "blabaermuffin", name: "Blåbærmuffin", query: "blåbærmuffin", aliases: ["blueberry muffin"], cuisine: "Amerikansk", region: "USA", explorerPriority: 90 },
  { id: "club-sandwich", name: "Club sandwich", query: "club sandwich", aliases: [], cuisine: "Amerikansk", region: "USA", explorerPriority: 90 },
  // Menu-priority batch 423–432. Qualified names avoid unrelated menu dishes.
  { id: "caesar-salad", name: "Cæsarsalat", query: "cæsarsalat", aliases: ["caesar salad", "caesarsalat"], cuisine: "Amerikansk", region: "Mexico / USA", explorerPriority: 90 },
  { id: "pizza-taco", name: "Tacopizza", query: "tacopizza", aliases: ["taco pizza"], cuisine: "Italiensk", region: "Skandinavia", explorerPriority: 90 },
  { id: "fish-burger", name: "Fiskeburger", query: "fiskeburger", aliases: ["fish burger"], cuisine: "Nordisk", region: "Norden", explorerPriority: 90 },
  { id: "chocolate-cookie", name: "Sjokoladecookies", query: "sjokoladecookies", aliases: ["chocolate cookie", "chocolate cookies"], cuisine: "Amerikansk", region: "USA", explorerPriority: 90 },
  { id: "garlic-bread", name: "Hvitløksbrød", query: "hvitløksbrød", aliases: ["garlic bread"], cuisine: "Italiensk", region: "Italia", explorerPriority: 90 },
  { id: "lamb-tikka-masala", name: "Lam tikka masala", query: "lam tikka masala", aliases: ["lamb tikka masala"], cuisine: "Indisk", region: "Sør-Asia", explorerPriority: 90 },
  { id: "pizza-parmigiana", name: "Pizza parmigiana", query: "pizza parmigiana", aliases: [], cuisine: "Italiensk", region: "Italia", explorerPriority: 90 },
  { id: "panna-cotta", name: "Panna cotta", query: "panna cotta", aliases: [], cuisine: "Italiensk", region: "Italia", explorerPriority: 90 },
  { id: "croissant", name: "Croissant", query: "croissant", aliases: [], cuisine: "Fransk", region: "Frankrike", explorerPriority: 90 },
  { id: "nachos", name: "Nachos", query: "nachos", aliases: [], cuisine: "Mexicansk", region: "Mexico", explorerPriority: 90 },
  // Reviewed menu-priority batch 433–442.
  { id: "pizza-vegetar", name: "Vegetarpizza", query: "vegetarpizza", aliases: ["vegetar pizza", "vegetarian pizza"], cuisine: "Italiensk", region: "Italia", explorerPriority: 90 },
  { id: "pizza-chicken", name: "Kyllingpizza", query: "kyllingpizza", aliases: ["kylling pizza", "chicken pizza"], cuisine: "Italiensk", region: "Italia", explorerPriority: 90 },
  { id: "pizza-quattro-stagioni", name: "Quattro stagioni", query: "pizza quattro stagioni", aliases: ["quattro stagioni"], cuisine: "Italiensk", region: "Italia", explorerPriority: 90 },
  { id: "falafel-wrap", name: "Falafelrull", query: "falafelrull", aliases: ["falafel i rull", "falafel wrap"], cuisine: "Midtøsten", region: "Midtøsten", explorerPriority: 90 },
  { id: "chicken-karaage", name: "Chicken karaage", query: "chicken karaage", aliases: ["kylling karaage"], cuisine: "Japansk", region: "Japan", explorerPriority: 90 },
  { id: "pecan-pie", name: "Pecanpai", query: "pecanpai", aliases: ["pecan pie"], cuisine: "Amerikansk", region: "USA", explorerPriority: 90 },
  { id: "omelett", name: "Omelett", query: "omelett", aliases: ["omelette"], cuisine: "Fransk", region: "Frankrike", explorerPriority: 90 },
  { id: "belgian-waffle", name: "Belgisk vaffel", query: "belgisk vaffel", aliases: ["belgian waffle"], cuisine: "Belgisk", region: "Belgia", explorerPriority: 90 },
  { id: "american-pancakes", name: "Amerikanske pannekaker", query: "amerikanske pannekaker", aliases: ["american pancakes"], cuisine: "Amerikansk", region: "USA", explorerPriority: 90 },
  { id: "creamy-fish-soup", name: "Kremet fiskesuppe", query: "kremet fiskesuppe", aliases: ["norwegian creamy fish soup"], cuisine: "Nordisk", region: "Norge", explorerPriority: 90 },
  // Reviewed menu-priority batch 443–452.
  { id: "wiener-schnitzel", name: "Wienerschnitzel", query: "wienerschnitzel", aliases: ["wiener schnitzel"], cuisine: "Østerriksk", region: "Østerrike", explorerPriority: 90 },
  { id: "new-york-cheesecake", name: "New York-ostekake", query: "new york ostekake", aliases: ["new york cheesecake"], cuisine: "Amerikansk", region: "USA", explorerPriority: 90 },
  { id: "apple-pie", name: "Eplepai", query: "eplepai", aliases: ["apple pie"], cuisine: "Amerikansk", region: "USA", explorerPriority: 90 },
  { id: "spaghetti-aglio-olio", name: "Spaghetti aglio e olio", query: "spaghetti aglio e olio", aliases: ["aglio e olio"], cuisine: "Italiensk", region: "Italia", explorerPriority: 90 },
  { id: "spaghetti-puttanesca", name: "Spaghetti puttanesca", query: "spaghetti puttanesca", aliases: [], cuisine: "Italiensk", region: "Italia", explorerPriority: 90 },
  { id: "onigiri", name: "Onigiri", query: "onigiri", aliases: [], cuisine: "Japansk", region: "Japan", explorerPriority: 90 },
  { id: "chicken-chop-suey", name: "Kylling chop suey", query: "kylling chop suey", aliases: ["chicken chop suey"], cuisine: "Kinesisk", region: "Kina", explorerPriority: 90 },
  { id: "beef-broccoli", name: "Biff med brokkoli", query: "biff med brokkoli", aliases: ["beef broccoli", "beef with broccoli"], cuisine: "Kinesisk", region: "Kina", explorerPriority: 90 },
  { id: "caprese", name: "Caprese", query: "caprese", aliases: ["insalata caprese"], cuisine: "Italiensk", region: "Italia", explorerPriority: 90 },
  { id: "bruschetta", name: "Bruschetta", query: "bruschetta", aliases: [], cuisine: "Italiensk", region: "Italia", explorerPriority: 90 },
];

const existingIds = new Set(foodDishCatalog.map((dish) => dish.id));
for (const dish of productionBackedMatlystDishes) {
  if (existingIds.has(dish.id)) {
    throw new Error(`Duplicate canonical discovery dish id: ${dish.id}`);
  }
  existingIds.add(dish.id);
}

export const foodDiscoveryCatalog: readonly FoodDishCatalogEntry[] = [
  ...foodDishCatalog,
  ...productionBackedMatlystDishes,
];






