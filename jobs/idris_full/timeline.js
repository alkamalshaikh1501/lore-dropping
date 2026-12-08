const episodeDuration=921.5;
const timeline=[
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
    "kind": "trail",
    "mode": "dawn",
    "seed": 16,
    "variant": 0,
    "painted": true
  },
  {
    "at": 19.71,
    "kind": "threshold",
    "mode": "night",
    "seed": 21,
    "variant": 1
  },
  {
    "at": 22.08,
    "kind": "threshold",
    "mode": "night",
    "seed": 21,
    "variant": 1,
    "opening": 1
  },
  {
    "at": 25.11,
    "kind": "miraj",
    "seed": 30,
    "variant": 1,
    "opening": 1
  },
  {
    "at": 31.68,
    "kind": "trail",
    "mode": "dawn",
    "seed": 10,
    "variant": 2
  },
  {
    "at": 35.28,
    "kind": "threshold",
    "mode": "night",
    "seed": 21,
    "variant": 1
  },
  {
    "at": 37.08,
    "kind": "book",
    "seed": 22,
    "variant": 1
  },
  {
    "at": 43.38,
    "kind": "ridge",
    "mode": "dawn",
    "seed": 33,
    "variant": 0
  },
  {
    "at": 51.12,
    "kind": "book",
    "seed": 120,
    "variant": 1,
    "mode": "day",
    "title": "QURAN 19:56"
  },
  {
    "at": 60.39,
    "kind": "interior",
    "seed": 121,
    "variant": 2,
    "mode": "dawn"
  },
  {
    "at": 69.75,
    "kind": "orchard",
    "seed": 125,
    "variant": 2,
    "mode": "day"
  },
  {
    "at": 76.44,
    "kind": "trail",
    "seed": 126,
    "variant": 0,
    "mode": "dusk"
  },
  {
    "at": 84.357,
    "kind": "river",
    "seed": 127,
    "variant": 1,
    "mode": "day"
  },
  {
    "at": 87.806,
    "kind": "village",
    "seed": 130,
    "variant": 0,
    "mode": "rain"
  },
  {
    "at": 96.27,
    "kind": "orchard",
    "seed": 131,
    "variant": 1,
    "mode": "day"
  },
  {
    "at": 103.5,
    "kind": "interior",
    "seed": 132,
    "variant": 2,
    "mode": "dawn"
  },
  {
    "at": 111.66,
    "kind": "book",
    "seed": 133,
    "variant": 0,
    "mode": "dawn"
  },
  {
    "at": 117.217,
    "kind": "terrace",
    "seed": 134,
    "variant": 1,
    "mode": "day"
  },
  {
    "at": 125.83,
    "kind": "cover",
    "seed": 135,
    "variant": 1,
    "mode": "dawn"
  },
  {
    "at": 128.706,
    "kind": "book",
    "seed": 136,
    "variant": 2,
    "mode": "day"
  },
  {
    "at": 134.82,
    "kind": "interior",
    "seed": 137,
    "variant": 0,
    "mode": "dusk"
  },
  {
    "at": 143.97,
    "kind": "orchard",
    "seed": 138,
    "variant": 1,
    "mode": "day"
  },
  {
    "at": 151.59,
    "kind": "ridge",
    "seed": 140,
    "variant": 2,
    "mode": "day"
  },
  {
    "at": 160.44,
    "kind": "ridge",
    "seed": 145,
    "variant": 0,
    "mode": "dawn",
    "title": "QURAN 19:57"
  },
  {
    "at": 168.93,
    "kind": "trail",
    "seed": 146,
    "variant": 1,
    "mode": "dawn"
  },
  {
    "at": 176.73,
    "kind": "terrace",
    "seed": 150,
    "variant": 1,
    "mode": "dusk"
  },
  {
    "at": 184.41,
    "kind": "ridge",
    "seed": 151,
    "variant": 2,
    "mode": "day"
  },
  {
    "at": 192.808,
    "kind": "threshold",
    "seed": 152,
    "variant": 0,
    "mode": "night"
  },
  {
    "at": 200.583,
    "kind": "book",
    "seed": 155,
    "variant": 2,
    "mode": "day",
    "title": "QURAN 19:58"
  },
  {
    "at": 210.66,
    "kind": "interior",
    "seed": 156,
    "variant": 0,
    "mode": "dawn"
  },
  {
    "at": 220.86,
    "kind": "river",
    "seed": 157,
    "variant": 1,
    "mode": "dawn"
  },
  {
    "at": 227.41,
    "kind": "village",
    "seed": 160,
    "variant": 0,
    "mode": "day"
  },
  {
    "at": 233.85,
    "kind": "terrace",
    "seed": 161,
    "variant": 1,
    "mode": "dusk"
  },
  {
    "at": 240.93,
    "kind": "trail",
    "seed": 162,
    "variant": 2,
    "mode": "day"
  },
  {
    "at": 247.95,
    "kind": "ridge",
    "seed": 163,
    "variant": 0,
    "mode": "rain"
  },
  {
    "at": 256.02,
    "kind": "threshold",
    "seed": 165,
    "variant": 1,
    "mode": "night"
  },
  {
    "at": 265.65,
    "kind": "orchard",
    "seed": 166,
    "variant": 2,
    "mode": "day"
  },
  {
    "at": 273.75,
    "kind": "book",
    "seed": 170,
    "variant": 2,
    "mode": "dawn",
    "title": "QURAN 21:85"
  },
  {
    "at": 280.105,
    "kind": "orchard",
    "seed": 171,
    "variant": 0,
    "mode": "day"
  },
  {
    "at": 285.93,
    "kind": "interior",
    "seed": 175,
    "variant": 0,
    "mode": "day",
    "title": "QURAN 21:83–84"
  },
  {
    "at": 296.85,
    "kind": "river",
    "seed": 176,
    "variant": 1,
    "mode": "rain"
  },
  {
    "at": 306.15,
    "kind": "terrace",
    "seed": 177,
    "variant": 2,
    "mode": "day"
  },
  {
    "at": 317.73,
    "kind": "book",
    "seed": 178,
    "variant": 0,
    "mode": "dawn"
  },
  {
    "at": 326.31,
    "kind": "orchard",
    "seed": 180,
    "variant": 1,
    "mode": "dawn"
  },
  {
    "at": 334.8,
    "kind": "terrace",
    "seed": 181,
    "variant": 2,
    "mode": "dawn"
  },
  {
    "at": 344.82,
    "kind": "terrace",
    "seed": 185,
    "variant": 2,
    "mode": "dusk"
  },
  {
    "at": 352.59,
    "kind": "river",
    "seed": 186,
    "variant": 0,
    "mode": "day"
  },
  {
    "at": 361.2,
    "kind": "trail",
    "seed": 187,
    "variant": 1,
    "mode": "rain"
  },
  {
    "at": 368.76,
    "kind": "village",
    "seed": 190,
    "variant": 0,
    "mode": "day"
  },
  {
    "at": 378.81,
    "kind": "interior",
    "seed": 191,
    "variant": 1,
    "mode": "dawn"
  },
  {
    "at": 388.35,
    "kind": "orchard",
    "seed": 192,
    "variant": 2,
    "mode": "dawn"
  },
  {
    "at": 397.14,
    "kind": "cover",
    "seed": 195,
    "variant": 1,
    "mode": "day"
  },
  {
    "at": 404.52,
    "kind": "book",
    "seed": 200,
    "variant": 2,
    "mode": "rain",
    "title": "QURAN 21:86"
  },
  {
    "at": 409.38,
    "kind": "river",
    "seed": 201,
    "variant": 0,
    "mode": "day"
  },
  {
    "at": 415.14,
    "kind": "terrace",
    "seed": 202,
    "variant": 1,
    "mode": "dawn"
  },
  {
    "at": 420.016,
    "kind": "orchard",
    "seed": 205,
    "variant": 0,
    "mode": "dawn"
  },
  {
    "at": 426.78,
    "kind": "ridge",
    "seed": 206,
    "variant": 1,
    "mode": "day"
  },
  {
    "at": 436.56,
    "kind": "interior",
    "seed": 207,
    "variant": 2,
    "mode": "dusk"
  },
  {
    "at": 441.39,
    "kind": "trail",
    "seed": 210,
    "variant": 1,
    "mode": "day"
  },
  {
    "at": 450.0,
    "kind": "book",
    "seed": 211,
    "variant": 2,
    "mode": "rain"
  },
  {
    "at": 457.77,
    "kind": "threshold",
    "seed": 212,
    "variant": 0,
    "mode": "night"
  },
  {
    "at": 467.523,
    "kind": "miraj",
    "seed": 215,
    "variant": 2,
    "mode": "night",
    "title": "SAHIH AL-BUKHARI 3887"
  },
  {
    "at": 477.27,
    "kind": "threshold",
    "seed": 216,
    "variant": 0,
    "mode": "night"
  },
  {
    "at": 485.7,
    "kind": "miraj",
    "seed": 217,
    "variant": 1,
    "opening": 1,
    "mode": "night"
  },
  {
    "at": 495.09,
    "kind": "miraj",
    "seed": 220,
    "variant": 0,
    "mode": "night"
  },
  {
    "at": 504.15,
    "kind": "threshold",
    "seed": 221,
    "variant": 1,
    "mode": "night"
  },
  {
    "at": 513.27,
    "kind": "interior",
    "seed": 222,
    "variant": 2,
    "mode": "rain"
  },
  {
    "at": 523.23,
    "kind": "miraj",
    "seed": 223,
    "variant": 0,
    "opening": 1,
    "mode": "night"
  },
  {
    "at": 531.51,
    "kind": "miraj",
    "seed": 225,
    "variant": 1,
    "mode": "night"
  },
  {
    "at": 538.5,
    "kind": "miraj",
    "seed": 226,
    "variant": 2,
    "mode": "night"
  },
  {
    "at": 546.0,
    "kind": "miraj",
    "seed": 227,
    "variant": 0,
    "mode": "night"
  },
  {
    "at": 554.79,
    "kind": "threshold",
    "seed": 230,
    "variant": 2,
    "mode": "night"
  },
  {
    "at": 559.44,
    "kind": "miraj",
    "seed": 231,
    "variant": 0,
    "mode": "night"
  },
  {
    "at": 564.81,
    "kind": "threshold",
    "seed": 235,
    "variant": 0,
    "mode": "night"
  },
  {
    "at": 571.74,
    "kind": "miraj",
    "seed": 236,
    "variant": 1,
    "mode": "night"
  },
  {
    "at": 579.45,
    "kind": "miraj",
    "seed": 240,
    "variant": 1,
    "opening": 1,
    "mode": "night"
  },
  {
    "at": 587.205,
    "kind": "trail",
    "seed": 241,
    "variant": 2,
    "mode": "day"
  },
  {
    "at": 595.65,
    "kind": "trail",
    "seed": 245,
    "variant": 2,
    "mode": "day"
  },
  {
    "at": 602.31,
    "kind": "miraj",
    "seed": 246,
    "variant": 0,
    "opening": 1,
    "mode": "night"
  },
  {
    "at": 608.1,
    "kind": "miraj",
    "seed": 250,
    "variant": 0,
    "mode": "night"
  },
  {
    "at": 617.45,
    "kind": "orchard",
    "seed": 251,
    "variant": 1,
    "mode": "dawn"
  },
  {
    "at": 625.49,
    "kind": "miraj",
    "seed": 252,
    "variant": 2,
    "mode": "night"
  },
  {
    "at": 634.01,
    "kind": "trail",
    "seed": 253,
    "variant": 0,
    "mode": "dusk"
  },
  {
    "at": 642.83,
    "kind": "miraj",
    "seed": 255,
    "variant": 1,
    "mode": "night"
  },
  {
    "at": 649.43,
    "kind": "threshold",
    "seed": 256,
    "variant": 2,
    "mode": "night"
  },
  {
    "at": 656.326,
    "kind": "trail",
    "seed": 257,
    "variant": 0,
    "mode": "rain"
  },
  {
    "at": 656.596,
    "kind": "trail",
    "seed": 260,
    "variant": 2,
    "mode": "day"
  },
  {
    "at": 662.093,
    "kind": "miraj",
    "seed": 261,
    "variant": 0,
    "opening": 1,
    "mode": "night"
  },
  {
    "at": 669.11,
    "kind": "threshold",
    "seed": 262,
    "variant": 1,
    "mode": "night"
  },
  {
    "at": 675.68,
    "kind": "trail",
    "seed": 263,
    "variant": 2,
    "mode": "day"
  },
  {
    "at": 684.41,
    "kind": "miraj",
    "seed": 265,
    "variant": 0,
    "mode": "night"
  },
  {
    "at": 689.63,
    "kind": "orchard",
    "seed": 266,
    "variant": 1,
    "mode": "dusk"
  },
  {
    "at": 697.01,
    "kind": "trail",
    "seed": 267,
    "variant": 2,
    "mode": "day"
  },
  {
    "at": 704.21,
    "kind": "cover",
    "seed": 270,
    "variant": 1,
    "mode": "rain"
  },
  {
    "at": 707.755,
    "kind": "village",
    "seed": 271,
    "variant": 2,
    "mode": "day"
  },
  {
    "at": 712.1,
    "kind": "book",
    "seed": 275,
    "variant": 2,
    "mode": "dawn"
  },
  {
    "at": 719.06,
    "kind": "orchard",
    "seed": 276,
    "variant": 0,
    "mode": "day"
  },
  {
    "at": 726.89,
    "kind": "miraj",
    "seed": 277,
    "variant": 1,
    "mode": "night"
  },
  {
    "at": 734.57,
    "kind": "threshold",
    "seed": 280,
    "variant": 0,
    "mode": "night"
  },
  {
    "at": 740.12,
    "kind": "book",
    "seed": 281,
    "variant": 1,
    "mode": "rain"
  },
  {
    "at": 745.409,
    "kind": "ridge",
    "seed": 282,
    "variant": 2,
    "mode": "day"
  },
  {
    "at": 750.575,
    "kind": "trail",
    "seed": 285,
    "variant": 1,
    "mode": "dawn"
  },
  {
    "at": 759.05,
    "kind": "terrace",
    "seed": 286,
    "variant": 2,
    "mode": "dawn"
  },
  {
    "at": 766.79,
    "kind": "orchard",
    "seed": 287,
    "variant": 0,
    "mode": "day"
  },
  {
    "at": 773.81,
    "kind": "interior",
    "seed": 288,
    "variant": 1,
    "mode": "dusk"
  },
  {
    "at": 781.34,
    "kind": "cover",
    "seed": 290,
    "variant": 2,
    "mode": "dusk"
  },
  {
    "at": 789.47,
    "kind": "book",
    "seed": 291,
    "variant": 0,
    "mode": "day"
  },
  {
    "at": 797.87,
    "kind": "orchard",
    "seed": 292,
    "variant": 1,
    "mode": "rain"
  },
  {
    "at": 806.945,
    "kind": "trail",
    "seed": 293,
    "variant": 2,
    "mode": "day"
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
    "at": 826.959,
    "kind": "trail",
    "seed": 305,
    "variant": 2,
    "mode": "rain"
  },
  {
    "at": 837.65,
    "kind": "book",
    "seed": 306,
    "variant": 0,
    "mode": "day"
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
    "kind": "village",
    "seed": 311,
    "variant": 1,
    "mode": "day"
  },
  {
    "at": 866.51,
    "kind": "village",
    "seed": 315,
    "variant": 1,
    "mode": "night",
    "title": "QURAN 71:5–7"
  },
  {
    "at": 876.95,
    "kind": "interior",
    "seed": 316,
    "variant": 2,
    "mode": "night"
  },
  {
    "at": 886.16,
    "kind": "river",
    "seed": 317,
    "variant": 0,
    "mode": "night"
  },
  {
    "at": 896.84,
    "kind": "village",
    "seed": 320,
    "variant": 2,
    "mode": "dawn"
  },
  {
    "at": 904.64,
    "kind": "ridge",
    "seed": 321,
    "variant": 0,
    "mode": "dawn"
  },
  {
    "at": 912.74,
    "kind": "river",
    "seed": 325,
    "variant": 0,
    "mode": "dawn"
  },
  {
    "at": 918.34,
    "kind": "logo"
  }
];
