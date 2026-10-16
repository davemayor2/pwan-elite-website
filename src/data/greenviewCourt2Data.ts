// Auto-generated from GREENVIEW COURT 2 MAP.kml
// Interactive digital layout dataset for Greenview Court 2

export type PlotStatus = 'available' | 'reserved' | 'sold';

export interface EstatePlot {
  id: string;
  plotNumber: number;
  name: string;
  status: PlotStatus;
  sizeSqm: number;
  price: string;
  titleType: string;
  type: string;
  center: [number, number];
  bounds: [[number, number], [number, number]];
  coordinates: [number, number][];
}

export interface EstateRoad {
  id: string;
  name: string;
  coordinates: [number, number][];
}

export interface EstateLandmark {
  id: string;
  name: string;
  coordinate: [number, number];
}

export interface EstateLayoutData {
  slug: string;
  name: string;
  location: string;
  center: [number, number];
  bounds: [[number, number], [number, number]];
  totalPlots: number;
  stats: {
    available: number;
    reserved: number;
    sold: number;
  };
  plots: EstatePlot[];
  roads: EstateRoad[];
  landmarks: EstateLandmark[];
}

export const GREENVIEW_COURT_2_DATA: EstateLayoutData = {
  "slug": "greenview-court-2",
  "name": "Greenview Court 2",
  "location": "Asaba, Delta State",
  "center": [
    6.197441,
    6.567816
  ],
  "bounds": [
    [
      6.195988,
      6.56646
    ],
    [
      6.198894,
      6.569172
    ]
  ],
  "totalPlots": 56,
  "stats": {
    "available": 46,
    "reserved": 4,
    "sold": 6
  },
  "plots": [
    {
      "id": "plot-1",
      "plotNumber": 1,
      "name": "Plot 1",
      "status": "available",
      "sizeSqm": 476,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Commercial / Residential",
      "center": [
        6.197006,
        6.568838
      ],
      "bounds": [
        [
          6.196817,
          6.568682
        ],
        [
          6.197113,
          6.568951
        ]
      ],
      "coordinates": [
        [
          6.197113,
          6.568883
        ],
        [
          6.196982,
          6.568682
        ],
        [
          6.196817,
          6.568789
        ],
        [
          6.197007,
          6.568951
        ],
        [
          6.197113,
          6.568883
        ]
      ]
    },
    {
      "id": "plot-2",
      "plotNumber": 2,
      "name": "Plot 2",
      "status": "available",
      "sizeSqm": 465,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Commercial / Residential",
      "center": [
        6.19844,
        6.567907
      ],
      "bounds": [
        [
          6.198309,
          6.567735
        ],
        [
          6.198572,
          6.568022
        ]
      ],
      "coordinates": [
        [
          6.19844,
          6.568022
        ],
        [
          6.198572,
          6.567936
        ],
        [
          6.198441,
          6.567735
        ],
        [
          6.198309,
          6.567821
        ],
        [
          6.19844,
          6.568022
        ]
      ]
    },
    {
      "id": "plot-3",
      "plotNumber": 3,
      "name": "Plot 3",
      "status": "sold",
      "sizeSqm": 480,
      "price": "Sold",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Commercial / Residential",
      "center": [
        6.19858,
        6.567736
      ],
      "bounds": [
        [
          6.198441,
          6.56765
        ],
        [
          6.198693,
          6.567936
        ]
      ],
      "coordinates": [
        [
          6.198589,
          6.567655
        ],
        [
          6.198572,
          6.56765
        ],
        [
          6.198441,
          6.567735
        ],
        [
          6.198572,
          6.567936
        ],
        [
          6.198693,
          6.567858
        ],
        [
          6.198606,
          6.56766
        ],
        [
          6.198589,
          6.567655
        ]
      ]
    },
    {
      "id": "plot-4",
      "plotNumber": 4,
      "name": "Plot 4",
      "status": "sold",
      "sizeSqm": 468,
      "price": "Sold",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Commercial / Residential",
      "center": [
        6.198175,
        6.568022
      ],
      "bounds": [
        [
          6.198043,
          6.567907
        ],
        [
          6.198307,
          6.568194
        ]
      ],
      "coordinates": [
        [
          6.198176,
          6.567907
        ],
        [
          6.198043,
          6.567993
        ],
        [
          6.198174,
          6.568194
        ],
        [
          6.198307,
          6.568108
        ],
        [
          6.198176,
          6.567907
        ]
      ]
    },
    {
      "id": "plot-5",
      "plotNumber": 5,
      "name": "Plot 5",
      "status": "available",
      "sizeSqm": 468,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Commercial / Residential",
      "center": [
        6.198334,
        6.567976
      ],
      "bounds": [
        [
          6.198176,
          6.567821
        ],
        [
          6.19844,
          6.568108
        ]
      ],
      "coordinates": [
        [
          6.19844,
          6.568022
        ],
        [
          6.198309,
          6.567821
        ],
        [
          6.198176,
          6.567907
        ],
        [
          6.198307,
          6.568108
        ],
        [
          6.19844,
          6.568022
        ]
      ]
    },
    {
      "id": "plot-6",
      "plotNumber": 6,
      "name": "Plot 6",
      "status": "available",
      "sizeSqm": 467,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Commercial / Residential",
      "center": [
        6.197866,
        6.568203
      ],
      "bounds": [
        [
          6.197778,
          6.568079
        ],
        [
          6.198042,
          6.568366
        ]
      ],
      "coordinates": [
        [
          6.197778,
          6.568165
        ],
        [
          6.197909,
          6.568366
        ],
        [
          6.198042,
          6.56828
        ],
        [
          6.197911,
          6.568079
        ],
        [
          6.197779,
          6.568165
        ],
        [
          6.197778,
          6.568165
        ]
      ]
    },
    {
      "id": "plot-7",
      "plotNumber": 7,
      "name": "Plot 7",
      "status": "reserved",
      "sizeSqm": 465,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Commercial / Residential",
      "center": [
        6.197999,
        6.568117
      ],
      "bounds": [
        [
          6.197911,
          6.567993
        ],
        [
          6.198174,
          6.56828
        ]
      ],
      "coordinates": [
        [
          6.197912,
          6.568079
        ],
        [
          6.197911,
          6.568079
        ],
        [
          6.198042,
          6.56828
        ],
        [
          6.198174,
          6.568194
        ],
        [
          6.198043,
          6.567993
        ],
        [
          6.197912,
          6.568079
        ]
      ]
    },
    {
      "id": "plot-8",
      "plotNumber": 8,
      "name": "Plot 8",
      "status": "available",
      "sizeSqm": 466,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Commercial / Residential",
      "center": [
        6.197645,
        6.568366
      ],
      "bounds": [
        [
          6.197513,
          6.568251
        ],
        [
          6.197776,
          6.568538
        ]
      ],
      "coordinates": [
        [
          6.197646,
          6.568251
        ],
        [
          6.197513,
          6.568337
        ],
        [
          6.197644,
          6.568538
        ],
        [
          6.197776,
          6.568452
        ],
        [
          6.197646,
          6.568251
        ]
      ]
    },
    {
      "id": "plot-9",
      "plotNumber": 9,
      "name": "Plot 9",
      "status": "available",
      "sizeSqm": 466,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197804,
        6.56832
      ],
      "bounds": [
        [
          6.197646,
          6.568165
        ],
        [
          6.197909,
          6.568452
        ]
      ],
      "coordinates": [
        [
          6.197909,
          6.568366
        ],
        [
          6.197778,
          6.568165
        ],
        [
          6.197646,
          6.568251
        ],
        [
          6.197776,
          6.568452
        ],
        [
          6.197909,
          6.568366
        ]
      ]
    },
    {
      "id": "plot-10",
      "plotNumber": 10,
      "name": "Plot 10",
      "status": "available",
      "sizeSqm": 466,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197379,
        6.568539
      ],
      "bounds": [
        [
          6.197248,
          6.568424
        ],
        [
          6.197511,
          6.568711
        ]
      ],
      "coordinates": [
        [
          6.19738,
          6.568424
        ],
        [
          6.197248,
          6.56851
        ],
        [
          6.197378,
          6.568711
        ],
        [
          6.197511,
          6.568624
        ],
        [
          6.19738,
          6.568424
        ]
      ]
    },
    {
      "id": "plot-11",
      "plotNumber": 11,
      "name": "Plot 11",
      "status": "available",
      "sizeSqm": 468,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197538,
        6.568492
      ],
      "bounds": [
        [
          6.19738,
          6.568337
        ],
        [
          6.197644,
          6.568624
        ]
      ],
      "coordinates": [
        [
          6.197644,
          6.568538
        ],
        [
          6.197513,
          6.568337
        ],
        [
          6.19738,
          6.568424
        ],
        [
          6.197511,
          6.568624
        ],
        [
          6.197644,
          6.568538
        ]
      ]
    },
    {
      "id": "plot-12",
      "plotNumber": 12,
      "name": "Plot 12",
      "status": "sold",
      "sizeSqm": 468,
      "price": "Sold",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.19714,
        6.568751
      ],
      "bounds": [
        [
          6.196982,
          6.568596
        ],
        [
          6.197246,
          6.568883
        ]
      ],
      "coordinates": [
        [
          6.197246,
          6.568797
        ],
        [
          6.197115,
          6.568596
        ],
        [
          6.196982,
          6.568682
        ],
        [
          6.197113,
          6.568883
        ],
        [
          6.197246,
          6.568797
        ]
      ]
    },
    {
      "id": "plot-13",
      "plotNumber": 13,
      "name": "Plot 13",
      "status": "available",
      "sizeSqm": 466,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197273,
        6.568665
      ],
      "bounds": [
        [
          6.197115,
          6.56851
        ],
        [
          6.197378,
          6.568797
        ]
      ],
      "coordinates": [
        [
          6.197378,
          6.568711
        ],
        [
          6.197248,
          6.56851
        ],
        [
          6.197115,
          6.568596
        ],
        [
          6.197246,
          6.568797
        ],
        [
          6.197378,
          6.568711
        ]
      ]
    },
    {
      "id": "plot-14",
      "plotNumber": 14,
      "name": "Plot 14",
      "status": "available",
      "sizeSqm": 471,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.198446,
        6.567563
      ],
      "bounds": [
        [
          6.198288,
          6.56739
        ],
        [
          6.198547,
          6.567655
        ]
      ],
      "coordinates": [
        [
          6.198398,
          6.567655
        ],
        [
          6.198535,
          6.567566
        ],
        [
          6.198541,
          6.567546
        ],
        [
          6.198547,
          6.567526
        ],
        [
          6.198486,
          6.56739
        ],
        [
          6.198288,
          6.567519
        ],
        [
          6.198373,
          6.56765
        ],
        [
          6.198398,
          6.567655
        ]
      ]
    },
    {
      "id": "plot-15",
      "plotNumber": 15,
      "name": "Plot 15",
      "status": "available",
      "sizeSqm": 466,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.198378,
        6.567388
      ],
      "bounds": [
        [
          6.198205,
          6.567249
        ],
        [
          6.198486,
          6.567519
        ]
      ],
      "coordinates": [
        [
          6.198486,
          6.56739
        ],
        [
          6.198424,
          6.567249
        ],
        [
          6.198205,
          6.567391
        ],
        [
          6.198288,
          6.567519
        ],
        [
          6.198486,
          6.56739
        ]
      ]
    },
    {
      "id": "plot-16",
      "plotNumber": 16,
      "name": "Plot 16",
      "status": "available",
      "sizeSqm": 468,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.198247,
        6.567135
      ],
      "bounds": [
        [
          6.198058,
          6.567
        ],
        [
          6.198367,
          6.567274
        ]
      ],
      "coordinates": [
        [
          6.198367,
          6.567119
        ],
        [
          6.198314,
          6.567
        ],
        [
          6.198058,
          6.567165
        ],
        [
          6.198128,
          6.567274
        ],
        [
          6.198367,
          6.567119
        ]
      ]
    },
    {
      "id": "plot-17",
      "plotNumber": 17,
      "name": "Plot 17",
      "status": "available",
      "sizeSqm": 471,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.19831,
        6.567256
      ],
      "bounds": [
        [
          6.198128,
          6.567119
        ],
        [
          6.198424,
          6.567391
        ]
      ],
      "coordinates": [
        [
          6.198424,
          6.567249
        ],
        [
          6.198367,
          6.567119
        ],
        [
          6.198128,
          6.567274
        ],
        [
          6.198205,
          6.567391
        ],
        [
          6.198424,
          6.567249
        ]
      ]
    },
    {
      "id": "plot-18",
      "plotNumber": 18,
      "name": "Plot 18",
      "status": "reserved",
      "sizeSqm": 470,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.198188,
        6.567023
      ],
      "bounds": [
        [
          6.197992,
          6.566887
        ],
        [
          6.198314,
          6.567165
        ]
      ],
      "coordinates": [
        [
          6.198314,
          6.567
        ],
        [
          6.198264,
          6.566887
        ],
        [
          6.197992,
          6.567064
        ],
        [
          6.198058,
          6.567165
        ],
        [
          6.198314,
          6.567
        ]
      ]
    },
    {
      "id": "plot-19",
      "plotNumber": 19,
      "name": "Plot 19",
      "status": "available",
      "sizeSqm": 449,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.198068,
        6.566936
      ],
      "bounds": [
        [
          6.197932,
          6.566786
        ],
        [
          6.198264,
          6.567064
        ]
      ],
      "coordinates": [
        [
          6.197932,
          6.566972
        ],
        [
          6.197992,
          6.567064
        ],
        [
          6.198264,
          6.566887
        ],
        [
          6.198219,
          6.566786
        ],
        [
          6.197932,
          6.566972
        ]
      ]
    },
    {
      "id": "plot-20",
      "plotNumber": 20,
      "name": "Plot 20",
      "status": "available",
      "sizeSqm": 465,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.196501,
        6.567999
      ],
      "bounds": [
        [
          6.196364,
          6.56784
        ],
        [
          6.19667,
          6.568105
        ]
      ],
      "coordinates": [
        [
          6.196439,
          6.568105
        ],
        [
          6.19667,
          6.567955
        ],
        [
          6.196595,
          6.56784
        ],
        [
          6.196364,
          6.56799
        ],
        [
          6.196439,
          6.568105
        ]
      ]
    },
    {
      "id": "plot-21",
      "plotNumber": 21,
      "name": "Plot 21",
      "status": "available",
      "sizeSqm": 465,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.196732,
        6.567849
      ],
      "bounds": [
        [
          6.196595,
          6.56769
        ],
        [
          6.196901,
          6.567955
        ]
      ],
      "coordinates": [
        [
          6.19667,
          6.567955
        ],
        [
          6.196901,
          6.567805
        ],
        [
          6.196826,
          6.56769
        ],
        [
          6.196595,
          6.56784
        ],
        [
          6.19667,
          6.567955
        ]
      ]
    },
    {
      "id": "plot-22",
      "plotNumber": 22,
      "name": "Plot 22",
      "status": "available",
      "sizeSqm": 465,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.196651,
        6.56823
      ],
      "bounds": [
        [
          6.196514,
          6.568071
        ],
        [
          6.19682,
          6.568336
        ]
      ],
      "coordinates": [
        [
          6.196589,
          6.568336
        ],
        [
          6.19682,
          6.568186
        ],
        [
          6.196745,
          6.568071
        ],
        [
          6.196514,
          6.568221
        ],
        [
          6.196589,
          6.568336
        ]
      ]
    },
    {
      "id": "plot-23",
      "plotNumber": 23,
      "name": "Plot 23",
      "status": "sold",
      "sizeSqm": 465,
      "price": "Sold",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.196882,
        6.56808
      ],
      "bounds": [
        [
          6.196745,
          6.567921
        ],
        [
          6.197051,
          6.568186
        ]
      ],
      "coordinates": [
        [
          6.19682,
          6.568186
        ],
        [
          6.197051,
          6.568036
        ],
        [
          6.196976,
          6.567921
        ],
        [
          6.196745,
          6.568071
        ],
        [
          6.19682,
          6.568186
        ]
      ]
    },
    {
      "id": "plot-24",
      "plotNumber": 24,
      "name": "Plot 24",
      "status": "available",
      "sizeSqm": 468,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.196807,
        6.567965
      ],
      "bounds": [
        [
          6.19667,
          6.567805
        ],
        [
          6.196976,
          6.568071
        ]
      ],
      "coordinates": [
        [
          6.196745,
          6.568071
        ],
        [
          6.196976,
          6.567921
        ],
        [
          6.196901,
          6.567805
        ],
        [
          6.19667,
          6.567955
        ],
        [
          6.196745,
          6.568071
        ]
      ]
    },
    {
      "id": "plot-25",
      "plotNumber": 25,
      "name": "Plot 25",
      "status": "available",
      "sizeSqm": 468,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.196576,
        6.568115
      ],
      "bounds": [
        [
          6.196439,
          6.567955
        ],
        [
          6.196745,
          6.568221
        ]
      ],
      "coordinates": [
        [
          6.196514,
          6.568221
        ],
        [
          6.196745,
          6.568071
        ],
        [
          6.19667,
          6.567955
        ],
        [
          6.196439,
          6.568105
        ],
        [
          6.196514,
          6.568221
        ]
      ]
    },
    {
      "id": "plot-26",
      "plotNumber": 26,
      "name": "Plot 26",
      "status": "available",
      "sizeSqm": 468,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.196773,
        6.568316
      ],
      "bounds": [
        [
          6.196589,
          6.568186
        ],
        [
          6.196895,
          6.568452
        ]
      ],
      "coordinates": [
        [
          6.196895,
          6.568302
        ],
        [
          6.19682,
          6.568186
        ],
        [
          6.196589,
          6.568336
        ],
        [
          6.196664,
          6.568452
        ],
        [
          6.196895,
          6.568302
        ]
      ]
    },
    {
      "id": "plot-27",
      "plotNumber": 27,
      "name": "Plot 27",
      "status": "available",
      "sizeSqm": 465,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.196848,
        6.568431
      ],
      "bounds": [
        [
          6.196664,
          6.568302
        ],
        [
          6.19697,
          6.568567
        ]
      ],
      "coordinates": [
        [
          6.19697,
          6.568417
        ],
        [
          6.196895,
          6.568302
        ],
        [
          6.196664,
          6.568452
        ],
        [
          6.196739,
          6.568567
        ],
        [
          6.19697,
          6.568417
        ]
      ]
    },
    {
      "id": "plot-28",
      "plotNumber": 28,
      "name": "Plot 28",
      "status": "available",
      "sizeSqm": 468,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.19687,
        6.568589
      ],
      "bounds": [
        [
          6.196739,
          6.568417
        ],
        [
          6.197046,
          6.568673
        ]
      ],
      "coordinates": [
        [
          6.19683,
          6.568673
        ],
        [
          6.197046,
          6.568533
        ],
        [
          6.19697,
          6.568417
        ],
        [
          6.196739,
          6.568567
        ],
        [
          6.196805,
          6.568668
        ],
        [
          6.19683,
          6.568673
        ]
      ]
    },
    {
      "id": "plot-29",
      "plotNumber": 29,
      "name": "Plot 29",
      "status": "reserved",
      "sizeSqm": 468,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197169,
        6.568391
      ],
      "bounds": [
        [
          6.19697,
          6.568267
        ],
        [
          6.197267,
          6.568533
        ]
      ],
      "coordinates": [
        [
          6.197267,
          6.568368
        ],
        [
          6.197202,
          6.568267
        ],
        [
          6.19697,
          6.568417
        ],
        [
          6.197046,
          6.568533
        ],
        [
          6.197262,
          6.568393
        ],
        [
          6.197267,
          6.568368
        ]
      ]
    },
    {
      "id": "plot-30",
      "plotNumber": 30,
      "name": "Plot 30",
      "status": "available",
      "sizeSqm": 468,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.196957,
        6.568196
      ],
      "bounds": [
        [
          6.19682,
          6.568036
        ],
        [
          6.197126,
          6.568302
        ]
      ],
      "coordinates": [
        [
          6.196895,
          6.568302
        ],
        [
          6.197126,
          6.568152
        ],
        [
          6.197051,
          6.568036
        ],
        [
          6.19682,
          6.568186
        ],
        [
          6.196895,
          6.568302
        ]
      ]
    },
    {
      "id": "plot-31",
      "plotNumber": 31,
      "name": "Plot 31",
      "status": "available",
      "sizeSqm": 467,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197033,
        6.568311
      ],
      "bounds": [
        [
          6.196895,
          6.568152
        ],
        [
          6.197202,
          6.568417
        ]
      ],
      "coordinates": [
        [
          6.19697,
          6.568417
        ],
        [
          6.197202,
          6.568267
        ],
        [
          6.197126,
          6.568152
        ],
        [
          6.196895,
          6.568302
        ],
        [
          6.19697,
          6.568417
        ]
      ]
    },
    {
      "id": "plot-32",
      "plotNumber": 32,
      "name": "Plot 32",
      "status": "available",
      "sizeSqm": 466,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197393,
        6.56825
      ],
      "bounds": [
        [
          6.197262,
          6.568078
        ],
        [
          6.197568,
          6.568334
        ]
      ],
      "coordinates": [
        [
          6.197353,
          6.568334
        ],
        [
          6.197568,
          6.568194
        ],
        [
          6.197493,
          6.568078
        ],
        [
          6.197262,
          6.568228
        ],
        [
          6.197328,
          6.568329
        ],
        [
          6.197353,
          6.568334
        ]
      ]
    },
    {
      "id": "plot-33",
      "plotNumber": 33,
      "name": "Plot 33",
      "status": "available",
      "sizeSqm": 467,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.19768,
        6.568035
      ],
      "bounds": [
        [
          6.197493,
          6.567928
        ],
        [
          6.19779,
          6.568194
        ]
      ],
      "coordinates": [
        [
          6.197724,
          6.567928
        ],
        [
          6.197493,
          6.568078
        ],
        [
          6.197568,
          6.568194
        ],
        [
          6.197784,
          6.568054
        ],
        [
          6.19779,
          6.568029
        ],
        [
          6.197724,
          6.567928
        ]
      ]
    },
    {
      "id": "plot-34",
      "plotNumber": 34,
      "name": "Plot 34",
      "status": "available",
      "sizeSqm": 465,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197255,
        6.56751
      ],
      "bounds": [
        [
          6.197118,
          6.567351
        ],
        [
          6.197424,
          6.567616
        ]
      ],
      "coordinates": [
        [
          6.197193,
          6.567616
        ],
        [
          6.197424,
          6.567466
        ],
        [
          6.197349,
          6.567351
        ],
        [
          6.197118,
          6.567501
        ],
        [
          6.197193,
          6.567616
        ]
      ]
    },
    {
      "id": "plot-35",
      "plotNumber": 35,
      "name": "Plot 35",
      "status": "sold",
      "sizeSqm": 468,
      "price": "Sold",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.19754,
        6.567948
      ],
      "bounds": [
        [
          6.197418,
          6.567812
        ],
        [
          6.197724,
          6.568078
        ]
      ],
      "coordinates": [
        [
          6.197418,
          6.567962
        ],
        [
          6.197493,
          6.568078
        ],
        [
          6.197724,
          6.567928
        ],
        [
          6.197649,
          6.567812
        ],
        [
          6.197418,
          6.567962
        ]
      ]
    },
    {
      "id": "plot-36",
      "plotNumber": 36,
      "name": "Plot 36",
      "status": "available",
      "sizeSqm": 465,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197024,
        6.56766
      ],
      "bounds": [
        [
          6.196887,
          6.567501
        ],
        [
          6.197193,
          6.567766
        ]
      ],
      "coordinates": [
        [
          6.196962,
          6.567766
        ],
        [
          6.197193,
          6.567616
        ],
        [
          6.197118,
          6.567501
        ],
        [
          6.196887,
          6.567651
        ],
        [
          6.196962,
          6.567766
        ]
      ]
    },
    {
      "id": "plot-37",
      "plotNumber": 37,
      "name": "Plot 37",
      "status": "available",
      "sizeSqm": 465,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197465,
        6.567833
      ],
      "bounds": [
        [
          6.197343,
          6.567697
        ],
        [
          6.197649,
          6.567962
        ]
      ],
      "coordinates": [
        [
          6.197343,
          6.567847
        ],
        [
          6.197418,
          6.567962
        ],
        [
          6.197649,
          6.567812
        ],
        [
          6.197574,
          6.567697
        ],
        [
          6.197343,
          6.567847
        ]
      ]
    },
    {
      "id": "plot-38",
      "plotNumber": 38,
      "name": "Plot 38",
      "status": "available",
      "sizeSqm": 468,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197146,
        6.567746
      ],
      "bounds": [
        [
          6.196962,
          6.567616
        ],
        [
          6.197268,
          6.567882
        ]
      ],
      "coordinates": [
        [
          6.197268,
          6.567732
        ],
        [
          6.197193,
          6.567616
        ],
        [
          6.196962,
          6.567766
        ],
        [
          6.197037,
          6.567882
        ],
        [
          6.197268,
          6.567732
        ]
      ]
    },
    {
      "id": "plot-39",
      "plotNumber": 39,
      "name": "Plot 39",
      "status": "available",
      "sizeSqm": 465,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.19739,
        6.567718
      ],
      "bounds": [
        [
          6.197268,
          6.567582
        ],
        [
          6.197574,
          6.567847
        ]
      ],
      "coordinates": [
        [
          6.197268,
          6.567732
        ],
        [
          6.197343,
          6.567847
        ],
        [
          6.197574,
          6.567697
        ],
        [
          6.197499,
          6.567582
        ],
        [
          6.197268,
          6.567732
        ]
      ]
    },
    {
      "id": "plot-40",
      "plotNumber": 40,
      "name": "Plot 40",
      "status": "available",
      "sizeSqm": 465,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197221,
        6.567861
      ],
      "bounds": [
        [
          6.197037,
          6.567732
        ],
        [
          6.197343,
          6.567997
        ]
      ],
      "coordinates": [
        [
          6.197343,
          6.567847
        ],
        [
          6.197268,
          6.567732
        ],
        [
          6.197037,
          6.567882
        ],
        [
          6.197112,
          6.567997
        ],
        [
          6.197343,
          6.567847
        ]
      ]
    },
    {
      "id": "plot-41",
      "plotNumber": 41,
      "name": "Plot 41",
      "status": "available",
      "sizeSqm": 468,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197315,
        6.567602
      ],
      "bounds": [
        [
          6.197193,
          6.567466
        ],
        [
          6.197499,
          6.567732
        ]
      ],
      "coordinates": [
        [
          6.197193,
          6.567616
        ],
        [
          6.197268,
          6.567732
        ],
        [
          6.197499,
          6.567582
        ],
        [
          6.197424,
          6.567466
        ],
        [
          6.197193,
          6.567616
        ]
      ]
    },
    {
      "id": "plot-42",
      "plotNumber": 42,
      "name": "Plot 42",
      "status": "available",
      "sizeSqm": 465,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197296,
        6.567976
      ],
      "bounds": [
        [
          6.197112,
          6.567847
        ],
        [
          6.197418,
          6.568112
        ]
      ],
      "coordinates": [
        [
          6.197418,
          6.567962
        ],
        [
          6.197343,
          6.567847
        ],
        [
          6.197112,
          6.567997
        ],
        [
          6.197187,
          6.568112
        ],
        [
          6.197418,
          6.567962
        ]
      ]
    },
    {
      "id": "plot-43",
      "plotNumber": 43,
      "name": "Plot 43",
      "status": "available",
      "sizeSqm": 468,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197371,
        6.568092
      ],
      "bounds": [
        [
          6.197187,
          6.567962
        ],
        [
          6.197493,
          6.568228
        ]
      ],
      "coordinates": [
        [
          6.197493,
          6.568078
        ],
        [
          6.197418,
          6.567962
        ],
        [
          6.197187,
          6.568112
        ],
        [
          6.197262,
          6.568228
        ],
        [
          6.197493,
          6.568078
        ]
      ]
    },
    {
      "id": "plot-44",
      "plotNumber": 44,
      "name": "Plot 44",
      "status": "reserved",
      "sizeSqm": 465,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197669,
        6.567406
      ],
      "bounds": [
        [
          6.197485,
          6.567277
        ],
        [
          6.197791,
          6.567542
        ]
      ],
      "coordinates": [
        [
          6.197791,
          6.567392
        ],
        [
          6.197716,
          6.567277
        ],
        [
          6.197485,
          6.567427
        ],
        [
          6.19756,
          6.567542
        ],
        [
          6.197791,
          6.567392
        ]
      ]
    },
    {
      "id": "plot-45",
      "plotNumber": 45,
      "name": "Plot 45",
      "status": "available",
      "sizeSqm": 468,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197913,
        6.567378
      ],
      "bounds": [
        [
          6.197791,
          6.567242
        ],
        [
          6.198097,
          6.567508
        ]
      ],
      "coordinates": [
        [
          6.197791,
          6.567392
        ],
        [
          6.197866,
          6.567508
        ],
        [
          6.198097,
          6.567358
        ],
        [
          6.198022,
          6.567242
        ],
        [
          6.197791,
          6.567392
        ]
      ]
    },
    {
      "id": "plot-46",
      "plotNumber": 46,
      "name": "Plot 46",
      "status": "available",
      "sizeSqm": 468,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197744,
        6.567522
      ],
      "bounds": [
        [
          6.19756,
          6.567392
        ],
        [
          6.197866,
          6.567658
        ]
      ],
      "coordinates": [
        [
          6.197866,
          6.567508
        ],
        [
          6.197791,
          6.567392
        ],
        [
          6.19756,
          6.567542
        ],
        [
          6.197635,
          6.567658
        ],
        [
          6.197866,
          6.567508
        ]
      ]
    },
    {
      "id": "plot-47",
      "plotNumber": 47,
      "name": "Plot 47",
      "status": "available",
      "sizeSqm": 465,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197838,
        6.567263
      ],
      "bounds": [
        [
          6.197716,
          6.567127
        ],
        [
          6.198022,
          6.567392
        ]
      ],
      "coordinates": [
        [
          6.197716,
          6.567277
        ],
        [
          6.197791,
          6.567392
        ],
        [
          6.198022,
          6.567242
        ],
        [
          6.197947,
          6.567127
        ],
        [
          6.197716,
          6.567277
        ]
      ]
    },
    {
      "id": "plot-48",
      "plotNumber": 48,
      "name": "Plot 48",
      "status": "available",
      "sizeSqm": 465,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197819,
        6.567637
      ],
      "bounds": [
        [
          6.197635,
          6.567508
        ],
        [
          6.197941,
          6.567773
        ]
      ],
      "coordinates": [
        [
          6.197941,
          6.567623
        ],
        [
          6.197866,
          6.567508
        ],
        [
          6.197635,
          6.567658
        ],
        [
          6.19771,
          6.567773
        ],
        [
          6.197941,
          6.567623
        ]
      ]
    },
    {
      "id": "plot-49",
      "plotNumber": 49,
      "name": "Plot 49",
      "status": "available",
      "sizeSqm": 468,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197894,
        6.567753
      ],
      "bounds": [
        [
          6.19771,
          6.567623
        ],
        [
          6.198016,
          6.567889
        ]
      ],
      "coordinates": [
        [
          6.198016,
          6.567739
        ],
        [
          6.197941,
          6.567623
        ],
        [
          6.19771,
          6.567773
        ],
        [
          6.197785,
          6.567889
        ],
        [
          6.198016,
          6.567739
        ]
      ]
    },
    {
      "id": "plot-50",
      "plotNumber": 50,
      "name": "Plot 50",
      "status": "sold",
      "sizeSqm": 465,
      "price": "Sold",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197915,
        6.56791
      ],
      "bounds": [
        [
          6.197785,
          6.567739
        ],
        [
          6.198091,
          6.567995
        ]
      ],
      "coordinates": [
        [
          6.197875,
          6.567995
        ],
        [
          6.198091,
          6.567854
        ],
        [
          6.198016,
          6.567739
        ],
        [
          6.197785,
          6.567889
        ],
        [
          6.19785,
          6.567989
        ],
        [
          6.197875,
          6.567995
        ]
      ]
    },
    {
      "id": "plot-51",
      "plotNumber": 51,
      "name": "Plot 51",
      "status": "available",
      "sizeSqm": 464,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.198214,
        6.567712
      ],
      "bounds": [
        [
          6.198016,
          6.567589
        ],
        [
          6.198312,
          6.567854
        ]
      ],
      "coordinates": [
        [
          6.198312,
          6.567689
        ],
        [
          6.198247,
          6.567589
        ],
        [
          6.198016,
          6.567739
        ],
        [
          6.198091,
          6.567854
        ],
        [
          6.198307,
          6.567714
        ],
        [
          6.198312,
          6.567689
        ]
      ]
    },
    {
      "id": "plot-52",
      "plotNumber": 52,
      "name": "Plot 52",
      "status": "available",
      "sizeSqm": 466,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197778,
        6.567171
      ],
      "bounds": [
        [
          6.197641,
          6.567012
        ],
        [
          6.197947,
          6.567277
        ]
      ],
      "coordinates": [
        [
          6.197716,
          6.567277
        ],
        [
          6.197947,
          6.567127
        ],
        [
          6.197872,
          6.567012
        ],
        [
          6.197641,
          6.567161
        ],
        [
          6.197716,
          6.567277
        ]
      ]
    },
    {
      "id": "plot-53",
      "plotNumber": 53,
      "name": "Plot 53",
      "status": "available",
      "sizeSqm": 468,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.198063,
        6.567609
      ],
      "bounds": [
        [
          6.197941,
          6.567473
        ],
        [
          6.198247,
          6.567739
        ]
      ],
      "coordinates": [
        [
          6.197941,
          6.567623
        ],
        [
          6.198016,
          6.567739
        ],
        [
          6.198247,
          6.567589
        ],
        [
          6.198172,
          6.567473
        ],
        [
          6.197941,
          6.567623
        ]
      ]
    },
    {
      "id": "plot-54",
      "plotNumber": 54,
      "name": "Plot 54",
      "status": "available",
      "sizeSqm": 468,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197547,
        6.567321
      ],
      "bounds": [
        [
          6.19741,
          6.567161
        ],
        [
          6.197716,
          6.567427
        ]
      ],
      "coordinates": [
        [
          6.197485,
          6.567427
        ],
        [
          6.197716,
          6.567277
        ],
        [
          6.197641,
          6.567161
        ],
        [
          6.19741,
          6.567311
        ],
        [
          6.197485,
          6.567427
        ]
      ]
    },
    {
      "id": "plot-55",
      "plotNumber": 55,
      "name": "Plot 55",
      "status": "available",
      "sizeSqm": 465,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.197988,
        6.567494
      ],
      "bounds": [
        [
          6.197866,
          6.567358
        ],
        [
          6.198172,
          6.567623
        ]
      ],
      "coordinates": [
        [
          6.197866,
          6.567508
        ],
        [
          6.197941,
          6.567623
        ],
        [
          6.198172,
          6.567473
        ],
        [
          6.198097,
          6.567358
        ],
        [
          6.197866,
          6.567508
        ]
      ]
    },
    {
      "id": "plot-56",
      "plotNumber": 56,
      "name": "Plot 56",
      "status": "available",
      "sizeSqm": 649,
      "price": "₦3,500,000",
      "titleType": "Registered Survey & Deed of Assignment",
      "type": "Residential",
      "center": [
        6.196479,
        6.568393
      ],
      "bounds": [
        [
          6.196273,
          6.568031
        ],
        [
          6.196774,
          6.568754
        ]
      ],
      "coordinates": [
        [
          6.196472,
          6.568469
        ],
        [
          6.196579,
          6.568588
        ],
        [
          6.196774,
          6.568754
        ],
        [
          6.196303,
          6.568031
        ],
        [
          6.196273,
          6.568047
        ],
        [
          6.196472,
          6.568469
        ]
      ]
    }
  ],
  "roads": [
    {
      "id": "road-55",
      "name": "kml_56",
      "coordinates": [
        [
          6.198703,
          6.567851
        ],
        [
          6.197007,
          6.568951
        ],
        [
          6.196578,
          6.568587
        ],
        [
          6.196473,
          6.56847
        ],
        [
          6.196276,
          6.568047
        ],
        [
          6.198229,
          6.56678
        ],
        [
          6.198703,
          6.567851
        ]
      ]
    },
    {
      "id": "road-56",
      "name": "kml_57",
      "coordinates": [
        [
          6.198703,
          6.567851
        ],
        [
          6.197007,
          6.568951
        ],
        [
          6.196578,
          6.568587
        ],
        [
          6.196473,
          6.56847
        ],
        [
          6.196276,
          6.568047
        ],
        [
          6.198229,
          6.56678
        ],
        [
          6.198703,
          6.567851
        ]
      ]
    },
    {
      "id": "road-57",
      "name": "kml_58",
      "coordinates": [
        [
          6.198703,
          6.567851
        ],
        [
          6.197007,
          6.568951
        ],
        [
          6.196578,
          6.568587
        ],
        [
          6.196473,
          6.56847
        ],
        [
          6.196276,
          6.568047
        ],
        [
          6.198229,
          6.56678
        ],
        [
          6.198703,
          6.567851
        ]
      ]
    },
    {
      "id": "road-58",
      "name": "kml_59",
      "coordinates": [
        [
          6.198264,
          6.566887
        ],
        [
          6.198314,
          6.567
        ]
      ]
    },
    {
      "id": "road-59",
      "name": "kml_60",
      "coordinates": [
        [
          6.198314,
          6.567
        ],
        [
          6.198058,
          6.567165
        ]
      ]
    },
    {
      "id": "road-60",
      "name": "kml_61",
      "coordinates": [
        [
          6.198264,
          6.566887
        ],
        [
          6.198314,
          6.567
        ]
      ]
    },
    {
      "id": "road-61",
      "name": "kml_62",
      "coordinates": [
        [
          6.196276,
          6.568047
        ],
        [
          6.196304,
          6.568029
        ],
        [
          6.196775,
          6.568754
        ],
        [
          6.196578,
          6.568587
        ],
        [
          6.196473,
          6.56847
        ],
        [
          6.196276,
          6.568047
        ]
      ]
    },
    {
      "id": "road-62",
      "name": "kml_63",
      "coordinates": [
        [
          6.198547,
          6.567526
        ],
        [
          6.198535,
          6.567566
        ]
      ]
    },
    {
      "id": "road-63",
      "name": "kml_64",
      "coordinates": [
        [
          6.197932,
          6.566972
        ],
        [
          6.198219,
          6.566786
        ]
      ]
    },
    {
      "id": "road-64",
      "name": "kml_65",
      "coordinates": [
        [
          6.198219,
          6.566786
        ],
        [
          6.198264,
          6.566887
        ]
      ]
    },
    {
      "id": "road-65",
      "name": "kml_66",
      "coordinates": [
        [
          6.198314,
          6.567
        ],
        [
          6.198058,
          6.567165
        ]
      ]
    },
    {
      "id": "road-66",
      "name": "kml_67",
      "coordinates": [
        [
          6.198264,
          6.566887
        ],
        [
          6.198314,
          6.567
        ]
      ]
    },
    {
      "id": "road-67",
      "name": "kml_68",
      "coordinates": [
        [
          6.198314,
          6.567
        ],
        [
          6.198058,
          6.567165
        ]
      ]
    },
    {
      "id": "road-68",
      "name": "kml_69",
      "coordinates": [
        [
          6.197378,
          6.568711
        ],
        [
          6.197248,
          6.56851
        ]
      ]
    },
    {
      "id": "road-69",
      "name": "kml_70",
      "coordinates": [
        [
          6.197248,
          6.568795
        ],
        [
          6.197115,
          6.568881
        ]
      ]
    },
    {
      "id": "road-70",
      "name": "kml_71",
      "coordinates": [
        [
          6.197007,
          6.568951
        ],
        [
          6.198693,
          6.567858
        ]
      ]
    },
    {
      "id": "road-71",
      "name": "kml_72",
      "coordinates": [
        [
          6.19683,
          6.568673
        ],
        [
          6.196805,
          6.568668
        ]
      ]
    },
    {
      "id": "road-72",
      "name": "kml_73",
      "coordinates": [
        [
          6.196775,
          6.568754
        ],
        [
          6.196304,
          6.568029
        ]
      ]
    },
    {
      "id": "road-73",
      "name": "kml_74",
      "coordinates": [
        [
          6.197267,
          6.568368
        ],
        [
          6.197262,
          6.568393
        ]
      ]
    },
    {
      "id": "road-74",
      "name": "kml_75",
      "coordinates": [
        [
          6.197262,
          6.568393
        ],
        [
          6.19683,
          6.568673
        ]
      ]
    },
    {
      "id": "road-75",
      "name": "kml_76",
      "coordinates": [
        [
          6.197353,
          6.568334
        ],
        [
          6.197328,
          6.568329
        ]
      ]
    },
    {
      "id": "road-76",
      "name": "kml_77",
      "coordinates": [
        [
          6.197328,
          6.568329
        ],
        [
          6.196887,
          6.567651
        ]
      ]
    },
    {
      "id": "road-77",
      "name": "kml_78",
      "coordinates": [
        [
          6.19779,
          6.568029
        ],
        [
          6.197784,
          6.568054
        ]
      ]
    },
    {
      "id": "road-78",
      "name": "kml_79",
      "coordinates": [
        [
          6.197349,
          6.567351
        ],
        [
          6.19779,
          6.568029
        ]
      ]
    },
    {
      "id": "road-79",
      "name": "kml_80",
      "coordinates": [
        [
          6.197875,
          6.567995
        ],
        [
          6.19785,
          6.567989
        ]
      ]
    },
    {
      "id": "road-80",
      "name": "kml_81",
      "coordinates": [
        [
          6.19785,
          6.567989
        ],
        [
          6.19741,
          6.567311
        ]
      ]
    },
    {
      "id": "road-81",
      "name": "kml_82",
      "coordinates": [
        [
          6.198312,
          6.567689
        ],
        [
          6.198307,
          6.567714
        ]
      ]
    },
    {
      "id": "road-82",
      "name": "kml_83",
      "coordinates": [
        [
          6.198307,
          6.567714
        ],
        [
          6.197875,
          6.567995
        ]
      ]
    },
    {
      "id": "road-83",
      "name": "kml_84",
      "coordinates": [
        [
          6.197872,
          6.567012
        ],
        [
          6.198312,
          6.567689
        ]
      ]
    },
    {
      "id": "road-84",
      "name": "kml_85",
      "coordinates": [
        [
          6.198606,
          6.56766
        ],
        [
          6.198589,
          6.567655
        ]
      ]
    },
    {
      "id": "road-85",
      "name": "kml_86",
      "coordinates": [
        [
          6.198219,
          6.566786
        ],
        [
          6.198547,
          6.567526
        ]
      ]
    },
    {
      "id": "road-86",
      "name": "kml_87",
      "coordinates": [
        [
          6.198737,
          6.567928
        ],
        [
          6.198819,
          6.568114
        ]
      ]
    },
    {
      "id": "road-87",
      "name": "kml_88",
      "coordinates": [
        [
          6.198102,
          6.566493
        ],
        [
          6.198195,
          6.566703
        ]
      ]
    },
    {
      "id": "road-88",
      "name": "kml_89",
      "coordinates": [
        [
          6.198177,
          6.56646
        ],
        [
          6.198894,
          6.568081
        ]
      ]
    },
    {
      "id": "road-89",
      "name": "kml_90",
      "coordinates": [
        [
          6.196033,
          6.568205
        ],
        [
          6.196206,
          6.568093
        ]
      ]
    },
    {
      "id": "road-90",
      "name": "kml_91",
      "coordinates": [
        [
          6.195988,
          6.568135
        ],
        [
          6.198195,
          6.566703
        ]
      ]
    },
    {
      "id": "road-91",
      "name": "kml_92",
      "coordinates": [
        [
          6.196404,
          6.568516
        ],
        [
          6.196206,
          6.568093
        ]
      ]
    },
    {
      "id": "road-92",
      "name": "kml_93",
      "coordinates": [
        [
          6.19652,
          6.568646
        ],
        [
          6.196404,
          6.568516
        ]
      ]
    },
    {
      "id": "road-93",
      "name": "kml_94",
      "coordinates": [
        [
          6.196935,
          6.568998
        ],
        [
          6.19652,
          6.568646
        ]
      ]
    },
    {
      "id": "road-94",
      "name": "kml_95",
      "coordinates": [
        [
          6.196935,
          6.568998
        ],
        [
          6.196774,
          6.569103
        ]
      ]
    },
    {
      "id": "road-95",
      "name": "kml_96",
      "coordinates": [
        [
          6.198737,
          6.567928
        ],
        [
          6.196819,
          6.569172
        ]
      ]
    }
  ],
  "landmarks": [
    {
      "id": "point-96",
      "name": "5",
      "coordinate": [
        6.198088,
        6.566929
      ]
    },
    {
      "id": "point-97",
      "name": "5",
      "coordinate": [
        6.198149,
        6.56703
      ]
    }
  ]
};
