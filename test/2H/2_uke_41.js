// Prøve for 2. trinn (Høst) – Uke 41
// Lagres i: test/2H/2_uke_41.js
window.TEST_DATABASE = window.TEST_DATABASE || [];
window.TEST_DATABASE.push({
  "id": "2H_uke_41",
  "grade": "2",
  "uke": "41",
  "tittel": "Uke 41 (høst)",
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
          "kan",
          "dør",
          "lam"
        ],
        [
          "hane",
          "sy",
          "løpe"
        ],
        [
          "ti",
          "ugle",
          "slå"
        ],
        [
          "fire",
          "lim",
          "saks"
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
          "key": "sofa",
          "tekst": "Sofaen er rød.<br>Putene er blå."
        },
        {
          "type": "svg",
          "key": "drage",
          "tekst": "Dragen er gul og grønn."
        },
        {
          "type": "svg",
          "key": "larve",
          "tekst": "Larven er liten.<br>Den er grønn og brun."
        }
      ],
      "fontSize": "medium",
      "imageSize": "large"
    }
  ],
  "showPage2": true,
  "mathSlots": [
    {
      "type": "place_value",
      "count": 10,
      "minNum": 10,
      "maxNum": 99,
      "pvModes": [
        "tens",
        "ones"
      ],
      "items": [
        {
          "total": 57,
          "tens": 50,
          "ones": 7,
          "mode": "tens",
          "hideTens": true
        },
        {
          "total": 75,
          "tens": 70,
          "ones": 5,
          "mode": "tens",
          "hideTens": true
        },
        {
          "total": 81,
          "tens": 80,
          "ones": 1,
          "mode": "tens",
          "hideTens": true
        },
        {
          "total": 67,
          "tens": 60,
          "ones": 7,
          "mode": "tens",
          "hideTens": true
        },
        {
          "total": 83,
          "tens": 80,
          "ones": 3,
          "mode": "tens",
          "hideTens": true
        },
        {
          "total": 88,
          "tens": 80,
          "ones": 8,
          "mode": "ones",
          "hideTens": false
        },
        {
          "total": 70,
          "tens": 70,
          "ones": 0,
          "mode": "ones",
          "hideTens": false
        },
        {
          "total": 84,
          "tens": 80,
          "ones": 4,
          "mode": "ones",
          "hideTens": false
        },
        {
          "total": 22,
          "tens": 20,
          "ones": 2,
          "mode": "ones",
          "hideTens": false
        },
        {
          "total": 16,
          "tens": 10,
          "ones": 6,
          "mode": "ones",
          "hideTens": false
        }
      ],
      "fontSize": "large"
    },
    {
      "type": "horizontal_add",
      "count": 10,
      "minNum": 1,
      "maxNum": 99,
      "regroupping": false,
      "fontSize": "large",
      "items": [
        "53 + 30 =",
        "51 + 43 =",
        "84 + 2 =",
        "33 + 4 =",
        "51 + 17 =",
        "1 + 16 =",
        "33 + 50 =",
        "6 + 22 =",
        "38 + 50 =",
        "10 + 32 ="
      ]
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
