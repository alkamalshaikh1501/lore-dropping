const episodeDuration=921.5;
const rebuildCues=[
  {
    "at": 0,
    "kind": "intro"
  },
  {
    "at": 3.7,
    "kind": "roll"
  },
  {
    "at": 9.46,
    "mode": "dawn",
    "kind": "ridge",
    "frame": "right",
    "prop": "reed",
    "seed": 20,
    "opens": false
  },
  {
    "at": 15.32,
    "mode": "night",
    "kind": "town",
    "frame": "left",
    "prop": "lantern",
    "seed": 21,
    "opens": false
  },
  {
    "at": 19.71,
    "mode": "night",
    "kind": "portal",
    "frame": "center",
    "prop": "stars",
    "seed": 22,
    "opens": false
  },
  {
    "at": 22.08,
    "mode": "night",
    "kind": "portal",
    "frame": "center",
    "prop": "light",
    "seed": 23,
    "opens": true
  },
  {
    "at": 25.11,
    "mode": "night",
    "kind": "passage",
    "frame": "right",
    "prop": "glint",
    "seed": 24,
    "opens": false
  },
  {
    "at": 31.68,
    "mode": "dawn",
    "kind": "witness",
    "frame": "right",
    "prop": "reed",
    "seed": 25,
    "opens": false
  },
  {
    "at": 35.28,
    "mode": "day",
    "kind": "folio",
    "frame": "right",
    "prop": "leaf",
    "seed": 26,
    "opens": false
  },
  {
    "at": 43.38,
    "mode": "dawn",
    "kind": "escarp",
    "frame": "left",
    "prop": "cloud",
    "seed": 27,
    "opens": false
  },
  {
    "at": 51.12,
    "mode": "dusk",
    "kind": "folio",
    "frame": "center",
    "prop": "lantern",
    "seed": 28,
    "opens": false
  },
  {
    "at": 60.39,
    "mode": "dawn",
    "kind": "casement",
    "frame": "right",
    "prop": "reed",
    "seed": 29,
    "opens": false
  },
  {
    "at": 69.75,
    "mode": "day",
    "kind": "witness",
    "frame": "right",
    "prop": "olives",
    "seed": 30,
    "opens": false
  },
  {
    "at": 76.44,
    "mode": "dawn",
    "kind": "thread",
    "frame": "left",
    "prop": "dust",
    "seed": 31,
    "opens": false
  },
  {
    "at": 87.81,
    "mode": "day",
    "kind": "courtyard",
    "frame": "left",
    "prop": "pots",
    "seed": 32,
    "opens": false
  },
  {
    "at": 97.37,
    "mode": "dawn",
    "kind": "passage",
    "frame": "right",
    "prop": "reed",
    "seed": 33,
    "opens": false
  },
  {
    "at": 106.87,
    "mode": "day",
    "kind": "town",
    "frame": "left",
    "prop": "textile",
    "seed": 34,
    "opens": false
  },
  {
    "at": 116.15,
    "mode": "dusk",
    "kind": "milestone",
    "frame": "right",
    "prop": "dust",
    "seed": 35,
    "opens": false
  },
  {
    "at": 125.83,
    "mode": "dusk",
    "kind": "seal",
    "frame": "center",
    "prop": "glint",
    "seed": 36,
    "opens": false
  },
  {
    "at": 135.0,
    "mode": "night",
    "kind": "casement",
    "frame": "left",
    "prop": "stars",
    "seed": 37,
    "opens": false
  },
  {
    "at": 144.17,
    "mode": "dawn",
    "kind": "witness",
    "frame": "left",
    "prop": "olives",
    "seed": 38,
    "opens": false
  },
  {
    "at": 151.59,
    "mode": "day",
    "kind": "escarp",
    "frame": "right",
    "prop": "cloud",
    "seed": 39,
    "opens": false
  },
  {
    "at": 160.44,
    "mode": "dawn",
    "kind": "plateau",
    "frame": "left",
    "prop": "haze",
    "seed": 40,
    "opens": false
  },
  {
    "at": 168.93,
    "mode": "dusk",
    "kind": "witness",
    "frame": "right",
    "prop": "textile",
    "seed": 41,
    "opens": false
  },
  {
    "at": 176.73,
    "mode": "day",
    "kind": "ravine",
    "frame": "center",
    "prop": "cloud",
    "seed": 42,
    "opens": false
  },
  {
    "at": 184.41,
    "mode": "dusk",
    "kind": "escarp",
    "frame": "right",
    "prop": "dust",
    "seed": 43,
    "opens": false
  },
  {
    "at": 192.81,
    "mode": "night",
    "kind": "portal",
    "frame": "left",
    "prop": "haze",
    "seed": 44,
    "opens": false
  },
  {
    "at": 200.58,
    "mode": "dusk",
    "kind": "folio",
    "frame": "left",
    "prop": "glint",
    "seed": 45,
    "opens": false
  },
  {
    "at": 210.66,
    "mode": "rain",
    "kind": "reflection",
    "frame": "right",
    "prop": "reed",
    "seed": 46,
    "opens": false
  },
  {
    "at": 220.86,
    "mode": "dawn",
    "kind": "casement",
    "frame": "center",
    "prop": "petals",
    "seed": 47,
    "opens": false
  },
  {
    "at": 227.41,
    "mode": "day",
    "kind": "market",
    "frame": "right",
    "prop": "pots",
    "seed": 48,
    "opens": false
  },
  {
    "at": 233.85,
    "mode": "dusk",
    "kind": "stairs",
    "frame": "left",
    "prop": "lantern",
    "seed": 49,
    "opens": false
  },
  {
    "at": 240.93,
    "mode": "day",
    "kind": "witness",
    "frame": "left",
    "prop": "olives",
    "seed": 50,
    "opens": false
  },
  {
    "at": 247.95,
    "mode": "rain",
    "kind": "ledge",
    "frame": "right",
    "prop": "stones",
    "seed": 51,
    "opens": false
  },
  {
    "at": 256.02,
    "mode": "night",
    "kind": "lock",
    "frame": "center",
    "prop": "sparks",
    "seed": 52,
    "opens": false
  },
  {
    "at": 265.65,
    "mode": "dawn",
    "kind": "ford",
    "frame": "right",
    "prop": "reed",
    "seed": 53,
    "opens": false
  },
  {
    "at": 273.75,
    "mode": "dawn",
    "kind": "grove",
    "frame": "left",
    "prop": "olives",
    "seed": 54,
    "opens": false
  },
  {
    "at": 280.1,
    "mode": "day",
    "kind": "ridge",
    "frame": "center",
    "prop": "petals",
    "seed": 55,
    "opens": false
  },
  {
    "at": 285.93,
    "mode": "dusk",
    "kind": "lamp",
    "frame": "right",
    "prop": "textile",
    "seed": 56,
    "opens": false
  },
  {
    "at": 296.85,
    "mode": "rain",
    "kind": "rain",
    "frame": "left",
    "prop": "droplets",
    "seed": 57,
    "opens": false
  },
  {
    "at": 306.15,
    "mode": "day",
    "kind": "valley",
    "frame": "center",
    "prop": "haze",
    "seed": 58,
    "opens": false
  },
  {
    "at": 317.73,
    "mode": "dusk",
    "kind": "vessel",
    "frame": "left",
    "prop": "glint",
    "seed": 59,
    "opens": false
  },
  {
    "at": 326.31,
    "mode": "day",
    "kind": "grove",
    "frame": "right",
    "prop": "pebbles",
    "seed": 60,
    "opens": false
  },
  {
    "at": 335.5,
    "mode": "dusk",
    "kind": "witness",
    "frame": "left",
    "prop": "textile",
    "seed": 61,
    "opens": false
  },
  {
    "at": 344.82,
    "mode": "dawn",
    "kind": "furrow",
    "frame": "left",
    "prop": "wheat",
    "seed": 62,
    "opens": false
  },
  {
    "at": 356.45,
    "mode": "rain",
    "kind": "ford",
    "frame": "center",
    "prop": "rainlines",
    "seed": 63,
    "opens": false
  },
  {
    "at": 368.76,
    "mode": "day",
    "kind": "courtyard",
    "frame": "right",
    "prop": "textile",
    "seed": 64,
    "opens": false
  },
  {
    "at": 378.15,
    "mode": "dusk",
    "kind": "shadow",
    "frame": "center",
    "prop": "lantern",
    "seed": 65,
    "opens": false
  },
  {
    "at": 387.6,
    "mode": "dawn",
    "kind": "town",
    "frame": "left",
    "prop": "reed",
    "seed": 66,
    "opens": false
  },
  {
    "at": 397.14,
    "mode": "dusk",
    "kind": "folio",
    "frame": "right",
    "prop": "dust",
    "seed": 67,
    "opens": false
  },
  {
    "at": 404.52,
    "mode": "dawn",
    "kind": "firstlight",
    "frame": "right",
    "prop": "haze",
    "seed": 68,
    "opens": false
  },
  {
    "at": 409.38,
    "mode": "day",
    "kind": "reflection",
    "frame": "center",
    "prop": "petals",
    "seed": 69,
    "opens": false
  },
  {
    "at": 415.14,
    "mode": "dawn",
    "kind": "valley",
    "frame": "left",
    "prop": "wheat",
    "seed": 70,
    "opens": false
  },
  {
    "at": 420.02,
    "mode": "day",
    "kind": "grove",
    "frame": "center",
    "prop": "petals",
    "seed": 71,
    "opens": false
  },
  {
    "at": 430.04,
    "mode": "rain",
    "kind": "casement",
    "frame": "right",
    "prop": "rainlines",
    "seed": 72,
    "opens": false
  },
  {
    "at": 441.39,
    "mode": "dusk",
    "kind": "witness",
    "frame": "right",
    "prop": "textile",
    "seed": 73,
    "opens": false
  },
  {
    "at": 450.0,
    "mode": "night",
    "kind": "seal",
    "frame": "left",
    "prop": "glint",
    "seed": 74,
    "opens": false
  },
  {
    "at": 457.77,
    "mode": "night",
    "kind": "roof",
    "frame": "center",
    "prop": "stars",
    "seed": 75,
    "opens": false
  },
  {
    "at": 467.52,
    "mode": "night",
    "kind": "route",
    "frame": "left",
    "prop": "stars",
    "seed": 76,
    "opens": false
  },
  {
    "at": 477.27,
    "mode": "night",
    "kind": "lock",
    "frame": "left",
    "prop": "textile",
    "seed": 77,
    "opens": false
  },
  {
    "at": 485.7,
    "mode": "night",
    "kind": "threshold",
    "frame": "right",
    "prop": "sparks",
    "seed": 78,
    "opens": false
  },
  {
    "at": 495.09,
    "mode": "night",
    "kind": "stairsky",
    "frame": "left",
    "prop": "haze",
    "seed": 79,
    "opens": false
  },
  {
    "at": 504.15,
    "mode": "night",
    "kind": "passage",
    "frame": "center",
    "prop": "glint",
    "seed": 80,
    "opens": false
  },
  {
    "at": 513.27,
    "mode": "night",
    "kind": "roof",
    "frame": "right",
    "prop": "moon",
    "seed": 81,
    "opens": false
  },
  {
    "at": 523.23,
    "mode": "night",
    "kind": "threshold",
    "frame": "left",
    "prop": "constellations",
    "seed": 82,
    "opens": false
  },
  {
    "at": 531.51,
    "mode": "night",
    "kind": "first",
    "frame": "right",
    "prop": "stars",
    "seed": 83,
    "opens": false
  },
  {
    "at": 538.5,
    "mode": "dusk",
    "kind": "horizon",
    "frame": "left",
    "prop": "haze",
    "seed": 84,
    "opens": false
  },
  {
    "at": 546.0,
    "mode": "night",
    "kind": "second",
    "frame": "center",
    "prop": "stars",
    "seed": 85,
    "opens": false
  },
  {
    "at": 551.82,
    "mode": "night",
    "kind": "third",
    "frame": "left",
    "prop": "glint",
    "seed": 86,
    "opens": false
  },
  {
    "at": 556.59,
    "mode": "night",
    "kind": "stairsky",
    "frame": "right",
    "prop": "haze",
    "seed": 87,
    "opens": false
  },
  {
    "at": 564.81,
    "mode": "night",
    "kind": "lock",
    "frame": "right",
    "prop": "sparks",
    "seed": 88,
    "opens": false
  },
  {
    "at": 571.74,
    "mode": "night",
    "kind": "threshold",
    "frame": "center",
    "prop": "constellations",
    "seed": 89,
    "opens": false
  },
  {
    "at": 579.45,
    "mode": "night",
    "kind": "fourth",
    "frame": "center",
    "prop": "light",
    "seed": 90,
    "opens": false
  },
  {
    "at": 587.2,
    "mode": "dawn",
    "kind": "witness",
    "frame": "right",
    "prop": "haze",
    "seed": 91,
    "opens": false
  },
  {
    "at": 595.65,
    "mode": "night",
    "kind": "lanterns",
    "frame": "center",
    "prop": "glint",
    "seed": 92,
    "opens": false
  },
  {
    "at": 602.31,
    "mode": "night",
    "kind": "arrival",
    "frame": "right",
    "prop": "stars",
    "seed": 93,
    "opens": false
  },
  {
    "at": 608.1,
    "mode": "dawn",
    "kind": "horizon",
    "frame": "left",
    "prop": "cloud",
    "seed": 94,
    "opens": false
  },
  {
    "at": 617.45,
    "mode": "day",
    "kind": "ford",
    "frame": "right",
    "prop": "reed",
    "seed": 95,
    "opens": false
  },
  {
    "at": 625.49,
    "mode": "night",
    "kind": "passage",
    "frame": "left",
    "prop": "constellations",
    "seed": 96,
    "opens": false
  },
  {
    "at": 634.01,
    "mode": "dusk",
    "kind": "witness",
    "frame": "left",
    "prop": "textile",
    "seed": 97,
    "opens": false
  },
  {
    "at": 642.83,
    "mode": "night",
    "kind": "route",
    "frame": "right",
    "prop": "sparks",
    "seed": 98,
    "opens": false
  },
  {
    "at": 649.43,
    "mode": "dawn",
    "kind": "shadows",
    "frame": "center",
    "prop": "foliage",
    "seed": 99,
    "opens": false
  },
  {
    "at": 656.59,
    "mode": "dusk",
    "kind": "reflection",
    "frame": "left",
    "prop": "glint",
    "seed": 100,
    "opens": false
  },
  {
    "at": 662.09,
    "mode": "night",
    "kind": "arrival",
    "frame": "left",
    "prop": "stars",
    "seed": 101,
    "opens": false
  },
  {
    "at": 669.11,
    "mode": "night",
    "kind": "threshold",
    "frame": "right",
    "prop": "light",
    "seed": 102,
    "opens": false
  },
  {
    "at": 675.68,
    "mode": "dawn",
    "kind": "witness",
    "frame": "left",
    "prop": "reed",
    "seed": 103,
    "opens": false
  },
  {
    "at": 684.41,
    "mode": "night",
    "kind": "nightend",
    "frame": "center",
    "prop": "stars",
    "seed": 104,
    "opens": false
  },
  {
    "at": 689.63,
    "mode": "dawn",
    "kind": "grove",
    "frame": "right",
    "prop": "birds",
    "seed": 105,
    "opens": false
  },
  {
    "at": 697.01,
    "mode": "day",
    "kind": "ridge",
    "frame": "right",
    "prop": "wheat",
    "seed": 106,
    "opens": false
  },
  {
    "at": 704.21,
    "mode": "dusk",
    "kind": "seal",
    "frame": "right",
    "prop": "lantern",
    "seed": 107,
    "opens": false
  },
  {
    "at": 712.1,
    "mode": "day",
    "kind": "folio",
    "frame": "left",
    "prop": "leaf",
    "seed": 108,
    "opens": false
  },
  {
    "at": 719.06,
    "mode": "day",
    "kind": "ford",
    "frame": "left",
    "prop": "petals",
    "seed": 109,
    "opens": false
  },
  {
    "at": 726.89,
    "mode": "night",
    "kind": "lanterns",
    "frame": "left",
    "prop": "haze",
    "seed": 110,
    "opens": false
  },
  {
    "at": 734.57,
    "mode": "night",
    "kind": "shadows",
    "frame": "left",
    "prop": "stars",
    "seed": 111,
    "opens": false
  },
  {
    "at": 740.12,
    "mode": "rain",
    "kind": "ledge",
    "frame": "center",
    "prop": "droplets",
    "seed": 112,
    "opens": false
  },
  {
    "at": 750.57,
    "mode": "day",
    "kind": "witness",
    "frame": "left",
    "prop": "wheat",
    "seed": 113,
    "opens": false
  },
  {
    "at": 759.05,
    "mode": "dawn",
    "kind": "furrow",
    "frame": "right",
    "prop": "wheat",
    "seed": 114,
    "opens": false
  },
  {
    "at": 766.79,
    "mode": "dusk",
    "kind": "grove",
    "frame": "right",
    "prop": "olives",
    "seed": 115,
    "opens": false
  },
  {
    "at": 773.81,
    "mode": "dawn",
    "kind": "passage",
    "frame": "center",
    "prop": "reed",
    "seed": 116,
    "opens": false
  },
  {
    "at": 781.34,
    "mode": "dusk",
    "kind": "folio",
    "frame": "center",
    "prop": "glint",
    "seed": 117,
    "opens": false
  },
  {
    "at": 789.47,
    "mode": "dawn",
    "kind": "casement",
    "frame": "left",
    "prop": "haze",
    "seed": 118,
    "opens": false
  },
  {
    "at": 797.87,
    "mode": "day",
    "kind": "courtyard",
    "frame": "right",
    "prop": "petals",
    "seed": 119,
    "opens": false
  },
  {
    "at": 806.94,
    "mode": "dusk",
    "kind": "witness",
    "frame": "right",
    "prop": "reed",
    "seed": 120,
    "opens": false
  },
  {
    "at": 813.83,
    "kind": "complete",
    "seed": 295,
    "variant": 0,
    "mode": "day",
    "tickDelay": 11.04
  },
  {
    "at": 826.96,
    "mode": "dawn",
    "kind": "reflection",
    "frame": "right",
    "prop": "light",
    "seed": 121,
    "opens": false
  },
  {
    "at": 837.65,
    "mode": "dusk",
    "kind": "vessel",
    "frame": "center",
    "prop": "glint",
    "seed": 122,
    "opens": false
  },
  {
    "at": 849.26,
    "kind": "tease",
    "seed": 310,
    "variant": 0,
    "mode": "dawn"
  },
  {
    "at": 857.39,
    "mode": "day",
    "kind": "roof",
    "frame": "left",
    "prop": "birds",
    "seed": 123,
    "opens": false
  },
  {
    "at": 866.51,
    "mode": "night",
    "kind": "town",
    "frame": "right",
    "prop": "lantern",
    "seed": 124,
    "opens": false
  },
  {
    "at": 876.95,
    "mode": "night",
    "kind": "shadow",
    "frame": "left",
    "prop": "textile",
    "seed": 125,
    "opens": false
  },
  {
    "at": 886.16,
    "mode": "night",
    "kind": "ford",
    "frame": "right",
    "prop": "reed",
    "seed": 126,
    "opens": false
  },
  {
    "at": 896.84,
    "mode": "dawn",
    "kind": "firstlight",
    "frame": "center",
    "prop": "birds",
    "seed": 127,
    "opens": false
  },
  {
    "at": 904.64,
    "mode": "day",
    "kind": "plateau",
    "frame": "right",
    "prop": "wheat",
    "seed": 128,
    "opens": false
  },
  {
    "at": 912.74,
    "mode": "dusk",
    "kind": "horizon",
    "frame": "center",
    "prop": "haze",
    "seed": 129,
    "opens": false
  },
  {
    "at": 918.34,
    "kind": "logo"
  }
];
const editorial=[[33.35, 38.85, "HAZRAT IDRIS AS", "PROPHET OF ALLAH", 1], [66.95, 74.25, "Truthfulness", "SURAH MARYAM  /  19:56", 0], [161.05, 167.85, "A High Station", "SURAH MARYAM  /  19:57", 0], [274.15, 281.05, "Among the Patient", "SURAH AL-ANBIYA  /  21:85", 0], [405.0, 411.5, "Included in His Mercy", "SURAH AL-ANBIYA  /  21:86", 0], [468.1, 476.2, "The Night Journey and Ascension", "SAHIH AL-BUKHARI  /  3887", 0], [531.52, 537.0, "The First Heaven", "ADAM (AS)", 0], [546.03, 551.62, "The Second Heaven", "ISA (AS) AND YAHYA (AS)", 0], [551.9, 556.4, "The Third Heaven", "YUSUF (AS)", 0], [579.48, 586.65, "The Fourth Heaven", "HAZRAT IDRIS AS", 0], [602.7, 608.05, "A Greeting of Peace", "THE MEETING WITH IDRIS (AS)", 0], [758.8, 766.65, "Truth. Patience. Peace.", "", 0], [861.18, 868.85, "The Call of Nuh (AS)", "SURAH NUH  /  71:5–7", 0]];
