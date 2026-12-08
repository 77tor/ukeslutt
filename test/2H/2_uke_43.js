// Prøve for 2. trinn (Høst) – Uke 43
// Lagres i: test/2H/2_uke_43.js
window.TEST_DATABASE = window.TEST_DATABASE || [];
window.TEST_DATABASE.push({
  "id": "2H_uke_43",
  "grade": "2",
  "uke": "43",
  "tittel": "Uke 43 (høst)",
  "slots": [
    {
      "type": "oveord",
      "count": 4,
      "items": [
        "",
        "",
        "",
        ""
      ],
      "fontSize": "xlarge"
    },
    {
      "type": "ordkjeder_ruter",
      "count": 3,
      "wordsPerChain": 3,
      "items": [
        [
          "fisk",
          "sol",
          "tre"
        ],
        [
          "lim",
          "fire",
          "sko"
        ],
        [
          "rev",
          "to",
          "blå"
        ]
      ],
      "fontSize": "large"
    },
    {
      "type": "les_forsta",
      "difficulty": "medium",
      "items": [
        {
          "type": "svg",
          "key": "vase",
          "tekst": "Den rosa vasen hadde lilla blomster."
        },
        {
          "type": "svg",
          "key": "rev",
          "tekst": "Reven har oransje og hvit pels."
        },
        {
          "type": "svg",
          "key": "sol",
          "tekst": "Sola er gul og oransje."
        }
      ],
      "fontSize": "medium",
      "imageSize": "large"
    }
  ],
  "showPage2": true,
  "mathSlots": [
    {
      "type": "neighbors",
      "count": 3,
      "neighborCount": 1,
      "givenPos": "random",
      "minNum": 1,
      "maxNum": 100,
      "items": [
        {
          "nums": [
            72,
            73
          ],
          "givenIndex": 1
        },
        {
          "nums": [
            50,
            51
          ],
          "givenIndex": 0
        },
        {
          "nums": [
            84,
            85
          ],
          "givenIndex": 0
        }
      ],
      "fontSize": "xlarge"
    },
    {
      "type": "number_words",
      "count": 6,
      "minNum": 1,
      "maxNum": 99,
      "items": [
        "fire",
        "ni",
        "femten",
        "nittini",
        "sekstisju",
        "åtte"
      ],
      "fontSize": "large"
    },
    {
      "type": "vertical_add",
      "count": 8,
      "minNum": 11,
      "maxNum": 99,
      "regroupping": false,
      "items": [
        {
          "a": 55,
          "b": 31,
          "op": "+"
        },
        {
          "a": 52,
          "b": 17,
          "op": "+"
        },
        {
          "a": 48,
          "b": 20,
          "op": "+"
        },
        {
          "a": 57,
          "b": 41,
          "op": "+"
        },
        {
          "a": 45,
          "b": 12,
          "op": "+"
        },
        {
          "a": 81,
          "b": 13,
          "op": "+"
        },
        {
          "a": 20,
          "b": 11,
          "op": "+"
        },
        {
          "a": 12,
          "b": 20,
          "op": "+"
        }
      ],
      "fontSize": "medium"
    }
  ],
  "font": "trykkskrift",
  "fontSize": "medium",
  "mathFont": "trykkskrift",
  "mathFontSize": "medium",
  "semester": "H"
});
