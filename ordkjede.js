/* =========================================================
   ORDKJEDE-ORDLISTER & FILTRERING (ordkjede.js)
   Samler ordlister (alleord, 444ord, lydrette, ordkjedetest)
   med støtte for filtrering på ordliste, ordlengde og ordtype.
   ========================================================= */

(function () {

const standard200 = [
  // 2 bokstaver (40 ord)
  "is", "si", "vi", "du", "ku", "ro", "bo", "li", "se",
  "le", "sy", "by", "ny", "ri", "ti", "ni", "do", "to", "ta",
  "sa", "da", "ja", "ha", "la", "ur", "ut", "av", "om",
  "en", "et", "er", "te", "fe", "gå", "må", "få", "på", "så",
  "nå", "tå",

  // 3 bokstaver (80 ord)
  "bil", "pil", "sil", "mil", "fil", "ris", "vis", "tak", "mat",
  "lat", "lam", "kam", "dam", "tam", "mus", "hus", "lus", "gul", "sur",
  "bur", "mur", "tur", "lur", "ben", "ren", "pen", "sen", "ved", "ned",
  "med", "rev", "sol", "mor", "far", "har", "var", "for", "bok",
  "bad", "rad", "fat", "dal", "sal", "gal", "arm", "ark", "ape", "bak",
  "sak", "kan", "man", "bar", "par", "rar", "tar", "lek", "pek",
  "del", "hel", "mel", "sel", "les", "nes", "bit", "nok",
  "tok", "bom", "kom", "rom", "som", "tom",
  "fot", "mot", "rot", "dag", "lag", "sag", "din", "fin", "min",

  // 4 bokstaver (80 ord)
  "bake", "kake", "lake", "male", "tale", "dame", "bane", "fane", "hane", "vane",
  "gape", "tape", "bare", "fare", "hare", "vare", "base", "fase", "mase", "gate",
  "late", "mate", "gave", "leke", "peke", "reke", "dele", "fele",
  "hele", "sele", "lene", "mene", "pene", "rene", "nese", "lese", "hete", "lete",
  "sete", "leve", "neve", "like", "pike", "rike", "vike", "file",
  "kile", "pile", "sile", "lime", "rime", "time", "fine", "line",
  "mine", "pine", "sine", "tine", "pipe", "ripe", "fire", "lise", "rise", "vise",
  "bite", "lite", "vite", "koke", "kone", "tone", "kose", "mose", "pose", "rose", 
  "låve", "sove", "luke", "gule", "hule", "love"
];

  const ordkjedetest = ["her", "må", "uke", "sa", "gå", "bli", "mor", "si", "kort", "før", "bro", "vi", "bak", "hav", "fikk", "jeg", "år", "dem", "ny", "luft", "kan", "seg", "der", "jo", "ble", "nytt", "med", "øks", "ut", "hva", "mye", "hun", "brun", "kom", "syn", "alt", "ord", "pil", "ved", "hvem", "vann", "få", "snø", "by", "ned", "hånd", "fru", "smør", "hvor", "hjem", "gikk", "hatt", "hus", "grad", "jord", "så", "selv", "bil", "mest", "lang", "krem", "unge", "båt", "nøkkel", "sted", "tok", "fra", "under", "rad", "ball", "mat", "aldri", "hver", "melk", "samme", "ape", "vei", "gjør", "var", "kirke", "rett", "nå", "hvis", "rik", "av", "stopp", "gul", "tann", "tre", "over", "liv", "enka", "kaffe", "inn", "gran", "slik", "han", "tid", "jul", "mindre", "sol", "telt", "sitt", "løs", "gang", "være", "mer", "gjort", "bein", "frø", "står", "folk", "tak", "våre", "sur", "minst", "fri", "sin", "film", "kam", "vegg", "bok", "hos", "godt", "for", "oss", "til", "park", "kanin", "blant", "pels", "bør", "buss", "mens", "høst", "når", "løp", "bort", "lim", "viktig", "ser", "vind", "søndag", "blir", "del", "mann", "spurv", "land", "telefon", "vil", "gamle", "dag", "tall", "duk", "meg", "gaffel", "flagg", "mai", "grå", "stall", "hjul", "best", "ål", "bjørn", "gitt", "men", "vært", "har", "grunn", "vel", "finn", "gir", "igjen", "små", "klasse", "man", "fat", "helst", "snub", "både", "lite", "å", "gjerne", "fjord", "fire", "gammel", "stort", "nær", "barn", "blå", "riktig", "tå", "den", "stadig", "sild", "tatt", "dåp", "hest", "regn", "ansikt", "helt", "madrass", "plass", "far", "brukt", "krig", "kniv", "stor", "moped", "rom", "først", "nord", "navn", "hadde", "hvert", "skal", "rundt", "gress", "bly", "pike", "rygg", "vakker", "øy", "eple", "brev", "fil", "fram", "holdt", "vår", "grøt", "røyk", "jobb", "ofte", "norsk", "gård", "fant", "krav", "gått", "større", "lam", "klar", "bror", "fast", "prins", "bygg", "lett", "skrot", "fått", "fall", "bad", "følge", "kappe", "elv", "hjelp", "ting", "hund", "ben", "tørst", "mus", "god", "mange", "satt", "begge", "ingen", "gris", "ute", "øverst", "laks", "hår", "krok", "glass", "okse", "opp", "fyr", "plakat", "nemlig", "etter", "form", "språk", "nål", "fabrikk", "min", "fylt", "grus", "troll", "siste", "seil", "valg", "dukke", "visp", "sak", "dykk", "mygg", "flere", "stek", "radio", "rekke", "annen", "rør", "snart", "lagt", "saft", "sett", "fjell", "jakt", "kjeks", "soldat", "strand", "lapp", "torsk", "middag", "eng", "sky", "eldre", "skjønn", "rød", "stein", "tog", "hytte", "springe", "klo", "trikk", "lyn", "person", "vers", "humør", "lønn", "frosk", "ekorn", "tøy", "kvist", "øst", "trapp", "ånd", "kveld", "nebb", "honning", "ild", "lengsel", "er", "det", "slutt", "dør", "eske", "fisk", "gate", "gryte", "hage", "hule", "høne", "is", "jakke", "katt", "kake", "kopp", "lampe", "lomme", "måne", "nese", "ost", "penn", "pose", "pære", "ramme", "ring", "seng", "skei", "skål", "smil", "sopp", "suppa", "særlig", "såpe", "taske", "vogn", "brød", "sau"];

  const lydrette = ["is", "si", "vi", "du", "ku", "ko", "ro", "bo", "li", "bil", "pil", "sil", "mil", "fil", "ris", "vis", "tak", "mat", "hat", "lat", "lam", "kam", "dam", "tam", "mus", "hus", "lus", "gul", "sur", "bur", "mur", "tur", "lur", "ben", "ren", "pen", "sen", "ved", "ned", "med", "rev", "sol", "mor", "far", "har", "var", "for", "bok", "kok"];

  const ord444 = ["for", "og", "siden", "men", "ut", "det", "siste", "seg", "sin", "slik", "som", "kom", "vil", "denne", "mer", "er", "tid", "vi", "må", "mellom", "til", "sitt", "ble", "eller", "første", "en", "dag", "ved", "to", "der", "av", "norsk", "kan", "opp", "selv", "på", "kommer", "også", "bli", "her", "at", "alt", "skal", "bare", "hvor", "med", "hva", "så", "få", "kroner", "de", "fikk", "dette", "noe", "nye", "når", "oss", "blir", "nær", "disse", "har", "ta", "år", "mot", "får", "den", "gang", "være", "alle", "nei", "ikke", "jeg", "noen", "etter", "stor", "et", "hadde", "enn", "mye", "mange", "andre", "om", "over", "inn", "hans", "går", "fra", "da", "ha", "sier", "skulle", "var", "uten", "kunne", "sine", "ville", "han", "vel", "under", "hele", "i", "å", "hun", "du", "ham", "sa", "nå", "meg", "dem", "henne", "før", "vært", "gikk", "igjen", "man", "ingen", "sammen", "ned", "deg", "se", "godt", "måtte", "gå", "helt", "litt", "nok", "store", "aldri", "ho", "kanskje", "blitt", "ser", "hvis", "jo", "si", "vet", "hennes", "min", "tre", "ja", "samme", "tok", "gjøre", "rundt", "tilbake", "mens", "satt", "flere", "folk", "fordi", "både", "la", "gjennom", "fått", "like", "annet", "komme", "gjorde", "hvordan", "Norge", "norske", "gjør", "står", "gamle", "langt", "annen", "sett", "først", "mener", "hver", "barn", "rett", "ny", "tatt", "derfor", "fram", "hos", "heller", "lenge", "alltid", "tror", "nesten", "mann", "gi", "god", "lå", "blant", "gjort", "visste", "bak", "tar", "liv", "frem", "bort", "verden", "deres", "tiden", "del", "vår", "mest", "eneste", "likevel", "hatt", "tidligere", "fire", "liten", "hvorfor", "tenkte", "hverandre", "holdt", "bedre", "meget", "ting", "lite", "stod", "ei", "hvert", "begynte", "gir", "ligger", "grunn", "dere", "livet", "sagt", "land", "kommet", "neste", "far", "egen", "side", "gått", "mor", "ute", "videre", "millioner", "prosent", "svarte", "sto", "begge", "allerede", "inne", "finne", "enda", "hjem", "foran", "måte", "mannen", "dagen", "hodet", "saken", "ganger", "kjente", "stort", "mindre", "landet", "byen", "plass", "kveld", "ord", "øynene", "fem", "større", "gode", "synes", "beste", "kvinner", "ett", "satte", "hvem", "all", "klart", "holde", "ofte", "stille", "spurte", "lenger", "sted", "dager", "mulig", "utenfor", "små", "nytt", "slike", "viser", "kjenner", "samtidig", "senere", "særlig", "våre", "akkurat", "menn", "hørte", "arbeidet", "altså", "par", "din", "unge", "borte", "plutselig", "fant", "fast", "kunde", "snart", "svært", "fall", "vei", "dessuten", "forhold", "gjerne", "snakket", "foto", "snakke", "bør", "dersom", "imidlertid", "lett", "tenke", "gud", "tro", "gitt", "penger", "egentlig", "mitt", "ønsker", "ansiktet", "dermed", "slo", "politiet", "faren", "bra", "sitter", "sikkert", "vite", "full", "lille", "glad", "fleste", "slutt", "ene", "mine", "gjelder", "lagt", "virkelig", "laget", "alene", "ennå", "lang", "ganske", "omkring", "hjemme", "vårt", "vanskelig", "gammel", "tidende", "riktig", "huset", "følte", "møte", "lørdag", "klar", "kort", "viktig", "ellers", "minst", "fortsatt", "veien", "seier", "mål", "kjent", "slags", "stund", "arbeid", "finnes", "ingenting", "lange", "gangen", "stå", "lot", "rekke", "redd", "høre", "ga", "ti", "forteller", "overfor", "stadig", "burde", "visst", "syntes", "fjor", "sette", "funnet", "hjelp", "største", "løpet", "meter", "hånden", "spørsmål", "mente", "søndag", "følge", "fremdeles", "imot", "hus", "kvinne", "ventet", "reiste", "hendene", "trodde", "legger", "viste", "regjering", "årene", "eksempel", "tenkt", "slikt", "moren", "holder", "seks", "tenker", "stedet", "tillegg", "helst", "bruke", "skolen", "kampen", "nettopp", "døren", "egne", "eget", "sterkt", "betyr", "vant", "enkelte", "nærmere", "dårlig", "trenger", "menneske", "måten", "vise", "oppe", "finner", "legge", "heter"];

  const alleord = ["kai", "nei", "eik", "feie", "au", "øy", "pai", "vei", "sau", "høy", "hai", "neie", "tau", "tøy", "bein", "reir", "stein", "leir", "støy", "maur", "hatt", "opp", "mitt", "blekk", "katt", "topp", "natt", "hopp", "vekk", "ditt", "kopp", "flekk", "sitt", "sopp", "ratt", "dekk", "kritt", "satt", "litt", "huff", "mett", "sett", "lett", "tett", "brett", "ball", "nebb", "kalle", "større", "ikke", "tall", "telle", "tørre", "stikke", "fjell", "felle", "passe", "tromme", "stelle", "puff", "hoppe", "kasse", "tomme", "tappe", "masse", "komme", "tann", "vann", "nappe", "vasse", "lomme", "hytte", "brodd", "flokk", "foss", "rotte", "klokke", "hogge", "fonn", "toll", "kloss", "jolle", "tynn", "stykke", "brygge", "tønne", "grønne", "stønne", "bøtte", "sykkel", "dytte", "buss", "tulle", "fulle", "rømme", "trøtt", "nytte", "dykke", "mygg", "brønn", "svømme", "trinn", "vinne", "kitt", "tirre", "trikk", "brikke", "tikke", "stille", "hikke", "teppe", "rekke", "hette", "rette", "sekk", "slette", "bratt", "datt", "glatt", "matt", "spratt", "skvatt", "smatt", "kratt", "trapp", "narr", "kladde", "satte", "brakke", "tralle", "hakke", "bakke", "blokk", "drikke", "glemme", "knekke", "legge", "mappe", "munn", "pakke", "rygge", "snakke", "strikke", "sukker", "trygge", "vugge", "alt", "spilt", "skilles", "skilt", "kalt", "vilt", "fullt", "gull", "gult", "muntert", "spesielt", "spesiell", "fort", "gammel", "gamle", "bort", "stort", "bart", "kart", "smart", "smarte", "varmt", "grønt", "pent", "tynt", "brunt", "rent", "sent", "skjønt", "venn", "venner", "vennlig", "kjent", "brent", "syntes", "viste", "visste", "mister", "mistet", "visst", "vits", "spiss", "spist", "hvis", "hvisket", "blest", "hvese", "leste", "reiste", "blå", "gå", "stå", "slå", "bål", "kål", "måke", "står", "brå", "på", "bråke", "stål", "mål", "tåke", "får", "våre", "tåre", "år", "grå", "såre", "vott", "kott", "slott", "stokk", "sokk", "oss", "kommer", "sommer", "dommer", "dokke", "lokke", "sove", "love", "tog", "over", "troll", "nok", "loft", "stopp", "rovdyr", "sovet", "vogn", "kjekk", "kjøpe", "kjerre", "kjøtt", "kjøkken", "kjøre", "kjenne", "kjeller", "kjepp", "kjole", "kirke", "kyst", "kjære", "kiste", "kjevene", "kinn", "kjeks", "kjempe", "kilo", "kyse", "kikker", "kilen", "kylling", "skje", "skjegg", "skjorte", "skjerf", "skjære", "skjelve", "skjørt", "skjerm", "skjell", "skjenne", "sjanse", "sjef", "skjul", "sjel", "sju", "sjokk", "sjakk", "sjekte", "sjette", "skjold", "sjelden", "sjuk", "sjal", "sjekk", "skinke", "skylle", "skjema", "skive", "skip", "skifte", "skjeggete", "sjalu", "sjangle", "skimte", "sjenere", "skipper", "sjarm", "skygge", "skyss", "sjofel", "skildre", "skikk", "skisse", "sjokolade", "skingre", "skylde", "skilpadde", "sjakt", "sjåfør", "sjakal", "skifer", "juli", "jern", "jakt", "januar", "jente", "juni", "jorde", "jakke", "jage", "jeger", "hjerte", "hjul", "hjørne", "hjem", "hjelp", "hjerne", "juletre", "jeg", "juling", "jernbane", "hjelpe", "juks", "gjerde", "gjette", "igjen", "gyte", "gifte", "gynge", "gjemme", "hjort", "hjelm", "gjespe", "gips", "jordbær", "gjest", "jeksel", "hjertelig", "jungel", "giftig", "gyllen", "kino", "kiosk", "kyss", "kime", "kikkert", "ski", "skinn", "sky", "skyte", "gift", "kyr", "gikk", "skynde", "begynne", "skinne", "sjø", "bro", "pus", "bur", "brus", "pose", "plan", "banke", "potte", "blyant", "bedøve", "bær", "pelle", "pære", "denne", "bære", "dunk", "der", "brille", "dum", "ku", "kam", "gro", "garn", "krem", "gale", "gruppe", "klasse", "vi", "våt", "fra", "ved", "furu", "våge", "frakk", "vinke", "fryse", "vaske", "duk", "tak", "dogg", "tang", "dråpe", "telefon", "hva", "hvor", "hvem", "hvilken", "hvorfor", "hvordan", "hvit", "hverandre", "hver", "deilig", "dårlig", "enig", "farlig", "ferdig", "lykkelig", "heldig", "dyktig", "modig", "nyttig", "elendig", "ærlig", "viktig", "riktig", "umulig", "dristig", "alvorlig", "tydelig", "festlig", "prektig", "misunnelig", "latterlig", "samtidig", "skyldig", "tåpelig", "utrolig", "herlig", "underlig", "egentlig", "fryktelig", "hellig", "forsiktig", "kjedelig", "mulig", "flittig", "rolig", "tid", "gård", "god", "bord", "glad", "hund", "hånd", "jorda", "kaldt", "rundt", "strand", "tidlig", "vind", "sende", "vende", "sider", "side", "vide", "under", "gjorde", "agn", "døgn", "ligne", "regne", "fregne", "sagn", "rogn", "tegne", "ugagn", "tenker", "hinker", "minke", "senket", "lenke", "hang", "ting", "slang", "langt", "bake", "lesse", "hake", "bile", "file", "sete", "finne", "lete", "putte", "lese", "tape", "bille", "reke", "fille", "fele", "sette", "fine", "lette", "pute", "fin", "pen", "penn", "finn", "gul", "til", "hun", "hos", "vel", "skal", "han", "vil", "rom", "tam", "lam", "lem", "klem", "kram", "gram", "fram", "slem", "lom", "bukk", "buksa", "humle", "klump", "lukke", "lukte", "krum", "nummer", "plukke", "skuff", "tung", "krukke", "ung", "tunge", "ungen", "drukne", "skum", "klær", "knær", "tær", "være", "lære", "trær", "vært", "pung", "slump", "bukt", "blunke", "jukse", "le", "ri", "tå", "se", "ro", "ti", "re", "to", "do", "kø", "bø", "ål", "ur", "te", "yr", "en", "bæ", "by", "hi", "fe", "is", "ja", "os", "ni", "fy", "be", "få", "sy", "lim", "fil", "gås", "hus", "lus", "pil", "mus", "ide", "klo", "jul", "sol", "fem", "sel", "mel", "nål", "bil", "dør", "mat", "ris", "arm", "lys", "ufo", "sal", "mor", "mur", "lue", "åre", "fly", "ost", "ørn", "snu", "syl", "lyn", "fot", "løk", "øye", "rot", "kne", "lås", "sur", "far", "ape", "øre", "due", "bie", "bok", "ulv", "sag", "tre", "rev", "sil", "sko", "elg", "øks", "snø", "syv", "for", "og", "siden", "men", "ut", "det", "siste", "seg", "sin", "slik", "som", "kom", "mer", "er", "må", "mellom", "ble", "eller", "første", "dag", "av", "norsk", "kan", "selv", "også", "bli", "her", "at", "bare", "med", "så", "kroner", "de", "fikk", "dette", "noe", "nye", "når", "blir", "nær", "disse", "har", "ta", "mot", "den", "gang", "alle", "noen", "etter", "stor", "et", "hadde", "enn", "mye", "mante", "andre", "om", "inn", "hans", "går", "da", "ha", "sier", "skulle", "var", "uten", "kunne", "sine", "ville", "hele", "ballong", "bamse", "bølge", "børste", "drage", "dukke", "ekorn", "fisker", "flaske", "gardin", "geit", "gitar", "hanske", "kakao", "kanin", "krabbe", "krone", "leketøy", "lommelykt", "nøkkel", "paraply", "pannekake", "papegøye", "skøyte", "snømann", "speil", "tiger", "akvarium", "genser", "kompass", "løve", "motorsykkel", "robot", "mange", "i", "å", "du", "ham", "sa", "nå", "meg", "dem", "henne", "før", "man", "ingen", "sammen", "ned", "deg", "godt", "måtte", "helt", "store", "aldri", "ho", "kanskje", "blitt", "ser", "jo", "si", "vet", "hennes", "min", "samme", "tok", "gjøre", "tilbake", "mens", "flere", "folk", "fordi", "både", "la", "gjennom", "fått", "like", "annet", "Norge", "norske", "gjør", "annen", "først", "mener", "barn", "rett", "ny", "tatt", "derfor", "heller", "lenge", "alltid", "tror", "nesten", "mann", "gi", "lå", "blant", "gjort", "bak", "tar", "liv", "frem", "verden", "deres", "tiden", "del", "vår", "mest", "eneste", "likevel", "tidligere", "fire", "liten", "tenkte", "holdt", "bedre", "meget", "lite", "stod", "ei", "hvert", "begynte", "gir", "ligger", "grunn", "dere", "livet", "sagt", "land", "kommet", "neste", "egen", "gått", "ute", "videre", "millioner", "prosent", "svarte", "sto", "begge", "allerede", "inne", "enda", "foran", "måte", "mannen", "dagen", "hodet", "saken", "ganger", "kjente", "mindre", "landet", "byen", "plass", "kveld", "ord", "øynene", "gode", "synes", "beste", "kvinner", "ett", "all", "klart", "holde", "ofte", "spurte", "lenger", "sted", "dager", "utenfor", "små", "nytt", "slike", "viser", "kjenner", "senere", "særlig", "akkurat", "menn", "hørte", "arbeidet", "altså", "par", "din", "unge", "borte", "plutselig", "fant", "fast", "kunde", "snart", "svært", "fall", "dessuten", "forhold", "gjerne", "snakket", "foto", "bør", "dersom", "imidlertid", "tenke", "gud", "tro", "gitt", "penger", "ønsker", "ansiktet", "dermed", "slo", "politiet", "faren", "bra", "sitter", "sikkert", "vite", "full", "lille", "fleste", "slutt", "ene", "mine", "gjelder", "lagt", "virkelig", "laget", "alene", "ennå", "lang", "ganske", "omkring", "hjemme", "vårt", "vanskelig", "tidende", "huset", "følte", "møte", "lørdag", "klar", "kort", "ellers", "minst", "fortsatt", "veien", "seier", "slags", "stund", "arbeid", "finnes", "ingenting", "lange", "gangen", "lot", "redd", "høre", "ga", "forteller", "overfor", "stadig", "burde", "fjor", "funnet", "største", "løpet", "meter", "hånden", "spørsmål", "mente", "søndag", "følge", "fremdeles", "imot", "kvinne", "ventet", "hendene", "trodde", "legger", "regjering", "årene", "eksempel", "tenkt", "slikt", "moren", "holder", "seks", "stedet", "tillegg", "helst", "bruke", "skolen", "kampen", "nettopp", "døren", "egne", "eget", "sterkt", "betyr", "vant", "enkelte", "nærmere", "trenger", "menneske", "måten", "vise", "oppe", "finner", "heter", "uke", "hav", "luft", "brun", "syn", "fru", "smør", "grad", "jord", "båt", "rad", "melk", "rik", "kaffe", "gran", "telt", "løs", "frø", "fri", "film", "vegg", "park", "pels", "høst", "løp", "spurv", "gaffel", "flagg", "mai", "stall", "best", "bjørn", "fat", "snub", "fjord", "sild", "dåp", "hest", "regn", "ansikt", "madrass", "brukt", "krig", "kniv", "moped", "nord", "navn", "gress", "bly", "pike", "rygg", "vakker", "eple", "brev", "grøt", "røyk", "jobb", "krav", "bror", "prins", "bygg", "skrot", "bad", "kappe", "elv", "ben", "tørst", "gris", "øverst", "laks", "hår", "krok", "glass", "okse", "fyr", "plakat", "nemlig", "form", "språk", "fabrikk", "fylt", "grus", "seil", "valg", "visp", "sak", "dykk", "stek", "radio", "rør", "saft", "soldat", "lapp", "torsk", "middag", "eng", "eldre", "skjønn", "rød", "springe", "person", "vers", "humør", "lønn", "frosk", "kvist", "øst", "ånd", "honning", "ild", "lengsel", "enka", "eske", "fisk", "gate", "gryte", "hage", "hule", "høne", "kake", "lampe", "måne", "nese", "ramme", "ring", "seng", "skei", "skål", "smil", "suppa", "såpe", "taske", "brød", "ko", "bo", "li", "mil", "vis", "hat", "lat", "dam", "tur", "lur", "ren", "sen", "kok"];

// Beholder bakoverkompatibilitet med window.ordLister
  window.ordLister = window.ordLister || {};
  window.ordLister["standard200"] = standard200;
  window.ordLister["ordkjedetest"] = ordkjedetest;
  window.ordLister["lydrette"] = lydrette;
  window.ordLister["444"] = ord444;
  window.ordLister["alleord"] = Array.from(new Set([...standard200, ...alleord]));

  // Funksjon for å klassifisere ordtyper / stavemønstre
  function harDiftong(ord) {
    return /(ai|au|ei|øy|øi|oi)/i.test(ord);
  }

  function harDobbelKonsonant(ord) {
    return /([bcdfghjklmnpqrstvwxz])\1/i.test(ord);
  }

  function harKjSjSkj(ord) {
    return /^(kj|sj|skj|ky|ki|sky|ski)/i.test(ord);
  }

  function harStumBokstav(ord) {
    const l = ord.toLowerCase();
    return (
      /^(hj|gj|hv)/.test(l) ||
      /(ld|nd|rd|dt|gt)$/.test(l) ||
      /(lv|lg|rg)$/.test(l)
    );
  }

  const lydrettSet = new Set([...lydrette, ...standard200].map((w) => w.toLowerCase()));
  const ord444Set = new Set(ord444.map((w) => w.toLowerCase()));

  function erLydrett(ord) {
    const l = ord.toLowerCase();
    if (lydrettSet.has(l)) return true;
    if (l.length < 2 || l.length > 4) return false;
    if (harDiftong(l) || harDobbelKonsonant(l) || harKjSjSkj(l) || harStumBokstav(l)) return false;
    return /^[a-zæøå]+$/.test(l);
  }

  // Metadata for nedtrekksmenyer i brukergrensesnittet
const ORDLISTE_VALG = [
    { value: "standard200", label: `Standard - ${standard200.length} korte ord` },
    { value: "alleord", label: `Alle ord (${window.ordLister["alleord"].length} ord)` },
    { value: "ordkjedetest", label: `Ordkjedetest (${ordkjedetest.length} ord)` },
    { value: "444", label: `De 444 vanligste (${ord444.length} ord)` },
    { value: "lydrette", label: `Lydrette småord (${lydrette.length} ord)` }
  ];

  const ORDLENGDE_VALG = [
    { value: "alle", label: "Alle ordlengder" },
    { value: "2-3", label: "Korte ord (2–3 bokstaver)" },
    { value: "3-4", label: "Mellomkorte ord (3–4 bokstaver)" },
    { value: "4-5", label: "Mellomlange ord (4–5 bokstaver)" },
    { value: "5+", label: "Lengre ord (5+ bokstaver)" }
  ];

  const ORDTYPE_VALG = [
    { value: "alle", label: "Alle ordtyper" },
    { value: "lydrette", label: "Lydrette ord" },
    { value: "diftong", label: "Ord med diftong (ai, au, ei, øy)" },
    { value: "dobbel", label: "Dobbel konsonant" },
    { value: "kjsj", label: "kj- / sj- / skj-lyd" },
    { value: "stum", label: "Stum bokstav (hj-, gj-, hv-, -nd, -ld, -rd)" },
    { value: "vanlige", label: "Høyfrekvente ord (444-lista)" }
  ];

  /**
   * Henter filtrert ordliste basert på valgt liste, ordlengde og ordtype.
   * @param {{ liste?: string, lengde?: string, type?: string, minAntall?: number }} opts
   * @returns {string[]}
   */
  function hentFiltrerteOrd(opts = {}) {
    const {
      liste = "standard200",
      lengde = "alle",
      type = "alle",
      minAntall = 8
    } = opts;

    const base = window.ordLister[liste] || standard200;

    const filtrert = base.filter((ord) => {
      const len = ord.length;

      // Lengdefilter
      if (lengde === "2-3" && (len < 2 || len > 3)) return false;
      if (lengde === "3-4" && (len < 3 || len > 4)) return false;
      if (lengde === "4-5" && (len < 4 || len > 5)) return false;
      if (lengde === "5+" && len < 5) return false;

      // Ordtypefilter
      if (type === "lydrette" && !erLydrett(ord)) return false;
      if (type === "diftong" && !harDiftong(ord)) return false;
      if (type === "dobbel" && !harDobbelKonsonant(ord)) return false;
      if (type === "kjsj" && !harKjSjSkj(ord)) return false;
      if (type === "stum" && !harStumBokstav(ord)) return false;
      if (type === "vanlige" && !ord444Set.has(ord.toLowerCase())) return false;

      return true;
    });

    // Fallback hvis kombinasjonen av filtre gir for få ord til å lage ordkjeder
    return filtrert.length >= minAntall ? filtrert : base;
  }

  window.ORDKJEDE_BANK = {
    lister: window.ordLister,
    listeValg: ORDLISTE_VALG,
    lengdeValg: ORDLENGDE_VALG,
    typeValg: ORDTYPE_VALG,
    hentFiltrerteOrd
  };
})();