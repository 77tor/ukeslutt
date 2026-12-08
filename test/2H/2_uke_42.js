// Prøve for 2. trinn (Høst) – Uke 42
// Lagres i: test/2H/2_uke_42.js
window.TEST_DATABASE = window.TEST_DATABASE || [];
window.TEST_DATABASE.push({
  "id": "2H_uke_42",
  "grade": "2",
  "uke": "42",
  "tittel": "Uke 42 (høst)",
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
      "type": "ordkjeder",
      "count": 4,
      "items": [
        [
          "rød",
          "fisk",
          "tre"
        ],
        [
          "mus",
          "blå",
          "fisk"
        ],
        [
          "løve",
          "se",
          "båt"
        ],
        [
          "leke",
          "sol",
          "to"
        ]
      ],
      "fontSize": "large",
      "wordsPerChain": 3
    },
    {
      "type": "les_forsta",
      "difficulty": "medium",
      "items": [
        {
          "type": "svg",
          "key": "hus",
          "tekst": "Det blå huset har grønn dør."
        },
        {
          "type": "svg",
          "key": "drage",
          "tekst": "Dragen er gul og grønn."
        },
        {
          "type": "svg",
          "key": "vulkan",
          "tekst": "Vulkanen er brun.<br>Lavaen er oransje."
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
            22,
            23
          ],
          "givenIndex": 1
        },
        {
          "nums": [
            54,
            55
          ],
          "givenIndex": 0
        },
        {
          "nums": [
            79,
            80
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
        "trettifire",
        "førtiseks",
        "åtte",
        "nittitre",
        "seksti"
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
          "a": 27,
          "b": 32,
          "op": "+"
        },
        {
          "a": 18,
          "b": 41,
          "op": "+"
        },
        {
          "a": 54,
          "b": 45,
          "op": "+"
        },
        {
          "a": 51,
          "b": 45,
          "op": "+"
        },
        {
          "a": 15,
          "b": 14,
          "op": "+"
        },
        {
          "a": 16,
          "b": 71,
          "op": "+"
        },
        {
          "a": 21,
          "b": 23,
          "op": "+"
        },
        {
          "a": 11,
          "b": 52,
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
