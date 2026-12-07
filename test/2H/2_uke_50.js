window.TEST_DATABASE = window.TEST_DATABASE || [];
window.TEST_DATABASE.push({
  "id": "2H_uke_50",
  "grade": "2",
  "semester": "H", // "H" = Høst, "V" = Vår
  "uke": "50",
  "tittel": "Uke 50 (Høst)",
  "slots": [
    {
      "type": "oveord",
      "count": 4,
      "fontSize": "xlarge"
    },
    {
      "type": "ordkjeder_ruter",
      "count": 3,
      "wordsPerChain": 3,
      "items": [
        ["sov", "gul", "fem"],
        ["stor", "le", "krone"],
        ["hvem", "sol", "to"]
      ],
      "fontSize": "medium"
    },
    {
      "type": "les_forsta",
      "items": [
        { "type": "svg", "key": "fly", "tekst": "Flyet var rødt med en hvit stripe." },
        { "type": "svg", "key": "vest", "tekst": "Vesten er blå og grønn." },
        { "type": "svg", "key": "kart", "tekst": "Kartet er brunt, blått og grønt." }
      ],
      "fontSize": "medium",
      "imageSize": "medium"
    }
  ],
  "showPage2": true,
  "mathSlots": [
    {
      "type": "equations",
      "count": 4,
      "opMode": "mixed",
      "minNum": 1,
      "maxNum": 15,
      "items": [
        { "a": 2, "leftOp": "-", "b": 1, "c": 4, "rightOp": "-", "d": 3, "blankPos": 2 },
        { "a": 8, "leftOp": "+", "b": 1, "c": 4, "rightOp": "+", "d": 5, "blankPos": 1 },
        { "a": 14, "leftOp": "-", "b": 10, "c": 1, "rightOp": "+", "d": 3, "blankPos": 2 },
        { "a": 7, "leftOp": "+", "b": 3, "c": 1, "rightOp": "+", "d": 9, "blankPos": 3 }
      ],
      "fontSize": "medium"
    },
    {
      "type": "vertical_add",
      "count": 4,
      "minNum": 11,
      "maxNum": 99,
      "regroupping": true,
      "items": [
        { "a": 11, "b": 38, "op": "+" },
        { "a": 19, "b": 18, "op": "+" },
        { "a": 33, "b": 47, "op": "+" },
        { "a": 28, "b": 33, "op": "+" }
      ],
      "fontSize": "medium"
    },
    {
      "type": "vertical_sub",
      "count": 4,
      "minNum": 11,
      "maxNum": 99,
      "regroupping": true,
      "items": [
        { "a": 77, "b": 31, "op": "-" },
        { "a": 97, "b": 33, "op": "-" },
        { "a": 29, "b": 24, "op": "-" },
        { "a": 85, "b": 51, "op": "-" }
      ],
      "fontSize": "medium"
    }
  ],
  "font": "trykkskrift",
  "fontSize": "medium",
  "mathFont": "trykkskrift",
  "mathFontSize": "medium"
});