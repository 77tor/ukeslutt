// Oppgavebank for 2. trinn (brukes til å generere nye oppgaver)
window.TRINN_DATA = window.TRINN_DATA || {};

window.TRINN_DATA["2"] = {
  navn: "2. trinn",

  // 1. Ordkjeder
  ordkjedeOrd: [
    "to", "båt", "lese", "høne", "tre", "sko", "blå", "sel", "gul",
    "ugle", "rar", "fire", "kan", "dør", "lam", "hane", "sy", "løpe",
    "ti", "slå", "lim", "saks", "rød", "fisk", "løve", "se", "mus",
    "leke", "sol", "bok", "lys", "rosa", "tur", "fly", "stol", "mat",
    "sove", "sofa", "gå", "måne", "is", "male", "kam", "sur", "mur",
    "lue", "katt", "ku", "fin", "du", "er", "grøt", "sov", "fem", "stor"
  ],

  // 2. Les og forstå (nøkler fra SVG_BANK)
  lesFigurKeys: Object.keys(window.SVG_BANK || {}),

  // 3. Les og skriv (Luketekster - ord i [klammer] blir automatisk til luker + ordbank!)
  luketekster: [
    "I dag skinner [sola] på himmelen. Per tar på seg en varm [jakke] og går ut i [hagen]. Der finner han en liten [katt] som leker med en rød [ball].",
    "Maja skal på [tur] i skogen. I sekken har hun en [flaske] med vann og to [brødskiver]. Plutselig ser hun en [rev] som løper bak et stort [tre].",
    "Det er vinter og mye [snø] ute. Barna bygger en stor [snømann] med gulrot til [nese]. Etterpå går de inn og drikker varm [kakao] ved [bordet]."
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
    }
  ],

  // 5. Å forstå ord (Ord + 3 alternativer)
  ordforstaelseBank: [
    { ord: "Motstander", alternativer: ["ustabil", "konkurrent", "oppgave"] },
    { ord: "Nysgjerrig", alternativer: ["trøtt", "vetelysten", "sint"] },
    { ord: "Forsiktig", alternativer: ["varsom", "rask", "høylytt"] },
    { ord: "Samarbeide", alternativer: ["krangle", "jobbe sammen", "sove"] },
    { ord: "Modig", alternativer: ["redd", "tøff", "sulten"] },
    { ord: "Oppdage", alternativer: ["gjemme", "finne ut", "glemme"] },
    { ord: "Glede seg", alternativer: ["grue seg", "se fram til", "kjede seg"] },
    { ord: "Vennlig", alternativer: ["snill", "sur", "streng"] }
  ],

  // Tom liste – selve prøvene hentes nå fra test/-mappene og localStorage
  presets: []
};