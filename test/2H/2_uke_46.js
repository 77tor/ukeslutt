// Prøve for 2. trinn (Høst) – Uke 46
// Lagres i: test/2H/2_uke_46.js
window.TEST_DATABASE = window.TEST_DATABASE || [];
window.TEST_DATABASE.push({
  "id": "2H_uke_46",
  "grade": "2",
  "uke": "46",
  "tittel": "Uke 46 (Høst)",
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
          "lys",
          "måne",
          "is"
        ],
        [
          "tur",
          "male",
          "gå"
        ],
        [
          "på",
          "kan",
          "tall"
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
          "key": "sko",
          "tekst": "Skoene mine er gule og røde."
        },
        {
          "type": "svg",
          "key": "lenestol",
          "tekst": "Oppi den lilla stolen lå en rosa pute."
        },
        {
          "type": "svg",
          "key": "kost",
          "tekst": "Kosten var brun og hadde blå maling på."
        }
      ],
      "fontSize": "medium",
      "imageSize": "medium"
    }
  ],
  "showPage2": true,
  "mathSlots": [
    {
      "type": "even_odd",
      "count": 14,
      "target": "even",
      "layout": "box",
      "minNum": 3,
      "maxNum": 7000,
      "items": [
        76,
        543,
        67,
        9,
        75,
        508,
        3,
        640,
        21,
        30,
        32,
        54,
        6972,
        17
      ],
      "scatterPreset": 0,
      "fontSize": "medium"
    },
    {
      "type": "sequences",
      "count": 3,
      "cellCount": 6,
      "minNum": 1,
      "maxNum": 50,
      "items": [
        [
          81,
          83,
          85,
          87,
          89,
          91
        ],
        [
          55,
          60,
          65,
          70,
          75,
          80
        ],
        [
          11,
          21,
          31,
          41,
          51,
          61
        ]
      ],
      "givenMap": {
        "0": [
          0,
          1,
          2
        ],
        "1": [
          1,
          2,
          3
        ],
        "2": [
          0,
          1,
          2
        ]
      },
      "fontSize": "medium"
    },
    {
      "type": "place_value",
      "count": 8,
      "minNum": 10,
      "maxNum": 99,
      "pvModes": [
        "tens",
        "ones"
      ],
      "items": [
        {
          "total": 34,
          "tens": 30,
          "ones": 4,
          "mode": "tens",
          "hideTens": true
        },
        {
          "total": 53,
          "tens": 50,
          "ones": 3,
          "mode": "tens",
          "hideTens": true
        },
        {
          "total": 71,
          "tens": 70,
          "ones": 1,
          "mode": "tens",
          "hideTens": true
        },
        {
          "total": 30,
          "tens": 30,
          "ones": 0,
          "mode": "tens",
          "hideTens": true
        },
        {
          "total": 78,
          "tens": 70,
          "ones": 8,
          "mode": "ones",
          "hideTens": false
        },
        {
          "total": 25,
          "tens": 20,
          "ones": 5,
          "mode": "ones",
          "hideTens": false
        },
        {
          "total": 88,
          "tens": 80,
          "ones": 8,
          "mode": "ones",
          "hideTens": false
        },
        {
          "total": 60,
          "tens": 60,
          "ones": 0,
          "mode": "ones",
          "hideTens": false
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
