// Prøve for 2. trinn (Høst) – Uke 45
// Lagres i: test/2H/2_uke_45.js
window.TEST_DATABASE = window.TEST_DATABASE || [];
window.TEST_DATABASE.push({
  "id": "2H_uke_45",
  "grade": "2",
  "uke": "45",
  "tittel": "Uke 45 (Høst)",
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
        [
          "mat",
          "le",
          "sove"
        ],
        [
          "sofa",
          "gå",
          "tre"
        ],
        [
          "lys",
          "bok",
          "gul"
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
          "key": "pote",
          "tekst": "Poten er rosa med brun pels."
        },
        {
          "type": "svg",
          "key": "sag",
          "tekst": "Sagen er grå med blått håndtak."
        },
        {
          "type": "svg",
          "key": "ball",
          "tekst": "Ballen er rød med en oransje stripe."
        }
      ],
      "fontSize": "medium",
      "imageSize": "large"
    }
  ],
  "showPage2": true,
  "mathSlots": [
    {
      "type": "sequences",
      "count": 3,
      "cellCount": 6,
      "minNum": 1,
      "maxNum": 50,
      "items": [
        [
          5,
          10,
          15,
          20,
          25,
          30
        ],
        [
          8,
          10,
          12,
          14,
          16,
          18
        ],
        [
          22,
          24,
          26,
          28,
          30,
          32
        ]
      ],
      "givenMap": {
        "0": [
          0,
          1,
          2
        ],
        "1": [
          0,
          1,
          2
        ],
        "2": [
          3,
          4,
          5
        ]
      },
      "fontSize": "medium"
    },
    {
      "type": "vertical_add",
      "count": 12,
      "minNum": 11,
      "maxNum": 99,
      "regroupping": true,
      "items": [
        {
          "a": 47,
          "b": 49,
          "op": "+"
        },
        {
          "a": 37,
          "b": 2,
          "op": "+"
        },
        {
          "a": 46,
          "b": 23,
          "op": "+"
        },
        {
          "a": 43,
          "b": 26,
          "op": "+"
        },
        {
          "a": 43,
          "b": 9,
          "op": "+"
        },
        {
          "a": 14,
          "b": 45,
          "op": "+"
        },
        {
          "a": 4,
          "b": 39,
          "op": "+"
        },
        {
          "a": 47,
          "b": 25,
          "op": "+"
        },
        {
          "a": 30,
          "b": 41,
          "op": "+"
        },
        {
          "a": 29,
          "b": 12,
          "op": "+"
        },
        {
          "a": 13,
          "b": 15,
          "op": "+"
        },
        {
          "a": 36,
          "b": 31,
          "op": "+"
        }
      ],
      "fontSize": "medium"
    },
    {
      "type": "none"
    }
  ],
  "font": "trykkskrift",
  "fontSize": "medium",
  "mathFont": "trykkskrift",
  "mathFontSize": "medium",
  "semester": "H"
});
