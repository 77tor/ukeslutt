// Oppgavebank for 2. trinn (brukes til å generere nye oppgaver)
window.TRINN_DATA = window.TRINN_DATA || {};

window.TRINN_DATA["2"] = {
  navn: "2. trinn",

  // 1. Ordkjeder (hentes fra ordkjede.js, med sikker reserve)
  ordkjedeOrd: (window.ordLister && window.ordLister.standard200) || [
    "is", "sol", "bok", "bil", "mus", "hus", "gul", "tur", "mat", "lue"
  ],

  // 2. Les og forstå (nøkler fra SVG_BANK)
  lesFigurKeys: Object.keys(window.SVG_BANK || {}),

// 3. Les og skriv (Luketekster - ord i [klammer] blir automatisk til luker + ordbank!)
  luketekster: [
    "I dag skinner [sola] på himmelen. Per tar på seg en varm [jakke] og går ut i [hagen]. Der finner han en liten [katt] som leker med en rød [ball] ved [gjerdet].",
    "Maja skal på [tur] i skogen. I sekken har hun en [flaske] med vann og to [brødskiver]. Plutselig ser hun en [rev] som løper bak et stort [tre] oppe på [bakken].",
    "Det er vinter og mye [snø] ute. Barna bygger en stor [snømann] med gulrot til [nese]. Etterpå går de inn og drikker varm [kakao] ved [bordet] på [kjøkkenet].",
    "Om morgenen spiser Sara to [skiver] med gulost til [frokost]. Etterpå pusser hun [tennene] på badet og tar på seg [sekken]. Hun løper ut [døra] for å rekke [skolen].",
    "På [bondegården] bor det mange dyr. I fjøset står det en stor [ku] som gir oss [melk]. Ute på tunet kakler en brun [høne], og i gjørma ruller en rosa [gris] seg i [sola].",
    "Klassen skal dra til [stranda] med buss. Emil pakker med seg [håndkle], badebukse og en gul [bøtte]. Han gleder seg til å bygge et høyt [sandslott] og bade i det kalde [vannet] hele [dagen].",
    "I dag har Jonas [bursdag] og fyller åtte år. Mamma har bakt en stor [sjokoladekake] med åtte [lys] på toppen. Når alle [gjestene] kommer, synger de en fin [sang] og åpner [gaver].",
    "Det regner ute og er store [vanndammer] i veien. Nora tar på seg gule [gummistøvler] og en blå [regnjakke]. Hun hopper i [dammen] så vannet spruter opp på [buksa] og [jakka].",
    "På [biblioteket] er det helt stille. Ali finner en spennende [bok] om verdensrommet og en lang [rakett]. Han setter seg i en myk [stol] og leser helt til [klokka] blir fire på [ettermiddagen].",
    "Om høsten skifter [bladene] farge til gult, rødt og [oransje]. Vinden blåser gjennom [skogen] så eplene faller ned i [gresset]. Pappa og Ida plukker en hel [kurv] full av søte [epler].",
    "I [dyreparken] ser tvillingene en høy [sjiraff] med lange flekker på [halsen]. Rett ved siden av svømmer tre [pingviner] i et stort [basseng]. Til lunsj spiser barna [pølser] på en benk.",
    "Om kvelden tar Leo på seg [pysjamas] og kryper under den varme [dyna]. Pappa leser et [eventyr] om en modig [ridder] og en grønn [drage]. Snart lukker Leo [øynene] og sovner.",
    "På [lekeplassen] husker Sofie høyt opp mot [skyene]. Etterpå klatrer hun opp i [klatrestativet] og sklir ned den lange [sklia]. Ved sandkassa sitter lillebror med en rød [spade] og en blå [bil].",
    "I [kjøkkenhagen] har bestemor plantet mange grønnsaker. Under jorda vokser det oransje [gulrøtter] og runde [poteter]. Ved siden av klatrer søte [jordbær] over kanten på den gamle [kassen] i [solskinnet].",
    "Det er lørdag og familien skal på [kino]. De kjøper en stor pose [popkorn] og setter seg på bakerste [rad]. Når [lyset] i salen slukkes, starter en morsom [film] om en snakkende [hund]."
  ],

  // 4. Les og løs (Tekst med spørsmål)
  lesOgLosBank: [
    {
      tekst: "Lise har en liten hund som heter Max. Max har brun pels og hvite poter. Hver dag etter skolen går Lise og Max tur i parken. Favorittleken til Max er en gul tennisball.",
      sporsmal: [
        "Hva heter hunden til Lise?",
        "Hvilken farge har potene til Max?",
        "Hvor går de tur etter skolen?",
        "Hva er favorittleken til Max?",
        "Har du et kjæledyr, eller hvilket dyr liker du best?",
        "Hva tror du Max gjør når Lise kaster ballen?"
      ]
    },
    {
      tekst: "På lørdag dro Ola og bestefar på fisketur i en rød robåt. De rodde ut på det stille vannet tidlig om morgenen. Plutselig nappet det i snøret til Ola! Han dro opp en stor, blank ørret.",
      sporsmal: [
        "Hvem dro Ola på fisketur sammen med?",
        "Hvilken farge hadde robåten?",
        "Når på dagen rodde de ut på vannet?",
        "Hva slags fisk fikk Ola på kroken?",
        "Hva tror du de gjorde med fisken etterpå?",
        "Liker du å fiske?"
      ]
    },
    {
      tekst: "Mina har en grønn sykkel med ringeklokke på styret. Hver lørdag sykler hun til butikken sammen med pappa for å kjøpe ferske rundstykker. Mina husker alltid å ta på seg den blå sykkelhjelmen sin før hun starter.",
      sporsmal: [
        "Hvilken farge har sykkelen til Mina?",
        "Hvem sykler Mina til butikken sammen med?",
        "Hva skal de kjøpe på butikken?",
        "Hva tar Mina alltid på seg før hun begynner å sykle?",
        "Hvorfor er det viktig å bruke sykkelhjelm?",
        "Kan du sykle, og hvor liker du best å sykle?"
      ]
    },
    {
      tekst: "I hagen til farmor står det et gammelt epletre. Om høsten blir eplene røde og søte. Da klatrer Kasper opp på en stige og plukker eplene ned i en kurv. Etterpå baker farmor en varm eplekake med kanel.",
      sporsmal: [
        "Hva slags tre står i hagen til farmor?",
        "Hvilken årstid blir eplene røde og søte?",
        "Hvordan får Kasper tak i eplene som henger høyt oppe?",
        "Hva baker farmor av eplene etterpå?",
        "Hva liker du best å spise til dessert?",
        "Hva tror du det lukter på kjøkkenet til farmor?"
      ]
    },
    {
      tekst: "I natt har det snødd masse ute. Når Amir våkner, er hele gata hvit. Etter frokost tar han med seg det nye akebrettet sitt opp på toppen av Akebakken. Der møter han vennen sin, Tobias, som allerede har laget et stort hopp.",
      sporsmal: [
        "Hva har skjedd ute i løpet av natta?",
        "Hva tar Amir med seg ut etter frokost?",
        "Hvem møter Amir oppe i Akebakken?",
        "Hva har Tobias laget i bakken?",
        "Hva liker du best å gjøre når det er snø ute?",
        "Hvordan tror du det går når de aker over hoppet?"
      ]
    },
    {
      tekst: "Klassen til Ella besøkte brannstasjonen på tirsdag. En blid brannmann som het Henrik viste dem den store, røde brannbilen. Barna fikk prøve en tung brannhjelm og se på den lange vannslangen. På slutten fikk alle sitte inni bilen og høre på sirenen.",
      sporsmal: [
        "Hvilken ukedag besøkte klassen brannstasjonen?",
        "Hva het brannmannen som viste dem rundt?",
        "Hva fikk barna prøve på hodet?",
        "Hva fikk barna gjøre helt på slutten av besøket?",
        "Hvorfor er det lurt at brannbilen har høy sirene?",
        "Hvilket yrke synes du virker mest spennende?"
      ]
    },
    {
      tekst: "På hytta til onkel Per er det ingen TV eller internett. Om kvelden tenner de stearinlys på bordet og spiller brettspill sammen. Når mørket faller på, går de ut på trappa for å se på stjernene. En kveld så de et stjerneskudd fare over himmelen.",
      sporsmal: [
        "Hva er det som ikke finnes på hytta til onkel Per?",
        "Hva gjør de inne om kvelden?",
        "Hvorfor går de ut på trappa når det blir mørkt?",
        "Hva så de fare over himmelen en kveld?",
        "Hvilket brettspill eller kortspill liker du best?",
        "Hva ville du ønsket deg hvis du så et stjerneskudd?"
      ]
    },
    {
      tekst: "Lille pinnsvin våkner tidlig om våren etter å ha sovet hele vinteren. Han er kjempesulten og tasser ut i skogbunnen for å lete etter mat. Under noen visne blader finner han både meitemark og små snegler. Når han blir skremt av en kråke, ruller han seg sammen til en piggete ball.",
      sporsmal: [
        "Når på året våkner det lille pinnsvinet?",
        "Hvorfor går pinnsvinet ut i skogbunnen med en gang?",
        "Hva finner pinnsvinet å spise under bladene?",
        "Hva gjør pinnsvinet når kråka skremmer det?",
        "Hvorfor tror du pinnsvinet ruller seg sammen til en ball?",
        "Hvilke andre dyr sover om vinteren?"
      ]
    },
    {
      tekst: "Hver onsdag går Selma på svømmekurs i svømmehallen. I starten syntes hun det var litt skummelt å få vann i ansiktet. Nå klarer hun å dykke ned til bunnen og hente opp tre gule ringer. Etter treninga får hun alltid en varm dusj og en banan i garderoben.",
      sporsmal: [
        "Hvilken dag i uka går Selma på svømmekurs?",
        "Hva syntes Selma var litt skummelt i begynnelsen?",
        "Hva klarer hun å hente opp fra bunnen av bassenget nå?",
        "Hva spiser Selma i garderoben etter treninga?",
        "Hvordan føles det når man mestrer noe man øver lenge på?",
        "Liker du å bade eller svømme?"
      ]
    },
    {
      tekst: "På balkongen har Lukas sådd solsikkefrø i en stor blomsterpotte. Hver dag vanner han jorda litt med en rød vannkanne. Etter to uker titter en liten, grønn spire opp av jorda. Lukas måler den med linjal hver søndag for å se hvor fort den vokser.",
      sporsmal: [
        "Hva slags frø har Lukas sådd i blomsterpotta?",
        "Hva bruker Lukas når han vanner jorda?",
        "Hvor lang tid tar det før den grønne spiren titter opp?",
        "Hva bruker Lukas for å måle hvor høy planten blir?",
        "Hva trenger en plante for å kunne vokse?",
        "Hvor høy tror du solsikken kan bli til slutt?"
      ]
    }
  ],

  // 5. Å forstå ord (Ord + 3 alternativer — første alternativ er alltid fasit!)
  ordforstaelseBank: [
    { ord: "Motstander", alternativer: ["konkurrent", "ustabil", "oppgave"] },
    { ord: "Nysgjerrig", alternativer: ["vetelysten", "trøtt", "sint"] },
    { ord: "Forsiktig", alternativer: ["varsom", "rask", "høylytt"] },
    { ord: "Samarbeide", alternativer: ["jobbe sammen", "krangle", "sove"] },
    { ord: "Modig", alternativer: ["tøff", "redd", "sulten"] },
    { ord: "Oppdage", alternativer: ["finne ut", "gjemme", "glemme"] },
    { ord: "Glede seg", alternativer: ["se fram til", "grue seg", "kjede seg"] },
    { ord: "Vennlig", alternativer: ["snill", "sur", "streng"] },
    { ord: "Tålmodig", alternativer: ["klarer å vente", "alltid sulten", "veldig rask"] },
    { ord: "Hjelpsom", alternativer: ["liker å støtte andre", "liker å sove lenge", "liker å løpe fort"] },
    { ord: "Hemmelig", alternativer: ["skjult for andre", "veldig høylytt", "midt i veien"] },
    { ord: "Uforsiktig", alternativer: ["klønete og uoppmerksom", "rolig og stille", "smart og flink"] },
    { ord: "Overrasket", alternativer: ["paff og forbauset", "trøtt og sliten", "sulten og tørst"] },
    { ord: "Sliten", alternativer: ["trøtt og uten krefter", "full av energi", "veldig sint"] },
    { ord: "Flittig", alternativer: ["arbeidsom og ivrig", "lat og treg", "redd og sjenert"] },
    { ord: "Sjenert", alternativer: ["litt beskjeden og tilbakeholden", "veldig bråkete", "alltid sint"] },
    { ord: "Stolt", alternativer: ["glad over noe man har klart", "lei seg for noe", "redd for mørket"] },
    { ord: "Ærlig", alternativer: ["sier sannheten", "finner på skrøner", "glemmer alt"] },
    { ord: "Rettferdig", alternativer: ["likt og riktig for alle", "bare til den ene", "helt tilfeldig"] },
    { ord: "Urolig", alternativer: ["rastløs og bekymret", "helt avslappet", "veldig søvnig"] },
    { ord: "Bråkete", alternativer: ["lager mye lyd", "helt musestille", "usynlig"] },
    { ord: "Smakfull", alternativer: ["veldig god å spise", "bitter og sur", "hard som stein"] },
    { ord: "Kostbar", alternativer: ["veldig dyr", "helt gratis", "veldig gammel"] },
    { ord: "Sjelden", alternativer: ["skjer nesten aldri", "skjer hver eneste dag", "skjer hele tiden"] },
    { ord: "Vanlig", alternativer: ["helt normalt og ofte", "veldig rart", "helt umulig"] },
    { ord: "Plutselig", alternativer: ["helt brått og uventet", "veldig sakte", "etter mange år"] },
    { ord: "Løsning", alternativer: ["svaret på et problem", "et nytt spørsmål", "en lang pause"] },
    { ord: "Deltaker", alternativer: ["en som er med", "en som ser på hjemmefra", "en som sover"] },
    { ord: "Utforske", alternativer: ["undersøke og finne ut av", "kaste i søpla", "lukke øynene for"] },
    { ord: "Trøste", alternativer: ["gjøre noen glad igjen", "skremme noen", "erte noen"] },
    { ord: "Takknemlig", alternativer: ["glad for å ha fått hjelp", "sur og misfornøyd", "trøtt og lei"] },
    { ord: "Mestre", alternativer: ["klare noe godt", "gi opp med en gang", "glemme hvordan man gjør det"] }
  ],

// 5b. Begrepsplan (Nyborgs analysebegreper — første alternativ er alltid fasit!)
  begrepsplanBank: [
    // Form
    { ord: "Kvadrat", alternativer: ["firkant med fire like lange sider", "rund form som en ball", "trekant med tre spisser"] },
    { ord: "Rektangel", alternativer: ["avlang firkant", "sirkel uten hjørner", "trekant"] },
    { ord: "Kule", alternativer: ["rund romfigur som en ball", "flat firkant", "spiss trekant"] },
    { ord: "Sylinder", alternativer: ["rund som en boks eller rør", "flat som et ark", "firkantet som en terning"] },
    { ord: "Buet", alternativer: ["formet som en bue", "helt rett som en linjal", "spiss i alle hjørner"] },
    { ord: "Rettlinjet", alternativer: ["laget av rette streker", "rund og svingete", "bølgete som havet"] },

    // Stilling
    { ord: "Vannrett", alternativer: ["ligger flatt som havflaten", "står rett opp som en flaggstang", "heller på skrå"] },
    { ord: "Loddrett", alternativer: ["står rett opp og ned", "ligger flatt bortover", "snurrer rundt i ring"] },
    { ord: "Skrå", alternativer: ["heller til den ene siden", "ligger helt vannrett", "står helt rett opp"] },

    // Mønster
    { ord: "Ensfarget", alternativer: ["bare én farge uten mønster", "full av prikker og striper", "mange ulike farger"] },
    { ord: "Prikket", alternativer: ["mønster med små runde flekker", "mønster med rette streker", "mønster med blomster"] },
    { ord: "Rutet", alternativer: ["mønster med mange firkanter", "helt uten mønster", "mønster med sirkler"] },

    // Overflate
    { ord: "Ru", alternativer: ["grov og ujevn å ta på", "helt glatt som et speil", "myk som bomull"] },
    { ord: "Glatt", alternativer: ["jevn og slett å ta på", "knudrete og skarp", "hårete og bløt"] },
    { ord: "Blank", alternativer: ["skinner og speiler lyset", "helt matt uten glans", "grov som sandpapir"] },
    { ord: "Matt", alternativer: ["uten glans eller skinn", "skinner som gull", "gjennomsiktig som glass"] },
    { ord: "Ujevn", alternativer: ["humpete og ikke flat", "helt slett og rett", "myk og bøyelig"] },

    // Plass & Retning
    { ord: "Mellom", alternativer: ["midt imellom to ting", "helt bakerst i rekka", "oppå toppen"] },
    { ord: "Foran", alternativer: ["på forsiden eller først", "bak ryggen", "under bakken"] },
    { ord: "Oppover", alternativer: ["i retning opp mot toppen", "ned mot bakken", "bortover til siden"] },

    // Stoff & Funksjon
    { ord: "Metall", alternativer: ["hardt stoff som jern og sølv", "stoff som kommer fra trær", "mykt stoff i klær"] },
    { ord: "Funksjon", alternativer: ["hva noe brukes til", "hvilken farge noe har", "hvor tungt noe er"] },

    // Temperatur
    { ord: "Lunken", alternativer: ["litt varm, verken kald eller het", "iskald som snø", "kokende varm"] },
    { ord: "Kjølig", alternativer: ["litt kald", "veldig varm", "kokvarm"] },
    { ord: "Temperatur", alternativer: ["hvor varmt eller kaldt noe er", "hvor fort noe beveger seg", "hvor mange det er"] },

    // Farge, Størrelse, Antall, Vekt & Tid
    { ord: "Nyanse", alternativer: ["ulik tone av samme farge", "en helt ny form", "en høy lyd"] },
    { ord: "Størrelse", alternativer: ["hvor stort eller lite noe er", "hvilken lukt noe har", "hva noe smaker"] },
    { ord: "Antall", alternativer: ["hvor mange det er av noe", "hvor tungt noe veier", "hvilken retning noe går"] },
    { ord: "Vekt", alternativer: ["hvor tungt eller lett noe er", "hvor langt noe er", "hvilken form noe har"] },
    { ord: "Døgn", alternativer: ["en hel dag og natt (24 timer)", "bare en liten time", "en hel årstid"] },
    { ord: "Årstid", alternativer: ["vinter, vår, sommer eller høst", "mandag, tirsdag og onsdag", "morgen, middag og kveld"] },

    // Bevegelse, Forandring & Verdi
    { ord: "Økende fart", alternativer: ["det går fortere og fortere", "det stopper helt opp", "det går saktere og saktere"] },
    { ord: "Avtagende fart", alternativer: ["det går saktere og saktere", "det går fortere og fortere", "det står helt stille"] },
    { ord: "Forandring", alternativer: ["at noe blir annerledes enn før", "at alt er helt likt som før", "at noe ligger helt i ro"] },
    { ord: "Affeksjonsverdi", alternativer: ["verdi fordi man er glad i tingen", "hvor mange kroner noe koster", "om et svar er rett eller galt"] }
  ]
};