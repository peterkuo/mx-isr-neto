'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "mx-isr-neto",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "A",
    "D",
    "E"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "MX",
    "jurisdiction": "MX-Federal",
    "taxYear": "2025-2026",
    "effectiveFrom": "2025-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-01",
    "authority": "SAT · IMSS · INEGI · CONASAMI (Anexo 8 RMF 2026, LSS, Decreto Subsidio)",
    "officialUrl": "https://www.sat.gob.mx/",
    "checkedAt": "2026-12-31",
    "timeZone": "America/Mexico_City",
    "sources": [
      "Ley del Impuesto sobre la Renta Art. 96 & Anexo 8 RMF 2026 (DOF 28 Dec 2025) — 11-tier monthly ISR table (1.92%–35.00%)",
      "Decreto Subsidio para el Empleo UMA-linked (2026: 15.02% monthly UMA = $535.65 up to $11,492.66/mo; 2025: 13.80% = $474.65 up to $10,171.00/mo)",
      "Ley del Seguro Social (LSS) employee quotas (0.40% > 3 UMA, 0.25%, 0.375%, 0.625%, 1.125% RCV) capped at 25 UMA with Art. 36 exemption ≤ 1 SMG"
    ],
    "exclusions": [
      "Excludes employer-paid IMSS/Infonavit/RCV contributions, state payroll taxes (ISN), aguinaldo/PTU exemptions, and CFDI XML parsing"
    ],
    "assumptions": [
      "Formal salaried employee paid monthly (30.4d), biweekly (15d), or weekly (7d); Subsidio uses full-year post-February UMA rate"
    ]
  },
  "ruleSets": [
    {
      "id": "mx-payroll-2025-2026",
      "from": "2025-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "mx2025_2026"
    }
  ],
  "format": {
    "currency": "MXN",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "direction",
      "type": "enum",
      "options": [
        "grossToNet",
        "netToGross"
      ],
      "default": "grossToNet",
      "privacy": "public",
      "required": true
    },
    {
      "id": "taxYear",
      "type": "enum",
      "options": [
        "2026",
        "2025"
      ],
      "default": "2026",
      "privacy": "public",
      "required": true
    },
    {
      "id": "period",
      "type": "enum",
      "options": [
        "monthly",
        "quincenal",
        "semanal"
      ],
      "default": "monthly",
      "privacy": "public",
      "required": true
    },
    {
      "id": "zone",
      "type": "enum",
      "options": [
        "general",
        "zlfn"
      ],
      "default": "general",
      "privacy": "public",
      "required": true
    },
    {
      "id": "amountCents",
      "type": "integer",
      "min": "0",
      "max": "10000000000",
      "default": "1500000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "integrationBps",
      "type": "enum",
      "options": [
        "10493",
        "10507",
        "10521",
        "10548",
        "10000"
      ],
      "default": "10493",
      "privacy": "public",
      "required": true
    },
    {
      "id": "exemptArt36",
      "type": "boolean",
      "default": true,
      "privacy": "public",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "monthly-2026-15k",
      "kind": "synthetic",
      "values": {
        "direction": "grossToNet",
        "taxYear": "2026",
        "period": "monthly",
        "zone": "general",
        "amountCents": "1500000",
        "integrationBps": "10493",
        "exemptArt36": true
      }
    },
    {
      "id": "monthly-2026-10k-subsidio",
      "kind": "synthetic",
      "values": {
        "direction": "grossToNet",
        "taxYear": "2026",
        "period": "monthly",
        "zone": "general",
        "amountCents": "1000000",
        "integrationBps": "10493",
        "exemptArt36": true
      }
    }
  ],
  "params": {
    "mx2025_2026": {
      "maxSalaryCents": "10000000000",
      "years": {
        "2025": {
          "umaDailyCents": "11314",
          "umaMonthlyCents": "343946",
          "uma3DailyCents": "33942",
          "sbcCapDailyCents": "282850",
          "smgDailyCents": "27880",
          "smgZlfnDailyCents": "41988",
          "subsidioRateBps": "1380",
          "subsidioCapMonthlyCents": "1017100",
          "subsidioMonthlyCents": "47465",
          "subsidioPeriod": {
            "monthly": "47465",
            "quincenal": "23420",
            "semanal": "10929"
          },
          "tables": {
            "monthly": [
              {
                "min": "1",
                "max": "74604",
                "tier": "1",
                "lower": "1",
                "fixed": "0",
                "rateBps": "192"
              },
              {
                "min": "74605",
                "max": "633205",
                "tier": "2",
                "lower": "74605",
                "fixed": "1432",
                "rateBps": "640"
              },
              {
                "min": "633206",
                "max": "1112801",
                "tier": "3",
                "lower": "633206",
                "fixed": "37183",
                "rateBps": "1088"
              },
              {
                "min": "1112802",
                "max": "1293582",
                "tier": "4",
                "lower": "1112802",
                "fixed": "89363",
                "rateBps": "1600"
              },
              {
                "min": "1293583",
                "max": "1548771",
                "tier": "5",
                "lower": "1293583",
                "fixed": "118288",
                "rateBps": "1792"
              },
              {
                "min": "1548772",
                "max": "3123649",
                "tier": "6",
                "lower": "1548772",
                "fixed": "164018",
                "rateBps": "2136"
              },
              {
                "min": "3123650",
                "max": "4923300",
                "tier": "7",
                "lower": "3123650",
                "fixed": "500412",
                "rateBps": "2352"
              },
              {
                "min": "4923301",
                "max": "9399390",
                "tier": "8",
                "lower": "4923301",
                "fixed": "923689",
                "rateBps": "3000"
              },
              {
                "min": "9399391",
                "max": "12532520",
                "tier": "9",
                "lower": "9399391",
                "fixed": "2266517",
                "rateBps": "3200"
              },
              {
                "min": "12532521",
                "max": "37597561",
                "tier": "10",
                "lower": "12532521",
                "fixed": "3269118",
                "rateBps": "3400"
              },
              {
                "min": "37597562",
                "max": null,
                "tier": "11",
                "lower": "37597562",
                "fixed": "11791232",
                "rateBps": "3500"
              }
            ],
            "quincenal": [
              {
                "min": "1",
                "max": "36811",
                "tier": "1",
                "lower": "1",
                "fixed": "0",
                "rateBps": "192"
              },
              {
                "min": "36812",
                "max": "312437",
                "tier": "2",
                "lower": "36812",
                "fixed": "707",
                "rateBps": "640"
              },
              {
                "min": "312438",
                "max": "549079",
                "tier": "3",
                "lower": "312438",
                "fixed": "18347",
                "rateBps": "1088"
              },
              {
                "min": "549080",
                "max": "638281",
                "tier": "4",
                "lower": "549080",
                "fixed": "44094",
                "rateBps": "1600"
              },
              {
                "min": "638282",
                "max": "764196",
                "tier": "5",
                "lower": "638282",
                "fixed": "58366",
                "rateBps": "1792"
              },
              {
                "min": "764197",
                "max": "1541274",
                "tier": "6",
                "lower": "764197",
                "fixed": "80930",
                "rateBps": "2136"
              },
              {
                "min": "1541275",
                "max": "2429260",
                "tier": "7",
                "lower": "1541275",
                "fixed": "246914",
                "rateBps": "2352"
              },
              {
                "min": "2429261",
                "max": "4637857",
                "tier": "8",
                "lower": "2429261",
                "fixed": "455768",
                "rateBps": "3000"
              },
              {
                "min": "4637858",
                "max": "6183809",
                "tier": "9",
                "lower": "4637858",
                "fixed": "1118347",
                "rateBps": "3200"
              },
              {
                "min": "6183810",
                "max": "18551428",
                "tier": "10",
                "lower": "6183810",
                "fixed": "1613052",
                "rateBps": "3400"
              },
              {
                "min": "18551429",
                "max": null,
                "tier": "11",
                "lower": "18551429",
                "fixed": "5818042",
                "rateBps": "3500"
              }
            ],
            "semanal": [
              {
                "min": "1",
                "max": "17179",
                "tier": "1",
                "lower": "1",
                "fixed": "0",
                "rateBps": "192"
              },
              {
                "min": "17180",
                "max": "145804",
                "tier": "2",
                "lower": "17180",
                "fixed": "330",
                "rateBps": "640"
              },
              {
                "min": "145805",
                "max": "256237",
                "tier": "3",
                "lower": "145805",
                "fixed": "8562",
                "rateBps": "1088"
              },
              {
                "min": "256238",
                "max": "297864",
                "tier": "4",
                "lower": "256238",
                "fixed": "20577",
                "rateBps": "1600"
              },
              {
                "min": "297865",
                "max": "356625",
                "tier": "5",
                "lower": "297865",
                "fixed": "27237",
                "rateBps": "1792"
              },
              {
                "min": "356626",
                "max": "719261",
                "tier": "6",
                "lower": "356626",
                "fixed": "37767",
                "rateBps": "2136"
              },
              {
                "min": "719262",
                "max": "1133655",
                "tier": "7",
                "lower": "719262",
                "fixed": "115226",
                "rateBps": "2352"
              },
              {
                "min": "1133656",
                "max": "2164333",
                "tier": "8",
                "lower": "1133656",
                "fixed": "212692",
                "rateBps": "3000"
              },
              {
                "min": "2164334",
                "max": "2885778",
                "tier": "9",
                "lower": "2164334",
                "fixed": "521895",
                "rateBps": "3200"
              },
              {
                "min": "2885779",
                "max": "8657333",
                "tier": "10",
                "lower": "2885779",
                "fixed": "752757",
                "rateBps": "3400"
              },
              {
                "min": "8657334",
                "max": null,
                "tier": "11",
                "lower": "8657334",
                "fixed": "2715086",
                "rateBps": "3500"
              }
            ]
          }
        },
        "2026": {
          "umaDailyCents": "11731",
          "umaMonthlyCents": "356622",
          "uma3DailyCents": "35193",
          "sbcCapDailyCents": "293275",
          "smgDailyCents": "31504",
          "smgZlfnDailyCents": "44087",
          "subsidioRateBps": "1502",
          "subsidioCapMonthlyCents": "1149266",
          "subsidioMonthlyCents": "53565",
          "subsidioPeriod": {
            "monthly": "53565",
            "quincenal": "26430",
            "semanal": "12334"
          },
          "tables": {
            "monthly": [
              {
                "min": "1",
                "max": "84459",
                "tier": "1",
                "lower": "1",
                "fixed": "0",
                "rateBps": "192"
              },
              {
                "min": "84460",
                "max": "716851",
                "tier": "2",
                "lower": "84460",
                "fixed": "1622",
                "rateBps": "640"
              },
              {
                "min": "716852",
                "max": "1259802",
                "tier": "3",
                "lower": "716852",
                "fixed": "42095",
                "rateBps": "1088"
              },
              {
                "min": "1259803",
                "max": "1464464",
                "tier": "4",
                "lower": "1259803",
                "fixed": "101168",
                "rateBps": "1600"
              },
              {
                "min": "1464465",
                "max": "1753364",
                "tier": "5",
                "lower": "1464465",
                "fixed": "133914",
                "rateBps": "1792"
              },
              {
                "min": "1753365",
                "max": "3536283",
                "tier": "6",
                "lower": "1753365",
                "fixed": "185684",
                "rateBps": "2136"
              },
              {
                "min": "3536284",
                "max": "5573668",
                "tier": "7",
                "lower": "3536284",
                "fixed": "566516",
                "rateBps": "2352"
              },
              {
                "min": "5573669",
                "max": "10641050",
                "tier": "8",
                "lower": "5573669",
                "fixed": "1045709",
                "rateBps": "3000"
              },
              {
                "min": "10641051",
                "max": "14188066",
                "tier": "9",
                "lower": "10641051",
                "fixed": "2565923",
                "rateBps": "3200"
              },
              {
                "min": "14188067",
                "max": "42564199",
                "tier": "10",
                "lower": "14188067",
                "fixed": "3700969",
                "rateBps": "3400"
              },
              {
                "min": "42564200",
                "max": null,
                "tier": "11",
                "lower": "42564200",
                "fixed": "13348854",
                "rateBps": "3500"
              }
            ],
            "quincenal": [
              {
                "min": "1",
                "max": "41674",
                "tier": "1",
                "lower": "1",
                "fixed": "0",
                "rateBps": "192"
              },
              {
                "min": "41675",
                "max": "353709",
                "tier": "2",
                "lower": "41675",
                "fixed": "800",
                "rateBps": "640"
              },
              {
                "min": "353710",
                "max": "621613",
                "tier": "3",
                "lower": "353710",
                "fixed": "20771",
                "rateBps": "1088"
              },
              {
                "min": "621614",
                "max": "722597",
                "tier": "4",
                "lower": "621614",
                "fixed": "49918",
                "rateBps": "1600"
              },
              {
                "min": "722598",
                "max": "865147",
                "tier": "5",
                "lower": "722598",
                "fixed": "66076",
                "rateBps": "1792"
              },
              {
                "min": "865148",
                "max": "1744876",
                "tier": "6",
                "lower": "865148",
                "fixed": "91620",
                "rateBps": "2136"
              },
              {
                "min": "1744877",
                "max": "2750165",
                "tier": "7",
                "lower": "1744877",
                "fixed": "279531",
                "rateBps": "2352"
              },
              {
                "min": "2750166",
                "max": "5250518",
                "tier": "8",
                "lower": "2750166",
                "fixed": "515975",
                "rateBps": "3000"
              },
              {
                "min": "5250519",
                "max": "7000690",
                "tier": "9",
                "lower": "5250519",
                "fixed": "1266080",
                "rateBps": "3200"
              },
              {
                "min": "7000691",
                "max": "21002072",
                "tier": "10",
                "lower": "7000691",
                "fixed": "1826136",
                "rateBps": "3400"
              },
              {
                "min": "21002073",
                "max": null,
                "tier": "11",
                "lower": "21002073",
                "fixed": "6586606",
                "rateBps": "3500"
              }
            ],
            "semanal": [
              {
                "min": "1",
                "max": "19448",
                "tier": "1",
                "lower": "1",
                "fixed": "0",
                "rateBps": "192"
              },
              {
                "min": "19449",
                "max": "165064",
                "tier": "2",
                "lower": "19449",
                "fixed": "373",
                "rateBps": "640"
              },
              {
                "min": "165065",
                "max": "290086",
                "tier": "3",
                "lower": "165065",
                "fixed": "9693",
                "rateBps": "1088"
              },
              {
                "min": "290087",
                "max": "337212",
                "tier": "4",
                "lower": "290087",
                "fixed": "23295",
                "rateBps": "1600"
              },
              {
                "min": "337213",
                "max": "403735",
                "tier": "5",
                "lower": "337213",
                "fixed": "30835",
                "rateBps": "1792"
              },
              {
                "min": "403736",
                "max": "814276",
                "tier": "6",
                "lower": "403736",
                "fixed": "42756",
                "rateBps": "2136"
              },
              {
                "min": "814277",
                "max": "1283410",
                "tier": "7",
                "lower": "814277",
                "fixed": "130448",
                "rateBps": "2352"
              },
              {
                "min": "1283411",
                "max": "2450242",
                "tier": "8",
                "lower": "1283411",
                "fixed": "240788",
                "rateBps": "3000"
              },
              {
                "min": "2450243",
                "max": "3266989",
                "tier": "9",
                "lower": "2450243",
                "fixed": "590838",
                "rateBps": "3200"
              },
              {
                "min": "3266990",
                "max": "9800967",
                "tier": "10",
                "lower": "3266990",
                "fixed": "852197",
                "rateBps": "3400"
              },
              {
                "min": "9800968",
                "max": null,
                "tier": "11",
                "lower": "9800968",
                "fixed": "3073749",
                "rateBps": "3500"
              }
            ]
          }
        }
      },
      "periods": {
        "monthly": {
          "daysNum": "304",
          "daysDen": "10",
          "excNum": "12160",
          "excDen": "100000",
          "dinNum": "7600",
          "dinDen": "100000",
          "gmpNum": "114000",
          "gmpDen": "1000000",
          "ivNum": "190000",
          "ivDen": "1000000",
          "rcvNum": "342000",
          "rcvDen": "1000000",
          "monthlyEqNum": "3040",
          "monthlyEqDen": "3040"
        },
        "quincenal": {
          "daysNum": "15",
          "daysDen": "1",
          "excNum": "600",
          "excDen": "10000",
          "dinNum": "375",
          "dinDen": "10000",
          "gmpNum": "5625",
          "gmpDen": "100000",
          "ivNum": "9375",
          "ivDen": "100000",
          "rcvNum": "16875",
          "rcvDen": "100000",
          "monthlyEqNum": "304",
          "monthlyEqDen": "150"
        },
        "semanal": {
          "daysNum": "7",
          "daysDen": "1",
          "excNum": "280",
          "excDen": "10000",
          "dinNum": "175",
          "dinDen": "10000",
          "gmpNum": "2625",
          "gmpDen": "100000",
          "ivNum": "4375",
          "ivDen": "100000",
          "rcvNum": "7875",
          "rcvDen": "100000",
          "monthlyEqNum": "304",
          "monthlyEqDen": "70"
        }
      },
      "integration": {
        "10000": {
          "bps": "10000"
        },
        "10493": {
          "bps": "10493"
        },
        "10507": {
          "bps": "10507"
        },
        "10521": {
          "bps": "10521"
        },
        "10548": {
          "bps": "10548"
        }
      },
      "invMaxNets": {
        "2025": {
          "monthly": {
            "general": {
              "10000": {
                "0": {
                  "maxNetCents": "6501133429"
                },
                "1": {
                  "maxNetCents": "6501133429"
                }
              },
              "10493": {
                "0": {
                  "maxNetCents": "6501133429"
                },
                "1": {
                  "maxNetCents": "6501133429"
                }
              },
              "10507": {
                "0": {
                  "maxNetCents": "6501133429"
                },
                "1": {
                  "maxNetCents": "6501133429"
                }
              },
              "10521": {
                "0": {
                  "maxNetCents": "6501133429"
                },
                "1": {
                  "maxNetCents": "6501133429"
                }
              },
              "10548": {
                "0": {
                  "maxNetCents": "6501133429"
                },
                "1": {
                  "maxNetCents": "6501133429"
                }
              }
            },
            "zlfn": {
              "10000": {
                "0": {
                  "maxNetCents": "6501133429"
                },
                "1": {
                  "maxNetCents": "6501133429"
                }
              },
              "10493": {
                "0": {
                  "maxNetCents": "6501133429"
                },
                "1": {
                  "maxNetCents": "6501133429"
                }
              },
              "10507": {
                "0": {
                  "maxNetCents": "6501133429"
                },
                "1": {
                  "maxNetCents": "6501133429"
                }
              },
              "10521": {
                "0": {
                  "maxNetCents": "6501133429"
                },
                "1": {
                  "maxNetCents": "6501133429"
                }
              },
              "10548": {
                "0": {
                  "maxNetCents": "6501133429"
                },
                "1": {
                  "maxNetCents": "6501133429"
                }
              }
            }
          },
          "quincenal": {
            "general": {
              "10000": {
                "0": {
                  "maxNetCents": "6500559259"
                },
                "1": {
                  "maxNetCents": "6500559259"
                }
              },
              "10493": {
                "0": {
                  "maxNetCents": "6500559259"
                },
                "1": {
                  "maxNetCents": "6500559259"
                }
              },
              "10507": {
                "0": {
                  "maxNetCents": "6500559259"
                },
                "1": {
                  "maxNetCents": "6500559259"
                }
              },
              "10521": {
                "0": {
                  "maxNetCents": "6500559259"
                },
                "1": {
                  "maxNetCents": "6500559259"
                }
              },
              "10548": {
                "0": {
                  "maxNetCents": "6500559259"
                },
                "1": {
                  "maxNetCents": "6500559259"
                }
              }
            },
            "zlfn": {
              "10000": {
                "0": {
                  "maxNetCents": "6500559259"
                },
                "1": {
                  "maxNetCents": "6500559259"
                }
              },
              "10493": {
                "0": {
                  "maxNetCents": "6500559259"
                },
                "1": {
                  "maxNetCents": "6500559259"
                }
              },
              "10507": {
                "0": {
                  "maxNetCents": "6500559259"
                },
                "1": {
                  "maxNetCents": "6500559259"
                }
              },
              "10521": {
                "0": {
                  "maxNetCents": "6500559259"
                },
                "1": {
                  "maxNetCents": "6500559259"
                }
              },
              "10548": {
                "0": {
                  "maxNetCents": "6500559259"
                },
                "1": {
                  "maxNetCents": "6500559259"
                }
              }
            }
          },
          "semanal": {
            "general": {
              "10000": {
                "0": {
                  "maxNetCents": "6500260988"
                },
                "1": {
                  "maxNetCents": "6500260988"
                }
              },
              "10493": {
                "0": {
                  "maxNetCents": "6500260988"
                },
                "1": {
                  "maxNetCents": "6500260988"
                }
              },
              "10507": {
                "0": {
                  "maxNetCents": "6500260988"
                },
                "1": {
                  "maxNetCents": "6500260988"
                }
              },
              "10521": {
                "0": {
                  "maxNetCents": "6500260988"
                },
                "1": {
                  "maxNetCents": "6500260988"
                }
              },
              "10548": {
                "0": {
                  "maxNetCents": "6500260988"
                },
                "1": {
                  "maxNetCents": "6500260988"
                }
              }
            },
            "zlfn": {
              "10000": {
                "0": {
                  "maxNetCents": "6500260988"
                },
                "1": {
                  "maxNetCents": "6500260988"
                }
              },
              "10493": {
                "0": {
                  "maxNetCents": "6500260988"
                },
                "1": {
                  "maxNetCents": "6500260988"
                }
              },
              "10507": {
                "0": {
                  "maxNetCents": "6500260988"
                },
                "1": {
                  "maxNetCents": "6500260988"
                }
              },
              "10521": {
                "0": {
                  "maxNetCents": "6500260988"
                },
                "1": {
                  "maxNetCents": "6500260988"
                }
              },
              "10548": {
                "0": {
                  "maxNetCents": "6500260988"
                },
                "1": {
                  "maxNetCents": "6500260988"
                }
              }
            }
          }
        },
        "2026": {
          "monthly": {
            "general": {
              "10000": {
                "0": {
                  "maxNetCents": "6501305489"
                },
                "1": {
                  "maxNetCents": "6501305489"
                }
              },
              "10493": {
                "0": {
                  "maxNetCents": "6501305489"
                },
                "1": {
                  "maxNetCents": "6501305489"
                }
              },
              "10507": {
                "0": {
                  "maxNetCents": "6501305489"
                },
                "1": {
                  "maxNetCents": "6501305489"
                }
              },
              "10521": {
                "0": {
                  "maxNetCents": "6501305489"
                },
                "1": {
                  "maxNetCents": "6501305489"
                }
              },
              "10548": {
                "0": {
                  "maxNetCents": "6501305489"
                },
                "1": {
                  "maxNetCents": "6501305489"
                }
              }
            },
            "zlfn": {
              "10000": {
                "0": {
                  "maxNetCents": "6501305489"
                },
                "1": {
                  "maxNetCents": "6501305489"
                }
              },
              "10493": {
                "0": {
                  "maxNetCents": "6501305489"
                },
                "1": {
                  "maxNetCents": "6501305489"
                }
              },
              "10507": {
                "0": {
                  "maxNetCents": "6501305489"
                },
                "1": {
                  "maxNetCents": "6501305489"
                }
              },
              "10521": {
                "0": {
                  "maxNetCents": "6501305489"
                },
                "1": {
                  "maxNetCents": "6501305489"
                }
              },
              "10548": {
                "0": {
                  "maxNetCents": "6501305489"
                },
                "1": {
                  "maxNetCents": "6501305489"
                }
              }
            }
          },
          "quincenal": {
            "general": {
              "10000": {
                "0": {
                  "maxNetCents": "6500644155"
                },
                "1": {
                  "maxNetCents": "6500644155"
                }
              },
              "10493": {
                "0": {
                  "maxNetCents": "6500644155"
                },
                "1": {
                  "maxNetCents": "6500644155"
                }
              },
              "10507": {
                "0": {
                  "maxNetCents": "6500644155"
                },
                "1": {
                  "maxNetCents": "6500644155"
                }
              },
              "10521": {
                "0": {
                  "maxNetCents": "6500644155"
                },
                "1": {
                  "maxNetCents": "6500644155"
                }
              },
              "10548": {
                "0": {
                  "maxNetCents": "6500644155"
                },
                "1": {
                  "maxNetCents": "6500644155"
                }
              }
            },
            "zlfn": {
              "10000": {
                "0": {
                  "maxNetCents": "6500644155"
                },
                "1": {
                  "maxNetCents": "6500644155"
                }
              },
              "10493": {
                "0": {
                  "maxNetCents": "6500644155"
                },
                "1": {
                  "maxNetCents": "6500644155"
                }
              },
              "10507": {
                "0": {
                  "maxNetCents": "6500644155"
                },
                "1": {
                  "maxNetCents": "6500644155"
                }
              },
              "10521": {
                "0": {
                  "maxNetCents": "6500644155"
                },
                "1": {
                  "maxNetCents": "6500644155"
                }
              },
              "10548": {
                "0": {
                  "maxNetCents": "6500644155"
                },
                "1": {
                  "maxNetCents": "6500644155"
                }
              }
            }
          },
          "semanal": {
            "general": {
              "10000": {
                "0": {
                  "maxNetCents": "6500300608"
                },
                "1": {
                  "maxNetCents": "6500300608"
                }
              },
              "10493": {
                "0": {
                  "maxNetCents": "6500300608"
                },
                "1": {
                  "maxNetCents": "6500300608"
                }
              },
              "10507": {
                "0": {
                  "maxNetCents": "6500300608"
                },
                "1": {
                  "maxNetCents": "6500300608"
                }
              },
              "10521": {
                "0": {
                  "maxNetCents": "6500300608"
                },
                "1": {
                  "maxNetCents": "6500300608"
                }
              },
              "10548": {
                "0": {
                  "maxNetCents": "6500300608"
                },
                "1": {
                  "maxNetCents": "6500300608"
                }
              }
            },
            "zlfn": {
              "10000": {
                "0": {
                  "maxNetCents": "6500300608"
                },
                "1": {
                  "maxNetCents": "6500300608"
                }
              },
              "10493": {
                "0": {
                  "maxNetCents": "6500300608"
                },
                "1": {
                  "maxNetCents": "6500300608"
                }
              },
              "10507": {
                "0": {
                  "maxNetCents": "6500300608"
                },
                "1": {
                  "maxNetCents": "6500300608"
                }
              },
              "10521": {
                "0": {
                  "maxNetCents": "6500300608"
                },
                "1": {
                  "maxNetCents": "6500300608"
                }
              },
              "10548": {
                "0": {
                  "maxNetCents": "6500300608"
                },
                "1": {
                  "maxNetCents": "6500300608"
                }
              }
            }
          }
        }
      },
      "invTables": {
        "2025": {
          "monthly": {
            "general": {
              "10000": {
                "0": [
                  {
                    "min": "1",
                    "max": "72832",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "72831"
                  },
                  {
                    "min": "72833",
                    "max": "618165",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "72833",
                    "gSpan": "558600",
                    "nSpan": "545332"
                  },
                  {
                    "min": "618166",
                    "max": "710431",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "618166",
                    "gSpan": "94508",
                    "nSpan": "92265"
                  },
                  {
                    "min": "710432",
                    "max": "814398",
                    "gLo": "727715",
                    "gHi": "847567",
                    "nLo": "710431",
                    "gSpan": "119852",
                    "nSpan": "103967"
                  },
                  {
                    "min": "814399",
                    "max": "961458",
                    "gLo": "847568",
                    "gHi": "1017100",
                    "nLo": "814398",
                    "gSpan": "169532",
                    "nSpan": "147060"
                  },
                  {
                    "min": "961459",
                    "max": "996685",
                    "gLo": "1031852",
                    "gHi": "1112801",
                    "nLo": "926788",
                    "gSpan": "80949",
                    "nSpan": "69897"
                  },
                  {
                    "min": "996686",
                    "max": "1143524",
                    "gLo": "1112802",
                    "gHi": "1293582",
                    "nLo": "996686",
                    "gSpan": "180780",
                    "nSpan": "146838"
                  },
                  {
                    "min": "1143525",
                    "max": "1345901",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1143525",
                    "gSpan": "255188",
                    "nSpan": "202376"
                  },
                  {
                    "min": "1345902",
                    "max": "2540683",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1345902",
                    "gSpan": "1574877",
                    "nSpan": "1194781"
                  },
                  {
                    "min": "2540684",
                    "max": "3867116",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2540684",
                    "gSpan": "1799650",
                    "nSpan": "1326432"
                  },
                  {
                    "min": "3867117",
                    "max": "6337874",
                    "gLo": "4923301",
                    "gHi": "8598655",
                    "nLo": "3867118",
                    "gSpan": "3675354",
                    "nSpan": "2470756"
                  },
                  {
                    "min": "6337875",
                    "max": "6898388",
                    "gLo": "8598656",
                    "gHi": "9399390",
                    "nLo": "6337874",
                    "gSpan": "800734",
                    "nSpan": "560514"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "74604",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "74603"
                  },
                  {
                    "min": "74605",
                    "max": "633205",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "74605",
                    "gSpan": "558600",
                    "nSpan": "558600"
                  },
                  {
                    "min": "633206",
                    "max": "727714",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "633206",
                    "gSpan": "94508",
                    "nSpan": "94508"
                  },
                  {
                    "min": "727715",
                    "max": "834527",
                    "gLo": "727715",
                    "gHi": "847567",
                    "nLo": "727714",
                    "gSpan": "119852",
                    "nSpan": "106813"
                  },
                  {
                    "min": "834528",
                    "max": "961458",
                    "gLo": "847568",
                    "gHi": "1017100",
                    "nLo": "814398",
                    "gSpan": "169532",
                    "nSpan": "147060"
                  },
                  {
                    "min": "961459",
                    "max": "996685",
                    "gLo": "1031852",
                    "gHi": "1112801",
                    "nLo": "926788",
                    "gSpan": "80949",
                    "nSpan": "69897"
                  },
                  {
                    "min": "996686",
                    "max": "1143524",
                    "gLo": "1112802",
                    "gHi": "1293582",
                    "nLo": "996686",
                    "gSpan": "180780",
                    "nSpan": "146838"
                  },
                  {
                    "min": "1143525",
                    "max": "1345901",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1143525",
                    "gSpan": "255188",
                    "nSpan": "202376"
                  },
                  {
                    "min": "1345902",
                    "max": "2540683",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1345902",
                    "gSpan": "1574877",
                    "nSpan": "1194781"
                  },
                  {
                    "min": "2540684",
                    "max": "3867116",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2540684",
                    "gSpan": "1799650",
                    "nSpan": "1326432"
                  },
                  {
                    "min": "3867117",
                    "max": "6337874",
                    "gLo": "4923301",
                    "gHi": "8598655",
                    "nLo": "3867118",
                    "gSpan": "3675354",
                    "nSpan": "2470756"
                  },
                  {
                    "min": "6337875",
                    "max": "6898388",
                    "gLo": "8598656",
                    "gHi": "9399390",
                    "nLo": "6337874",
                    "gSpan": "800734",
                    "nSpan": "560514"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10493": {
                "0": [
                  {
                    "min": "1",
                    "max": "72744",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "72743"
                  },
                  {
                    "min": "72745",
                    "max": "617424",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "72745",
                    "gSpan": "558600",
                    "nSpan": "544679"
                  },
                  {
                    "min": "617425",
                    "max": "709580",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "617425",
                    "gSpan": "94508",
                    "nSpan": "92155"
                  },
                  {
                    "min": "709581",
                    "max": "813406",
                    "gLo": "727715",
                    "gHi": "847567",
                    "nLo": "709580",
                    "gSpan": "119852",
                    "nSpan": "103826"
                  },
                  {
                    "min": "813407",
                    "max": "931042",
                    "gLo": "847568",
                    "gHi": "983363",
                    "nLo": "813404",
                    "gSpan": "135795",
                    "nSpan": "117638"
                  },
                  {
                    "min": "931043",
                    "max": "960126",
                    "gLo": "983364",
                    "gHi": "1017100",
                    "nLo": "931041",
                    "gSpan": "33736",
                    "nSpan": "29085"
                  },
                  {
                    "min": "960127",
                    "max": "995163",
                    "gLo": "1017101",
                    "gHi": "1112801",
                    "nLo": "912662",
                    "gSpan": "95700",
                    "nSpan": "82501"
                  },
                  {
                    "min": "995164",
                    "max": "1141755",
                    "gLo": "1112802",
                    "gHi": "1293582",
                    "nLo": "995164",
                    "gSpan": "180780",
                    "nSpan": "146591"
                  },
                  {
                    "min": "1141756",
                    "max": "1343783",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1141756",
                    "gSpan": "255188",
                    "nSpan": "202027"
                  },
                  {
                    "min": "1343784",
                    "max": "2536410",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1343784",
                    "gSpan": "1574877",
                    "nSpan": "1192626"
                  },
                  {
                    "min": "2536411",
                    "max": "3860379",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2536411",
                    "gSpan": "1799650",
                    "nSpan": "1323968"
                  },
                  {
                    "min": "3860380",
                    "max": "6055084",
                    "gLo": "4923301",
                    "gHi": "8194669",
                    "nLo": "3860381",
                    "gSpan": "3271368",
                    "nSpan": "2194703"
                  },
                  {
                    "min": "6055085",
                    "max": "6898388",
                    "gLo": "8194670",
                    "gHi": "9399390",
                    "nLo": "6055084",
                    "gSpan": "1204720",
                    "nSpan": "843304"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "74604",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "74603"
                  },
                  {
                    "min": "74605",
                    "max": "633205",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "74605",
                    "gSpan": "558600",
                    "nSpan": "558600"
                  },
                  {
                    "min": "633206",
                    "max": "727714",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "633206",
                    "gSpan": "94508",
                    "nSpan": "94508"
                  },
                  {
                    "min": "727715",
                    "max": "834527",
                    "gLo": "727715",
                    "gHi": "847567",
                    "nLo": "727714",
                    "gSpan": "119852",
                    "nSpan": "106813"
                  },
                  {
                    "min": "834528",
                    "max": "931042",
                    "gLo": "847568",
                    "gHi": "983363",
                    "nLo": "813404",
                    "gSpan": "135795",
                    "nSpan": "117638"
                  },
                  {
                    "min": "931043",
                    "max": "960126",
                    "gLo": "983364",
                    "gHi": "1017100",
                    "nLo": "931041",
                    "gSpan": "33736",
                    "nSpan": "29085"
                  },
                  {
                    "min": "960127",
                    "max": "995163",
                    "gLo": "1017101",
                    "gHi": "1112801",
                    "nLo": "912662",
                    "gSpan": "95700",
                    "nSpan": "82501"
                  },
                  {
                    "min": "995164",
                    "max": "1141755",
                    "gLo": "1112802",
                    "gHi": "1293582",
                    "nLo": "995164",
                    "gSpan": "180780",
                    "nSpan": "146591"
                  },
                  {
                    "min": "1141756",
                    "max": "1343783",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1141756",
                    "gSpan": "255188",
                    "nSpan": "202027"
                  },
                  {
                    "min": "1343784",
                    "max": "2536410",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1343784",
                    "gSpan": "1574877",
                    "nSpan": "1192626"
                  },
                  {
                    "min": "2536411",
                    "max": "3860379",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2536411",
                    "gSpan": "1799650",
                    "nSpan": "1323968"
                  },
                  {
                    "min": "3860380",
                    "max": "6055084",
                    "gLo": "4923301",
                    "gHi": "8194669",
                    "nLo": "3860381",
                    "gSpan": "3271368",
                    "nSpan": "2194703"
                  },
                  {
                    "min": "6055085",
                    "max": "6898388",
                    "gLo": "8194670",
                    "gHi": "9399390",
                    "nLo": "6055084",
                    "gSpan": "1204720",
                    "nSpan": "843304"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10507": {
                "0": [
                  {
                    "min": "1",
                    "max": "72742",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "72741"
                  },
                  {
                    "min": "72743",
                    "max": "617404",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "72743",
                    "gSpan": "558600",
                    "nSpan": "544661"
                  },
                  {
                    "min": "617405",
                    "max": "709554",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "617405",
                    "gSpan": "94508",
                    "nSpan": "92149"
                  },
                  {
                    "min": "709555",
                    "max": "813376",
                    "gLo": "727715",
                    "gHi": "847567",
                    "nLo": "709554",
                    "gSpan": "119852",
                    "nSpan": "103822"
                  },
                  {
                    "min": "813377",
                    "max": "929877",
                    "gLo": "847568",
                    "gHi": "982056",
                    "nLo": "813376",
                    "gSpan": "134488",
                    "nSpan": "116501"
                  },
                  {
                    "min": "929878",
                    "max": "960087",
                    "gLo": "982057",
                    "gHi": "1017100",
                    "nLo": "929876",
                    "gSpan": "35043",
                    "nSpan": "30211"
                  },
                  {
                    "min": "960088",
                    "max": "995118",
                    "gLo": "1017101",
                    "gHi": "1112801",
                    "nLo": "912623",
                    "gSpan": "95700",
                    "nSpan": "82495"
                  },
                  {
                    "min": "995119",
                    "max": "1141705",
                    "gLo": "1112802",
                    "gHi": "1293582",
                    "nLo": "995119",
                    "gSpan": "180780",
                    "nSpan": "146586"
                  },
                  {
                    "min": "1141706",
                    "max": "1343723",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1141706",
                    "gSpan": "255188",
                    "nSpan": "202017"
                  },
                  {
                    "min": "1343724",
                    "max": "2536287",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1343724",
                    "gSpan": "1574877",
                    "nSpan": "1192563"
                  },
                  {
                    "min": "2536288",
                    "max": "3860190",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2536288",
                    "gSpan": "1799650",
                    "nSpan": "1323902"
                  },
                  {
                    "min": "3860191",
                    "max": "6047425",
                    "gLo": "4923301",
                    "gHi": "8183725",
                    "nLo": "3860192",
                    "gSpan": "3260424",
                    "nSpan": "2187233"
                  },
                  {
                    "min": "6047426",
                    "max": "6898388",
                    "gLo": "8183726",
                    "gHi": "9399390",
                    "nLo": "6047423",
                    "gSpan": "1215664",
                    "nSpan": "850965"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "74604",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "74603"
                  },
                  {
                    "min": "74605",
                    "max": "633205",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "74605",
                    "gSpan": "558600",
                    "nSpan": "558600"
                  },
                  {
                    "min": "633206",
                    "max": "727714",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "633206",
                    "gSpan": "94508",
                    "nSpan": "94508"
                  },
                  {
                    "min": "727715",
                    "max": "834527",
                    "gLo": "727715",
                    "gHi": "847567",
                    "nLo": "727714",
                    "gSpan": "119852",
                    "nSpan": "106813"
                  },
                  {
                    "min": "834528",
                    "max": "929877",
                    "gLo": "847568",
                    "gHi": "982056",
                    "nLo": "813376",
                    "gSpan": "134488",
                    "nSpan": "116501"
                  },
                  {
                    "min": "929878",
                    "max": "960087",
                    "gLo": "982057",
                    "gHi": "1017100",
                    "nLo": "929876",
                    "gSpan": "35043",
                    "nSpan": "30211"
                  },
                  {
                    "min": "960088",
                    "max": "995118",
                    "gLo": "1017101",
                    "gHi": "1112801",
                    "nLo": "912623",
                    "gSpan": "95700",
                    "nSpan": "82495"
                  },
                  {
                    "min": "995119",
                    "max": "1141705",
                    "gLo": "1112802",
                    "gHi": "1293582",
                    "nLo": "995119",
                    "gSpan": "180780",
                    "nSpan": "146586"
                  },
                  {
                    "min": "1141706",
                    "max": "1343723",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1141706",
                    "gSpan": "255188",
                    "nSpan": "202017"
                  },
                  {
                    "min": "1343724",
                    "max": "2536287",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1343724",
                    "gSpan": "1574877",
                    "nSpan": "1192563"
                  },
                  {
                    "min": "2536288",
                    "max": "3860190",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2536288",
                    "gSpan": "1799650",
                    "nSpan": "1323902"
                  },
                  {
                    "min": "3860191",
                    "max": "6047425",
                    "gLo": "4923301",
                    "gHi": "8183725",
                    "nLo": "3860192",
                    "gSpan": "3260424",
                    "nSpan": "2187233"
                  },
                  {
                    "min": "6047426",
                    "max": "6898388",
                    "gLo": "8183726",
                    "gHi": "9399390",
                    "nLo": "6047423",
                    "gSpan": "1215664",
                    "nSpan": "850965"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10521": {
                "0": [
                  {
                    "min": "1",
                    "max": "72740",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "72739"
                  },
                  {
                    "min": "72741",
                    "max": "617383",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "72741",
                    "gSpan": "558600",
                    "nSpan": "544642"
                  },
                  {
                    "min": "617384",
                    "max": "709531",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "617384",
                    "gSpan": "94508",
                    "nSpan": "92147"
                  },
                  {
                    "min": "709532",
                    "max": "813349",
                    "gLo": "727715",
                    "gHi": "847567",
                    "nLo": "709531",
                    "gSpan": "119852",
                    "nSpan": "103818"
                  },
                  {
                    "min": "813350",
                    "max": "928712",
                    "gLo": "847568",
                    "gHi": "980749",
                    "nLo": "813349",
                    "gSpan": "133181",
                    "nSpan": "115363"
                  },
                  {
                    "min": "928713",
                    "max": "960047",
                    "gLo": "980750",
                    "gHi": "1017100",
                    "nLo": "928711",
                    "gSpan": "36350",
                    "nSpan": "31336"
                  },
                  {
                    "min": "960048",
                    "max": "995077",
                    "gLo": "1017101",
                    "gHi": "1112801",
                    "nLo": "912583",
                    "gSpan": "95700",
                    "nSpan": "82494"
                  },
                  {
                    "min": "995078",
                    "max": "1141654",
                    "gLo": "1112802",
                    "gHi": "1293582",
                    "nLo": "995078",
                    "gSpan": "180780",
                    "nSpan": "146576"
                  },
                  {
                    "min": "1141655",
                    "max": "1343664",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1141655",
                    "gSpan": "255188",
                    "nSpan": "202009"
                  },
                  {
                    "min": "1343665",
                    "max": "2536167",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1343664",
                    "gSpan": "1574877",
                    "nSpan": "1192503"
                  },
                  {
                    "min": "2536168",
                    "max": "3859997",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2536168",
                    "gSpan": "1799650",
                    "nSpan": "1323829"
                  },
                  {
                    "min": "3859998",
                    "max": "6039805",
                    "gLo": "4923301",
                    "gHi": "8172842",
                    "nLo": "3859999",
                    "gSpan": "3249541",
                    "nSpan": "2179806"
                  },
                  {
                    "min": "6039806",
                    "max": "6898388",
                    "gLo": "8172843",
                    "gHi": "9399390",
                    "nLo": "6039805",
                    "gSpan": "1226547",
                    "nSpan": "858583"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "74604",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "74603"
                  },
                  {
                    "min": "74605",
                    "max": "633205",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "74605",
                    "gSpan": "558600",
                    "nSpan": "558600"
                  },
                  {
                    "min": "633206",
                    "max": "727714",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "633206",
                    "gSpan": "94508",
                    "nSpan": "94508"
                  },
                  {
                    "min": "727715",
                    "max": "834527",
                    "gLo": "727715",
                    "gHi": "847567",
                    "nLo": "727714",
                    "gSpan": "119852",
                    "nSpan": "106813"
                  },
                  {
                    "min": "834528",
                    "max": "928712",
                    "gLo": "847568",
                    "gHi": "980749",
                    "nLo": "813349",
                    "gSpan": "133181",
                    "nSpan": "115363"
                  },
                  {
                    "min": "928713",
                    "max": "960047",
                    "gLo": "980750",
                    "gHi": "1017100",
                    "nLo": "928711",
                    "gSpan": "36350",
                    "nSpan": "31336"
                  },
                  {
                    "min": "960048",
                    "max": "995077",
                    "gLo": "1017101",
                    "gHi": "1112801",
                    "nLo": "912583",
                    "gSpan": "95700",
                    "nSpan": "82494"
                  },
                  {
                    "min": "995078",
                    "max": "1141654",
                    "gLo": "1112802",
                    "gHi": "1293582",
                    "nLo": "995078",
                    "gSpan": "180780",
                    "nSpan": "146576"
                  },
                  {
                    "min": "1141655",
                    "max": "1343664",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1141655",
                    "gSpan": "255188",
                    "nSpan": "202009"
                  },
                  {
                    "min": "1343665",
                    "max": "2536167",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1343664",
                    "gSpan": "1574877",
                    "nSpan": "1192503"
                  },
                  {
                    "min": "2536168",
                    "max": "3859997",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2536168",
                    "gSpan": "1799650",
                    "nSpan": "1323829"
                  },
                  {
                    "min": "3859998",
                    "max": "6039805",
                    "gLo": "4923301",
                    "gHi": "8172842",
                    "nLo": "3859999",
                    "gSpan": "3249541",
                    "nSpan": "2179806"
                  },
                  {
                    "min": "6039806",
                    "max": "6898388",
                    "gLo": "8172843",
                    "gHi": "9399390",
                    "nLo": "6039805",
                    "gSpan": "1226547",
                    "nSpan": "858583"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10548": {
                "0": [
                  {
                    "min": "1",
                    "max": "72735",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "72734"
                  },
                  {
                    "min": "72736",
                    "max": "617342",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "72736",
                    "gSpan": "558600",
                    "nSpan": "544606"
                  },
                  {
                    "min": "617343",
                    "max": "709482",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "617343",
                    "gSpan": "94508",
                    "nSpan": "92139"
                  },
                  {
                    "min": "709483",
                    "max": "813293",
                    "gLo": "727715",
                    "gHi": "847567",
                    "nLo": "709482",
                    "gSpan": "119852",
                    "nSpan": "103811"
                  },
                  {
                    "min": "813294",
                    "max": "926491",
                    "gLo": "847568",
                    "gHi": "978256",
                    "nLo": "813293",
                    "gSpan": "130688",
                    "nSpan": "113198"
                  },
                  {
                    "min": "926492",
                    "max": "959971",
                    "gLo": "978257",
                    "gHi": "1017100",
                    "nLo": "926489",
                    "gSpan": "38843",
                    "nSpan": "33482"
                  },
                  {
                    "min": "959972",
                    "max": "994993",
                    "gLo": "1017101",
                    "gHi": "1112801",
                    "nLo": "912507",
                    "gSpan": "95700",
                    "nSpan": "82486"
                  },
                  {
                    "min": "994994",
                    "max": "1141557",
                    "gLo": "1112802",
                    "gHi": "1293582",
                    "nLo": "994994",
                    "gSpan": "180780",
                    "nSpan": "146563"
                  },
                  {
                    "min": "1141558",
                    "max": "1343548",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1141558",
                    "gSpan": "255188",
                    "nSpan": "201990"
                  },
                  {
                    "min": "1343549",
                    "max": "2535932",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1343549",
                    "gSpan": "1574877",
                    "nSpan": "1192383"
                  },
                  {
                    "min": "2535933",
                    "max": "3859629",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2535933",
                    "gSpan": "1799650",
                    "nSpan": "1323696"
                  },
                  {
                    "min": "3859630",
                    "max": "6025164",
                    "gLo": "4923301",
                    "gHi": "8151927",
                    "nLo": "3859631",
                    "gSpan": "3228626",
                    "nSpan": "2165533"
                  },
                  {
                    "min": "6025165",
                    "max": "6898388",
                    "gLo": "8151928",
                    "gHi": "9399390",
                    "nLo": "6025165",
                    "gSpan": "1247462",
                    "nSpan": "873223"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "74604",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "74603"
                  },
                  {
                    "min": "74605",
                    "max": "633205",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "74605",
                    "gSpan": "558600",
                    "nSpan": "558600"
                  },
                  {
                    "min": "633206",
                    "max": "727714",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "633206",
                    "gSpan": "94508",
                    "nSpan": "94508"
                  },
                  {
                    "min": "727715",
                    "max": "834527",
                    "gLo": "727715",
                    "gHi": "847567",
                    "nLo": "727714",
                    "gSpan": "119852",
                    "nSpan": "106813"
                  },
                  {
                    "min": "834528",
                    "max": "926491",
                    "gLo": "847568",
                    "gHi": "978256",
                    "nLo": "813293",
                    "gSpan": "130688",
                    "nSpan": "113198"
                  },
                  {
                    "min": "926492",
                    "max": "959971",
                    "gLo": "978257",
                    "gHi": "1017100",
                    "nLo": "926489",
                    "gSpan": "38843",
                    "nSpan": "33482"
                  },
                  {
                    "min": "959972",
                    "max": "994993",
                    "gLo": "1017101",
                    "gHi": "1112801",
                    "nLo": "912507",
                    "gSpan": "95700",
                    "nSpan": "82486"
                  },
                  {
                    "min": "994994",
                    "max": "1141557",
                    "gLo": "1112802",
                    "gHi": "1293582",
                    "nLo": "994994",
                    "gSpan": "180780",
                    "nSpan": "146563"
                  },
                  {
                    "min": "1141558",
                    "max": "1343548",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1141558",
                    "gSpan": "255188",
                    "nSpan": "201990"
                  },
                  {
                    "min": "1343549",
                    "max": "2535932",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1343549",
                    "gSpan": "1574877",
                    "nSpan": "1192383"
                  },
                  {
                    "min": "2535933",
                    "max": "3859629",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2535933",
                    "gSpan": "1799650",
                    "nSpan": "1323696"
                  },
                  {
                    "min": "3859630",
                    "max": "6025164",
                    "gLo": "4923301",
                    "gHi": "8151927",
                    "nLo": "3859631",
                    "gSpan": "3228626",
                    "nSpan": "2165533"
                  },
                  {
                    "min": "6025165",
                    "max": "6898388",
                    "gLo": "8151928",
                    "gHi": "9399390",
                    "nLo": "6025165",
                    "gSpan": "1247462",
                    "nSpan": "873223"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              }
            },
            "zlfn": {
              "10000": {
                "0": [
                  {
                    "min": "1",
                    "max": "72832",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "72831"
                  },
                  {
                    "min": "72833",
                    "max": "618165",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "72833",
                    "gSpan": "558600",
                    "nSpan": "545332"
                  },
                  {
                    "min": "618166",
                    "max": "710431",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "618166",
                    "gSpan": "94508",
                    "nSpan": "92265"
                  },
                  {
                    "min": "710432",
                    "max": "961458",
                    "gLo": "727715",
                    "gHi": "1017100",
                    "nLo": "710431",
                    "gSpan": "289385",
                    "nSpan": "251027"
                  },
                  {
                    "min": "961459",
                    "max": "996685",
                    "gLo": "1031852",
                    "gHi": "1112801",
                    "nLo": "926788",
                    "gSpan": "80949",
                    "nSpan": "69897"
                  },
                  {
                    "min": "996686",
                    "max": "1129609",
                    "gLo": "1112802",
                    "gHi": "1276450",
                    "nLo": "996686",
                    "gSpan": "163648",
                    "nSpan": "132923"
                  },
                  {
                    "min": "1129610",
                    "max": "1143524",
                    "gLo": "1276451",
                    "gHi": "1293582",
                    "nLo": "1129609",
                    "gSpan": "17131",
                    "nSpan": "13915"
                  },
                  {
                    "min": "1143525",
                    "max": "1345901",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1143525",
                    "gSpan": "255188",
                    "nSpan": "202376"
                  },
                  {
                    "min": "1345902",
                    "max": "2540683",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1345902",
                    "gSpan": "1574877",
                    "nSpan": "1194781"
                  },
                  {
                    "min": "2540684",
                    "max": "3867116",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2540684",
                    "gSpan": "1799650",
                    "nSpan": "1326432"
                  },
                  {
                    "min": "3867117",
                    "max": "6337874",
                    "gLo": "4923301",
                    "gHi": "8598655",
                    "nLo": "3867118",
                    "gSpan": "3675354",
                    "nSpan": "2470756"
                  },
                  {
                    "min": "6337875",
                    "max": "6898388",
                    "gLo": "8598656",
                    "gHi": "9399390",
                    "nLo": "6337874",
                    "gSpan": "800734",
                    "nSpan": "560514"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "74604",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "74603"
                  },
                  {
                    "min": "74605",
                    "max": "633205",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "74605",
                    "gSpan": "558600",
                    "nSpan": "558600"
                  },
                  {
                    "min": "633206",
                    "max": "727714",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "633206",
                    "gSpan": "94508",
                    "nSpan": "94508"
                  },
                  {
                    "min": "727715",
                    "max": "985614",
                    "gLo": "727715",
                    "gHi": "1017100",
                    "nLo": "727714",
                    "gSpan": "289385",
                    "nSpan": "257900"
                  },
                  {
                    "min": "985615",
                    "max": "1023438",
                    "gLo": "1031852",
                    "gHi": "1112801",
                    "nLo": "951296",
                    "gSpan": "80949",
                    "nSpan": "72142"
                  },
                  {
                    "min": "1023439",
                    "max": "1160903",
                    "gLo": "1112802",
                    "gHi": "1276450",
                    "nLo": "1023439",
                    "gSpan": "163648",
                    "nSpan": "137464"
                  },
                  {
                    "min": "1160904",
                    "max": "1345901",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1143525",
                    "gSpan": "255188",
                    "nSpan": "202376"
                  },
                  {
                    "min": "1345902",
                    "max": "2540683",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1345902",
                    "gSpan": "1574877",
                    "nSpan": "1194781"
                  },
                  {
                    "min": "2540684",
                    "max": "3867116",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2540684",
                    "gSpan": "1799650",
                    "nSpan": "1326432"
                  },
                  {
                    "min": "3867117",
                    "max": "6337874",
                    "gLo": "4923301",
                    "gHi": "8598655",
                    "nLo": "3867118",
                    "gSpan": "3675354",
                    "nSpan": "2470756"
                  },
                  {
                    "min": "6337875",
                    "max": "6898388",
                    "gLo": "8598656",
                    "gHi": "9399390",
                    "nLo": "6337874",
                    "gSpan": "800734",
                    "nSpan": "560514"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10493": {
                "0": [
                  {
                    "min": "1",
                    "max": "72744",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "72743"
                  },
                  {
                    "min": "72745",
                    "max": "617424",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "72745",
                    "gSpan": "558600",
                    "nSpan": "544679"
                  },
                  {
                    "min": "617425",
                    "max": "709580",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "617425",
                    "gSpan": "94508",
                    "nSpan": "92155"
                  },
                  {
                    "min": "709581",
                    "max": "931042",
                    "gLo": "727715",
                    "gHi": "983363",
                    "nLo": "709580",
                    "gSpan": "255648",
                    "nSpan": "221462"
                  },
                  {
                    "min": "931043",
                    "max": "960126",
                    "gLo": "983364",
                    "gHi": "1017100",
                    "nLo": "931041",
                    "gSpan": "33736",
                    "nSpan": "29085"
                  },
                  {
                    "min": "960127",
                    "max": "995163",
                    "gLo": "1017101",
                    "gHi": "1112801",
                    "nLo": "912662",
                    "gSpan": "95700",
                    "nSpan": "82501"
                  },
                  {
                    "min": "995164",
                    "max": "1127863",
                    "gLo": "1112802",
                    "gHi": "1276450",
                    "nLo": "995164",
                    "gSpan": "163648",
                    "nSpan": "132699"
                  },
                  {
                    "min": "1127864",
                    "max": "1141755",
                    "gLo": "1276451",
                    "gHi": "1293582",
                    "nLo": "1127864",
                    "gSpan": "17131",
                    "nSpan": "13891"
                  },
                  {
                    "min": "1141756",
                    "max": "1343783",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1141756",
                    "gSpan": "255188",
                    "nSpan": "202027"
                  },
                  {
                    "min": "1343784",
                    "max": "2536410",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1343784",
                    "gSpan": "1574877",
                    "nSpan": "1192626"
                  },
                  {
                    "min": "2536411",
                    "max": "3860379",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2536411",
                    "gSpan": "1799650",
                    "nSpan": "1323968"
                  },
                  {
                    "min": "3860380",
                    "max": "6055084",
                    "gLo": "4923301",
                    "gHi": "8194669",
                    "nLo": "3860381",
                    "gSpan": "3271368",
                    "nSpan": "2194703"
                  },
                  {
                    "min": "6055085",
                    "max": "6898388",
                    "gLo": "8194670",
                    "gHi": "9399390",
                    "nLo": "6055084",
                    "gSpan": "1204720",
                    "nSpan": "843304"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "74604",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "74603"
                  },
                  {
                    "min": "74605",
                    "max": "633205",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "74605",
                    "gSpan": "558600",
                    "nSpan": "558600"
                  },
                  {
                    "min": "633206",
                    "max": "727714",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "633206",
                    "gSpan": "94508",
                    "nSpan": "94508"
                  },
                  {
                    "min": "727715",
                    "max": "955548",
                    "gLo": "727715",
                    "gHi": "983363",
                    "nLo": "727714",
                    "gSpan": "255648",
                    "nSpan": "227834"
                  },
                  {
                    "min": "955549",
                    "max": "985614",
                    "gLo": "983364",
                    "gHi": "1017100",
                    "nLo": "955549",
                    "gSpan": "33736",
                    "nSpan": "30065"
                  },
                  {
                    "min": "985615",
                    "max": "1023438",
                    "gLo": "1017101",
                    "gHi": "1112801",
                    "nLo": "938150",
                    "gSpan": "95700",
                    "nSpan": "85288"
                  },
                  {
                    "min": "1023439",
                    "max": "1160903",
                    "gLo": "1112802",
                    "gHi": "1276450",
                    "nLo": "1023439",
                    "gSpan": "163648",
                    "nSpan": "137464"
                  },
                  {
                    "min": "1160904",
                    "max": "1343783",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1141756",
                    "gSpan": "255188",
                    "nSpan": "202027"
                  },
                  {
                    "min": "1343784",
                    "max": "2536410",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1343784",
                    "gSpan": "1574877",
                    "nSpan": "1192626"
                  },
                  {
                    "min": "2536411",
                    "max": "3860379",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2536411",
                    "gSpan": "1799650",
                    "nSpan": "1323968"
                  },
                  {
                    "min": "3860380",
                    "max": "6055084",
                    "gLo": "4923301",
                    "gHi": "8194669",
                    "nLo": "3860381",
                    "gSpan": "3271368",
                    "nSpan": "2194703"
                  },
                  {
                    "min": "6055085",
                    "max": "6898388",
                    "gLo": "8194670",
                    "gHi": "9399390",
                    "nLo": "6055084",
                    "gSpan": "1204720",
                    "nSpan": "843304"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10507": {
                "0": [
                  {
                    "min": "1",
                    "max": "72742",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "72741"
                  },
                  {
                    "min": "72743",
                    "max": "617404",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "72743",
                    "gSpan": "558600",
                    "nSpan": "544661"
                  },
                  {
                    "min": "617405",
                    "max": "709554",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "617405",
                    "gSpan": "94508",
                    "nSpan": "92149"
                  },
                  {
                    "min": "709555",
                    "max": "929877",
                    "gLo": "727715",
                    "gHi": "982056",
                    "nLo": "709554",
                    "gSpan": "254341",
                    "nSpan": "220323"
                  },
                  {
                    "min": "929878",
                    "max": "960087",
                    "gLo": "982057",
                    "gHi": "1017100",
                    "nLo": "929876",
                    "gSpan": "35043",
                    "nSpan": "30211"
                  },
                  {
                    "min": "960088",
                    "max": "995118",
                    "gLo": "1017101",
                    "gHi": "1112801",
                    "nLo": "912623",
                    "gSpan": "95700",
                    "nSpan": "82495"
                  },
                  {
                    "min": "995119",
                    "max": "1127814",
                    "gLo": "1112802",
                    "gHi": "1276450",
                    "nLo": "995119",
                    "gSpan": "163648",
                    "nSpan": "132695"
                  },
                  {
                    "min": "1127815",
                    "max": "1141705",
                    "gLo": "1276451",
                    "gHi": "1293582",
                    "nLo": "1127815",
                    "gSpan": "17131",
                    "nSpan": "13890"
                  },
                  {
                    "min": "1141706",
                    "max": "1343723",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1141706",
                    "gSpan": "255188",
                    "nSpan": "202017"
                  },
                  {
                    "min": "1343724",
                    "max": "2536287",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1343724",
                    "gSpan": "1574877",
                    "nSpan": "1192563"
                  },
                  {
                    "min": "2536288",
                    "max": "3860190",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2536288",
                    "gSpan": "1799650",
                    "nSpan": "1323902"
                  },
                  {
                    "min": "3860191",
                    "max": "6047425",
                    "gLo": "4923301",
                    "gHi": "8183725",
                    "nLo": "3860192",
                    "gSpan": "3260424",
                    "nSpan": "2187233"
                  },
                  {
                    "min": "6047426",
                    "max": "6898388",
                    "gLo": "8183726",
                    "gHi": "9399390",
                    "nLo": "6047423",
                    "gSpan": "1215664",
                    "nSpan": "850965"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "74604",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "74603"
                  },
                  {
                    "min": "74605",
                    "max": "633205",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "74605",
                    "gSpan": "558600",
                    "nSpan": "558600"
                  },
                  {
                    "min": "633206",
                    "max": "727714",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "633206",
                    "gSpan": "94508",
                    "nSpan": "94508"
                  },
                  {
                    "min": "727715",
                    "max": "954383",
                    "gLo": "727715",
                    "gHi": "982056",
                    "nLo": "727714",
                    "gSpan": "254341",
                    "nSpan": "226669"
                  },
                  {
                    "min": "954384",
                    "max": "985614",
                    "gLo": "982057",
                    "gHi": "1017100",
                    "nLo": "954384",
                    "gSpan": "35043",
                    "nSpan": "31230"
                  },
                  {
                    "min": "985615",
                    "max": "1023438",
                    "gLo": "1017101",
                    "gHi": "1112801",
                    "nLo": "938150",
                    "gSpan": "95700",
                    "nSpan": "85288"
                  },
                  {
                    "min": "1023439",
                    "max": "1160903",
                    "gLo": "1112802",
                    "gHi": "1276450",
                    "nLo": "1023439",
                    "gSpan": "163648",
                    "nSpan": "137464"
                  },
                  {
                    "min": "1160904",
                    "max": "1343723",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1141706",
                    "gSpan": "255188",
                    "nSpan": "202017"
                  },
                  {
                    "min": "1343724",
                    "max": "2536287",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1343724",
                    "gSpan": "1574877",
                    "nSpan": "1192563"
                  },
                  {
                    "min": "2536288",
                    "max": "3860190",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2536288",
                    "gSpan": "1799650",
                    "nSpan": "1323902"
                  },
                  {
                    "min": "3860191",
                    "max": "6047425",
                    "gLo": "4923301",
                    "gHi": "8183725",
                    "nLo": "3860192",
                    "gSpan": "3260424",
                    "nSpan": "2187233"
                  },
                  {
                    "min": "6047426",
                    "max": "6898388",
                    "gLo": "8183726",
                    "gHi": "9399390",
                    "nLo": "6047423",
                    "gSpan": "1215664",
                    "nSpan": "850965"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10521": {
                "0": [
                  {
                    "min": "1",
                    "max": "72740",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "72739"
                  },
                  {
                    "min": "72741",
                    "max": "617383",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "72741",
                    "gSpan": "558600",
                    "nSpan": "544642"
                  },
                  {
                    "min": "617384",
                    "max": "709531",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "617384",
                    "gSpan": "94508",
                    "nSpan": "92147"
                  },
                  {
                    "min": "709532",
                    "max": "928712",
                    "gLo": "727715",
                    "gHi": "980749",
                    "nLo": "709531",
                    "gSpan": "253034",
                    "nSpan": "219181"
                  },
                  {
                    "min": "928713",
                    "max": "960047",
                    "gLo": "980750",
                    "gHi": "1017100",
                    "nLo": "928711",
                    "gSpan": "36350",
                    "nSpan": "31336"
                  },
                  {
                    "min": "960048",
                    "max": "995077",
                    "gLo": "1017101",
                    "gHi": "1112801",
                    "nLo": "912583",
                    "gSpan": "95700",
                    "nSpan": "82494"
                  },
                  {
                    "min": "995078",
                    "max": "1127765",
                    "gLo": "1112802",
                    "gHi": "1276450",
                    "nLo": "995078",
                    "gSpan": "163648",
                    "nSpan": "132687"
                  },
                  {
                    "min": "1127766",
                    "max": "1141654",
                    "gLo": "1276451",
                    "gHi": "1293582",
                    "nLo": "1127763",
                    "gSpan": "17131",
                    "nSpan": "13891"
                  },
                  {
                    "min": "1141655",
                    "max": "1343664",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1141655",
                    "gSpan": "255188",
                    "nSpan": "202009"
                  },
                  {
                    "min": "1343665",
                    "max": "2536167",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1343664",
                    "gSpan": "1574877",
                    "nSpan": "1192503"
                  },
                  {
                    "min": "2536168",
                    "max": "3859997",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2536168",
                    "gSpan": "1799650",
                    "nSpan": "1323829"
                  },
                  {
                    "min": "3859998",
                    "max": "6039805",
                    "gLo": "4923301",
                    "gHi": "8172842",
                    "nLo": "3859999",
                    "gSpan": "3249541",
                    "nSpan": "2179806"
                  },
                  {
                    "min": "6039806",
                    "max": "6898388",
                    "gLo": "8172843",
                    "gHi": "9399390",
                    "nLo": "6039805",
                    "gSpan": "1226547",
                    "nSpan": "858583"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "74604",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "74603"
                  },
                  {
                    "min": "74605",
                    "max": "633205",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "74605",
                    "gSpan": "558600",
                    "nSpan": "558600"
                  },
                  {
                    "min": "633206",
                    "max": "727714",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "633206",
                    "gSpan": "94508",
                    "nSpan": "94508"
                  },
                  {
                    "min": "727715",
                    "max": "953218",
                    "gLo": "727715",
                    "gHi": "980749",
                    "nLo": "727714",
                    "gSpan": "253034",
                    "nSpan": "225504"
                  },
                  {
                    "min": "953219",
                    "max": "985614",
                    "gLo": "980750",
                    "gHi": "1017100",
                    "nLo": "953219",
                    "gSpan": "36350",
                    "nSpan": "32395"
                  },
                  {
                    "min": "985615",
                    "max": "1023438",
                    "gLo": "1017101",
                    "gHi": "1112801",
                    "nLo": "938150",
                    "gSpan": "95700",
                    "nSpan": "85288"
                  },
                  {
                    "min": "1023439",
                    "max": "1160903",
                    "gLo": "1112802",
                    "gHi": "1276450",
                    "nLo": "1023439",
                    "gSpan": "163648",
                    "nSpan": "137464"
                  },
                  {
                    "min": "1160904",
                    "max": "1343664",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1141655",
                    "gSpan": "255188",
                    "nSpan": "202009"
                  },
                  {
                    "min": "1343665",
                    "max": "2536167",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1343664",
                    "gSpan": "1574877",
                    "nSpan": "1192503"
                  },
                  {
                    "min": "2536168",
                    "max": "3859997",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2536168",
                    "gSpan": "1799650",
                    "nSpan": "1323829"
                  },
                  {
                    "min": "3859998",
                    "max": "6039805",
                    "gLo": "4923301",
                    "gHi": "8172842",
                    "nLo": "3859999",
                    "gSpan": "3249541",
                    "nSpan": "2179806"
                  },
                  {
                    "min": "6039806",
                    "max": "6898388",
                    "gLo": "8172843",
                    "gHi": "9399390",
                    "nLo": "6039805",
                    "gSpan": "1226547",
                    "nSpan": "858583"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10548": {
                "0": [
                  {
                    "min": "1",
                    "max": "72735",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "72734"
                  },
                  {
                    "min": "72736",
                    "max": "617342",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "72736",
                    "gSpan": "558600",
                    "nSpan": "544606"
                  },
                  {
                    "min": "617343",
                    "max": "709482",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "617343",
                    "gSpan": "94508",
                    "nSpan": "92139"
                  },
                  {
                    "min": "709483",
                    "max": "926491",
                    "gLo": "727715",
                    "gHi": "978256",
                    "nLo": "709482",
                    "gSpan": "250541",
                    "nSpan": "217009"
                  },
                  {
                    "min": "926492",
                    "max": "959971",
                    "gLo": "978257",
                    "gHi": "1017100",
                    "nLo": "926489",
                    "gSpan": "38843",
                    "nSpan": "33482"
                  },
                  {
                    "min": "959972",
                    "max": "994993",
                    "gLo": "1017101",
                    "gHi": "1112801",
                    "nLo": "912507",
                    "gSpan": "95700",
                    "nSpan": "82486"
                  },
                  {
                    "min": "994994",
                    "max": "1127668",
                    "gLo": "1112802",
                    "gHi": "1276450",
                    "nLo": "994994",
                    "gSpan": "163648",
                    "nSpan": "132674"
                  },
                  {
                    "min": "1127669",
                    "max": "1141557",
                    "gLo": "1276451",
                    "gHi": "1293582",
                    "nLo": "1127669",
                    "gSpan": "17131",
                    "nSpan": "13888"
                  },
                  {
                    "min": "1141558",
                    "max": "1343548",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1141558",
                    "gSpan": "255188",
                    "nSpan": "201990"
                  },
                  {
                    "min": "1343549",
                    "max": "2535932",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1343549",
                    "gSpan": "1574877",
                    "nSpan": "1192383"
                  },
                  {
                    "min": "2535933",
                    "max": "3859629",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2535933",
                    "gSpan": "1799650",
                    "nSpan": "1323696"
                  },
                  {
                    "min": "3859630",
                    "max": "6025164",
                    "gLo": "4923301",
                    "gHi": "8151927",
                    "nLo": "3859631",
                    "gSpan": "3228626",
                    "nSpan": "2165533"
                  },
                  {
                    "min": "6025165",
                    "max": "6898388",
                    "gLo": "8151928",
                    "gHi": "9399390",
                    "nLo": "6025165",
                    "gSpan": "1247462",
                    "nSpan": "873223"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "74604",
                    "gLo": "1",
                    "gHi": "74604",
                    "nLo": "1",
                    "gSpan": "74603",
                    "nSpan": "74603"
                  },
                  {
                    "min": "74605",
                    "max": "633205",
                    "gLo": "74605",
                    "gHi": "633205",
                    "nLo": "74605",
                    "gSpan": "558600",
                    "nSpan": "558600"
                  },
                  {
                    "min": "633206",
                    "max": "727714",
                    "gLo": "633206",
                    "gHi": "727714",
                    "nLo": "633206",
                    "gSpan": "94508",
                    "nSpan": "94508"
                  },
                  {
                    "min": "727715",
                    "max": "950997",
                    "gLo": "727715",
                    "gHi": "978256",
                    "nLo": "727714",
                    "gSpan": "250541",
                    "nSpan": "223283"
                  },
                  {
                    "min": "950998",
                    "max": "985614",
                    "gLo": "978257",
                    "gHi": "1017100",
                    "nLo": "950997",
                    "gSpan": "38843",
                    "nSpan": "34617"
                  },
                  {
                    "min": "985615",
                    "max": "1023438",
                    "gLo": "1017101",
                    "gHi": "1112801",
                    "nLo": "938150",
                    "gSpan": "95700",
                    "nSpan": "85288"
                  },
                  {
                    "min": "1023439",
                    "max": "1160903",
                    "gLo": "1112802",
                    "gHi": "1276450",
                    "nLo": "1023439",
                    "gSpan": "163648",
                    "nSpan": "137464"
                  },
                  {
                    "min": "1160904",
                    "max": "1343548",
                    "gLo": "1293583",
                    "gHi": "1548771",
                    "nLo": "1141558",
                    "gSpan": "255188",
                    "nSpan": "201990"
                  },
                  {
                    "min": "1343549",
                    "max": "2535932",
                    "gLo": "1548772",
                    "gHi": "3123649",
                    "nLo": "1343549",
                    "gSpan": "1574877",
                    "nSpan": "1192383"
                  },
                  {
                    "min": "2535933",
                    "max": "3859629",
                    "gLo": "3123650",
                    "gHi": "4923300",
                    "nLo": "2535933",
                    "gSpan": "1799650",
                    "nSpan": "1323696"
                  },
                  {
                    "min": "3859630",
                    "max": "6025164",
                    "gLo": "4923301",
                    "gHi": "8151927",
                    "nLo": "3859631",
                    "gSpan": "3228626",
                    "nSpan": "2165533"
                  },
                  {
                    "min": "6025165",
                    "max": "6898388",
                    "gLo": "8151928",
                    "gHi": "9399390",
                    "nLo": "6025165",
                    "gSpan": "1247462",
                    "nSpan": "873223"
                  },
                  {
                    "min": "6898389",
                    "max": "9028916",
                    "gLo": "9399391",
                    "gHi": "12532520",
                    "nLo": "6898388",
                    "gSpan": "3133129",
                    "nSpan": "2130528"
                  },
                  {
                    "min": "9028917",
                    "max": "25571843",
                    "gLo": "12532521",
                    "gHi": "37597561",
                    "nLo": "9028917",
                    "gSpan": "25065040",
                    "nSpan": "16542926"
                  },
                  {
                    "min": "25571844",
                    "max": "6501133428",
                    "gLo": "37597562",
                    "gHi": "9999999999",
                    "nLo": "25571844",
                    "gSpan": "9962402437",
                    "nSpan": "6475561584"
                  },
                  {
                    "min": "6501133429",
                    "max": "6501133429",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501133429",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              }
            }
          },
          "quincenal": {
            "general": {
              "10000": {
                "0": [
                  {
                    "min": "1",
                    "max": "35937",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "35936"
                  },
                  {
                    "min": "35938",
                    "max": "305016",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "35938",
                    "gSpan": "275625",
                    "nSpan": "269078"
                  },
                  {
                    "min": "305017",
                    "max": "350540",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "305017",
                    "gSpan": "46631",
                    "nSpan": "45523"
                  },
                  {
                    "min": "350541",
                    "max": "401839",
                    "gLo": "359070",
                    "gHi": "418207",
                    "nLo": "350540",
                    "gSpan": "59137",
                    "nSpan": "51299"
                  },
                  {
                    "min": "401840",
                    "max": "474402",
                    "gLo": "418208",
                    "gHi": "501858",
                    "nLo": "401840",
                    "gSpan": "83650",
                    "nSpan": "72562"
                  },
                  {
                    "min": "474403",
                    "max": "491784",
                    "gLo": "509138",
                    "gHi": "549079",
                    "nLo": "457298",
                    "gSpan": "39941",
                    "nSpan": "34486"
                  },
                  {
                    "min": "491785",
                    "max": "564238",
                    "gLo": "549080",
                    "gHi": "638281",
                    "nLo": "491785",
                    "gSpan": "89201",
                    "nSpan": "72453"
                  },
                  {
                    "min": "564239",
                    "max": "664097",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "564239",
                    "gSpan": "125914",
                    "nSpan": "99858"
                  },
                  {
                    "min": "664098",
                    "max": "1253626",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "664098",
                    "gSpan": "777077",
                    "nSpan": "589528"
                  },
                  {
                    "min": "1253627",
                    "max": "1908116",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1253627",
                    "gSpan": "887985",
                    "nSpan": "654489"
                  },
                  {
                    "min": "1908117",
                    "max": "3127241",
                    "gLo": "2429261",
                    "gHi": "4242757",
                    "nLo": "1908117",
                    "gSpan": "1813496",
                    "nSpan": "1219124"
                  },
                  {
                    "min": "3127242",
                    "max": "3403811",
                    "gLo": "4242758",
                    "gHi": "4637857",
                    "nLo": "3127242",
                    "gSpan": "395099",
                    "nSpan": "276569"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "36811",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "36810"
                  },
                  {
                    "min": "36812",
                    "max": "312437",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "36812",
                    "gSpan": "275625",
                    "nSpan": "275625"
                  },
                  {
                    "min": "312438",
                    "max": "359069",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "312438",
                    "gSpan": "46631",
                    "nSpan": "46631"
                  },
                  {
                    "min": "359070",
                    "max": "411772",
                    "gLo": "359070",
                    "gHi": "418207",
                    "nLo": "359069",
                    "gSpan": "59137",
                    "nSpan": "52703"
                  },
                  {
                    "min": "411773",
                    "max": "474402",
                    "gLo": "418208",
                    "gHi": "501858",
                    "nLo": "401840",
                    "gSpan": "83650",
                    "nSpan": "72562"
                  },
                  {
                    "min": "474403",
                    "max": "491784",
                    "gLo": "509138",
                    "gHi": "549079",
                    "nLo": "457298",
                    "gSpan": "39941",
                    "nSpan": "34486"
                  },
                  {
                    "min": "491785",
                    "max": "564238",
                    "gLo": "549080",
                    "gHi": "638281",
                    "nLo": "491785",
                    "gSpan": "89201",
                    "nSpan": "72453"
                  },
                  {
                    "min": "564239",
                    "max": "664097",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "564239",
                    "gSpan": "125914",
                    "nSpan": "99858"
                  },
                  {
                    "min": "664098",
                    "max": "1253626",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "664098",
                    "gSpan": "777077",
                    "nSpan": "589528"
                  },
                  {
                    "min": "1253627",
                    "max": "1908116",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1253627",
                    "gSpan": "887985",
                    "nSpan": "654489"
                  },
                  {
                    "min": "1908117",
                    "max": "3127241",
                    "gLo": "2429261",
                    "gHi": "4242757",
                    "nLo": "1908117",
                    "gSpan": "1813496",
                    "nSpan": "1219124"
                  },
                  {
                    "min": "3127242",
                    "max": "3403811",
                    "gLo": "4242758",
                    "gHi": "4637857",
                    "nLo": "3127242",
                    "gSpan": "395099",
                    "nSpan": "276569"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10493": {
                "0": [
                  {
                    "min": "1",
                    "max": "35893",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "35892"
                  },
                  {
                    "min": "35894",
                    "max": "304651",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "35894",
                    "gSpan": "275625",
                    "nSpan": "268757"
                  },
                  {
                    "min": "304652",
                    "max": "350120",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "304652",
                    "gSpan": "46631",
                    "nSpan": "45468"
                  },
                  {
                    "min": "350121",
                    "max": "401349",
                    "gLo": "359070",
                    "gHi": "418207",
                    "nLo": "350120",
                    "gSpan": "59137",
                    "nSpan": "51229"
                  },
                  {
                    "min": "401350",
                    "max": "459395",
                    "gLo": "418208",
                    "gHi": "485212",
                    "nLo": "401350",
                    "gSpan": "67004",
                    "nSpan": "58045"
                  },
                  {
                    "min": "459396",
                    "max": "473746",
                    "gLo": "485213",
                    "gHi": "501858",
                    "nLo": "459396",
                    "gSpan": "16645",
                    "nSpan": "14350"
                  },
                  {
                    "min": "473747",
                    "max": "491033",
                    "gLo": "501859",
                    "gHi": "549079",
                    "nLo": "450327",
                    "gSpan": "47220",
                    "nSpan": "40706"
                  },
                  {
                    "min": "491034",
                    "max": "563366",
                    "gLo": "549080",
                    "gHi": "638281",
                    "nLo": "491034",
                    "gSpan": "89201",
                    "nSpan": "72332"
                  },
                  {
                    "min": "563367",
                    "max": "663050",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "563367",
                    "gSpan": "125914",
                    "nSpan": "99683"
                  },
                  {
                    "min": "663051",
                    "max": "1251517",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "663051",
                    "gSpan": "777077",
                    "nSpan": "588466"
                  },
                  {
                    "min": "1251518",
                    "max": "1904792",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1251518",
                    "gSpan": "887985",
                    "nSpan": "653274"
                  },
                  {
                    "min": "1904793",
                    "max": "2987707",
                    "gLo": "2429261",
                    "gHi": "4043422",
                    "nLo": "1904793",
                    "gSpan": "1614161",
                    "nSpan": "1082914"
                  },
                  {
                    "min": "2987708",
                    "max": "3403811",
                    "gLo": "4043423",
                    "gHi": "4637857",
                    "nLo": "2987707",
                    "gSpan": "594434",
                    "nSpan": "416104"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "36811",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "36810"
                  },
                  {
                    "min": "36812",
                    "max": "312437",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "36812",
                    "gSpan": "275625",
                    "nSpan": "275625"
                  },
                  {
                    "min": "312438",
                    "max": "359069",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "312438",
                    "gSpan": "46631",
                    "nSpan": "46631"
                  },
                  {
                    "min": "359070",
                    "max": "411772",
                    "gLo": "359070",
                    "gHi": "418207",
                    "nLo": "359069",
                    "gSpan": "59137",
                    "nSpan": "52703"
                  },
                  {
                    "min": "411773",
                    "max": "459395",
                    "gLo": "418208",
                    "gHi": "485212",
                    "nLo": "401350",
                    "gSpan": "67004",
                    "nSpan": "58045"
                  },
                  {
                    "min": "459396",
                    "max": "473746",
                    "gLo": "485213",
                    "gHi": "501858",
                    "nLo": "459396",
                    "gSpan": "16645",
                    "nSpan": "14350"
                  },
                  {
                    "min": "473747",
                    "max": "491033",
                    "gLo": "501859",
                    "gHi": "549079",
                    "nLo": "450327",
                    "gSpan": "47220",
                    "nSpan": "40706"
                  },
                  {
                    "min": "491034",
                    "max": "563366",
                    "gLo": "549080",
                    "gHi": "638281",
                    "nLo": "491034",
                    "gSpan": "89201",
                    "nSpan": "72332"
                  },
                  {
                    "min": "563367",
                    "max": "663050",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "563367",
                    "gSpan": "125914",
                    "nSpan": "99683"
                  },
                  {
                    "min": "663051",
                    "max": "1251517",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "663051",
                    "gSpan": "777077",
                    "nSpan": "588466"
                  },
                  {
                    "min": "1251518",
                    "max": "1904792",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1251518",
                    "gSpan": "887985",
                    "nSpan": "653274"
                  },
                  {
                    "min": "1904793",
                    "max": "2987707",
                    "gLo": "2429261",
                    "gHi": "4043422",
                    "nLo": "1904793",
                    "gSpan": "1614161",
                    "nSpan": "1082914"
                  },
                  {
                    "min": "2987708",
                    "max": "3403811",
                    "gLo": "4043423",
                    "gHi": "4637857",
                    "nLo": "2987707",
                    "gSpan": "594434",
                    "nSpan": "416104"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10507": {
                "0": [
                  {
                    "min": "1",
                    "max": "35892",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "35891"
                  },
                  {
                    "min": "35893",
                    "max": "304640",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "35893",
                    "gSpan": "275625",
                    "nSpan": "268747"
                  },
                  {
                    "min": "304641",
                    "max": "350109",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "304641",
                    "gSpan": "46631",
                    "nSpan": "45468"
                  },
                  {
                    "min": "350110",
                    "max": "401336",
                    "gLo": "359070",
                    "gHi": "418207",
                    "nLo": "350109",
                    "gSpan": "59137",
                    "nSpan": "51227"
                  },
                  {
                    "min": "401337",
                    "max": "458820",
                    "gLo": "418208",
                    "gHi": "484567",
                    "nLo": "401336",
                    "gSpan": "66359",
                    "nSpan": "57484"
                  },
                  {
                    "min": "458821",
                    "max": "473726",
                    "gLo": "484568",
                    "gHi": "501858",
                    "nLo": "458821",
                    "gSpan": "17290",
                    "nSpan": "14905"
                  },
                  {
                    "min": "473727",
                    "max": "491013",
                    "gLo": "501859",
                    "gHi": "549079",
                    "nLo": "450307",
                    "gSpan": "47220",
                    "nSpan": "40706"
                  },
                  {
                    "min": "491014",
                    "max": "563341",
                    "gLo": "549080",
                    "gHi": "638281",
                    "nLo": "491014",
                    "gSpan": "89201",
                    "nSpan": "72327"
                  },
                  {
                    "min": "563342",
                    "max": "663022",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "563342",
                    "gSpan": "125914",
                    "nSpan": "99680"
                  },
                  {
                    "min": "663023",
                    "max": "1251457",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "663023",
                    "gSpan": "777077",
                    "nSpan": "588434"
                  },
                  {
                    "min": "1251458",
                    "max": "1904698",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1251458",
                    "gSpan": "887985",
                    "nSpan": "653240"
                  },
                  {
                    "min": "1904699",
                    "max": "2983927",
                    "gLo": "2429261",
                    "gHi": "4038022",
                    "nLo": "1904699",
                    "gSpan": "1608761",
                    "nSpan": "1079228"
                  },
                  {
                    "min": "2983928",
                    "max": "3403811",
                    "gLo": "4038023",
                    "gHi": "4637857",
                    "nLo": "2983927",
                    "gSpan": "599834",
                    "nSpan": "419884"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "36811",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "36810"
                  },
                  {
                    "min": "36812",
                    "max": "312437",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "36812",
                    "gSpan": "275625",
                    "nSpan": "275625"
                  },
                  {
                    "min": "312438",
                    "max": "359069",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "312438",
                    "gSpan": "46631",
                    "nSpan": "46631"
                  },
                  {
                    "min": "359070",
                    "max": "411772",
                    "gLo": "359070",
                    "gHi": "418207",
                    "nLo": "359069",
                    "gSpan": "59137",
                    "nSpan": "52703"
                  },
                  {
                    "min": "411773",
                    "max": "458820",
                    "gLo": "418208",
                    "gHi": "484567",
                    "nLo": "401336",
                    "gSpan": "66359",
                    "nSpan": "57484"
                  },
                  {
                    "min": "458821",
                    "max": "473726",
                    "gLo": "484568",
                    "gHi": "501858",
                    "nLo": "458821",
                    "gSpan": "17290",
                    "nSpan": "14905"
                  },
                  {
                    "min": "473727",
                    "max": "491013",
                    "gLo": "501859",
                    "gHi": "549079",
                    "nLo": "450307",
                    "gSpan": "47220",
                    "nSpan": "40706"
                  },
                  {
                    "min": "491014",
                    "max": "563341",
                    "gLo": "549080",
                    "gHi": "638281",
                    "nLo": "491014",
                    "gSpan": "89201",
                    "nSpan": "72327"
                  },
                  {
                    "min": "563342",
                    "max": "663022",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "563342",
                    "gSpan": "125914",
                    "nSpan": "99680"
                  },
                  {
                    "min": "663023",
                    "max": "1251457",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "663023",
                    "gSpan": "777077",
                    "nSpan": "588434"
                  },
                  {
                    "min": "1251458",
                    "max": "1904698",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1251458",
                    "gSpan": "887985",
                    "nSpan": "653240"
                  },
                  {
                    "min": "1904699",
                    "max": "2983927",
                    "gLo": "2429261",
                    "gHi": "4038022",
                    "nLo": "1904699",
                    "gSpan": "1608761",
                    "nSpan": "1079228"
                  },
                  {
                    "min": "2983928",
                    "max": "3403811",
                    "gLo": "4038023",
                    "gHi": "4637857",
                    "nLo": "2983927",
                    "gSpan": "599834",
                    "nSpan": "419884"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10521": {
                "0": [
                  {
                    "min": "1",
                    "max": "35891",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "35890"
                  },
                  {
                    "min": "35892",
                    "max": "304630",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "35892",
                    "gSpan": "275625",
                    "nSpan": "268738"
                  },
                  {
                    "min": "304631",
                    "max": "350097",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "304631",
                    "gSpan": "46631",
                    "nSpan": "45466"
                  },
                  {
                    "min": "350098",
                    "max": "401322",
                    "gLo": "359070",
                    "gHi": "418207",
                    "nLo": "350097",
                    "gSpan": "59137",
                    "nSpan": "51225"
                  },
                  {
                    "min": "401323",
                    "max": "458246",
                    "gLo": "418208",
                    "gHi": "483922",
                    "nLo": "401323",
                    "gSpan": "65714",
                    "nSpan": "56923"
                  },
                  {
                    "min": "458247",
                    "max": "473707",
                    "gLo": "483923",
                    "gHi": "501858",
                    "nLo": "458246",
                    "gSpan": "17935",
                    "nSpan": "15461"
                  },
                  {
                    "min": "473708",
                    "max": "490991",
                    "gLo": "501859",
                    "gHi": "549079",
                    "nLo": "450288",
                    "gSpan": "47220",
                    "nSpan": "40703"
                  },
                  {
                    "min": "490992",
                    "max": "563316",
                    "gLo": "549080",
                    "gHi": "638281",
                    "nLo": "490992",
                    "gSpan": "89201",
                    "nSpan": "72324"
                  },
                  {
                    "min": "563317",
                    "max": "662992",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "563317",
                    "gSpan": "125914",
                    "nSpan": "99675"
                  },
                  {
                    "min": "662993",
                    "max": "1251397",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "662993",
                    "gSpan": "777077",
                    "nSpan": "588404"
                  },
                  {
                    "min": "1251398",
                    "max": "1904604",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1251398",
                    "gSpan": "887985",
                    "nSpan": "653206"
                  },
                  {
                    "min": "1904605",
                    "max": "2980168",
                    "gLo": "2429261",
                    "gHi": "4032652",
                    "nLo": "1904605",
                    "gSpan": "1603391",
                    "nSpan": "1075563"
                  },
                  {
                    "min": "2980169",
                    "max": "3403811",
                    "gLo": "4032653",
                    "gHi": "4637857",
                    "nLo": "2980168",
                    "gSpan": "605204",
                    "nSpan": "423643"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "36811",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "36810"
                  },
                  {
                    "min": "36812",
                    "max": "312437",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "36812",
                    "gSpan": "275625",
                    "nSpan": "275625"
                  },
                  {
                    "min": "312438",
                    "max": "359069",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "312438",
                    "gSpan": "46631",
                    "nSpan": "46631"
                  },
                  {
                    "min": "359070",
                    "max": "411772",
                    "gLo": "359070",
                    "gHi": "418207",
                    "nLo": "359069",
                    "gSpan": "59137",
                    "nSpan": "52703"
                  },
                  {
                    "min": "411773",
                    "max": "458246",
                    "gLo": "418208",
                    "gHi": "483922",
                    "nLo": "401323",
                    "gSpan": "65714",
                    "nSpan": "56923"
                  },
                  {
                    "min": "458247",
                    "max": "473707",
                    "gLo": "483923",
                    "gHi": "501858",
                    "nLo": "458246",
                    "gSpan": "17935",
                    "nSpan": "15461"
                  },
                  {
                    "min": "473708",
                    "max": "490991",
                    "gLo": "501859",
                    "gHi": "549079",
                    "nLo": "450288",
                    "gSpan": "47220",
                    "nSpan": "40703"
                  },
                  {
                    "min": "490992",
                    "max": "563316",
                    "gLo": "549080",
                    "gHi": "638281",
                    "nLo": "490992",
                    "gSpan": "89201",
                    "nSpan": "72324"
                  },
                  {
                    "min": "563317",
                    "max": "662992",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "563317",
                    "gSpan": "125914",
                    "nSpan": "99675"
                  },
                  {
                    "min": "662993",
                    "max": "1251397",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "662993",
                    "gSpan": "777077",
                    "nSpan": "588404"
                  },
                  {
                    "min": "1251398",
                    "max": "1904604",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1251398",
                    "gSpan": "887985",
                    "nSpan": "653206"
                  },
                  {
                    "min": "1904605",
                    "max": "2980168",
                    "gLo": "2429261",
                    "gHi": "4032652",
                    "nLo": "1904605",
                    "gSpan": "1603391",
                    "nSpan": "1075563"
                  },
                  {
                    "min": "2980169",
                    "max": "3403811",
                    "gLo": "4032653",
                    "gHi": "4637857",
                    "nLo": "2980168",
                    "gSpan": "605204",
                    "nSpan": "423643"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10548": {
                "0": [
                  {
                    "min": "1",
                    "max": "35888",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "35887"
                  },
                  {
                    "min": "35889",
                    "max": "304610",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "35889",
                    "gSpan": "275625",
                    "nSpan": "268721"
                  },
                  {
                    "min": "304611",
                    "max": "350074",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "304611",
                    "gSpan": "46631",
                    "nSpan": "45463"
                  },
                  {
                    "min": "350075",
                    "max": "401295",
                    "gLo": "359070",
                    "gHi": "418207",
                    "nLo": "350074",
                    "gSpan": "59137",
                    "nSpan": "51221"
                  },
                  {
                    "min": "401296",
                    "max": "457149",
                    "gLo": "418208",
                    "gHi": "482692",
                    "nLo": "401296",
                    "gSpan": "64484",
                    "nSpan": "55853"
                  },
                  {
                    "min": "457150",
                    "max": "473670",
                    "gLo": "482693",
                    "gHi": "501858",
                    "nLo": "457150",
                    "gSpan": "19165",
                    "nSpan": "16520"
                  },
                  {
                    "min": "473671",
                    "max": "490949",
                    "gLo": "501859",
                    "gHi": "549079",
                    "nLo": "450251",
                    "gSpan": "47220",
                    "nSpan": "40698"
                  },
                  {
                    "min": "490950",
                    "max": "563268",
                    "gLo": "549080",
                    "gHi": "638281",
                    "nLo": "490950",
                    "gSpan": "89201",
                    "nSpan": "72318"
                  },
                  {
                    "min": "563269",
                    "max": "662934",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "563269",
                    "gSpan": "125914",
                    "nSpan": "99665"
                  },
                  {
                    "min": "662935",
                    "max": "1251283",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "662935",
                    "gSpan": "777077",
                    "nSpan": "588348"
                  },
                  {
                    "min": "1251284",
                    "max": "1904422",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1251283",
                    "gSpan": "887985",
                    "nSpan": "653139"
                  },
                  {
                    "min": "1904423",
                    "max": "2972944",
                    "gLo": "2429261",
                    "gHi": "4022332",
                    "nLo": "1904423",
                    "gSpan": "1593071",
                    "nSpan": "1068521"
                  },
                  {
                    "min": "2972945",
                    "max": "3403811",
                    "gLo": "4022333",
                    "gHi": "4637857",
                    "nLo": "2972944",
                    "gSpan": "615524",
                    "nSpan": "430867"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "36811",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "36810"
                  },
                  {
                    "min": "36812",
                    "max": "312437",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "36812",
                    "gSpan": "275625",
                    "nSpan": "275625"
                  },
                  {
                    "min": "312438",
                    "max": "359069",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "312438",
                    "gSpan": "46631",
                    "nSpan": "46631"
                  },
                  {
                    "min": "359070",
                    "max": "411772",
                    "gLo": "359070",
                    "gHi": "418207",
                    "nLo": "359069",
                    "gSpan": "59137",
                    "nSpan": "52703"
                  },
                  {
                    "min": "411773",
                    "max": "457149",
                    "gLo": "418208",
                    "gHi": "482692",
                    "nLo": "401296",
                    "gSpan": "64484",
                    "nSpan": "55853"
                  },
                  {
                    "min": "457150",
                    "max": "473670",
                    "gLo": "482693",
                    "gHi": "501858",
                    "nLo": "457150",
                    "gSpan": "19165",
                    "nSpan": "16520"
                  },
                  {
                    "min": "473671",
                    "max": "490949",
                    "gLo": "501859",
                    "gHi": "549079",
                    "nLo": "450251",
                    "gSpan": "47220",
                    "nSpan": "40698"
                  },
                  {
                    "min": "490950",
                    "max": "563268",
                    "gLo": "549080",
                    "gHi": "638281",
                    "nLo": "490950",
                    "gSpan": "89201",
                    "nSpan": "72318"
                  },
                  {
                    "min": "563269",
                    "max": "662934",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "563269",
                    "gSpan": "125914",
                    "nSpan": "99665"
                  },
                  {
                    "min": "662935",
                    "max": "1251283",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "662935",
                    "gSpan": "777077",
                    "nSpan": "588348"
                  },
                  {
                    "min": "1251284",
                    "max": "1904422",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1251283",
                    "gSpan": "887985",
                    "nSpan": "653139"
                  },
                  {
                    "min": "1904423",
                    "max": "2972944",
                    "gLo": "2429261",
                    "gHi": "4022332",
                    "nLo": "1904423",
                    "gSpan": "1593071",
                    "nSpan": "1068521"
                  },
                  {
                    "min": "2972945",
                    "max": "3403811",
                    "gLo": "4022333",
                    "gHi": "4637857",
                    "nLo": "2972944",
                    "gSpan": "615524",
                    "nSpan": "430867"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              }
            },
            "zlfn": {
              "10000": {
                "0": [
                  {
                    "min": "1",
                    "max": "35937",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "35936"
                  },
                  {
                    "min": "35938",
                    "max": "305016",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "35938",
                    "gSpan": "275625",
                    "nSpan": "269078"
                  },
                  {
                    "min": "305017",
                    "max": "350540",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "305017",
                    "gSpan": "46631",
                    "nSpan": "45523"
                  },
                  {
                    "min": "350541",
                    "max": "474402",
                    "gLo": "359070",
                    "gHi": "501858",
                    "nLo": "350540",
                    "gSpan": "142788",
                    "nSpan": "123862"
                  },
                  {
                    "min": "474403",
                    "max": "491784",
                    "gLo": "509138",
                    "gHi": "549079",
                    "nLo": "457298",
                    "gSpan": "39941",
                    "nSpan": "34486"
                  },
                  {
                    "min": "491785",
                    "max": "557372",
                    "gLo": "549080",
                    "gHi": "629827",
                    "nLo": "491785",
                    "gSpan": "80747",
                    "nSpan": "65587"
                  },
                  {
                    "min": "557373",
                    "max": "564238",
                    "gLo": "629828",
                    "gHi": "638281",
                    "nLo": "557372",
                    "gSpan": "8453",
                    "nSpan": "6866"
                  },
                  {
                    "min": "564239",
                    "max": "664097",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "564239",
                    "gSpan": "125914",
                    "nSpan": "99858"
                  },
                  {
                    "min": "664098",
                    "max": "1253626",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "664098",
                    "gSpan": "777077",
                    "nSpan": "589528"
                  },
                  {
                    "min": "1253627",
                    "max": "1908116",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1253627",
                    "gSpan": "887985",
                    "nSpan": "654489"
                  },
                  {
                    "min": "1908117",
                    "max": "3127241",
                    "gLo": "2429261",
                    "gHi": "4242757",
                    "nLo": "1908117",
                    "gSpan": "1813496",
                    "nSpan": "1219124"
                  },
                  {
                    "min": "3127242",
                    "max": "3403811",
                    "gLo": "4242758",
                    "gHi": "4637857",
                    "nLo": "3127242",
                    "gSpan": "395099",
                    "nSpan": "276569"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "36811",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "36810"
                  },
                  {
                    "min": "36812",
                    "max": "312437",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "36812",
                    "gSpan": "275625",
                    "nSpan": "275625"
                  },
                  {
                    "min": "312438",
                    "max": "359069",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "312438",
                    "gSpan": "46631",
                    "nSpan": "46631"
                  },
                  {
                    "min": "359070",
                    "max": "486322",
                    "gLo": "359070",
                    "gHi": "501858",
                    "nLo": "359069",
                    "gSpan": "142788",
                    "nSpan": "127253"
                  },
                  {
                    "min": "486323",
                    "max": "504985",
                    "gLo": "509138",
                    "gHi": "549079",
                    "nLo": "469390",
                    "gSpan": "39941",
                    "nSpan": "35595"
                  },
                  {
                    "min": "504986",
                    "max": "572813",
                    "gLo": "549080",
                    "gHi": "629827",
                    "nLo": "504986",
                    "gSpan": "80747",
                    "nSpan": "67827"
                  },
                  {
                    "min": "572814",
                    "max": "664097",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "564239",
                    "gSpan": "125914",
                    "nSpan": "99858"
                  },
                  {
                    "min": "664098",
                    "max": "1253626",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "664098",
                    "gSpan": "777077",
                    "nSpan": "589528"
                  },
                  {
                    "min": "1253627",
                    "max": "1908116",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1253627",
                    "gSpan": "887985",
                    "nSpan": "654489"
                  },
                  {
                    "min": "1908117",
                    "max": "3127241",
                    "gLo": "2429261",
                    "gHi": "4242757",
                    "nLo": "1908117",
                    "gSpan": "1813496",
                    "nSpan": "1219124"
                  },
                  {
                    "min": "3127242",
                    "max": "3403811",
                    "gLo": "4242758",
                    "gHi": "4637857",
                    "nLo": "3127242",
                    "gSpan": "395099",
                    "nSpan": "276569"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10493": {
                "0": [
                  {
                    "min": "1",
                    "max": "35893",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "35892"
                  },
                  {
                    "min": "35894",
                    "max": "304651",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "35894",
                    "gSpan": "275625",
                    "nSpan": "268757"
                  },
                  {
                    "min": "304652",
                    "max": "350120",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "304652",
                    "gSpan": "46631",
                    "nSpan": "45468"
                  },
                  {
                    "min": "350121",
                    "max": "459395",
                    "gLo": "359070",
                    "gHi": "485212",
                    "nLo": "350120",
                    "gSpan": "126142",
                    "nSpan": "109275"
                  },
                  {
                    "min": "459396",
                    "max": "473746",
                    "gLo": "485213",
                    "gHi": "501858",
                    "nLo": "459396",
                    "gSpan": "16645",
                    "nSpan": "14350"
                  },
                  {
                    "min": "473747",
                    "max": "491033",
                    "gLo": "501859",
                    "gHi": "549079",
                    "nLo": "450327",
                    "gSpan": "47220",
                    "nSpan": "40706"
                  },
                  {
                    "min": "491034",
                    "max": "556511",
                    "gLo": "549080",
                    "gHi": "629827",
                    "nLo": "491034",
                    "gSpan": "80747",
                    "nSpan": "65477"
                  },
                  {
                    "min": "556512",
                    "max": "563366",
                    "gLo": "629828",
                    "gHi": "638281",
                    "nLo": "556511",
                    "gSpan": "8453",
                    "nSpan": "6855"
                  },
                  {
                    "min": "563367",
                    "max": "663050",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "563367",
                    "gSpan": "125914",
                    "nSpan": "99683"
                  },
                  {
                    "min": "663051",
                    "max": "1251517",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "663051",
                    "gSpan": "777077",
                    "nSpan": "588466"
                  },
                  {
                    "min": "1251518",
                    "max": "1904792",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1251518",
                    "gSpan": "887985",
                    "nSpan": "653274"
                  },
                  {
                    "min": "1904793",
                    "max": "2987707",
                    "gLo": "2429261",
                    "gHi": "4043422",
                    "nLo": "1904793",
                    "gSpan": "1614161",
                    "nSpan": "1082914"
                  },
                  {
                    "min": "2987708",
                    "max": "3403811",
                    "gLo": "4043423",
                    "gHi": "4637857",
                    "nLo": "2987707",
                    "gSpan": "594434",
                    "nSpan": "416104"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "36811",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "36810"
                  },
                  {
                    "min": "36812",
                    "max": "312437",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "36812",
                    "gSpan": "275625",
                    "nSpan": "275625"
                  },
                  {
                    "min": "312438",
                    "max": "359069",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "312438",
                    "gSpan": "46631",
                    "nSpan": "46631"
                  },
                  {
                    "min": "359070",
                    "max": "471487",
                    "gLo": "359070",
                    "gHi": "485212",
                    "nLo": "359069",
                    "gSpan": "126142",
                    "nSpan": "112418"
                  },
                  {
                    "min": "471488",
                    "max": "486322",
                    "gLo": "485213",
                    "gHi": "501858",
                    "nLo": "471488",
                    "gSpan": "16645",
                    "nSpan": "14834"
                  },
                  {
                    "min": "486323",
                    "max": "504985",
                    "gLo": "501859",
                    "gHi": "549079",
                    "nLo": "462903",
                    "gSpan": "47220",
                    "nSpan": "42082"
                  },
                  {
                    "min": "504986",
                    "max": "572813",
                    "gLo": "549080",
                    "gHi": "629827",
                    "nLo": "504986",
                    "gSpan": "80747",
                    "nSpan": "67827"
                  },
                  {
                    "min": "572814",
                    "max": "663050",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "563367",
                    "gSpan": "125914",
                    "nSpan": "99683"
                  },
                  {
                    "min": "663051",
                    "max": "1251517",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "663051",
                    "gSpan": "777077",
                    "nSpan": "588466"
                  },
                  {
                    "min": "1251518",
                    "max": "1904792",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1251518",
                    "gSpan": "887985",
                    "nSpan": "653274"
                  },
                  {
                    "min": "1904793",
                    "max": "2987707",
                    "gLo": "2429261",
                    "gHi": "4043422",
                    "nLo": "1904793",
                    "gSpan": "1614161",
                    "nSpan": "1082914"
                  },
                  {
                    "min": "2987708",
                    "max": "3403811",
                    "gLo": "4043423",
                    "gHi": "4637857",
                    "nLo": "2987707",
                    "gSpan": "594434",
                    "nSpan": "416104"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10507": {
                "0": [
                  {
                    "min": "1",
                    "max": "35892",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "35891"
                  },
                  {
                    "min": "35893",
                    "max": "304640",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "35893",
                    "gSpan": "275625",
                    "nSpan": "268747"
                  },
                  {
                    "min": "304641",
                    "max": "350109",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "304641",
                    "gSpan": "46631",
                    "nSpan": "45468"
                  },
                  {
                    "min": "350110",
                    "max": "458820",
                    "gLo": "359070",
                    "gHi": "484567",
                    "nLo": "350109",
                    "gSpan": "125497",
                    "nSpan": "108711"
                  },
                  {
                    "min": "458821",
                    "max": "473726",
                    "gLo": "484568",
                    "gHi": "501858",
                    "nLo": "458821",
                    "gSpan": "17290",
                    "nSpan": "14905"
                  },
                  {
                    "min": "473727",
                    "max": "491013",
                    "gLo": "501859",
                    "gHi": "549079",
                    "nLo": "450307",
                    "gSpan": "47220",
                    "nSpan": "40706"
                  },
                  {
                    "min": "491014",
                    "max": "556485",
                    "gLo": "549080",
                    "gHi": "629827",
                    "nLo": "491014",
                    "gSpan": "80747",
                    "nSpan": "65471"
                  },
                  {
                    "min": "556486",
                    "max": "563341",
                    "gLo": "629828",
                    "gHi": "638281",
                    "nLo": "556486",
                    "gSpan": "8453",
                    "nSpan": "6855"
                  },
                  {
                    "min": "563342",
                    "max": "663022",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "563342",
                    "gSpan": "125914",
                    "nSpan": "99680"
                  },
                  {
                    "min": "663023",
                    "max": "1251457",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "663023",
                    "gSpan": "777077",
                    "nSpan": "588434"
                  },
                  {
                    "min": "1251458",
                    "max": "1904698",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1251458",
                    "gSpan": "887985",
                    "nSpan": "653240"
                  },
                  {
                    "min": "1904699",
                    "max": "2983927",
                    "gLo": "2429261",
                    "gHi": "4038022",
                    "nLo": "1904699",
                    "gSpan": "1608761",
                    "nSpan": "1079228"
                  },
                  {
                    "min": "2983928",
                    "max": "3403811",
                    "gLo": "4038023",
                    "gHi": "4637857",
                    "nLo": "2983927",
                    "gSpan": "599834",
                    "nSpan": "419884"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "36811",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "36810"
                  },
                  {
                    "min": "36812",
                    "max": "312437",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "36812",
                    "gSpan": "275625",
                    "nSpan": "275625"
                  },
                  {
                    "min": "312438",
                    "max": "359069",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "312438",
                    "gSpan": "46631",
                    "nSpan": "46631"
                  },
                  {
                    "min": "359070",
                    "max": "470912",
                    "gLo": "359070",
                    "gHi": "484567",
                    "nLo": "359069",
                    "gSpan": "125497",
                    "nSpan": "111843"
                  },
                  {
                    "min": "470913",
                    "max": "486322",
                    "gLo": "484568",
                    "gHi": "501858",
                    "nLo": "470913",
                    "gSpan": "17290",
                    "nSpan": "15409"
                  },
                  {
                    "min": "486323",
                    "max": "504985",
                    "gLo": "501859",
                    "gHi": "549079",
                    "nLo": "462903",
                    "gSpan": "47220",
                    "nSpan": "42082"
                  },
                  {
                    "min": "504986",
                    "max": "572813",
                    "gLo": "549080",
                    "gHi": "629827",
                    "nLo": "504986",
                    "gSpan": "80747",
                    "nSpan": "67827"
                  },
                  {
                    "min": "572814",
                    "max": "663022",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "563342",
                    "gSpan": "125914",
                    "nSpan": "99680"
                  },
                  {
                    "min": "663023",
                    "max": "1251457",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "663023",
                    "gSpan": "777077",
                    "nSpan": "588434"
                  },
                  {
                    "min": "1251458",
                    "max": "1904698",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1251458",
                    "gSpan": "887985",
                    "nSpan": "653240"
                  },
                  {
                    "min": "1904699",
                    "max": "2983927",
                    "gLo": "2429261",
                    "gHi": "4038022",
                    "nLo": "1904699",
                    "gSpan": "1608761",
                    "nSpan": "1079228"
                  },
                  {
                    "min": "2983928",
                    "max": "3403811",
                    "gLo": "4038023",
                    "gHi": "4637857",
                    "nLo": "2983927",
                    "gSpan": "599834",
                    "nSpan": "419884"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10521": {
                "0": [
                  {
                    "min": "1",
                    "max": "35891",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "35890"
                  },
                  {
                    "min": "35892",
                    "max": "304630",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "35892",
                    "gSpan": "275625",
                    "nSpan": "268738"
                  },
                  {
                    "min": "304631",
                    "max": "350097",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "304631",
                    "gSpan": "46631",
                    "nSpan": "45466"
                  },
                  {
                    "min": "350098",
                    "max": "458246",
                    "gLo": "359070",
                    "gHi": "483922",
                    "nLo": "350097",
                    "gSpan": "124852",
                    "nSpan": "108149"
                  },
                  {
                    "min": "458247",
                    "max": "473707",
                    "gLo": "483923",
                    "gHi": "501858",
                    "nLo": "458246",
                    "gSpan": "17935",
                    "nSpan": "15461"
                  },
                  {
                    "min": "473708",
                    "max": "490991",
                    "gLo": "501859",
                    "gHi": "549079",
                    "nLo": "450288",
                    "gSpan": "47220",
                    "nSpan": "40703"
                  },
                  {
                    "min": "490992",
                    "max": "556460",
                    "gLo": "549080",
                    "gHi": "629827",
                    "nLo": "490992",
                    "gSpan": "80747",
                    "nSpan": "65468"
                  },
                  {
                    "min": "556461",
                    "max": "563316",
                    "gLo": "629828",
                    "gHi": "638281",
                    "nLo": "556461",
                    "gSpan": "8453",
                    "nSpan": "6855"
                  },
                  {
                    "min": "563317",
                    "max": "662992",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "563317",
                    "gSpan": "125914",
                    "nSpan": "99675"
                  },
                  {
                    "min": "662993",
                    "max": "1251397",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "662993",
                    "gSpan": "777077",
                    "nSpan": "588404"
                  },
                  {
                    "min": "1251398",
                    "max": "1904604",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1251398",
                    "gSpan": "887985",
                    "nSpan": "653206"
                  },
                  {
                    "min": "1904605",
                    "max": "2980168",
                    "gLo": "2429261",
                    "gHi": "4032652",
                    "nLo": "1904605",
                    "gSpan": "1603391",
                    "nSpan": "1075563"
                  },
                  {
                    "min": "2980169",
                    "max": "3403811",
                    "gLo": "4032653",
                    "gHi": "4637857",
                    "nLo": "2980168",
                    "gSpan": "605204",
                    "nSpan": "423643"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "36811",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "36810"
                  },
                  {
                    "min": "36812",
                    "max": "312437",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "36812",
                    "gSpan": "275625",
                    "nSpan": "275625"
                  },
                  {
                    "min": "312438",
                    "max": "359069",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "312438",
                    "gSpan": "46631",
                    "nSpan": "46631"
                  },
                  {
                    "min": "359070",
                    "max": "470338",
                    "gLo": "359070",
                    "gHi": "483922",
                    "nLo": "359069",
                    "gSpan": "124852",
                    "nSpan": "111269"
                  },
                  {
                    "min": "470339",
                    "max": "486322",
                    "gLo": "483923",
                    "gHi": "501858",
                    "nLo": "470338",
                    "gSpan": "17935",
                    "nSpan": "15984"
                  },
                  {
                    "min": "486323",
                    "max": "504985",
                    "gLo": "501859",
                    "gHi": "549079",
                    "nLo": "462903",
                    "gSpan": "47220",
                    "nSpan": "42082"
                  },
                  {
                    "min": "504986",
                    "max": "572813",
                    "gLo": "549080",
                    "gHi": "629827",
                    "nLo": "504986",
                    "gSpan": "80747",
                    "nSpan": "67827"
                  },
                  {
                    "min": "572814",
                    "max": "662992",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "563317",
                    "gSpan": "125914",
                    "nSpan": "99675"
                  },
                  {
                    "min": "662993",
                    "max": "1251397",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "662993",
                    "gSpan": "777077",
                    "nSpan": "588404"
                  },
                  {
                    "min": "1251398",
                    "max": "1904604",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1251398",
                    "gSpan": "887985",
                    "nSpan": "653206"
                  },
                  {
                    "min": "1904605",
                    "max": "2980168",
                    "gLo": "2429261",
                    "gHi": "4032652",
                    "nLo": "1904605",
                    "gSpan": "1603391",
                    "nSpan": "1075563"
                  },
                  {
                    "min": "2980169",
                    "max": "3403811",
                    "gLo": "4032653",
                    "gHi": "4637857",
                    "nLo": "2980168",
                    "gSpan": "605204",
                    "nSpan": "423643"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10548": {
                "0": [
                  {
                    "min": "1",
                    "max": "35888",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "35887"
                  },
                  {
                    "min": "35889",
                    "max": "304610",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "35889",
                    "gSpan": "275625",
                    "nSpan": "268721"
                  },
                  {
                    "min": "304611",
                    "max": "350074",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "304611",
                    "gSpan": "46631",
                    "nSpan": "45463"
                  },
                  {
                    "min": "350075",
                    "max": "457149",
                    "gLo": "359070",
                    "gHi": "482692",
                    "nLo": "350074",
                    "gSpan": "123622",
                    "nSpan": "107075"
                  },
                  {
                    "min": "457150",
                    "max": "473670",
                    "gLo": "482693",
                    "gHi": "501858",
                    "nLo": "457150",
                    "gSpan": "19165",
                    "nSpan": "16520"
                  },
                  {
                    "min": "473671",
                    "max": "490949",
                    "gLo": "501859",
                    "gHi": "549079",
                    "nLo": "450251",
                    "gSpan": "47220",
                    "nSpan": "40698"
                  },
                  {
                    "min": "490950",
                    "max": "556414",
                    "gLo": "549080",
                    "gHi": "629827",
                    "nLo": "490950",
                    "gSpan": "80747",
                    "nSpan": "65464"
                  },
                  {
                    "min": "556415",
                    "max": "563268",
                    "gLo": "629828",
                    "gHi": "638281",
                    "nLo": "556415",
                    "gSpan": "8453",
                    "nSpan": "6853"
                  },
                  {
                    "min": "563269",
                    "max": "662934",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "563269",
                    "gSpan": "125914",
                    "nSpan": "99665"
                  },
                  {
                    "min": "662935",
                    "max": "1251283",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "662935",
                    "gSpan": "777077",
                    "nSpan": "588348"
                  },
                  {
                    "min": "1251284",
                    "max": "1904422",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1251283",
                    "gSpan": "887985",
                    "nSpan": "653139"
                  },
                  {
                    "min": "1904423",
                    "max": "2972944",
                    "gLo": "2429261",
                    "gHi": "4022332",
                    "nLo": "1904423",
                    "gSpan": "1593071",
                    "nSpan": "1068521"
                  },
                  {
                    "min": "2972945",
                    "max": "3403811",
                    "gLo": "4022333",
                    "gHi": "4637857",
                    "nLo": "2972944",
                    "gSpan": "615524",
                    "nSpan": "430867"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "36811",
                    "gLo": "1",
                    "gHi": "36811",
                    "nLo": "1",
                    "gSpan": "36810",
                    "nSpan": "36810"
                  },
                  {
                    "min": "36812",
                    "max": "312437",
                    "gLo": "36812",
                    "gHi": "312437",
                    "nLo": "36812",
                    "gSpan": "275625",
                    "nSpan": "275625"
                  },
                  {
                    "min": "312438",
                    "max": "359069",
                    "gLo": "312438",
                    "gHi": "359069",
                    "nLo": "312438",
                    "gSpan": "46631",
                    "nSpan": "46631"
                  },
                  {
                    "min": "359070",
                    "max": "469241",
                    "gLo": "359070",
                    "gHi": "482692",
                    "nLo": "359069",
                    "gSpan": "123622",
                    "nSpan": "110172"
                  },
                  {
                    "min": "469242",
                    "max": "486322",
                    "gLo": "482693",
                    "gHi": "501858",
                    "nLo": "469242",
                    "gSpan": "19165",
                    "nSpan": "17080"
                  },
                  {
                    "min": "486323",
                    "max": "504985",
                    "gLo": "501859",
                    "gHi": "549079",
                    "nLo": "462903",
                    "gSpan": "47220",
                    "nSpan": "42082"
                  },
                  {
                    "min": "504986",
                    "max": "572813",
                    "gLo": "549080",
                    "gHi": "629827",
                    "nLo": "504986",
                    "gSpan": "80747",
                    "nSpan": "67827"
                  },
                  {
                    "min": "572814",
                    "max": "662934",
                    "gLo": "638282",
                    "gHi": "764196",
                    "nLo": "563269",
                    "gSpan": "125914",
                    "nSpan": "99665"
                  },
                  {
                    "min": "662935",
                    "max": "1251283",
                    "gLo": "764197",
                    "gHi": "1541274",
                    "nLo": "662935",
                    "gSpan": "777077",
                    "nSpan": "588348"
                  },
                  {
                    "min": "1251284",
                    "max": "1904422",
                    "gLo": "1541275",
                    "gHi": "2429260",
                    "nLo": "1251283",
                    "gSpan": "887985",
                    "nSpan": "653139"
                  },
                  {
                    "min": "1904423",
                    "max": "2972944",
                    "gLo": "2429261",
                    "gHi": "4022332",
                    "nLo": "1904423",
                    "gSpan": "1593071",
                    "nSpan": "1068521"
                  },
                  {
                    "min": "2972945",
                    "max": "3403811",
                    "gLo": "4022333",
                    "gHi": "4637857",
                    "nLo": "2972944",
                    "gSpan": "615524",
                    "nSpan": "430867"
                  },
                  {
                    "min": "3403812",
                    "max": "4455059",
                    "gLo": "4637858",
                    "gHi": "6183809",
                    "nLo": "3403812",
                    "gSpan": "1545951",
                    "nSpan": "1051247"
                  },
                  {
                    "min": "4455060",
                    "max": "12617687",
                    "gLo": "6183810",
                    "gHi": "18551428",
                    "nLo": "4455059",
                    "gSpan": "12367618",
                    "nSpan": "8162628"
                  },
                  {
                    "min": "12617688",
                    "max": "6500559258",
                    "gLo": "18551429",
                    "gHi": "9999999999",
                    "nLo": "12617688",
                    "gSpan": "9981448570",
                    "nSpan": "6487941570"
                  },
                  {
                    "min": "6500559259",
                    "max": "6500559259",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500559259",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              }
            }
          },
          "semanal": {
            "general": {
              "10000": {
                "0": [
                  {
                    "min": "1",
                    "max": "16772",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "16771"
                  },
                  {
                    "min": "16773",
                    "max": "142341",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "16773",
                    "gSpan": "128624",
                    "nSpan": "125568"
                  },
                  {
                    "min": "142342",
                    "max": "163586",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "142342",
                    "gSpan": "21760",
                    "nSpan": "21244"
                  },
                  {
                    "min": "163587",
                    "max": "187524",
                    "gLo": "167566",
                    "gHi": "195163",
                    "nLo": "163586",
                    "gSpan": "27597",
                    "nSpan": "23938"
                  },
                  {
                    "min": "187525",
                    "max": "221388",
                    "gLo": "195164",
                    "gHi": "234200",
                    "nLo": "187525",
                    "gSpan": "39036",
                    "nSpan": "33863"
                  },
                  {
                    "min": "221389",
                    "max": "229499",
                    "gLo": "237598",
                    "gHi": "256237",
                    "nLo": "213406",
                    "gSpan": "18639",
                    "nSpan": "16093"
                  },
                  {
                    "min": "229500",
                    "max": "263311",
                    "gLo": "256238",
                    "gHi": "297864",
                    "nLo": "229500",
                    "gSpan": "41626",
                    "nSpan": "33811"
                  },
                  {
                    "min": "263312",
                    "max": "309912",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "263312",
                    "gSpan": "58760",
                    "nSpan": "46600"
                  },
                  {
                    "min": "309913",
                    "max": "585026",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309913",
                    "gSpan": "362635",
                    "nSpan": "275113"
                  },
                  {
                    "min": "585027",
                    "max": "890456",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "585027",
                    "gSpan": "414393",
                    "nSpan": "305429"
                  },
                  {
                    "min": "890457",
                    "max": "1459379",
                    "gLo": "1133656",
                    "gHi": "1979953",
                    "nLo": "890456",
                    "gSpan": "846297",
                    "nSpan": "568923"
                  },
                  {
                    "min": "1459380",
                    "max": "1588445",
                    "gLo": "1979954",
                    "gHi": "2164333",
                    "nLo": "1459380",
                    "gSpan": "184379",
                    "nSpan": "129065"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "17179",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "17178"
                  },
                  {
                    "min": "17180",
                    "max": "145804",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "17180",
                    "gSpan": "128624",
                    "nSpan": "128624"
                  },
                  {
                    "min": "145805",
                    "max": "167565",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "145805",
                    "gSpan": "21760",
                    "nSpan": "21760"
                  },
                  {
                    "min": "167566",
                    "max": "192160",
                    "gLo": "167566",
                    "gHi": "195163",
                    "nLo": "167565",
                    "gSpan": "27597",
                    "nSpan": "24595"
                  },
                  {
                    "min": "192161",
                    "max": "221388",
                    "gLo": "195164",
                    "gHi": "234200",
                    "nLo": "187525",
                    "gSpan": "39036",
                    "nSpan": "33863"
                  },
                  {
                    "min": "221389",
                    "max": "229499",
                    "gLo": "237598",
                    "gHi": "256237",
                    "nLo": "213406",
                    "gSpan": "18639",
                    "nSpan": "16093"
                  },
                  {
                    "min": "229500",
                    "max": "263311",
                    "gLo": "256238",
                    "gHi": "297864",
                    "nLo": "229500",
                    "gSpan": "41626",
                    "nSpan": "33811"
                  },
                  {
                    "min": "263312",
                    "max": "309912",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "263312",
                    "gSpan": "58760",
                    "nSpan": "46600"
                  },
                  {
                    "min": "309913",
                    "max": "585026",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309913",
                    "gSpan": "362635",
                    "nSpan": "275113"
                  },
                  {
                    "min": "585027",
                    "max": "890456",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "585027",
                    "gSpan": "414393",
                    "nSpan": "305429"
                  },
                  {
                    "min": "890457",
                    "max": "1459379",
                    "gLo": "1133656",
                    "gHi": "1979953",
                    "nLo": "890456",
                    "gSpan": "846297",
                    "nSpan": "568923"
                  },
                  {
                    "min": "1459380",
                    "max": "1588445",
                    "gLo": "1979954",
                    "gHi": "2164333",
                    "nLo": "1459380",
                    "gSpan": "184379",
                    "nSpan": "129065"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10493": {
                "0": [
                  {
                    "min": "1",
                    "max": "16750",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "16749"
                  },
                  {
                    "min": "16751",
                    "max": "142171",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "16751",
                    "gSpan": "128624",
                    "nSpan": "125420"
                  },
                  {
                    "min": "142172",
                    "max": "163389",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "142172",
                    "gSpan": "21760",
                    "nSpan": "21217"
                  },
                  {
                    "min": "163390",
                    "max": "187296",
                    "gLo": "167566",
                    "gHi": "195163",
                    "nLo": "163389",
                    "gSpan": "27597",
                    "nSpan": "23907"
                  },
                  {
                    "min": "187297",
                    "max": "214384",
                    "gLo": "195164",
                    "gHi": "226432",
                    "nLo": "187297",
                    "gSpan": "31268",
                    "nSpan": "27087"
                  },
                  {
                    "min": "214385",
                    "max": "221080",
                    "gLo": "226433",
                    "gHi": "234200",
                    "nLo": "214385",
                    "gSpan": "7767",
                    "nSpan": "6695"
                  },
                  {
                    "min": "221081",
                    "max": "229150",
                    "gLo": "234201",
                    "gHi": "256237",
                    "nLo": "210152",
                    "gSpan": "22036",
                    "nSpan": "18998"
                  },
                  {
                    "min": "229151",
                    "max": "262905",
                    "gLo": "256238",
                    "gHi": "297864",
                    "nLo": "229151",
                    "gSpan": "41626",
                    "nSpan": "33754"
                  },
                  {
                    "min": "262906",
                    "max": "309424",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "262906",
                    "gSpan": "58760",
                    "nSpan": "46518"
                  },
                  {
                    "min": "309425",
                    "max": "584041",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309425",
                    "gSpan": "362635",
                    "nSpan": "274616"
                  },
                  {
                    "min": "584042",
                    "max": "888904",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "584042",
                    "gSpan": "414393",
                    "nSpan": "304862"
                  },
                  {
                    "min": "888905",
                    "max": "1394263",
                    "gLo": "1133656",
                    "gHi": "1886930",
                    "nLo": "888904",
                    "gSpan": "753274",
                    "nSpan": "505359"
                  },
                  {
                    "min": "1394264",
                    "max": "1588445",
                    "gLo": "1886931",
                    "gHi": "2164333",
                    "nLo": "1394263",
                    "gSpan": "277402",
                    "nSpan": "194182"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "17179",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "17178"
                  },
                  {
                    "min": "17180",
                    "max": "145804",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "17180",
                    "gSpan": "128624",
                    "nSpan": "128624"
                  },
                  {
                    "min": "145805",
                    "max": "167565",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "145805",
                    "gSpan": "21760",
                    "nSpan": "21760"
                  },
                  {
                    "min": "167566",
                    "max": "192160",
                    "gLo": "167566",
                    "gHi": "195163",
                    "nLo": "167565",
                    "gSpan": "27597",
                    "nSpan": "24595"
                  },
                  {
                    "min": "192161",
                    "max": "214384",
                    "gLo": "195164",
                    "gHi": "226432",
                    "nLo": "187297",
                    "gSpan": "31268",
                    "nSpan": "27087"
                  },
                  {
                    "min": "214385",
                    "max": "221080",
                    "gLo": "226433",
                    "gHi": "234200",
                    "nLo": "214385",
                    "gSpan": "7767",
                    "nSpan": "6695"
                  },
                  {
                    "min": "221081",
                    "max": "229150",
                    "gLo": "234201",
                    "gHi": "256237",
                    "nLo": "210152",
                    "gSpan": "22036",
                    "nSpan": "18998"
                  },
                  {
                    "min": "229151",
                    "max": "262905",
                    "gLo": "256238",
                    "gHi": "297864",
                    "nLo": "229151",
                    "gSpan": "41626",
                    "nSpan": "33754"
                  },
                  {
                    "min": "262906",
                    "max": "309424",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "262906",
                    "gSpan": "58760",
                    "nSpan": "46518"
                  },
                  {
                    "min": "309425",
                    "max": "584041",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309425",
                    "gSpan": "362635",
                    "nSpan": "274616"
                  },
                  {
                    "min": "584042",
                    "max": "888904",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "584042",
                    "gSpan": "414393",
                    "nSpan": "304862"
                  },
                  {
                    "min": "888905",
                    "max": "1394263",
                    "gLo": "1133656",
                    "gHi": "1886930",
                    "nLo": "888904",
                    "gSpan": "753274",
                    "nSpan": "505359"
                  },
                  {
                    "min": "1394264",
                    "max": "1588445",
                    "gLo": "1886931",
                    "gHi": "2164333",
                    "nLo": "1394263",
                    "gSpan": "277402",
                    "nSpan": "194182"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10507": {
                "0": [
                  {
                    "min": "1",
                    "max": "16750",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "16749"
                  },
                  {
                    "min": "16751",
                    "max": "142167",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "16751",
                    "gSpan": "128624",
                    "nSpan": "125416"
                  },
                  {
                    "min": "142168",
                    "max": "163384",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "142167",
                    "gSpan": "21760",
                    "nSpan": "21217"
                  },
                  {
                    "min": "163385",
                    "max": "187289",
                    "gLo": "167566",
                    "gHi": "195163",
                    "nLo": "163384",
                    "gSpan": "27597",
                    "nSpan": "23905"
                  },
                  {
                    "min": "187290",
                    "max": "214116",
                    "gLo": "195164",
                    "gHi": "226131",
                    "nLo": "187290",
                    "gSpan": "30967",
                    "nSpan": "26826"
                  },
                  {
                    "min": "214117",
                    "max": "221072",
                    "gLo": "226132",
                    "gHi": "234200",
                    "nLo": "214116",
                    "gSpan": "8068",
                    "nSpan": "6956"
                  },
                  {
                    "min": "221073",
                    "max": "229138",
                    "gLo": "234201",
                    "gHi": "256237",
                    "nLo": "210144",
                    "gSpan": "22036",
                    "nSpan": "18994"
                  },
                  {
                    "min": "229139",
                    "max": "262893",
                    "gLo": "256238",
                    "gHi": "297864",
                    "nLo": "229139",
                    "gSpan": "41626",
                    "nSpan": "33754"
                  },
                  {
                    "min": "262894",
                    "max": "309411",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "262894",
                    "gSpan": "58760",
                    "nSpan": "46517"
                  },
                  {
                    "min": "309412",
                    "max": "584014",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309412",
                    "gSpan": "362635",
                    "nSpan": "274602"
                  },
                  {
                    "min": "584015",
                    "max": "888860",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "584015",
                    "gSpan": "414393",
                    "nSpan": "304845"
                  },
                  {
                    "min": "888861",
                    "max": "1392499",
                    "gLo": "1133656",
                    "gHi": "1884410",
                    "nLo": "888860",
                    "gSpan": "750754",
                    "nSpan": "503639"
                  },
                  {
                    "min": "1392500",
                    "max": "1588445",
                    "gLo": "1884411",
                    "gHi": "2164333",
                    "nLo": "1392499",
                    "gSpan": "279922",
                    "nSpan": "195946"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "17179",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "17178"
                  },
                  {
                    "min": "17180",
                    "max": "145804",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "17180",
                    "gSpan": "128624",
                    "nSpan": "128624"
                  },
                  {
                    "min": "145805",
                    "max": "167565",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "145805",
                    "gSpan": "21760",
                    "nSpan": "21760"
                  },
                  {
                    "min": "167566",
                    "max": "192160",
                    "gLo": "167566",
                    "gHi": "195163",
                    "nLo": "167565",
                    "gSpan": "27597",
                    "nSpan": "24595"
                  },
                  {
                    "min": "192161",
                    "max": "214116",
                    "gLo": "195164",
                    "gHi": "226131",
                    "nLo": "187290",
                    "gSpan": "30967",
                    "nSpan": "26826"
                  },
                  {
                    "min": "214117",
                    "max": "221072",
                    "gLo": "226132",
                    "gHi": "234200",
                    "nLo": "214116",
                    "gSpan": "8068",
                    "nSpan": "6956"
                  },
                  {
                    "min": "221073",
                    "max": "229138",
                    "gLo": "234201",
                    "gHi": "256237",
                    "nLo": "210144",
                    "gSpan": "22036",
                    "nSpan": "18994"
                  },
                  {
                    "min": "229139",
                    "max": "262893",
                    "gLo": "256238",
                    "gHi": "297864",
                    "nLo": "229139",
                    "gSpan": "41626",
                    "nSpan": "33754"
                  },
                  {
                    "min": "262894",
                    "max": "309411",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "262894",
                    "gSpan": "58760",
                    "nSpan": "46517"
                  },
                  {
                    "min": "309412",
                    "max": "584014",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309412",
                    "gSpan": "362635",
                    "nSpan": "274602"
                  },
                  {
                    "min": "584015",
                    "max": "888860",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "584015",
                    "gSpan": "414393",
                    "nSpan": "304845"
                  },
                  {
                    "min": "888861",
                    "max": "1392499",
                    "gLo": "1133656",
                    "gHi": "1884410",
                    "nLo": "888860",
                    "gSpan": "750754",
                    "nSpan": "503639"
                  },
                  {
                    "min": "1392500",
                    "max": "1588445",
                    "gLo": "1884411",
                    "gHi": "2164333",
                    "nLo": "1392499",
                    "gSpan": "279922",
                    "nSpan": "195946"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10521": {
                "0": [
                  {
                    "min": "1",
                    "max": "16750",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "16749"
                  },
                  {
                    "min": "16751",
                    "max": "142161",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "16751",
                    "gSpan": "128624",
                    "nSpan": "125410"
                  },
                  {
                    "min": "142162",
                    "max": "163378",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "142162",
                    "gSpan": "21760",
                    "nSpan": "21216"
                  },
                  {
                    "min": "163379",
                    "max": "187284",
                    "gLo": "167566",
                    "gHi": "195163",
                    "nLo": "163378",
                    "gSpan": "27597",
                    "nSpan": "23906"
                  },
                  {
                    "min": "187285",
                    "max": "213847",
                    "gLo": "195164",
                    "gHi": "225830",
                    "nLo": "187285",
                    "gSpan": "30666",
                    "nSpan": "26562"
                  },
                  {
                    "min": "213848",
                    "max": "221063",
                    "gLo": "225831",
                    "gHi": "234200",
                    "nLo": "213848",
                    "gSpan": "8369",
                    "nSpan": "7215"
                  },
                  {
                    "min": "221064",
                    "max": "229129",
                    "gLo": "234201",
                    "gHi": "256237",
                    "nLo": "210135",
                    "gSpan": "22036",
                    "nSpan": "18994"
                  },
                  {
                    "min": "229130",
                    "max": "262881",
                    "gLo": "256238",
                    "gHi": "297864",
                    "nLo": "229130",
                    "gSpan": "41626",
                    "nSpan": "33751"
                  },
                  {
                    "min": "262882",
                    "max": "309397",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "262882",
                    "gSpan": "58760",
                    "nSpan": "46515"
                  },
                  {
                    "min": "309398",
                    "max": "583985",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309398",
                    "gSpan": "362635",
                    "nSpan": "274587"
                  },
                  {
                    "min": "583986",
                    "max": "888815",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "583986",
                    "gSpan": "414393",
                    "nSpan": "304829"
                  },
                  {
                    "min": "888816",
                    "max": "1390745",
                    "gLo": "1133656",
                    "gHi": "1881904",
                    "nLo": "888815",
                    "gSpan": "748248",
                    "nSpan": "501930"
                  },
                  {
                    "min": "1390746",
                    "max": "1588445",
                    "gLo": "1881905",
                    "gHi": "2164333",
                    "nLo": "1390745",
                    "gSpan": "282428",
                    "nSpan": "197700"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "17179",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "17178"
                  },
                  {
                    "min": "17180",
                    "max": "145804",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "17180",
                    "gSpan": "128624",
                    "nSpan": "128624"
                  },
                  {
                    "min": "145805",
                    "max": "167565",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "145805",
                    "gSpan": "21760",
                    "nSpan": "21760"
                  },
                  {
                    "min": "167566",
                    "max": "192160",
                    "gLo": "167566",
                    "gHi": "195163",
                    "nLo": "167565",
                    "gSpan": "27597",
                    "nSpan": "24595"
                  },
                  {
                    "min": "192161",
                    "max": "213847",
                    "gLo": "195164",
                    "gHi": "225830",
                    "nLo": "187285",
                    "gSpan": "30666",
                    "nSpan": "26562"
                  },
                  {
                    "min": "213848",
                    "max": "221063",
                    "gLo": "225831",
                    "gHi": "234200",
                    "nLo": "213848",
                    "gSpan": "8369",
                    "nSpan": "7215"
                  },
                  {
                    "min": "221064",
                    "max": "229129",
                    "gLo": "234201",
                    "gHi": "256237",
                    "nLo": "210135",
                    "gSpan": "22036",
                    "nSpan": "18994"
                  },
                  {
                    "min": "229130",
                    "max": "262881",
                    "gLo": "256238",
                    "gHi": "297864",
                    "nLo": "229130",
                    "gSpan": "41626",
                    "nSpan": "33751"
                  },
                  {
                    "min": "262882",
                    "max": "309397",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "262882",
                    "gSpan": "58760",
                    "nSpan": "46515"
                  },
                  {
                    "min": "309398",
                    "max": "583985",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309398",
                    "gSpan": "362635",
                    "nSpan": "274587"
                  },
                  {
                    "min": "583986",
                    "max": "888815",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "583986",
                    "gSpan": "414393",
                    "nSpan": "304829"
                  },
                  {
                    "min": "888816",
                    "max": "1390745",
                    "gLo": "1133656",
                    "gHi": "1881904",
                    "nLo": "888815",
                    "gSpan": "748248",
                    "nSpan": "501930"
                  },
                  {
                    "min": "1390746",
                    "max": "1588445",
                    "gLo": "1881905",
                    "gHi": "2164333",
                    "nLo": "1390745",
                    "gSpan": "282428",
                    "nSpan": "197700"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10548": {
                "0": [
                  {
                    "min": "1",
                    "max": "16749",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "16748"
                  },
                  {
                    "min": "16750",
                    "max": "142152",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "16750",
                    "gSpan": "128624",
                    "nSpan": "125402"
                  },
                  {
                    "min": "142153",
                    "max": "163367",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "142153",
                    "gSpan": "21760",
                    "nSpan": "21214"
                  },
                  {
                    "min": "163368",
                    "max": "187270",
                    "gLo": "167566",
                    "gHi": "195163",
                    "nLo": "163367",
                    "gSpan": "27597",
                    "nSpan": "23903"
                  },
                  {
                    "min": "187271",
                    "max": "213336",
                    "gLo": "195164",
                    "gHi": "225256",
                    "nLo": "187271",
                    "gSpan": "30092",
                    "nSpan": "26065"
                  },
                  {
                    "min": "213337",
                    "max": "221045",
                    "gLo": "225257",
                    "gHi": "234200",
                    "nLo": "213337",
                    "gSpan": "8943",
                    "nSpan": "7708"
                  },
                  {
                    "min": "221046",
                    "max": "229109",
                    "gLo": "234201",
                    "gHi": "256237",
                    "nLo": "210117",
                    "gSpan": "22036",
                    "nSpan": "18992"
                  },
                  {
                    "min": "229110",
                    "max": "262859",
                    "gLo": "256238",
                    "gHi": "297864",
                    "nLo": "229110",
                    "gSpan": "41626",
                    "nSpan": "33749"
                  },
                  {
                    "min": "262860",
                    "max": "309370",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "262860",
                    "gSpan": "58760",
                    "nSpan": "46510"
                  },
                  {
                    "min": "309371",
                    "max": "583932",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309371",
                    "gSpan": "362635",
                    "nSpan": "274561"
                  },
                  {
                    "min": "583933",
                    "max": "888731",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "583933",
                    "gSpan": "414393",
                    "nSpan": "304798"
                  },
                  {
                    "min": "888732",
                    "max": "1387373",
                    "gLo": "1133656",
                    "gHi": "1877088",
                    "nLo": "888731",
                    "gSpan": "743432",
                    "nSpan": "498642"
                  },
                  {
                    "min": "1387374",
                    "max": "1588445",
                    "gLo": "1877089",
                    "gHi": "2164333",
                    "nLo": "1387374",
                    "gSpan": "287244",
                    "nSpan": "201071"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "17179",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "17178"
                  },
                  {
                    "min": "17180",
                    "max": "145804",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "17180",
                    "gSpan": "128624",
                    "nSpan": "128624"
                  },
                  {
                    "min": "145805",
                    "max": "167565",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "145805",
                    "gSpan": "21760",
                    "nSpan": "21760"
                  },
                  {
                    "min": "167566",
                    "max": "192160",
                    "gLo": "167566",
                    "gHi": "195163",
                    "nLo": "167565",
                    "gSpan": "27597",
                    "nSpan": "24595"
                  },
                  {
                    "min": "192161",
                    "max": "213336",
                    "gLo": "195164",
                    "gHi": "225256",
                    "nLo": "187271",
                    "gSpan": "30092",
                    "nSpan": "26065"
                  },
                  {
                    "min": "213337",
                    "max": "221045",
                    "gLo": "225257",
                    "gHi": "234200",
                    "nLo": "213337",
                    "gSpan": "8943",
                    "nSpan": "7708"
                  },
                  {
                    "min": "221046",
                    "max": "229109",
                    "gLo": "234201",
                    "gHi": "256237",
                    "nLo": "210117",
                    "gSpan": "22036",
                    "nSpan": "18992"
                  },
                  {
                    "min": "229110",
                    "max": "262859",
                    "gLo": "256238",
                    "gHi": "297864",
                    "nLo": "229110",
                    "gSpan": "41626",
                    "nSpan": "33749"
                  },
                  {
                    "min": "262860",
                    "max": "309370",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "262860",
                    "gSpan": "58760",
                    "nSpan": "46510"
                  },
                  {
                    "min": "309371",
                    "max": "583932",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309371",
                    "gSpan": "362635",
                    "nSpan": "274561"
                  },
                  {
                    "min": "583933",
                    "max": "888731",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "583933",
                    "gSpan": "414393",
                    "nSpan": "304798"
                  },
                  {
                    "min": "888732",
                    "max": "1387373",
                    "gLo": "1133656",
                    "gHi": "1877088",
                    "nLo": "888731",
                    "gSpan": "743432",
                    "nSpan": "498642"
                  },
                  {
                    "min": "1387374",
                    "max": "1588445",
                    "gLo": "1877089",
                    "gHi": "2164333",
                    "nLo": "1387374",
                    "gSpan": "287244",
                    "nSpan": "201071"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              }
            },
            "zlfn": {
              "10000": {
                "0": [
                  {
                    "min": "1",
                    "max": "16772",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "16771"
                  },
                  {
                    "min": "16773",
                    "max": "142341",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "16773",
                    "gSpan": "128624",
                    "nSpan": "125568"
                  },
                  {
                    "min": "142342",
                    "max": "163586",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "142342",
                    "gSpan": "21760",
                    "nSpan": "21244"
                  },
                  {
                    "min": "163587",
                    "max": "221388",
                    "gLo": "167566",
                    "gHi": "234200",
                    "nLo": "163586",
                    "gSpan": "66634",
                    "nSpan": "57802"
                  },
                  {
                    "min": "221389",
                    "max": "229499",
                    "gLo": "237598",
                    "gHi": "256237",
                    "nLo": "213406",
                    "gSpan": "18639",
                    "nSpan": "16093"
                  },
                  {
                    "min": "229500",
                    "max": "260107",
                    "gLo": "256238",
                    "gHi": "293919",
                    "nLo": "229500",
                    "gSpan": "37681",
                    "nSpan": "30607"
                  },
                  {
                    "min": "260108",
                    "max": "263311",
                    "gLo": "293920",
                    "gHi": "297864",
                    "nLo": "260108",
                    "gSpan": "3944",
                    "nSpan": "3203"
                  },
                  {
                    "min": "263312",
                    "max": "309912",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "263312",
                    "gSpan": "58760",
                    "nSpan": "46600"
                  },
                  {
                    "min": "309913",
                    "max": "585026",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309913",
                    "gSpan": "362635",
                    "nSpan": "275113"
                  },
                  {
                    "min": "585027",
                    "max": "890456",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "585027",
                    "gSpan": "414393",
                    "nSpan": "305429"
                  },
                  {
                    "min": "890457",
                    "max": "1459379",
                    "gLo": "1133656",
                    "gHi": "1979953",
                    "nLo": "890456",
                    "gSpan": "846297",
                    "nSpan": "568923"
                  },
                  {
                    "min": "1459380",
                    "max": "1588445",
                    "gLo": "1979954",
                    "gHi": "2164333",
                    "nLo": "1459380",
                    "gSpan": "184379",
                    "nSpan": "129065"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "17179",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "17178"
                  },
                  {
                    "min": "17180",
                    "max": "145804",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "17180",
                    "gSpan": "128624",
                    "nSpan": "128624"
                  },
                  {
                    "min": "145805",
                    "max": "167565",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "145805",
                    "gSpan": "21760",
                    "nSpan": "21760"
                  },
                  {
                    "min": "167566",
                    "max": "226950",
                    "gLo": "167566",
                    "gHi": "234200",
                    "nLo": "167565",
                    "gSpan": "66634",
                    "nSpan": "59385"
                  },
                  {
                    "min": "226951",
                    "max": "235660",
                    "gLo": "237598",
                    "gHi": "256237",
                    "nLo": "219049",
                    "gSpan": "18639",
                    "nSpan": "16611"
                  },
                  {
                    "min": "235661",
                    "max": "267313",
                    "gLo": "256238",
                    "gHi": "293919",
                    "nLo": "235661",
                    "gSpan": "37681",
                    "nSpan": "31652"
                  },
                  {
                    "min": "267314",
                    "max": "309912",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "263312",
                    "gSpan": "58760",
                    "nSpan": "46600"
                  },
                  {
                    "min": "309913",
                    "max": "585026",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309913",
                    "gSpan": "362635",
                    "nSpan": "275113"
                  },
                  {
                    "min": "585027",
                    "max": "890456",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "585027",
                    "gSpan": "414393",
                    "nSpan": "305429"
                  },
                  {
                    "min": "890457",
                    "max": "1459379",
                    "gLo": "1133656",
                    "gHi": "1979953",
                    "nLo": "890456",
                    "gSpan": "846297",
                    "nSpan": "568923"
                  },
                  {
                    "min": "1459380",
                    "max": "1588445",
                    "gLo": "1979954",
                    "gHi": "2164333",
                    "nLo": "1459380",
                    "gSpan": "184379",
                    "nSpan": "129065"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10493": {
                "0": [
                  {
                    "min": "1",
                    "max": "16750",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "16749"
                  },
                  {
                    "min": "16751",
                    "max": "142171",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "16751",
                    "gSpan": "128624",
                    "nSpan": "125420"
                  },
                  {
                    "min": "142172",
                    "max": "163389",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "142172",
                    "gSpan": "21760",
                    "nSpan": "21217"
                  },
                  {
                    "min": "163390",
                    "max": "214384",
                    "gLo": "167566",
                    "gHi": "226432",
                    "nLo": "163389",
                    "gSpan": "58866",
                    "nSpan": "50995"
                  },
                  {
                    "min": "214385",
                    "max": "221080",
                    "gLo": "226433",
                    "gHi": "234200",
                    "nLo": "214385",
                    "gSpan": "7767",
                    "nSpan": "6695"
                  },
                  {
                    "min": "221081",
                    "max": "229150",
                    "gLo": "234201",
                    "gHi": "256237",
                    "nLo": "210152",
                    "gSpan": "22036",
                    "nSpan": "18998"
                  },
                  {
                    "min": "229151",
                    "max": "259704",
                    "gLo": "256238",
                    "gHi": "293919",
                    "nLo": "229151",
                    "gSpan": "37681",
                    "nSpan": "30553"
                  },
                  {
                    "min": "259705",
                    "max": "262905",
                    "gLo": "293920",
                    "gHi": "297864",
                    "nLo": "259705",
                    "gSpan": "3944",
                    "nSpan": "3200"
                  },
                  {
                    "min": "262906",
                    "max": "309424",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "262906",
                    "gSpan": "58760",
                    "nSpan": "46518"
                  },
                  {
                    "min": "309425",
                    "max": "584041",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309425",
                    "gSpan": "362635",
                    "nSpan": "274616"
                  },
                  {
                    "min": "584042",
                    "max": "888904",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "584042",
                    "gSpan": "414393",
                    "nSpan": "304862"
                  },
                  {
                    "min": "888905",
                    "max": "1394263",
                    "gLo": "1133656",
                    "gHi": "1886930",
                    "nLo": "888904",
                    "gSpan": "753274",
                    "nSpan": "505359"
                  },
                  {
                    "min": "1394264",
                    "max": "1588445",
                    "gLo": "1886931",
                    "gHi": "2164333",
                    "nLo": "1394263",
                    "gSpan": "277402",
                    "nSpan": "194182"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "17179",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "17178"
                  },
                  {
                    "min": "17180",
                    "max": "145804",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "17180",
                    "gSpan": "128624",
                    "nSpan": "128624"
                  },
                  {
                    "min": "145805",
                    "max": "167565",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "145805",
                    "gSpan": "21760",
                    "nSpan": "21760"
                  },
                  {
                    "min": "167566",
                    "max": "220027",
                    "gLo": "167566",
                    "gHi": "226432",
                    "nLo": "167565",
                    "gSpan": "58866",
                    "nSpan": "52462"
                  },
                  {
                    "min": "220028",
                    "max": "226950",
                    "gLo": "226433",
                    "gHi": "234200",
                    "nLo": "220028",
                    "gSpan": "7767",
                    "nSpan": "6922"
                  },
                  {
                    "min": "226951",
                    "max": "235660",
                    "gLo": "234201",
                    "gHi": "256237",
                    "nLo": "216022",
                    "gSpan": "22036",
                    "nSpan": "19638"
                  },
                  {
                    "min": "235661",
                    "max": "267313",
                    "gLo": "256238",
                    "gHi": "293919",
                    "nLo": "235661",
                    "gSpan": "37681",
                    "nSpan": "31652"
                  },
                  {
                    "min": "267314",
                    "max": "309424",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "262906",
                    "gSpan": "58760",
                    "nSpan": "46518"
                  },
                  {
                    "min": "309425",
                    "max": "584041",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309425",
                    "gSpan": "362635",
                    "nSpan": "274616"
                  },
                  {
                    "min": "584042",
                    "max": "888904",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "584042",
                    "gSpan": "414393",
                    "nSpan": "304862"
                  },
                  {
                    "min": "888905",
                    "max": "1394263",
                    "gLo": "1133656",
                    "gHi": "1886930",
                    "nLo": "888904",
                    "gSpan": "753274",
                    "nSpan": "505359"
                  },
                  {
                    "min": "1394264",
                    "max": "1588445",
                    "gLo": "1886931",
                    "gHi": "2164333",
                    "nLo": "1394263",
                    "gSpan": "277402",
                    "nSpan": "194182"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10507": {
                "0": [
                  {
                    "min": "1",
                    "max": "16750",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "16749"
                  },
                  {
                    "min": "16751",
                    "max": "142167",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "16751",
                    "gSpan": "128624",
                    "nSpan": "125416"
                  },
                  {
                    "min": "142168",
                    "max": "163384",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "142167",
                    "gSpan": "21760",
                    "nSpan": "21217"
                  },
                  {
                    "min": "163385",
                    "max": "214116",
                    "gLo": "167566",
                    "gHi": "226131",
                    "nLo": "163384",
                    "gSpan": "58565",
                    "nSpan": "50732"
                  },
                  {
                    "min": "214117",
                    "max": "221072",
                    "gLo": "226132",
                    "gHi": "234200",
                    "nLo": "214116",
                    "gSpan": "8068",
                    "nSpan": "6956"
                  },
                  {
                    "min": "221073",
                    "max": "229138",
                    "gLo": "234201",
                    "gHi": "256237",
                    "nLo": "210144",
                    "gSpan": "22036",
                    "nSpan": "18994"
                  },
                  {
                    "min": "229139",
                    "max": "259694",
                    "gLo": "256238",
                    "gHi": "293919",
                    "nLo": "229139",
                    "gSpan": "37681",
                    "nSpan": "30555"
                  },
                  {
                    "min": "259695",
                    "max": "262893",
                    "gLo": "293920",
                    "gHi": "297864",
                    "nLo": "259695",
                    "gSpan": "3944",
                    "nSpan": "3198"
                  },
                  {
                    "min": "262894",
                    "max": "309411",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "262894",
                    "gSpan": "58760",
                    "nSpan": "46517"
                  },
                  {
                    "min": "309412",
                    "max": "584014",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309412",
                    "gSpan": "362635",
                    "nSpan": "274602"
                  },
                  {
                    "min": "584015",
                    "max": "888860",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "584015",
                    "gSpan": "414393",
                    "nSpan": "304845"
                  },
                  {
                    "min": "888861",
                    "max": "1392499",
                    "gLo": "1133656",
                    "gHi": "1884410",
                    "nLo": "888860",
                    "gSpan": "750754",
                    "nSpan": "503639"
                  },
                  {
                    "min": "1392500",
                    "max": "1588445",
                    "gLo": "1884411",
                    "gHi": "2164333",
                    "nLo": "1392499",
                    "gSpan": "279922",
                    "nSpan": "195946"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "17179",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "17178"
                  },
                  {
                    "min": "17180",
                    "max": "145804",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "17180",
                    "gSpan": "128624",
                    "nSpan": "128624"
                  },
                  {
                    "min": "145805",
                    "max": "167565",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "145805",
                    "gSpan": "21760",
                    "nSpan": "21760"
                  },
                  {
                    "min": "167566",
                    "max": "219759",
                    "gLo": "167566",
                    "gHi": "226131",
                    "nLo": "167565",
                    "gSpan": "58565",
                    "nSpan": "52194"
                  },
                  {
                    "min": "219760",
                    "max": "226950",
                    "gLo": "226132",
                    "gHi": "234200",
                    "nLo": "219759",
                    "gSpan": "8068",
                    "nSpan": "7191"
                  },
                  {
                    "min": "226951",
                    "max": "235660",
                    "gLo": "234201",
                    "gHi": "256237",
                    "nLo": "216022",
                    "gSpan": "22036",
                    "nSpan": "19638"
                  },
                  {
                    "min": "235661",
                    "max": "267313",
                    "gLo": "256238",
                    "gHi": "293919",
                    "nLo": "235661",
                    "gSpan": "37681",
                    "nSpan": "31652"
                  },
                  {
                    "min": "267314",
                    "max": "309411",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "262894",
                    "gSpan": "58760",
                    "nSpan": "46517"
                  },
                  {
                    "min": "309412",
                    "max": "584014",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309412",
                    "gSpan": "362635",
                    "nSpan": "274602"
                  },
                  {
                    "min": "584015",
                    "max": "888860",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "584015",
                    "gSpan": "414393",
                    "nSpan": "304845"
                  },
                  {
                    "min": "888861",
                    "max": "1392499",
                    "gLo": "1133656",
                    "gHi": "1884410",
                    "nLo": "888860",
                    "gSpan": "750754",
                    "nSpan": "503639"
                  },
                  {
                    "min": "1392500",
                    "max": "1588445",
                    "gLo": "1884411",
                    "gHi": "2164333",
                    "nLo": "1392499",
                    "gSpan": "279922",
                    "nSpan": "195946"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10521": {
                "0": [
                  {
                    "min": "1",
                    "max": "16750",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "16749"
                  },
                  {
                    "min": "16751",
                    "max": "142161",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "16751",
                    "gSpan": "128624",
                    "nSpan": "125410"
                  },
                  {
                    "min": "142162",
                    "max": "163378",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "142162",
                    "gSpan": "21760",
                    "nSpan": "21216"
                  },
                  {
                    "min": "163379",
                    "max": "213847",
                    "gLo": "167566",
                    "gHi": "225830",
                    "nLo": "163378",
                    "gSpan": "58264",
                    "nSpan": "50469"
                  },
                  {
                    "min": "213848",
                    "max": "221063",
                    "gLo": "225831",
                    "gHi": "234200",
                    "nLo": "213848",
                    "gSpan": "8369",
                    "nSpan": "7215"
                  },
                  {
                    "min": "221064",
                    "max": "229129",
                    "gLo": "234201",
                    "gHi": "256237",
                    "nLo": "210135",
                    "gSpan": "22036",
                    "nSpan": "18994"
                  },
                  {
                    "min": "229130",
                    "max": "259681",
                    "gLo": "256238",
                    "gHi": "293919",
                    "nLo": "229130",
                    "gSpan": "37681",
                    "nSpan": "30551"
                  },
                  {
                    "min": "259682",
                    "max": "262881",
                    "gLo": "293920",
                    "gHi": "297864",
                    "nLo": "259682",
                    "gSpan": "3944",
                    "nSpan": "3199"
                  },
                  {
                    "min": "262882",
                    "max": "309397",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "262882",
                    "gSpan": "58760",
                    "nSpan": "46515"
                  },
                  {
                    "min": "309398",
                    "max": "583985",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309398",
                    "gSpan": "362635",
                    "nSpan": "274587"
                  },
                  {
                    "min": "583986",
                    "max": "888815",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "583986",
                    "gSpan": "414393",
                    "nSpan": "304829"
                  },
                  {
                    "min": "888816",
                    "max": "1390745",
                    "gLo": "1133656",
                    "gHi": "1881904",
                    "nLo": "888815",
                    "gSpan": "748248",
                    "nSpan": "501930"
                  },
                  {
                    "min": "1390746",
                    "max": "1588445",
                    "gLo": "1881905",
                    "gHi": "2164333",
                    "nLo": "1390745",
                    "gSpan": "282428",
                    "nSpan": "197700"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "17179",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "17178"
                  },
                  {
                    "min": "17180",
                    "max": "145804",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "17180",
                    "gSpan": "128624",
                    "nSpan": "128624"
                  },
                  {
                    "min": "145805",
                    "max": "167565",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "145805",
                    "gSpan": "21760",
                    "nSpan": "21760"
                  },
                  {
                    "min": "167566",
                    "max": "219490",
                    "gLo": "167566",
                    "gHi": "225830",
                    "nLo": "167565",
                    "gSpan": "58264",
                    "nSpan": "51925"
                  },
                  {
                    "min": "219491",
                    "max": "226950",
                    "gLo": "225831",
                    "gHi": "234200",
                    "nLo": "219491",
                    "gSpan": "8369",
                    "nSpan": "7459"
                  },
                  {
                    "min": "226951",
                    "max": "235660",
                    "gLo": "234201",
                    "gHi": "256237",
                    "nLo": "216022",
                    "gSpan": "22036",
                    "nSpan": "19638"
                  },
                  {
                    "min": "235661",
                    "max": "267313",
                    "gLo": "256238",
                    "gHi": "293919",
                    "nLo": "235661",
                    "gSpan": "37681",
                    "nSpan": "31652"
                  },
                  {
                    "min": "267314",
                    "max": "309397",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "262882",
                    "gSpan": "58760",
                    "nSpan": "46515"
                  },
                  {
                    "min": "309398",
                    "max": "583985",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309398",
                    "gSpan": "362635",
                    "nSpan": "274587"
                  },
                  {
                    "min": "583986",
                    "max": "888815",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "583986",
                    "gSpan": "414393",
                    "nSpan": "304829"
                  },
                  {
                    "min": "888816",
                    "max": "1390745",
                    "gLo": "1133656",
                    "gHi": "1881904",
                    "nLo": "888815",
                    "gSpan": "748248",
                    "nSpan": "501930"
                  },
                  {
                    "min": "1390746",
                    "max": "1588445",
                    "gLo": "1881905",
                    "gHi": "2164333",
                    "nLo": "1390745",
                    "gSpan": "282428",
                    "nSpan": "197700"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10548": {
                "0": [
                  {
                    "min": "1",
                    "max": "16749",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "16748"
                  },
                  {
                    "min": "16750",
                    "max": "142152",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "16750",
                    "gSpan": "128624",
                    "nSpan": "125402"
                  },
                  {
                    "min": "142153",
                    "max": "163367",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "142153",
                    "gSpan": "21760",
                    "nSpan": "21214"
                  },
                  {
                    "min": "163368",
                    "max": "213336",
                    "gLo": "167566",
                    "gHi": "225256",
                    "nLo": "163367",
                    "gSpan": "57690",
                    "nSpan": "49969"
                  },
                  {
                    "min": "213337",
                    "max": "221045",
                    "gLo": "225257",
                    "gHi": "234200",
                    "nLo": "213337",
                    "gSpan": "8943",
                    "nSpan": "7708"
                  },
                  {
                    "min": "221046",
                    "max": "229109",
                    "gLo": "234201",
                    "gHi": "256237",
                    "nLo": "210117",
                    "gSpan": "22036",
                    "nSpan": "18992"
                  },
                  {
                    "min": "229110",
                    "max": "259659",
                    "gLo": "256238",
                    "gHi": "293919",
                    "nLo": "229110",
                    "gSpan": "37681",
                    "nSpan": "30549"
                  },
                  {
                    "min": "259660",
                    "max": "262859",
                    "gLo": "293920",
                    "gHi": "297864",
                    "nLo": "259660",
                    "gSpan": "3944",
                    "nSpan": "3199"
                  },
                  {
                    "min": "262860",
                    "max": "309370",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "262860",
                    "gSpan": "58760",
                    "nSpan": "46510"
                  },
                  {
                    "min": "309371",
                    "max": "583932",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309371",
                    "gSpan": "362635",
                    "nSpan": "274561"
                  },
                  {
                    "min": "583933",
                    "max": "888731",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "583933",
                    "gSpan": "414393",
                    "nSpan": "304798"
                  },
                  {
                    "min": "888732",
                    "max": "1387373",
                    "gLo": "1133656",
                    "gHi": "1877088",
                    "nLo": "888731",
                    "gSpan": "743432",
                    "nSpan": "498642"
                  },
                  {
                    "min": "1387374",
                    "max": "1588445",
                    "gLo": "1877089",
                    "gHi": "2164333",
                    "nLo": "1387374",
                    "gSpan": "287244",
                    "nSpan": "201071"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "17179",
                    "gLo": "1",
                    "gHi": "17179",
                    "nLo": "1",
                    "gSpan": "17178",
                    "nSpan": "17178"
                  },
                  {
                    "min": "17180",
                    "max": "145804",
                    "gLo": "17180",
                    "gHi": "145804",
                    "nLo": "17180",
                    "gSpan": "128624",
                    "nSpan": "128624"
                  },
                  {
                    "min": "145805",
                    "max": "167565",
                    "gLo": "145805",
                    "gHi": "167565",
                    "nLo": "145805",
                    "gSpan": "21760",
                    "nSpan": "21760"
                  },
                  {
                    "min": "167566",
                    "max": "218979",
                    "gLo": "167566",
                    "gHi": "225256",
                    "nLo": "167565",
                    "gSpan": "57690",
                    "nSpan": "51414"
                  },
                  {
                    "min": "218980",
                    "max": "226950",
                    "gLo": "225257",
                    "gHi": "234200",
                    "nLo": "218980",
                    "gSpan": "8943",
                    "nSpan": "7970"
                  },
                  {
                    "min": "226951",
                    "max": "235660",
                    "gLo": "234201",
                    "gHi": "256237",
                    "nLo": "216022",
                    "gSpan": "22036",
                    "nSpan": "19638"
                  },
                  {
                    "min": "235661",
                    "max": "267313",
                    "gLo": "256238",
                    "gHi": "293919",
                    "nLo": "235661",
                    "gSpan": "37681",
                    "nSpan": "31652"
                  },
                  {
                    "min": "267314",
                    "max": "309370",
                    "gLo": "297865",
                    "gHi": "356625",
                    "nLo": "262860",
                    "gSpan": "58760",
                    "nSpan": "46510"
                  },
                  {
                    "min": "309371",
                    "max": "583932",
                    "gLo": "356626",
                    "gHi": "719261",
                    "nLo": "309371",
                    "gSpan": "362635",
                    "nSpan": "274561"
                  },
                  {
                    "min": "583933",
                    "max": "888731",
                    "gLo": "719262",
                    "gHi": "1133655",
                    "nLo": "583933",
                    "gSpan": "414393",
                    "nSpan": "304798"
                  },
                  {
                    "min": "888732",
                    "max": "1387373",
                    "gLo": "1133656",
                    "gHi": "1877088",
                    "nLo": "888731",
                    "gSpan": "743432",
                    "nSpan": "498642"
                  },
                  {
                    "min": "1387374",
                    "max": "1588445",
                    "gLo": "1877089",
                    "gHi": "2164333",
                    "nLo": "1387374",
                    "gSpan": "287244",
                    "nSpan": "201071"
                  },
                  {
                    "min": "1588446",
                    "max": "2079028",
                    "gLo": "2164334",
                    "gHi": "2885778",
                    "nLo": "1588446",
                    "gSpan": "721444",
                    "nSpan": "490582"
                  },
                  {
                    "min": "2079029",
                    "max": "5888255",
                    "gLo": "2885779",
                    "gHi": "8657333",
                    "nLo": "2079029",
                    "gSpan": "5771554",
                    "nSpan": "3809226"
                  },
                  {
                    "min": "5888256",
                    "max": "6500260987",
                    "gLo": "8657334",
                    "gHi": "9999999999",
                    "nLo": "5888255",
                    "gSpan": "9991342665",
                    "nSpan": "6494372732"
                  },
                  {
                    "min": "6500260988",
                    "max": "6500260988",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500260988",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              }
            }
          }
        },
        "2026": {
          "monthly": {
            "general": {
              "10000": {
                "0": [
                  {
                    "min": "1",
                    "max": "82453",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "82452"
                  },
                  {
                    "min": "82454",
                    "max": "699826",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "82454",
                    "gSpan": "632391",
                    "nSpan": "617372"
                  },
                  {
                    "min": "699827",
                    "max": "802749",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "699827",
                    "gSpan": "105427",
                    "nSpan": "102922"
                  },
                  {
                    "min": "802750",
                    "max": "920253",
                    "gLo": "822280",
                    "gHi": "957736",
                    "nLo": "802749",
                    "gSpan": "135456",
                    "nSpan": "117504"
                  },
                  {
                    "min": "920254",
                    "max": "1017532",
                    "gLo": "957737",
                    "gHi": "1069882",
                    "nLo": "920252",
                    "gSpan": "112145",
                    "nSpan": "97280"
                  },
                  {
                    "min": "1017533",
                    "max": "1086076",
                    "gLo": "1069883",
                    "gHi": "1149266",
                    "nLo": "1017533",
                    "gSpan": "79383",
                    "nSpan": "68543"
                  },
                  {
                    "min": "1086077",
                    "max": "1127953",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1032512",
                    "gSpan": "110535",
                    "nSpan": "95441"
                  },
                  {
                    "min": "1127954",
                    "max": "1294191",
                    "gLo": "1259803",
                    "gHi": "1464464",
                    "nLo": "1127954",
                    "gSpan": "204661",
                    "nSpan": "166237"
                  },
                  {
                    "min": "1294192",
                    "max": "1523304",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1294192",
                    "gSpan": "288899",
                    "nSpan": "229112"
                  },
                  {
                    "min": "1523305",
                    "max": "2875915",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1523305",
                    "gSpan": "1782918",
                    "nSpan": "1352610"
                  },
                  {
                    "min": "2875916",
                    "max": "4377570",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2875915",
                    "gSpan": "2037384",
                    "nSpan": "1501655"
                  },
                  {
                    "min": "4377571",
                    "max": "6624167",
                    "gLo": "5573669",
                    "gHi": "8915575",
                    "nLo": "4377571",
                    "gSpan": "3341906",
                    "nSpan": "2246596"
                  },
                  {
                    "min": "6624168",
                    "max": "7832000",
                    "gLo": "8915576",
                    "gHi": "10641050",
                    "nLo": "6624168",
                    "gSpan": "1725474",
                    "nSpan": "1207832"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "84459",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "84458"
                  },
                  {
                    "min": "84460",
                    "max": "716851",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "84460",
                    "gSpan": "632391",
                    "nSpan": "632391"
                  },
                  {
                    "min": "716852",
                    "max": "822279",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "716852",
                    "gSpan": "105427",
                    "nSpan": "105427"
                  },
                  {
                    "min": "822280",
                    "max": "942998",
                    "gLo": "822280",
                    "gHi": "957736",
                    "nLo": "822279",
                    "gSpan": "135456",
                    "nSpan": "120719"
                  },
                  {
                    "min": "942999",
                    "max": "1017532",
                    "gLo": "957737",
                    "gHi": "1069882",
                    "nLo": "920252",
                    "gSpan": "112145",
                    "nSpan": "97280"
                  },
                  {
                    "min": "1017533",
                    "max": "1086076",
                    "gLo": "1069883",
                    "gHi": "1149266",
                    "nLo": "1017533",
                    "gSpan": "79383",
                    "nSpan": "68543"
                  },
                  {
                    "min": "1086077",
                    "max": "1127953",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1032512",
                    "gSpan": "110535",
                    "nSpan": "95441"
                  },
                  {
                    "min": "1127954",
                    "max": "1294191",
                    "gLo": "1259803",
                    "gHi": "1464464",
                    "nLo": "1127954",
                    "gSpan": "204661",
                    "nSpan": "166237"
                  },
                  {
                    "min": "1294192",
                    "max": "1523304",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1294192",
                    "gSpan": "288899",
                    "nSpan": "229112"
                  },
                  {
                    "min": "1523305",
                    "max": "2875915",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1523305",
                    "gSpan": "1782918",
                    "nSpan": "1352610"
                  },
                  {
                    "min": "2875916",
                    "max": "4377570",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2875915",
                    "gSpan": "2037384",
                    "nSpan": "1501655"
                  },
                  {
                    "min": "4377571",
                    "max": "6624167",
                    "gLo": "5573669",
                    "gHi": "8915575",
                    "nLo": "4377571",
                    "gSpan": "3341906",
                    "nSpan": "2246596"
                  },
                  {
                    "min": "6624168",
                    "max": "7832000",
                    "gLo": "8915576",
                    "gHi": "10641050",
                    "nLo": "6624168",
                    "gSpan": "1725474",
                    "nSpan": "1207832"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10493": {
                "0": [
                  {
                    "min": "1",
                    "max": "82354",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "82353"
                  },
                  {
                    "min": "82355",
                    "max": "698986",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "82355",
                    "gSpan": "632391",
                    "nSpan": "616631"
                  },
                  {
                    "min": "698987",
                    "max": "801786",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "698987",
                    "gSpan": "105427",
                    "nSpan": "102799"
                  },
                  {
                    "min": "801787",
                    "max": "919132",
                    "gLo": "822280",
                    "gHi": "957736",
                    "nLo": "801786",
                    "gSpan": "135456",
                    "nSpan": "117346"
                  },
                  {
                    "min": "919133",
                    "max": "972722",
                    "gLo": "957737",
                    "gHi": "1019600",
                    "nLo": "919131",
                    "gSpan": "61863",
                    "nSpan": "53591"
                  },
                  {
                    "min": "972723",
                    "max": "1084504",
                    "gLo": "1019601",
                    "gHi": "1149266",
                    "nLo": "972722",
                    "gSpan": "129665",
                    "nSpan": "111782"
                  },
                  {
                    "min": "1084505",
                    "max": "1126230",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1030940",
                    "gSpan": "110535",
                    "nSpan": "95290"
                  },
                  {
                    "min": "1126231",
                    "max": "1292188",
                    "gLo": "1259803",
                    "gHi": "1464464",
                    "nLo": "1126231",
                    "gSpan": "204661",
                    "nSpan": "165957"
                  },
                  {
                    "min": "1292189",
                    "max": "1520905",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1292189",
                    "gSpan": "288899",
                    "nSpan": "228716"
                  },
                  {
                    "min": "1520906",
                    "max": "2871077",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1520906",
                    "gSpan": "1782918",
                    "nSpan": "1350171"
                  },
                  {
                    "min": "2871078",
                    "max": "4369944",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2871077",
                    "gSpan": "2037384",
                    "nSpan": "1498867"
                  },
                  {
                    "min": "4369945",
                    "max": "6330950",
                    "gLo": "5573669",
                    "gHi": "8496693",
                    "nLo": "4369945",
                    "gSpan": "2923024",
                    "nSpan": "1961005"
                  },
                  {
                    "min": "6330951",
                    "max": "7832000",
                    "gLo": "8496694",
                    "gHi": "10641050",
                    "nLo": "6330950",
                    "gSpan": "2144356",
                    "nSpan": "1501050"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "84459",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "84458"
                  },
                  {
                    "min": "84460",
                    "max": "716851",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "84460",
                    "gSpan": "632391",
                    "nSpan": "632391"
                  },
                  {
                    "min": "716852",
                    "max": "822279",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "716852",
                    "gSpan": "105427",
                    "nSpan": "105427"
                  },
                  {
                    "min": "822280",
                    "max": "942998",
                    "gLo": "822280",
                    "gHi": "957736",
                    "nLo": "822279",
                    "gSpan": "135456",
                    "nSpan": "120719"
                  },
                  {
                    "min": "942999",
                    "max": "972722",
                    "gLo": "957737",
                    "gHi": "1019600",
                    "nLo": "919131",
                    "gSpan": "61863",
                    "nSpan": "53591"
                  },
                  {
                    "min": "972723",
                    "max": "1084504",
                    "gLo": "1019601",
                    "gHi": "1149266",
                    "nLo": "972722",
                    "gSpan": "129665",
                    "nSpan": "111782"
                  },
                  {
                    "min": "1084505",
                    "max": "1126230",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1030940",
                    "gSpan": "110535",
                    "nSpan": "95290"
                  },
                  {
                    "min": "1126231",
                    "max": "1292188",
                    "gLo": "1259803",
                    "gHi": "1464464",
                    "nLo": "1126231",
                    "gSpan": "204661",
                    "nSpan": "165957"
                  },
                  {
                    "min": "1292189",
                    "max": "1520905",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1292189",
                    "gSpan": "288899",
                    "nSpan": "228716"
                  },
                  {
                    "min": "1520906",
                    "max": "2871077",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1520906",
                    "gSpan": "1782918",
                    "nSpan": "1350171"
                  },
                  {
                    "min": "2871078",
                    "max": "4369944",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2871077",
                    "gSpan": "2037384",
                    "nSpan": "1498867"
                  },
                  {
                    "min": "4369945",
                    "max": "6330950",
                    "gLo": "5573669",
                    "gHi": "8496693",
                    "nLo": "4369945",
                    "gSpan": "2923024",
                    "nSpan": "1961005"
                  },
                  {
                    "min": "6330951",
                    "max": "7832000",
                    "gLo": "8496694",
                    "gHi": "10641050",
                    "nLo": "6330950",
                    "gSpan": "2144356",
                    "nSpan": "1501050"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10507": {
                "0": [
                  {
                    "min": "1",
                    "max": "82351",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "82350"
                  },
                  {
                    "min": "82352",
                    "max": "698961",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "82352",
                    "gSpan": "632391",
                    "nSpan": "616609"
                  },
                  {
                    "min": "698962",
                    "max": "801759",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "698962",
                    "gSpan": "105427",
                    "nSpan": "102797"
                  },
                  {
                    "min": "801760",
                    "max": "919098",
                    "gLo": "822280",
                    "gHi": "957736",
                    "nLo": "801759",
                    "gSpan": "135456",
                    "nSpan": "117339"
                  },
                  {
                    "min": "919099",
                    "max": "971529",
                    "gLo": "957737",
                    "gHi": "1018263",
                    "nLo": "919099",
                    "gSpan": "60526",
                    "nSpan": "52430"
                  },
                  {
                    "min": "971530",
                    "max": "1084459",
                    "gLo": "1018264",
                    "gHi": "1149266",
                    "nLo": "971530",
                    "gSpan": "131002",
                    "nSpan": "112929"
                  },
                  {
                    "min": "1084460",
                    "max": "1126182",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1030895",
                    "gSpan": "110535",
                    "nSpan": "95287"
                  },
                  {
                    "min": "1126183",
                    "max": "1292131",
                    "gLo": "1259803",
                    "gHi": "1464464",
                    "nLo": "1126183",
                    "gSpan": "204661",
                    "nSpan": "165948"
                  },
                  {
                    "min": "1292132",
                    "max": "1520837",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1292132",
                    "gSpan": "288899",
                    "nSpan": "228705"
                  },
                  {
                    "min": "1520838",
                    "max": "2870941",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1520837",
                    "gSpan": "1782918",
                    "nSpan": "1350104"
                  },
                  {
                    "min": "2870942",
                    "max": "4369726",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2870941",
                    "gSpan": "2037384",
                    "nSpan": "1498785"
                  },
                  {
                    "min": "4369727",
                    "max": "6323012",
                    "gLo": "5573669",
                    "gHi": "8485354",
                    "nLo": "4369727",
                    "gSpan": "2911685",
                    "nSpan": "1953285"
                  },
                  {
                    "min": "6323013",
                    "max": "7832000",
                    "gLo": "8485355",
                    "gHi": "10641050",
                    "nLo": "6323013",
                    "gSpan": "2155695",
                    "nSpan": "1508987"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "84459",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "84458"
                  },
                  {
                    "min": "84460",
                    "max": "716851",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "84460",
                    "gSpan": "632391",
                    "nSpan": "632391"
                  },
                  {
                    "min": "716852",
                    "max": "822279",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "716852",
                    "gSpan": "105427",
                    "nSpan": "105427"
                  },
                  {
                    "min": "822280",
                    "max": "942998",
                    "gLo": "822280",
                    "gHi": "957736",
                    "nLo": "822279",
                    "gSpan": "135456",
                    "nSpan": "120719"
                  },
                  {
                    "min": "942999",
                    "max": "971529",
                    "gLo": "957737",
                    "gHi": "1018263",
                    "nLo": "919099",
                    "gSpan": "60526",
                    "nSpan": "52430"
                  },
                  {
                    "min": "971530",
                    "max": "1084459",
                    "gLo": "1018264",
                    "gHi": "1149266",
                    "nLo": "971530",
                    "gSpan": "131002",
                    "nSpan": "112929"
                  },
                  {
                    "min": "1084460",
                    "max": "1126182",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1030895",
                    "gSpan": "110535",
                    "nSpan": "95287"
                  },
                  {
                    "min": "1126183",
                    "max": "1292131",
                    "gLo": "1259803",
                    "gHi": "1464464",
                    "nLo": "1126183",
                    "gSpan": "204661",
                    "nSpan": "165948"
                  },
                  {
                    "min": "1292132",
                    "max": "1520837",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1292132",
                    "gSpan": "288899",
                    "nSpan": "228705"
                  },
                  {
                    "min": "1520838",
                    "max": "2870941",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1520837",
                    "gSpan": "1782918",
                    "nSpan": "1350104"
                  },
                  {
                    "min": "2870942",
                    "max": "4369726",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2870941",
                    "gSpan": "2037384",
                    "nSpan": "1498785"
                  },
                  {
                    "min": "4369727",
                    "max": "6323012",
                    "gLo": "5573669",
                    "gHi": "8485354",
                    "nLo": "4369727",
                    "gSpan": "2911685",
                    "nSpan": "1953285"
                  },
                  {
                    "min": "6323013",
                    "max": "7832000",
                    "gLo": "8485355",
                    "gHi": "10641050",
                    "nLo": "6323013",
                    "gSpan": "2155695",
                    "nSpan": "1508987"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10521": {
                "0": [
                  {
                    "min": "1",
                    "max": "82349",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "82348"
                  },
                  {
                    "min": "82350",
                    "max": "698938",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "82350",
                    "gSpan": "632391",
                    "nSpan": "616588"
                  },
                  {
                    "min": "698939",
                    "max": "801732",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "698939",
                    "gSpan": "105427",
                    "nSpan": "102793"
                  },
                  {
                    "min": "801733",
                    "max": "919066",
                    "gLo": "822280",
                    "gHi": "957736",
                    "nLo": "801732",
                    "gSpan": "135456",
                    "nSpan": "117334"
                  },
                  {
                    "min": "919067",
                    "max": "970310",
                    "gLo": "957737",
                    "gHi": "1016895",
                    "nLo": "919067",
                    "gSpan": "59158",
                    "nSpan": "51243"
                  },
                  {
                    "min": "970311",
                    "max": "1084415",
                    "gLo": "1016896",
                    "gHi": "1149266",
                    "nLo": "970311",
                    "gSpan": "132370",
                    "nSpan": "114104"
                  },
                  {
                    "min": "1084416",
                    "max": "1126133",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1030851",
                    "gSpan": "110535",
                    "nSpan": "95282"
                  },
                  {
                    "min": "1126134",
                    "max": "1292072",
                    "gLo": "1259803",
                    "gHi": "1464464",
                    "nLo": "1126134",
                    "gSpan": "204661",
                    "nSpan": "165938"
                  },
                  {
                    "min": "1292073",
                    "max": "1520768",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1292073",
                    "gSpan": "288899",
                    "nSpan": "228695"
                  },
                  {
                    "min": "1520769",
                    "max": "2870803",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1520770",
                    "gSpan": "1782918",
                    "nSpan": "1350033"
                  },
                  {
                    "min": "2870804",
                    "max": "4369512",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2870803",
                    "gSpan": "2037384",
                    "nSpan": "1498709"
                  },
                  {
                    "min": "4369513",
                    "max": "6315117",
                    "gLo": "5573669",
                    "gHi": "8474075",
                    "nLo": "4369513",
                    "gSpan": "2900406",
                    "nSpan": "1945604"
                  },
                  {
                    "min": "6315118",
                    "max": "7832000",
                    "gLo": "8474076",
                    "gHi": "10641050",
                    "nLo": "6315118",
                    "gSpan": "2166974",
                    "nSpan": "1516882"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "84459",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "84458"
                  },
                  {
                    "min": "84460",
                    "max": "716851",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "84460",
                    "gSpan": "632391",
                    "nSpan": "632391"
                  },
                  {
                    "min": "716852",
                    "max": "822279",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "716852",
                    "gSpan": "105427",
                    "nSpan": "105427"
                  },
                  {
                    "min": "822280",
                    "max": "942998",
                    "gLo": "822280",
                    "gHi": "957736",
                    "nLo": "822279",
                    "gSpan": "135456",
                    "nSpan": "120719"
                  },
                  {
                    "min": "942999",
                    "max": "970310",
                    "gLo": "957737",
                    "gHi": "1016895",
                    "nLo": "919067",
                    "gSpan": "59158",
                    "nSpan": "51243"
                  },
                  {
                    "min": "970311",
                    "max": "1084415",
                    "gLo": "1016896",
                    "gHi": "1149266",
                    "nLo": "970311",
                    "gSpan": "132370",
                    "nSpan": "114104"
                  },
                  {
                    "min": "1084416",
                    "max": "1126133",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1030851",
                    "gSpan": "110535",
                    "nSpan": "95282"
                  },
                  {
                    "min": "1126134",
                    "max": "1292072",
                    "gLo": "1259803",
                    "gHi": "1464464",
                    "nLo": "1126134",
                    "gSpan": "204661",
                    "nSpan": "165938"
                  },
                  {
                    "min": "1292073",
                    "max": "1520768",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1292073",
                    "gSpan": "288899",
                    "nSpan": "228695"
                  },
                  {
                    "min": "1520769",
                    "max": "2870803",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1520770",
                    "gSpan": "1782918",
                    "nSpan": "1350033"
                  },
                  {
                    "min": "2870804",
                    "max": "4369512",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2870803",
                    "gSpan": "2037384",
                    "nSpan": "1498709"
                  },
                  {
                    "min": "4369513",
                    "max": "6315117",
                    "gLo": "5573669",
                    "gHi": "8474075",
                    "nLo": "4369513",
                    "gSpan": "2900406",
                    "nSpan": "1945604"
                  },
                  {
                    "min": "6315118",
                    "max": "7832000",
                    "gLo": "8474076",
                    "gHi": "10641050",
                    "nLo": "6315118",
                    "gSpan": "2166974",
                    "nSpan": "1516882"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10548": {
                "0": [
                  {
                    "min": "1",
                    "max": "82343",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "82342"
                  },
                  {
                    "min": "82344",
                    "max": "698892",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "82344",
                    "gSpan": "632391",
                    "nSpan": "616548"
                  },
                  {
                    "min": "698893",
                    "max": "801679",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "698893",
                    "gSpan": "105427",
                    "nSpan": "102786"
                  },
                  {
                    "min": "801680",
                    "max": "919006",
                    "gLo": "822280",
                    "gHi": "957736",
                    "nLo": "801679",
                    "gSpan": "135456",
                    "nSpan": "117327"
                  },
                  {
                    "min": "919007",
                    "max": "968007",
                    "gLo": "957737",
                    "gHi": "1014311",
                    "nLo": "919006",
                    "gSpan": "56574",
                    "nSpan": "49001"
                  },
                  {
                    "min": "968008",
                    "max": "1084327",
                    "gLo": "1014312",
                    "gHi": "1149266",
                    "nLo": "968008",
                    "gSpan": "134954",
                    "nSpan": "116319"
                  },
                  {
                    "min": "1084328",
                    "max": "1126038",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1030763",
                    "gSpan": "110535",
                    "nSpan": "95275"
                  },
                  {
                    "min": "1126039",
                    "max": "1291964",
                    "gLo": "1259803",
                    "gHi": "1464464",
                    "nLo": "1126039",
                    "gSpan": "204661",
                    "nSpan": "165925"
                  },
                  {
                    "min": "1291965",
                    "max": "1520637",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1291965",
                    "gSpan": "288899",
                    "nSpan": "228672"
                  },
                  {
                    "min": "1520638",
                    "max": "2870538",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1520638",
                    "gSpan": "1782918",
                    "nSpan": "1349900"
                  },
                  {
                    "min": "2870539",
                    "max": "4369093",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2870538",
                    "gSpan": "2037384",
                    "nSpan": "1498555"
                  },
                  {
                    "min": "4369094",
                    "max": "6299924",
                    "gLo": "5573669",
                    "gHi": "8452370",
                    "nLo": "4369094",
                    "gSpan": "2878701",
                    "nSpan": "1930830"
                  },
                  {
                    "min": "6299925",
                    "max": "7832000",
                    "gLo": "8452371",
                    "gHi": "10641050",
                    "nLo": "6299924",
                    "gSpan": "2188679",
                    "nSpan": "1532076"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "84459",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "84458"
                  },
                  {
                    "min": "84460",
                    "max": "716851",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "84460",
                    "gSpan": "632391",
                    "nSpan": "632391"
                  },
                  {
                    "min": "716852",
                    "max": "822279",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "716852",
                    "gSpan": "105427",
                    "nSpan": "105427"
                  },
                  {
                    "min": "822280",
                    "max": "942998",
                    "gLo": "822280",
                    "gHi": "957736",
                    "nLo": "822279",
                    "gSpan": "135456",
                    "nSpan": "120719"
                  },
                  {
                    "min": "942999",
                    "max": "968007",
                    "gLo": "957737",
                    "gHi": "1014311",
                    "nLo": "919006",
                    "gSpan": "56574",
                    "nSpan": "49001"
                  },
                  {
                    "min": "968008",
                    "max": "1084327",
                    "gLo": "1014312",
                    "gHi": "1149266",
                    "nLo": "968008",
                    "gSpan": "134954",
                    "nSpan": "116319"
                  },
                  {
                    "min": "1084328",
                    "max": "1126038",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1030763",
                    "gSpan": "110535",
                    "nSpan": "95275"
                  },
                  {
                    "min": "1126039",
                    "max": "1291964",
                    "gLo": "1259803",
                    "gHi": "1464464",
                    "nLo": "1126039",
                    "gSpan": "204661",
                    "nSpan": "165925"
                  },
                  {
                    "min": "1291965",
                    "max": "1520637",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1291965",
                    "gSpan": "288899",
                    "nSpan": "228672"
                  },
                  {
                    "min": "1520638",
                    "max": "2870538",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1520638",
                    "gSpan": "1782918",
                    "nSpan": "1349900"
                  },
                  {
                    "min": "2870539",
                    "max": "4369093",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2870538",
                    "gSpan": "2037384",
                    "nSpan": "1498555"
                  },
                  {
                    "min": "4369094",
                    "max": "6299924",
                    "gLo": "5573669",
                    "gHi": "8452370",
                    "nLo": "4369094",
                    "gSpan": "2878701",
                    "nSpan": "1930830"
                  },
                  {
                    "min": "6299925",
                    "max": "7832000",
                    "gLo": "8452371",
                    "gHi": "10641050",
                    "nLo": "6299924",
                    "gSpan": "2188679",
                    "nSpan": "1532076"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              }
            },
            "zlfn": {
              "10000": {
                "0": [
                  {
                    "min": "1",
                    "max": "82453",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "82452"
                  },
                  {
                    "min": "82454",
                    "max": "699826",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "82454",
                    "gSpan": "632391",
                    "nSpan": "617372"
                  },
                  {
                    "min": "699827",
                    "max": "802749",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "699827",
                    "gSpan": "105427",
                    "nSpan": "102922"
                  },
                  {
                    "min": "802750",
                    "max": "1017532",
                    "gLo": "822280",
                    "gHi": "1069882",
                    "nLo": "802749",
                    "gSpan": "247602",
                    "nSpan": "214783"
                  },
                  {
                    "min": "1017533",
                    "max": "1086076",
                    "gLo": "1069883",
                    "gHi": "1149266",
                    "nLo": "1017533",
                    "gSpan": "79383",
                    "nSpan": "68543"
                  },
                  {
                    "min": "1086077",
                    "max": "1127953",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1032512",
                    "gSpan": "110535",
                    "nSpan": "95441"
                  },
                  {
                    "min": "1127954",
                    "max": "1193304",
                    "gLo": "1259803",
                    "gHi": "1340259",
                    "nLo": "1127954",
                    "gSpan": "80456",
                    "nSpan": "65350"
                  },
                  {
                    "min": "1193305",
                    "max": "1294191",
                    "gLo": "1340260",
                    "gHi": "1464464",
                    "nLo": "1193305",
                    "gSpan": "124204",
                    "nSpan": "100886"
                  },
                  {
                    "min": "1294192",
                    "max": "1523304",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1294192",
                    "gSpan": "288899",
                    "nSpan": "229112"
                  },
                  {
                    "min": "1523305",
                    "max": "2875915",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1523305",
                    "gSpan": "1782918",
                    "nSpan": "1352610"
                  },
                  {
                    "min": "2875916",
                    "max": "4377570",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2875915",
                    "gSpan": "2037384",
                    "nSpan": "1501655"
                  },
                  {
                    "min": "4377571",
                    "max": "6624167",
                    "gLo": "5573669",
                    "gHi": "8915575",
                    "nLo": "4377571",
                    "gSpan": "3341906",
                    "nSpan": "2246596"
                  },
                  {
                    "min": "6624168",
                    "max": "7832000",
                    "gLo": "8915576",
                    "gHi": "10641050",
                    "nLo": "6624168",
                    "gSpan": "1725474",
                    "nSpan": "1207832"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "84459",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "84458"
                  },
                  {
                    "min": "84460",
                    "max": "716851",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "84460",
                    "gSpan": "632391",
                    "nSpan": "632391"
                  },
                  {
                    "min": "716852",
                    "max": "822279",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "716852",
                    "gSpan": "105427",
                    "nSpan": "105427"
                  },
                  {
                    "min": "822280",
                    "max": "1042942",
                    "gLo": "822280",
                    "gHi": "1069882",
                    "nLo": "822279",
                    "gSpan": "247602",
                    "nSpan": "220663"
                  },
                  {
                    "min": "1042943",
                    "max": "1113689",
                    "gLo": "1069883",
                    "gHi": "1149266",
                    "nLo": "1042943",
                    "gSpan": "79383",
                    "nSpan": "70746"
                  },
                  {
                    "min": "1113690",
                    "max": "1158634",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1060125",
                    "gSpan": "110535",
                    "nSpan": "98509"
                  },
                  {
                    "min": "1158635",
                    "max": "1226218",
                    "gLo": "1259803",
                    "gHi": "1340259",
                    "nLo": "1158635",
                    "gSpan": "80456",
                    "nSpan": "67583"
                  },
                  {
                    "min": "1226219",
                    "max": "1294191",
                    "gLo": "1340260",
                    "gHi": "1464464",
                    "nLo": "1193305",
                    "gSpan": "124204",
                    "nSpan": "100886"
                  },
                  {
                    "min": "1294192",
                    "max": "1523304",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1294192",
                    "gSpan": "288899",
                    "nSpan": "229112"
                  },
                  {
                    "min": "1523305",
                    "max": "2875915",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1523305",
                    "gSpan": "1782918",
                    "nSpan": "1352610"
                  },
                  {
                    "min": "2875916",
                    "max": "4377570",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2875915",
                    "gSpan": "2037384",
                    "nSpan": "1501655"
                  },
                  {
                    "min": "4377571",
                    "max": "6624167",
                    "gLo": "5573669",
                    "gHi": "8915575",
                    "nLo": "4377571",
                    "gSpan": "3341906",
                    "nSpan": "2246596"
                  },
                  {
                    "min": "6624168",
                    "max": "7832000",
                    "gLo": "8915576",
                    "gHi": "10641050",
                    "nLo": "6624168",
                    "gSpan": "1725474",
                    "nSpan": "1207832"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10493": {
                "0": [
                  {
                    "min": "1",
                    "max": "82354",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "82353"
                  },
                  {
                    "min": "82355",
                    "max": "698986",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "82355",
                    "gSpan": "632391",
                    "nSpan": "616631"
                  },
                  {
                    "min": "698987",
                    "max": "801786",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "698987",
                    "gSpan": "105427",
                    "nSpan": "102799"
                  },
                  {
                    "min": "801787",
                    "max": "972722",
                    "gLo": "822280",
                    "gHi": "1019600",
                    "nLo": "801786",
                    "gSpan": "197320",
                    "nSpan": "170936"
                  },
                  {
                    "min": "972723",
                    "max": "1084504",
                    "gLo": "1019601",
                    "gHi": "1149266",
                    "nLo": "972722",
                    "gSpan": "129665",
                    "nSpan": "111782"
                  },
                  {
                    "min": "1084505",
                    "max": "1126230",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1030940",
                    "gSpan": "110535",
                    "nSpan": "95290"
                  },
                  {
                    "min": "1126231",
                    "max": "1191472",
                    "gLo": "1259803",
                    "gHi": "1340259",
                    "nLo": "1126231",
                    "gSpan": "80456",
                    "nSpan": "65241"
                  },
                  {
                    "min": "1191473",
                    "max": "1292188",
                    "gLo": "1340260",
                    "gHi": "1464464",
                    "nLo": "1191471",
                    "gSpan": "124204",
                    "nSpan": "100717"
                  },
                  {
                    "min": "1292189",
                    "max": "1520905",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1292189",
                    "gSpan": "288899",
                    "nSpan": "228716"
                  },
                  {
                    "min": "1520906",
                    "max": "2871077",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1520906",
                    "gSpan": "1782918",
                    "nSpan": "1350171"
                  },
                  {
                    "min": "2871078",
                    "max": "4369944",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2871077",
                    "gSpan": "2037384",
                    "nSpan": "1498867"
                  },
                  {
                    "min": "4369945",
                    "max": "6330950",
                    "gLo": "5573669",
                    "gHi": "8496693",
                    "nLo": "4369945",
                    "gSpan": "2923024",
                    "nSpan": "1961005"
                  },
                  {
                    "min": "6330951",
                    "max": "7832000",
                    "gLo": "8496694",
                    "gHi": "10641050",
                    "nLo": "6330950",
                    "gSpan": "2144356",
                    "nSpan": "1501050"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "84459",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "84458"
                  },
                  {
                    "min": "84460",
                    "max": "716851",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "84460",
                    "gSpan": "632391",
                    "nSpan": "632391"
                  },
                  {
                    "min": "716852",
                    "max": "822279",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "716852",
                    "gSpan": "105427",
                    "nSpan": "105427"
                  },
                  {
                    "min": "822280",
                    "max": "998131",
                    "gLo": "822280",
                    "gHi": "1019600",
                    "nLo": "822279",
                    "gSpan": "197320",
                    "nSpan": "175852"
                  },
                  {
                    "min": "998132",
                    "max": "1113689",
                    "gLo": "1019601",
                    "gHi": "1149266",
                    "nLo": "998132",
                    "gSpan": "129665",
                    "nSpan": "115557"
                  },
                  {
                    "min": "1113690",
                    "max": "1158634",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1060125",
                    "gSpan": "110535",
                    "nSpan": "98509"
                  },
                  {
                    "min": "1158635",
                    "max": "1226218",
                    "gLo": "1259803",
                    "gHi": "1340259",
                    "nLo": "1158635",
                    "gSpan": "80456",
                    "nSpan": "67583"
                  },
                  {
                    "min": "1226219",
                    "max": "1292188",
                    "gLo": "1340260",
                    "gHi": "1464464",
                    "nLo": "1191471",
                    "gSpan": "124204",
                    "nSpan": "100717"
                  },
                  {
                    "min": "1292189",
                    "max": "1520905",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1292189",
                    "gSpan": "288899",
                    "nSpan": "228716"
                  },
                  {
                    "min": "1520906",
                    "max": "2871077",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1520906",
                    "gSpan": "1782918",
                    "nSpan": "1350171"
                  },
                  {
                    "min": "2871078",
                    "max": "4369944",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2871077",
                    "gSpan": "2037384",
                    "nSpan": "1498867"
                  },
                  {
                    "min": "4369945",
                    "max": "6330950",
                    "gLo": "5573669",
                    "gHi": "8496693",
                    "nLo": "4369945",
                    "gSpan": "2923024",
                    "nSpan": "1961005"
                  },
                  {
                    "min": "6330951",
                    "max": "7832000",
                    "gLo": "8496694",
                    "gHi": "10641050",
                    "nLo": "6330950",
                    "gSpan": "2144356",
                    "nSpan": "1501050"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10507": {
                "0": [
                  {
                    "min": "1",
                    "max": "82351",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "82350"
                  },
                  {
                    "min": "82352",
                    "max": "698961",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "82352",
                    "gSpan": "632391",
                    "nSpan": "616609"
                  },
                  {
                    "min": "698962",
                    "max": "801759",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "698962",
                    "gSpan": "105427",
                    "nSpan": "102797"
                  },
                  {
                    "min": "801760",
                    "max": "971529",
                    "gLo": "822280",
                    "gHi": "1018263",
                    "nLo": "801759",
                    "gSpan": "195983",
                    "nSpan": "169770"
                  },
                  {
                    "min": "971530",
                    "max": "1084459",
                    "gLo": "1018264",
                    "gHi": "1149266",
                    "nLo": "971530",
                    "gSpan": "131002",
                    "nSpan": "112929"
                  },
                  {
                    "min": "1084460",
                    "max": "1126182",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1030895",
                    "gSpan": "110535",
                    "nSpan": "95287"
                  },
                  {
                    "min": "1126183",
                    "max": "1191421",
                    "gLo": "1259803",
                    "gHi": "1340259",
                    "nLo": "1126183",
                    "gSpan": "80456",
                    "nSpan": "65238"
                  },
                  {
                    "min": "1191422",
                    "max": "1292131",
                    "gLo": "1340260",
                    "gHi": "1464464",
                    "nLo": "1191421",
                    "gSpan": "124204",
                    "nSpan": "100710"
                  },
                  {
                    "min": "1292132",
                    "max": "1520837",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1292132",
                    "gSpan": "288899",
                    "nSpan": "228705"
                  },
                  {
                    "min": "1520838",
                    "max": "2870941",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1520837",
                    "gSpan": "1782918",
                    "nSpan": "1350104"
                  },
                  {
                    "min": "2870942",
                    "max": "4369726",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2870941",
                    "gSpan": "2037384",
                    "nSpan": "1498785"
                  },
                  {
                    "min": "4369727",
                    "max": "6323012",
                    "gLo": "5573669",
                    "gHi": "8485354",
                    "nLo": "4369727",
                    "gSpan": "2911685",
                    "nSpan": "1953285"
                  },
                  {
                    "min": "6323013",
                    "max": "7832000",
                    "gLo": "8485355",
                    "gHi": "10641050",
                    "nLo": "6323013",
                    "gSpan": "2155695",
                    "nSpan": "1508987"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "84459",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "84458"
                  },
                  {
                    "min": "84460",
                    "max": "716851",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "84460",
                    "gSpan": "632391",
                    "nSpan": "632391"
                  },
                  {
                    "min": "716852",
                    "max": "822279",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "716852",
                    "gSpan": "105427",
                    "nSpan": "105427"
                  },
                  {
                    "min": "822280",
                    "max": "996939",
                    "gLo": "822280",
                    "gHi": "1018263",
                    "nLo": "822279",
                    "gSpan": "195983",
                    "nSpan": "174660"
                  },
                  {
                    "min": "996940",
                    "max": "1113689",
                    "gLo": "1018264",
                    "gHi": "1149266",
                    "nLo": "996940",
                    "gSpan": "131002",
                    "nSpan": "116749"
                  },
                  {
                    "min": "1113690",
                    "max": "1158634",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1060125",
                    "gSpan": "110535",
                    "nSpan": "98509"
                  },
                  {
                    "min": "1158635",
                    "max": "1226218",
                    "gLo": "1259803",
                    "gHi": "1340259",
                    "nLo": "1158635",
                    "gSpan": "80456",
                    "nSpan": "67583"
                  },
                  {
                    "min": "1226219",
                    "max": "1292131",
                    "gLo": "1340260",
                    "gHi": "1464464",
                    "nLo": "1191421",
                    "gSpan": "124204",
                    "nSpan": "100710"
                  },
                  {
                    "min": "1292132",
                    "max": "1520837",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1292132",
                    "gSpan": "288899",
                    "nSpan": "228705"
                  },
                  {
                    "min": "1520838",
                    "max": "2870941",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1520837",
                    "gSpan": "1782918",
                    "nSpan": "1350104"
                  },
                  {
                    "min": "2870942",
                    "max": "4369726",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2870941",
                    "gSpan": "2037384",
                    "nSpan": "1498785"
                  },
                  {
                    "min": "4369727",
                    "max": "6323012",
                    "gLo": "5573669",
                    "gHi": "8485354",
                    "nLo": "4369727",
                    "gSpan": "2911685",
                    "nSpan": "1953285"
                  },
                  {
                    "min": "6323013",
                    "max": "7832000",
                    "gLo": "8485355",
                    "gHi": "10641050",
                    "nLo": "6323013",
                    "gSpan": "2155695",
                    "nSpan": "1508987"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10521": {
                "0": [
                  {
                    "min": "1",
                    "max": "82349",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "82348"
                  },
                  {
                    "min": "82350",
                    "max": "698938",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "82350",
                    "gSpan": "632391",
                    "nSpan": "616588"
                  },
                  {
                    "min": "698939",
                    "max": "801732",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "698939",
                    "gSpan": "105427",
                    "nSpan": "102793"
                  },
                  {
                    "min": "801733",
                    "max": "970310",
                    "gLo": "822280",
                    "gHi": "1016895",
                    "nLo": "801732",
                    "gSpan": "194615",
                    "nSpan": "168578"
                  },
                  {
                    "min": "970311",
                    "max": "1084415",
                    "gLo": "1016896",
                    "gHi": "1149266",
                    "nLo": "970311",
                    "gSpan": "132370",
                    "nSpan": "114104"
                  },
                  {
                    "min": "1084416",
                    "max": "1126133",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1030851",
                    "gSpan": "110535",
                    "nSpan": "95282"
                  },
                  {
                    "min": "1126134",
                    "max": "1191368",
                    "gLo": "1259803",
                    "gHi": "1340259",
                    "nLo": "1126134",
                    "gSpan": "80456",
                    "nSpan": "65234"
                  },
                  {
                    "min": "1191369",
                    "max": "1292072",
                    "gLo": "1340260",
                    "gHi": "1464464",
                    "nLo": "1191368",
                    "gSpan": "124204",
                    "nSpan": "100704"
                  },
                  {
                    "min": "1292073",
                    "max": "1520768",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1292073",
                    "gSpan": "288899",
                    "nSpan": "228695"
                  },
                  {
                    "min": "1520769",
                    "max": "2870803",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1520770",
                    "gSpan": "1782918",
                    "nSpan": "1350033"
                  },
                  {
                    "min": "2870804",
                    "max": "4369512",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2870803",
                    "gSpan": "2037384",
                    "nSpan": "1498709"
                  },
                  {
                    "min": "4369513",
                    "max": "6315117",
                    "gLo": "5573669",
                    "gHi": "8474075",
                    "nLo": "4369513",
                    "gSpan": "2900406",
                    "nSpan": "1945604"
                  },
                  {
                    "min": "6315118",
                    "max": "7832000",
                    "gLo": "8474076",
                    "gHi": "10641050",
                    "nLo": "6315118",
                    "gSpan": "2166974",
                    "nSpan": "1516882"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "84459",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "84458"
                  },
                  {
                    "min": "84460",
                    "max": "716851",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "84460",
                    "gSpan": "632391",
                    "nSpan": "632391"
                  },
                  {
                    "min": "716852",
                    "max": "822279",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "716852",
                    "gSpan": "105427",
                    "nSpan": "105427"
                  },
                  {
                    "min": "822280",
                    "max": "995720",
                    "gLo": "822280",
                    "gHi": "1016895",
                    "nLo": "822279",
                    "gSpan": "194615",
                    "nSpan": "173441"
                  },
                  {
                    "min": "995721",
                    "max": "1113689",
                    "gLo": "1016896",
                    "gHi": "1149266",
                    "nLo": "995721",
                    "gSpan": "132370",
                    "nSpan": "117968"
                  },
                  {
                    "min": "1113690",
                    "max": "1158634",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1060125",
                    "gSpan": "110535",
                    "nSpan": "98509"
                  },
                  {
                    "min": "1158635",
                    "max": "1226218",
                    "gLo": "1259803",
                    "gHi": "1340259",
                    "nLo": "1158635",
                    "gSpan": "80456",
                    "nSpan": "67583"
                  },
                  {
                    "min": "1226219",
                    "max": "1292072",
                    "gLo": "1340260",
                    "gHi": "1464464",
                    "nLo": "1191368",
                    "gSpan": "124204",
                    "nSpan": "100704"
                  },
                  {
                    "min": "1292073",
                    "max": "1520768",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1292073",
                    "gSpan": "288899",
                    "nSpan": "228695"
                  },
                  {
                    "min": "1520769",
                    "max": "2870803",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1520770",
                    "gSpan": "1782918",
                    "nSpan": "1350033"
                  },
                  {
                    "min": "2870804",
                    "max": "4369512",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2870803",
                    "gSpan": "2037384",
                    "nSpan": "1498709"
                  },
                  {
                    "min": "4369513",
                    "max": "6315117",
                    "gLo": "5573669",
                    "gHi": "8474075",
                    "nLo": "4369513",
                    "gSpan": "2900406",
                    "nSpan": "1945604"
                  },
                  {
                    "min": "6315118",
                    "max": "7832000",
                    "gLo": "8474076",
                    "gHi": "10641050",
                    "nLo": "6315118",
                    "gSpan": "2166974",
                    "nSpan": "1516882"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10548": {
                "0": [
                  {
                    "min": "1",
                    "max": "82343",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "82342"
                  },
                  {
                    "min": "82344",
                    "max": "698892",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "82344",
                    "gSpan": "632391",
                    "nSpan": "616548"
                  },
                  {
                    "min": "698893",
                    "max": "801679",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "698893",
                    "gSpan": "105427",
                    "nSpan": "102786"
                  },
                  {
                    "min": "801680",
                    "max": "968007",
                    "gLo": "822280",
                    "gHi": "1014311",
                    "nLo": "801679",
                    "gSpan": "192031",
                    "nSpan": "166328"
                  },
                  {
                    "min": "968008",
                    "max": "1084327",
                    "gLo": "1014312",
                    "gHi": "1149266",
                    "nLo": "968008",
                    "gSpan": "134954",
                    "nSpan": "116319"
                  },
                  {
                    "min": "1084328",
                    "max": "1126038",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1030763",
                    "gSpan": "110535",
                    "nSpan": "95275"
                  },
                  {
                    "min": "1126039",
                    "max": "1191268",
                    "gLo": "1259803",
                    "gHi": "1340259",
                    "nLo": "1126039",
                    "gSpan": "80456",
                    "nSpan": "65229"
                  },
                  {
                    "min": "1191269",
                    "max": "1291964",
                    "gLo": "1340260",
                    "gHi": "1464464",
                    "nLo": "1191269",
                    "gSpan": "124204",
                    "nSpan": "100695"
                  },
                  {
                    "min": "1291965",
                    "max": "1520637",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1291965",
                    "gSpan": "288899",
                    "nSpan": "228672"
                  },
                  {
                    "min": "1520638",
                    "max": "2870538",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1520638",
                    "gSpan": "1782918",
                    "nSpan": "1349900"
                  },
                  {
                    "min": "2870539",
                    "max": "4369093",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2870538",
                    "gSpan": "2037384",
                    "nSpan": "1498555"
                  },
                  {
                    "min": "4369094",
                    "max": "6299924",
                    "gLo": "5573669",
                    "gHi": "8452370",
                    "nLo": "4369094",
                    "gSpan": "2878701",
                    "nSpan": "1930830"
                  },
                  {
                    "min": "6299925",
                    "max": "7832000",
                    "gLo": "8452371",
                    "gHi": "10641050",
                    "nLo": "6299924",
                    "gSpan": "2188679",
                    "nSpan": "1532076"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "84459",
                    "gLo": "1",
                    "gHi": "84459",
                    "nLo": "1",
                    "gSpan": "84458",
                    "nSpan": "84458"
                  },
                  {
                    "min": "84460",
                    "max": "716851",
                    "gLo": "84460",
                    "gHi": "716851",
                    "nLo": "84460",
                    "gSpan": "632391",
                    "nSpan": "632391"
                  },
                  {
                    "min": "716852",
                    "max": "822279",
                    "gLo": "716852",
                    "gHi": "822279",
                    "nLo": "716852",
                    "gSpan": "105427",
                    "nSpan": "105427"
                  },
                  {
                    "min": "822280",
                    "max": "993417",
                    "gLo": "822280",
                    "gHi": "1014311",
                    "nLo": "822279",
                    "gSpan": "192031",
                    "nSpan": "171138"
                  },
                  {
                    "min": "993418",
                    "max": "1113689",
                    "gLo": "1014312",
                    "gHi": "1149266",
                    "nLo": "993418",
                    "gSpan": "134954",
                    "nSpan": "120271"
                  },
                  {
                    "min": "1113690",
                    "max": "1158634",
                    "gLo": "1149267",
                    "gHi": "1259802",
                    "nLo": "1060125",
                    "gSpan": "110535",
                    "nSpan": "98509"
                  },
                  {
                    "min": "1158635",
                    "max": "1226218",
                    "gLo": "1259803",
                    "gHi": "1340259",
                    "nLo": "1158635",
                    "gSpan": "80456",
                    "nSpan": "67583"
                  },
                  {
                    "min": "1226219",
                    "max": "1291964",
                    "gLo": "1340260",
                    "gHi": "1464464",
                    "nLo": "1191269",
                    "gSpan": "124204",
                    "nSpan": "100695"
                  },
                  {
                    "min": "1291965",
                    "max": "1520637",
                    "gLo": "1464465",
                    "gHi": "1753364",
                    "nLo": "1291965",
                    "gSpan": "288899",
                    "nSpan": "228672"
                  },
                  {
                    "min": "1520638",
                    "max": "2870538",
                    "gLo": "1753365",
                    "gHi": "3536283",
                    "nLo": "1520638",
                    "gSpan": "1782918",
                    "nSpan": "1349900"
                  },
                  {
                    "min": "2870539",
                    "max": "4369093",
                    "gLo": "3536284",
                    "gHi": "5573668",
                    "nLo": "2870538",
                    "gSpan": "2037384",
                    "nSpan": "1498555"
                  },
                  {
                    "min": "4369094",
                    "max": "6299924",
                    "gLo": "5573669",
                    "gHi": "8452370",
                    "nLo": "4369094",
                    "gSpan": "2878701",
                    "nSpan": "1930830"
                  },
                  {
                    "min": "6299925",
                    "max": "7832000",
                    "gLo": "8452371",
                    "gHi": "10641050",
                    "nLo": "6299924",
                    "gSpan": "2188679",
                    "nSpan": "1532076"
                  },
                  {
                    "min": "7832001",
                    "max": "10243971",
                    "gLo": "10641051",
                    "gHi": "14188066",
                    "nLo": "7832001",
                    "gSpan": "3547015",
                    "nSpan": "2411970"
                  },
                  {
                    "min": "10243972",
                    "max": "28972218",
                    "gLo": "14188067",
                    "gHi": "42564199",
                    "nLo": "10243971",
                    "gSpan": "28376132",
                    "nSpan": "18728247"
                  },
                  {
                    "min": "28972219",
                    "max": "6501305488",
                    "gLo": "42564200",
                    "gHi": "9999999999",
                    "nLo": "28972219",
                    "gSpan": "9957435799",
                    "nSpan": "6472333269"
                  },
                  {
                    "min": "6501305489",
                    "max": "6501305489",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6501305489",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              }
            }
          },
          "quincenal": {
            "general": {
              "10000": {
                "0": [
                  {
                    "min": "1",
                    "max": "40685",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "40684"
                  },
                  {
                    "min": "40686",
                    "max": "345309",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "40686",
                    "gSpan": "312034",
                    "nSpan": "304623"
                  },
                  {
                    "min": "345310",
                    "max": "396092",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "345310",
                    "gSpan": "52017",
                    "nSpan": "50782"
                  },
                  {
                    "min": "396093",
                    "max": "454071",
                    "gLo": "405728",
                    "gHi": "472567",
                    "nLo": "396090",
                    "gSpan": "66839",
                    "nSpan": "57981"
                  },
                  {
                    "min": "454072",
                    "max": "502071",
                    "gLo": "472568",
                    "gHi": "527902",
                    "nLo": "454072",
                    "gSpan": "55334",
                    "nSpan": "47999"
                  },
                  {
                    "min": "502072",
                    "max": "535891",
                    "gLo": "527903",
                    "gHi": "567072",
                    "nLo": "502072",
                    "gSpan": "39169",
                    "nSpan": "33819"
                  },
                  {
                    "min": "535892",
                    "max": "556556",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "509462",
                    "gSpan": "54540",
                    "nSpan": "47094"
                  },
                  {
                    "min": "556557",
                    "max": "638582",
                    "gLo": "621614",
                    "gHi": "722597",
                    "nLo": "556558",
                    "gSpan": "100983",
                    "nSpan": "82024"
                  },
                  {
                    "min": "638583",
                    "max": "751630",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "638582",
                    "gSpan": "142549",
                    "nSpan": "113048"
                  },
                  {
                    "min": "751631",
                    "max": "1419038",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "751632",
                    "gSpan": "879728",
                    "nSpan": "667406"
                  },
                  {
                    "min": "1419039",
                    "max": "2159985",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1419038",
                    "gSpan": "1005288",
                    "nSpan": "740947"
                  },
                  {
                    "min": "2159986",
                    "max": "3268502",
                    "gLo": "2750166",
                    "gHi": "4399132",
                    "nLo": "2159986",
                    "gSpan": "1648966",
                    "nSpan": "1108516"
                  },
                  {
                    "min": "3268503",
                    "max": "3864472",
                    "gLo": "4399133",
                    "gHi": "5250518",
                    "nLo": "3268503",
                    "gSpan": "851385",
                    "nSpan": "595969"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "41674",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "41673"
                  },
                  {
                    "min": "41675",
                    "max": "353709",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "41675",
                    "gSpan": "312034",
                    "nSpan": "312034"
                  },
                  {
                    "min": "353710",
                    "max": "405727",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "353710",
                    "gSpan": "52017",
                    "nSpan": "52017"
                  },
                  {
                    "min": "405728",
                    "max": "465294",
                    "gLo": "405728",
                    "gHi": "472567",
                    "nLo": "405727",
                    "gSpan": "66839",
                    "nSpan": "59567"
                  },
                  {
                    "min": "465295",
                    "max": "502071",
                    "gLo": "472568",
                    "gHi": "527902",
                    "nLo": "454072",
                    "gSpan": "55334",
                    "nSpan": "47999"
                  },
                  {
                    "min": "502072",
                    "max": "535891",
                    "gLo": "527903",
                    "gHi": "567072",
                    "nLo": "502072",
                    "gSpan": "39169",
                    "nSpan": "33819"
                  },
                  {
                    "min": "535892",
                    "max": "556556",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "509462",
                    "gSpan": "54540",
                    "nSpan": "47094"
                  },
                  {
                    "min": "556557",
                    "max": "638582",
                    "gLo": "621614",
                    "gHi": "722597",
                    "nLo": "556558",
                    "gSpan": "100983",
                    "nSpan": "82024"
                  },
                  {
                    "min": "638583",
                    "max": "751630",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "638582",
                    "gSpan": "142549",
                    "nSpan": "113048"
                  },
                  {
                    "min": "751631",
                    "max": "1419038",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "751632",
                    "gSpan": "879728",
                    "nSpan": "667406"
                  },
                  {
                    "min": "1419039",
                    "max": "2159985",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1419038",
                    "gSpan": "1005288",
                    "nSpan": "740947"
                  },
                  {
                    "min": "2159986",
                    "max": "3268502",
                    "gLo": "2750166",
                    "gHi": "4399132",
                    "nLo": "2159986",
                    "gSpan": "1648966",
                    "nSpan": "1108516"
                  },
                  {
                    "min": "3268503",
                    "max": "3864472",
                    "gLo": "4399133",
                    "gHi": "5250518",
                    "nLo": "3268503",
                    "gSpan": "851385",
                    "nSpan": "595969"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10493": {
                "0": [
                  {
                    "min": "1",
                    "max": "40636",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "40635"
                  },
                  {
                    "min": "40637",
                    "max": "344893",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "40637",
                    "gSpan": "312034",
                    "nSpan": "304256"
                  },
                  {
                    "min": "344894",
                    "max": "395617",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "344894",
                    "gSpan": "52017",
                    "nSpan": "50723"
                  },
                  {
                    "min": "395618",
                    "max": "453518",
                    "gLo": "405728",
                    "gHi": "472567",
                    "nLo": "395615",
                    "gSpan": "66839",
                    "nSpan": "57903"
                  },
                  {
                    "min": "453519",
                    "max": "479960",
                    "gLo": "472568",
                    "gHi": "503092",
                    "nLo": "453517",
                    "gSpan": "30524",
                    "nSpan": "26443"
                  },
                  {
                    "min": "479961",
                    "max": "535116",
                    "gLo": "503093",
                    "gHi": "567072",
                    "nLo": "479961",
                    "gSpan": "63979",
                    "nSpan": "55155"
                  },
                  {
                    "min": "535117",
                    "max": "555705",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "508687",
                    "gSpan": "54540",
                    "nSpan": "47018"
                  },
                  {
                    "min": "555706",
                    "max": "637593",
                    "gLo": "621614",
                    "gHi": "722597",
                    "nLo": "555707",
                    "gSpan": "100983",
                    "nSpan": "81886"
                  },
                  {
                    "min": "637594",
                    "max": "750446",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "637593",
                    "gSpan": "142549",
                    "nSpan": "112853"
                  },
                  {
                    "min": "750447",
                    "max": "1416650",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "750447",
                    "gSpan": "879728",
                    "nSpan": "666203"
                  },
                  {
                    "min": "1416651",
                    "max": "2156222",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1416650",
                    "gSpan": "1005288",
                    "nSpan": "739572"
                  },
                  {
                    "min": "2156223",
                    "max": "3123823",
                    "gLo": "2750166",
                    "gHi": "4192447",
                    "nLo": "2156223",
                    "gSpan": "1442281",
                    "nSpan": "967600"
                  },
                  {
                    "min": "3123824",
                    "max": "3864472",
                    "gLo": "4192448",
                    "gHi": "5250518",
                    "nLo": "3123823",
                    "gSpan": "1058070",
                    "nSpan": "740649"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "41674",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "41673"
                  },
                  {
                    "min": "41675",
                    "max": "353709",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "41675",
                    "gSpan": "312034",
                    "nSpan": "312034"
                  },
                  {
                    "min": "353710",
                    "max": "405727",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "353710",
                    "gSpan": "52017",
                    "nSpan": "52017"
                  },
                  {
                    "min": "405728",
                    "max": "465294",
                    "gLo": "405728",
                    "gHi": "472567",
                    "nLo": "405727",
                    "gSpan": "66839",
                    "nSpan": "59567"
                  },
                  {
                    "min": "465295",
                    "max": "479960",
                    "gLo": "472568",
                    "gHi": "503092",
                    "nLo": "453517",
                    "gSpan": "30524",
                    "nSpan": "26443"
                  },
                  {
                    "min": "479961",
                    "max": "535116",
                    "gLo": "503093",
                    "gHi": "567072",
                    "nLo": "479961",
                    "gSpan": "63979",
                    "nSpan": "55155"
                  },
                  {
                    "min": "535117",
                    "max": "555705",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "508687",
                    "gSpan": "54540",
                    "nSpan": "47018"
                  },
                  {
                    "min": "555706",
                    "max": "637593",
                    "gLo": "621614",
                    "gHi": "722597",
                    "nLo": "555707",
                    "gSpan": "100983",
                    "nSpan": "81886"
                  },
                  {
                    "min": "637594",
                    "max": "750446",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "637593",
                    "gSpan": "142549",
                    "nSpan": "112853"
                  },
                  {
                    "min": "750447",
                    "max": "1416650",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "750447",
                    "gSpan": "879728",
                    "nSpan": "666203"
                  },
                  {
                    "min": "1416651",
                    "max": "2156222",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1416650",
                    "gSpan": "1005288",
                    "nSpan": "739572"
                  },
                  {
                    "min": "2156223",
                    "max": "3123823",
                    "gLo": "2750166",
                    "gHi": "4192447",
                    "nLo": "2156223",
                    "gSpan": "1442281",
                    "nSpan": "967600"
                  },
                  {
                    "min": "3123824",
                    "max": "3864472",
                    "gLo": "4192448",
                    "gHi": "5250518",
                    "nLo": "3123823",
                    "gSpan": "1058070",
                    "nSpan": "740649"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10507": {
                "0": [
                  {
                    "min": "1",
                    "max": "40634",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "40633"
                  },
                  {
                    "min": "40635",
                    "max": "344882",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "40635",
                    "gSpan": "312034",
                    "nSpan": "304247"
                  },
                  {
                    "min": "344883",
                    "max": "395602",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "344883",
                    "gSpan": "52017",
                    "nSpan": "50719"
                  },
                  {
                    "min": "395603",
                    "max": "453502",
                    "gLo": "405728",
                    "gHi": "472567",
                    "nLo": "395602",
                    "gSpan": "66839",
                    "nSpan": "57900"
                  },
                  {
                    "min": "453503",
                    "max": "479372",
                    "gLo": "472568",
                    "gHi": "502432",
                    "nLo": "453503",
                    "gSpan": "29864",
                    "nSpan": "25869"
                  },
                  {
                    "min": "479373",
                    "max": "535094",
                    "gLo": "502433",
                    "gHi": "567072",
                    "nLo": "479373",
                    "gSpan": "64639",
                    "nSpan": "55721"
                  },
                  {
                    "min": "535095",
                    "max": "555681",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "508665",
                    "gSpan": "54540",
                    "nSpan": "47016"
                  },
                  {
                    "min": "555682",
                    "max": "637566",
                    "gLo": "621614",
                    "gHi": "722597",
                    "nLo": "555683",
                    "gSpan": "100983",
                    "nSpan": "81883"
                  },
                  {
                    "min": "637567",
                    "max": "750413",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "637566",
                    "gSpan": "142549",
                    "nSpan": "112847"
                  },
                  {
                    "min": "750414",
                    "max": "1416583",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "750415",
                    "gSpan": "879728",
                    "nSpan": "666168"
                  },
                  {
                    "min": "1416584",
                    "max": "2156115",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1416583",
                    "gSpan": "1005288",
                    "nSpan": "739532"
                  },
                  {
                    "min": "2156116",
                    "max": "3119906",
                    "gLo": "2750166",
                    "gHi": "4186852",
                    "nLo": "2156116",
                    "gSpan": "1436686",
                    "nSpan": "963790"
                  },
                  {
                    "min": "3119907",
                    "max": "3864472",
                    "gLo": "4186853",
                    "gHi": "5250518",
                    "nLo": "3119907",
                    "gSpan": "1063665",
                    "nSpan": "744565"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "41674",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "41673"
                  },
                  {
                    "min": "41675",
                    "max": "353709",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "41675",
                    "gSpan": "312034",
                    "nSpan": "312034"
                  },
                  {
                    "min": "353710",
                    "max": "405727",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "353710",
                    "gSpan": "52017",
                    "nSpan": "52017"
                  },
                  {
                    "min": "405728",
                    "max": "465294",
                    "gLo": "405728",
                    "gHi": "472567",
                    "nLo": "405727",
                    "gSpan": "66839",
                    "nSpan": "59567"
                  },
                  {
                    "min": "465295",
                    "max": "479372",
                    "gLo": "472568",
                    "gHi": "502432",
                    "nLo": "453503",
                    "gSpan": "29864",
                    "nSpan": "25869"
                  },
                  {
                    "min": "479373",
                    "max": "535094",
                    "gLo": "502433",
                    "gHi": "567072",
                    "nLo": "479373",
                    "gSpan": "64639",
                    "nSpan": "55721"
                  },
                  {
                    "min": "535095",
                    "max": "555681",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "508665",
                    "gSpan": "54540",
                    "nSpan": "47016"
                  },
                  {
                    "min": "555682",
                    "max": "637566",
                    "gLo": "621614",
                    "gHi": "722597",
                    "nLo": "555683",
                    "gSpan": "100983",
                    "nSpan": "81883"
                  },
                  {
                    "min": "637567",
                    "max": "750413",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "637566",
                    "gSpan": "142549",
                    "nSpan": "112847"
                  },
                  {
                    "min": "750414",
                    "max": "1416583",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "750415",
                    "gSpan": "879728",
                    "nSpan": "666168"
                  },
                  {
                    "min": "1416584",
                    "max": "2156115",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1416583",
                    "gSpan": "1005288",
                    "nSpan": "739532"
                  },
                  {
                    "min": "2156116",
                    "max": "3119906",
                    "gLo": "2750166",
                    "gHi": "4186852",
                    "nLo": "2156116",
                    "gSpan": "1436686",
                    "nSpan": "963790"
                  },
                  {
                    "min": "3119907",
                    "max": "3864472",
                    "gLo": "4186853",
                    "gHi": "5250518",
                    "nLo": "3119907",
                    "gSpan": "1063665",
                    "nSpan": "744565"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10521": {
                "0": [
                  {
                    "min": "1",
                    "max": "40633",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "40632"
                  },
                  {
                    "min": "40634",
                    "max": "344870",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "40634",
                    "gSpan": "312034",
                    "nSpan": "304236"
                  },
                  {
                    "min": "344871",
                    "max": "395589",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "344871",
                    "gSpan": "52017",
                    "nSpan": "50718"
                  },
                  {
                    "min": "395590",
                    "max": "453487",
                    "gLo": "405728",
                    "gHi": "472567",
                    "nLo": "395589",
                    "gSpan": "66839",
                    "nSpan": "57898"
                  },
                  {
                    "min": "453488",
                    "max": "478770",
                    "gLo": "472568",
                    "gHi": "501757",
                    "nLo": "453488",
                    "gSpan": "29189",
                    "nSpan": "25282"
                  },
                  {
                    "min": "478771",
                    "max": "535072",
                    "gLo": "501758",
                    "gHi": "567072",
                    "nLo": "478771",
                    "gSpan": "65314",
                    "nSpan": "56301"
                  },
                  {
                    "min": "535073",
                    "max": "555656",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "508643",
                    "gSpan": "54540",
                    "nSpan": "47013"
                  },
                  {
                    "min": "555657",
                    "max": "637536",
                    "gLo": "621614",
                    "gHi": "722597",
                    "nLo": "555658",
                    "gSpan": "100983",
                    "nSpan": "81878"
                  },
                  {
                    "min": "637537",
                    "max": "750379",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "637536",
                    "gSpan": "142549",
                    "nSpan": "112843"
                  },
                  {
                    "min": "750380",
                    "max": "1416514",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "750381",
                    "gSpan": "879728",
                    "nSpan": "666133"
                  },
                  {
                    "min": "1416515",
                    "max": "2156009",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1416514",
                    "gSpan": "1005288",
                    "nSpan": "739495"
                  },
                  {
                    "min": "2156010",
                    "max": "3116011",
                    "gLo": "2750166",
                    "gHi": "4181287",
                    "nLo": "2156010",
                    "gSpan": "1431121",
                    "nSpan": "960001"
                  },
                  {
                    "min": "3116012",
                    "max": "3864472",
                    "gLo": "4181288",
                    "gHi": "5250518",
                    "nLo": "3116011",
                    "gSpan": "1069230",
                    "nSpan": "748461"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "41674",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "41673"
                  },
                  {
                    "min": "41675",
                    "max": "353709",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "41675",
                    "gSpan": "312034",
                    "nSpan": "312034"
                  },
                  {
                    "min": "353710",
                    "max": "405727",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "353710",
                    "gSpan": "52017",
                    "nSpan": "52017"
                  },
                  {
                    "min": "405728",
                    "max": "465294",
                    "gLo": "405728",
                    "gHi": "472567",
                    "nLo": "405727",
                    "gSpan": "66839",
                    "nSpan": "59567"
                  },
                  {
                    "min": "465295",
                    "max": "478770",
                    "gLo": "472568",
                    "gHi": "501757",
                    "nLo": "453488",
                    "gSpan": "29189",
                    "nSpan": "25282"
                  },
                  {
                    "min": "478771",
                    "max": "535072",
                    "gLo": "501758",
                    "gHi": "567072",
                    "nLo": "478771",
                    "gSpan": "65314",
                    "nSpan": "56301"
                  },
                  {
                    "min": "535073",
                    "max": "555656",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "508643",
                    "gSpan": "54540",
                    "nSpan": "47013"
                  },
                  {
                    "min": "555657",
                    "max": "637536",
                    "gLo": "621614",
                    "gHi": "722597",
                    "nLo": "555658",
                    "gSpan": "100983",
                    "nSpan": "81878"
                  },
                  {
                    "min": "637537",
                    "max": "750379",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "637536",
                    "gSpan": "142549",
                    "nSpan": "112843"
                  },
                  {
                    "min": "750380",
                    "max": "1416514",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "750381",
                    "gSpan": "879728",
                    "nSpan": "666133"
                  },
                  {
                    "min": "1416515",
                    "max": "2156009",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1416514",
                    "gSpan": "1005288",
                    "nSpan": "739495"
                  },
                  {
                    "min": "2156010",
                    "max": "3116011",
                    "gLo": "2750166",
                    "gHi": "4181287",
                    "nLo": "2156010",
                    "gSpan": "1431121",
                    "nSpan": "960001"
                  },
                  {
                    "min": "3116012",
                    "max": "3864472",
                    "gLo": "4181288",
                    "gHi": "5250518",
                    "nLo": "3116011",
                    "gSpan": "1069230",
                    "nSpan": "748461"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10548": {
                "0": [
                  {
                    "min": "1",
                    "max": "40630",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "40629"
                  },
                  {
                    "min": "40631",
                    "max": "344848",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "40631",
                    "gSpan": "312034",
                    "nSpan": "304217"
                  },
                  {
                    "min": "344849",
                    "max": "395563",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "344849",
                    "gSpan": "52017",
                    "nSpan": "50714"
                  },
                  {
                    "min": "395564",
                    "max": "453456",
                    "gLo": "405728",
                    "gHi": "472567",
                    "nLo": "395562",
                    "gSpan": "66839",
                    "nSpan": "57894"
                  },
                  {
                    "min": "453457",
                    "max": "477634",
                    "gLo": "472568",
                    "gHi": "500482",
                    "nLo": "453457",
                    "gSpan": "27914",
                    "nSpan": "24177"
                  },
                  {
                    "min": "477635",
                    "max": "535031",
                    "gLo": "500483",
                    "gHi": "567072",
                    "nLo": "477635",
                    "gSpan": "66589",
                    "nSpan": "57396"
                  },
                  {
                    "min": "535032",
                    "max": "555611",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "508602",
                    "gSpan": "54540",
                    "nSpan": "47009"
                  },
                  {
                    "min": "555612",
                    "max": "637483",
                    "gLo": "621614",
                    "gHi": "722597",
                    "nLo": "555613",
                    "gSpan": "100983",
                    "nSpan": "81870"
                  },
                  {
                    "min": "637484",
                    "max": "750315",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "637483",
                    "gSpan": "142549",
                    "nSpan": "112832"
                  },
                  {
                    "min": "750316",
                    "max": "1416384",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "750316",
                    "gSpan": "879728",
                    "nSpan": "666068"
                  },
                  {
                    "min": "1416385",
                    "max": "2155803",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1416384",
                    "gSpan": "1005288",
                    "nSpan": "739419"
                  },
                  {
                    "min": "2155804",
                    "max": "3108515",
                    "gLo": "2750166",
                    "gHi": "4170577",
                    "nLo": "2155804",
                    "gSpan": "1420411",
                    "nSpan": "952711"
                  },
                  {
                    "min": "3108516",
                    "max": "3864472",
                    "gLo": "4170578",
                    "gHi": "5250518",
                    "nLo": "3108514",
                    "gSpan": "1079940",
                    "nSpan": "755958"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "41674",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "41673"
                  },
                  {
                    "min": "41675",
                    "max": "353709",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "41675",
                    "gSpan": "312034",
                    "nSpan": "312034"
                  },
                  {
                    "min": "353710",
                    "max": "405727",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "353710",
                    "gSpan": "52017",
                    "nSpan": "52017"
                  },
                  {
                    "min": "405728",
                    "max": "465294",
                    "gLo": "405728",
                    "gHi": "472567",
                    "nLo": "405727",
                    "gSpan": "66839",
                    "nSpan": "59567"
                  },
                  {
                    "min": "465295",
                    "max": "477634",
                    "gLo": "472568",
                    "gHi": "500482",
                    "nLo": "453457",
                    "gSpan": "27914",
                    "nSpan": "24177"
                  },
                  {
                    "min": "477635",
                    "max": "535031",
                    "gLo": "500483",
                    "gHi": "567072",
                    "nLo": "477635",
                    "gSpan": "66589",
                    "nSpan": "57396"
                  },
                  {
                    "min": "535032",
                    "max": "555611",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "508602",
                    "gSpan": "54540",
                    "nSpan": "47009"
                  },
                  {
                    "min": "555612",
                    "max": "637483",
                    "gLo": "621614",
                    "gHi": "722597",
                    "nLo": "555613",
                    "gSpan": "100983",
                    "nSpan": "81870"
                  },
                  {
                    "min": "637484",
                    "max": "750315",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "637483",
                    "gSpan": "142549",
                    "nSpan": "112832"
                  },
                  {
                    "min": "750316",
                    "max": "1416384",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "750316",
                    "gSpan": "879728",
                    "nSpan": "666068"
                  },
                  {
                    "min": "1416385",
                    "max": "2155803",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1416384",
                    "gSpan": "1005288",
                    "nSpan": "739419"
                  },
                  {
                    "min": "2155804",
                    "max": "3108515",
                    "gLo": "2750166",
                    "gHi": "4170577",
                    "nLo": "2155804",
                    "gSpan": "1420411",
                    "nSpan": "952711"
                  },
                  {
                    "min": "3108516",
                    "max": "3864472",
                    "gLo": "4170578",
                    "gHi": "5250518",
                    "nLo": "3108514",
                    "gSpan": "1079940",
                    "nSpan": "755958"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              }
            },
            "zlfn": {
              "10000": {
                "0": [
                  {
                    "min": "1",
                    "max": "40685",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "40684"
                  },
                  {
                    "min": "40686",
                    "max": "345309",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "40686",
                    "gSpan": "312034",
                    "nSpan": "304623"
                  },
                  {
                    "min": "345310",
                    "max": "396092",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "345310",
                    "gSpan": "52017",
                    "nSpan": "50782"
                  },
                  {
                    "min": "396093",
                    "max": "502071",
                    "gLo": "405728",
                    "gHi": "527902",
                    "nLo": "396090",
                    "gSpan": "122174",
                    "nSpan": "105981"
                  },
                  {
                    "min": "502072",
                    "max": "535891",
                    "gLo": "527903",
                    "gHi": "567072",
                    "nLo": "502072",
                    "gSpan": "39169",
                    "nSpan": "33819"
                  },
                  {
                    "min": "535892",
                    "max": "556556",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "509462",
                    "gSpan": "54540",
                    "nSpan": "47094"
                  },
                  {
                    "min": "556557",
                    "max": "588802",
                    "gLo": "621614",
                    "gHi": "661312",
                    "nLo": "556558",
                    "gSpan": "39698",
                    "nSpan": "32244"
                  },
                  {
                    "min": "588803",
                    "max": "638582",
                    "gLo": "661313",
                    "gHi": "722597",
                    "nLo": "588803",
                    "gSpan": "61284",
                    "nSpan": "49779"
                  },
                  {
                    "min": "638583",
                    "max": "751630",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "638582",
                    "gSpan": "142549",
                    "nSpan": "113048"
                  },
                  {
                    "min": "751631",
                    "max": "1419038",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "751632",
                    "gSpan": "879728",
                    "nSpan": "667406"
                  },
                  {
                    "min": "1419039",
                    "max": "2159985",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1419038",
                    "gSpan": "1005288",
                    "nSpan": "740947"
                  },
                  {
                    "min": "2159986",
                    "max": "3268502",
                    "gLo": "2750166",
                    "gHi": "4399132",
                    "nLo": "2159986",
                    "gSpan": "1648966",
                    "nSpan": "1108516"
                  },
                  {
                    "min": "3268503",
                    "max": "3864472",
                    "gLo": "4399133",
                    "gHi": "5250518",
                    "nLo": "3268503",
                    "gSpan": "851385",
                    "nSpan": "595969"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "41674",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "41673"
                  },
                  {
                    "min": "41675",
                    "max": "353709",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "41675",
                    "gSpan": "312034",
                    "nSpan": "312034"
                  },
                  {
                    "min": "353710",
                    "max": "405727",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "353710",
                    "gSpan": "52017",
                    "nSpan": "52017"
                  },
                  {
                    "min": "405728",
                    "max": "514609",
                    "gLo": "405728",
                    "gHi": "527902",
                    "nLo": "405727",
                    "gSpan": "122174",
                    "nSpan": "108882"
                  },
                  {
                    "min": "514610",
                    "max": "549517",
                    "gLo": "527903",
                    "gHi": "567072",
                    "nLo": "514610",
                    "gSpan": "39169",
                    "nSpan": "34907"
                  },
                  {
                    "min": "549518",
                    "max": "571694",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "523088",
                    "gSpan": "54540",
                    "nSpan": "48606"
                  },
                  {
                    "min": "571695",
                    "max": "605042",
                    "gLo": "621614",
                    "gHi": "661312",
                    "nLo": "571696",
                    "gSpan": "39698",
                    "nSpan": "33346"
                  },
                  {
                    "min": "605043",
                    "max": "638582",
                    "gLo": "661313",
                    "gHi": "722597",
                    "nLo": "588803",
                    "gSpan": "61284",
                    "nSpan": "49779"
                  },
                  {
                    "min": "638583",
                    "max": "751630",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "638582",
                    "gSpan": "142549",
                    "nSpan": "113048"
                  },
                  {
                    "min": "751631",
                    "max": "1419038",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "751632",
                    "gSpan": "879728",
                    "nSpan": "667406"
                  },
                  {
                    "min": "1419039",
                    "max": "2159985",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1419038",
                    "gSpan": "1005288",
                    "nSpan": "740947"
                  },
                  {
                    "min": "2159986",
                    "max": "3268502",
                    "gLo": "2750166",
                    "gHi": "4399132",
                    "nLo": "2159986",
                    "gSpan": "1648966",
                    "nSpan": "1108516"
                  },
                  {
                    "min": "3268503",
                    "max": "3864472",
                    "gLo": "4399133",
                    "gHi": "5250518",
                    "nLo": "3268503",
                    "gSpan": "851385",
                    "nSpan": "595969"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10493": {
                "0": [
                  {
                    "min": "1",
                    "max": "40636",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "40635"
                  },
                  {
                    "min": "40637",
                    "max": "344893",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "40637",
                    "gSpan": "312034",
                    "nSpan": "304256"
                  },
                  {
                    "min": "344894",
                    "max": "395617",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "344894",
                    "gSpan": "52017",
                    "nSpan": "50723"
                  },
                  {
                    "min": "395618",
                    "max": "479960",
                    "gLo": "405728",
                    "gHi": "503092",
                    "nLo": "395615",
                    "gSpan": "97364",
                    "nSpan": "84345"
                  },
                  {
                    "min": "479961",
                    "max": "535116",
                    "gLo": "503093",
                    "gHi": "567072",
                    "nLo": "479961",
                    "gSpan": "63979",
                    "nSpan": "55155"
                  },
                  {
                    "min": "535117",
                    "max": "555705",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "508687",
                    "gSpan": "54540",
                    "nSpan": "47018"
                  },
                  {
                    "min": "555706",
                    "max": "587898",
                    "gLo": "621614",
                    "gHi": "661312",
                    "nLo": "555707",
                    "gSpan": "39698",
                    "nSpan": "32191"
                  },
                  {
                    "min": "587899",
                    "max": "637593",
                    "gLo": "661313",
                    "gHi": "722597",
                    "nLo": "587898",
                    "gSpan": "61284",
                    "nSpan": "49695"
                  },
                  {
                    "min": "637594",
                    "max": "750446",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "637593",
                    "gSpan": "142549",
                    "nSpan": "112853"
                  },
                  {
                    "min": "750447",
                    "max": "1416650",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "750447",
                    "gSpan": "879728",
                    "nSpan": "666203"
                  },
                  {
                    "min": "1416651",
                    "max": "2156222",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1416650",
                    "gSpan": "1005288",
                    "nSpan": "739572"
                  },
                  {
                    "min": "2156223",
                    "max": "3123823",
                    "gLo": "2750166",
                    "gHi": "4192447",
                    "nLo": "2156223",
                    "gSpan": "1442281",
                    "nSpan": "967600"
                  },
                  {
                    "min": "3123824",
                    "max": "3864472",
                    "gLo": "4192448",
                    "gHi": "5250518",
                    "nLo": "3123823",
                    "gSpan": "1058070",
                    "nSpan": "740649"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "41674",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "41673"
                  },
                  {
                    "min": "41675",
                    "max": "353709",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "41675",
                    "gSpan": "312034",
                    "nSpan": "312034"
                  },
                  {
                    "min": "353710",
                    "max": "405727",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "353710",
                    "gSpan": "52017",
                    "nSpan": "52017"
                  },
                  {
                    "min": "405728",
                    "max": "492498",
                    "gLo": "405728",
                    "gHi": "503092",
                    "nLo": "405727",
                    "gSpan": "97364",
                    "nSpan": "86771"
                  },
                  {
                    "min": "492499",
                    "max": "549517",
                    "gLo": "503093",
                    "gHi": "567072",
                    "nLo": "492499",
                    "gSpan": "63979",
                    "nSpan": "57018"
                  },
                  {
                    "min": "549518",
                    "max": "571694",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "523088",
                    "gSpan": "54540",
                    "nSpan": "48606"
                  },
                  {
                    "min": "571695",
                    "max": "605042",
                    "gLo": "621614",
                    "gHi": "661312",
                    "nLo": "571696",
                    "gSpan": "39698",
                    "nSpan": "33346"
                  },
                  {
                    "min": "605043",
                    "max": "637593",
                    "gLo": "661313",
                    "gHi": "722597",
                    "nLo": "587898",
                    "gSpan": "61284",
                    "nSpan": "49695"
                  },
                  {
                    "min": "637594",
                    "max": "750446",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "637593",
                    "gSpan": "142549",
                    "nSpan": "112853"
                  },
                  {
                    "min": "750447",
                    "max": "1416650",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "750447",
                    "gSpan": "879728",
                    "nSpan": "666203"
                  },
                  {
                    "min": "1416651",
                    "max": "2156222",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1416650",
                    "gSpan": "1005288",
                    "nSpan": "739572"
                  },
                  {
                    "min": "2156223",
                    "max": "3123823",
                    "gLo": "2750166",
                    "gHi": "4192447",
                    "nLo": "2156223",
                    "gSpan": "1442281",
                    "nSpan": "967600"
                  },
                  {
                    "min": "3123824",
                    "max": "3864472",
                    "gLo": "4192448",
                    "gHi": "5250518",
                    "nLo": "3123823",
                    "gSpan": "1058070",
                    "nSpan": "740649"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10507": {
                "0": [
                  {
                    "min": "1",
                    "max": "40634",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "40633"
                  },
                  {
                    "min": "40635",
                    "max": "344882",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "40635",
                    "gSpan": "312034",
                    "nSpan": "304247"
                  },
                  {
                    "min": "344883",
                    "max": "395602",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "344883",
                    "gSpan": "52017",
                    "nSpan": "50719"
                  },
                  {
                    "min": "395603",
                    "max": "479372",
                    "gLo": "405728",
                    "gHi": "502432",
                    "nLo": "395602",
                    "gSpan": "96704",
                    "nSpan": "83770"
                  },
                  {
                    "min": "479373",
                    "max": "535094",
                    "gLo": "502433",
                    "gHi": "567072",
                    "nLo": "479373",
                    "gSpan": "64639",
                    "nSpan": "55721"
                  },
                  {
                    "min": "535095",
                    "max": "555681",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "508665",
                    "gSpan": "54540",
                    "nSpan": "47016"
                  },
                  {
                    "min": "555682",
                    "max": "587871",
                    "gLo": "621614",
                    "gHi": "661312",
                    "nLo": "555683",
                    "gSpan": "39698",
                    "nSpan": "32188"
                  },
                  {
                    "min": "587872",
                    "max": "637566",
                    "gLo": "661313",
                    "gHi": "722597",
                    "nLo": "587872",
                    "gSpan": "61284",
                    "nSpan": "49694"
                  },
                  {
                    "min": "637567",
                    "max": "750413",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "637566",
                    "gSpan": "142549",
                    "nSpan": "112847"
                  },
                  {
                    "min": "750414",
                    "max": "1416583",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "750415",
                    "gSpan": "879728",
                    "nSpan": "666168"
                  },
                  {
                    "min": "1416584",
                    "max": "2156115",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1416583",
                    "gSpan": "1005288",
                    "nSpan": "739532"
                  },
                  {
                    "min": "2156116",
                    "max": "3119906",
                    "gLo": "2750166",
                    "gHi": "4186852",
                    "nLo": "2156116",
                    "gSpan": "1436686",
                    "nSpan": "963790"
                  },
                  {
                    "min": "3119907",
                    "max": "3864472",
                    "gLo": "4186853",
                    "gHi": "5250518",
                    "nLo": "3119907",
                    "gSpan": "1063665",
                    "nSpan": "744565"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "41674",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "41673"
                  },
                  {
                    "min": "41675",
                    "max": "353709",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "41675",
                    "gSpan": "312034",
                    "nSpan": "312034"
                  },
                  {
                    "min": "353710",
                    "max": "405727",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "353710",
                    "gSpan": "52017",
                    "nSpan": "52017"
                  },
                  {
                    "min": "405728",
                    "max": "491910",
                    "gLo": "405728",
                    "gHi": "502432",
                    "nLo": "405727",
                    "gSpan": "96704",
                    "nSpan": "86183"
                  },
                  {
                    "min": "491911",
                    "max": "549517",
                    "gLo": "502433",
                    "gHi": "567072",
                    "nLo": "491911",
                    "gSpan": "64639",
                    "nSpan": "57606"
                  },
                  {
                    "min": "549518",
                    "max": "571694",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "523088",
                    "gSpan": "54540",
                    "nSpan": "48606"
                  },
                  {
                    "min": "571695",
                    "max": "605042",
                    "gLo": "621614",
                    "gHi": "661312",
                    "nLo": "571696",
                    "gSpan": "39698",
                    "nSpan": "33346"
                  },
                  {
                    "min": "605043",
                    "max": "637566",
                    "gLo": "661313",
                    "gHi": "722597",
                    "nLo": "587872",
                    "gSpan": "61284",
                    "nSpan": "49694"
                  },
                  {
                    "min": "637567",
                    "max": "750413",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "637566",
                    "gSpan": "142549",
                    "nSpan": "112847"
                  },
                  {
                    "min": "750414",
                    "max": "1416583",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "750415",
                    "gSpan": "879728",
                    "nSpan": "666168"
                  },
                  {
                    "min": "1416584",
                    "max": "2156115",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1416583",
                    "gSpan": "1005288",
                    "nSpan": "739532"
                  },
                  {
                    "min": "2156116",
                    "max": "3119906",
                    "gLo": "2750166",
                    "gHi": "4186852",
                    "nLo": "2156116",
                    "gSpan": "1436686",
                    "nSpan": "963790"
                  },
                  {
                    "min": "3119907",
                    "max": "3864472",
                    "gLo": "4186853",
                    "gHi": "5250518",
                    "nLo": "3119907",
                    "gSpan": "1063665",
                    "nSpan": "744565"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10521": {
                "0": [
                  {
                    "min": "1",
                    "max": "40633",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "40632"
                  },
                  {
                    "min": "40634",
                    "max": "344870",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "40634",
                    "gSpan": "312034",
                    "nSpan": "304236"
                  },
                  {
                    "min": "344871",
                    "max": "395589",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "344871",
                    "gSpan": "52017",
                    "nSpan": "50718"
                  },
                  {
                    "min": "395590",
                    "max": "478770",
                    "gLo": "405728",
                    "gHi": "501757",
                    "nLo": "395589",
                    "gSpan": "96029",
                    "nSpan": "83181"
                  },
                  {
                    "min": "478771",
                    "max": "535072",
                    "gLo": "501758",
                    "gHi": "567072",
                    "nLo": "478771",
                    "gSpan": "65314",
                    "nSpan": "56301"
                  },
                  {
                    "min": "535073",
                    "max": "555656",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "508643",
                    "gSpan": "54540",
                    "nSpan": "47013"
                  },
                  {
                    "min": "555657",
                    "max": "587847",
                    "gLo": "621614",
                    "gHi": "661312",
                    "nLo": "555658",
                    "gSpan": "39698",
                    "nSpan": "32189"
                  },
                  {
                    "min": "587848",
                    "max": "637536",
                    "gLo": "661313",
                    "gHi": "722597",
                    "nLo": "587847",
                    "gSpan": "61284",
                    "nSpan": "49689"
                  },
                  {
                    "min": "637537",
                    "max": "750379",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "637536",
                    "gSpan": "142549",
                    "nSpan": "112843"
                  },
                  {
                    "min": "750380",
                    "max": "1416514",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "750381",
                    "gSpan": "879728",
                    "nSpan": "666133"
                  },
                  {
                    "min": "1416515",
                    "max": "2156009",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1416514",
                    "gSpan": "1005288",
                    "nSpan": "739495"
                  },
                  {
                    "min": "2156010",
                    "max": "3116011",
                    "gLo": "2750166",
                    "gHi": "4181287",
                    "nLo": "2156010",
                    "gSpan": "1431121",
                    "nSpan": "960001"
                  },
                  {
                    "min": "3116012",
                    "max": "3864472",
                    "gLo": "4181288",
                    "gHi": "5250518",
                    "nLo": "3116011",
                    "gSpan": "1069230",
                    "nSpan": "748461"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "41674",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "41673"
                  },
                  {
                    "min": "41675",
                    "max": "353709",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "41675",
                    "gSpan": "312034",
                    "nSpan": "312034"
                  },
                  {
                    "min": "353710",
                    "max": "405727",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "353710",
                    "gSpan": "52017",
                    "nSpan": "52017"
                  },
                  {
                    "min": "405728",
                    "max": "491308",
                    "gLo": "405728",
                    "gHi": "501757",
                    "nLo": "405727",
                    "gSpan": "96029",
                    "nSpan": "85581"
                  },
                  {
                    "min": "491309",
                    "max": "549517",
                    "gLo": "501758",
                    "gHi": "567072",
                    "nLo": "491309",
                    "gSpan": "65314",
                    "nSpan": "58208"
                  },
                  {
                    "min": "549518",
                    "max": "571694",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "523088",
                    "gSpan": "54540",
                    "nSpan": "48606"
                  },
                  {
                    "min": "571695",
                    "max": "605042",
                    "gLo": "621614",
                    "gHi": "661312",
                    "nLo": "571696",
                    "gSpan": "39698",
                    "nSpan": "33346"
                  },
                  {
                    "min": "605043",
                    "max": "637536",
                    "gLo": "661313",
                    "gHi": "722597",
                    "nLo": "587847",
                    "gSpan": "61284",
                    "nSpan": "49689"
                  },
                  {
                    "min": "637537",
                    "max": "750379",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "637536",
                    "gSpan": "142549",
                    "nSpan": "112843"
                  },
                  {
                    "min": "750380",
                    "max": "1416514",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "750381",
                    "gSpan": "879728",
                    "nSpan": "666133"
                  },
                  {
                    "min": "1416515",
                    "max": "2156009",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1416514",
                    "gSpan": "1005288",
                    "nSpan": "739495"
                  },
                  {
                    "min": "2156010",
                    "max": "3116011",
                    "gLo": "2750166",
                    "gHi": "4181287",
                    "nLo": "2156010",
                    "gSpan": "1431121",
                    "nSpan": "960001"
                  },
                  {
                    "min": "3116012",
                    "max": "3864472",
                    "gLo": "4181288",
                    "gHi": "5250518",
                    "nLo": "3116011",
                    "gSpan": "1069230",
                    "nSpan": "748461"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10548": {
                "0": [
                  {
                    "min": "1",
                    "max": "40630",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "40629"
                  },
                  {
                    "min": "40631",
                    "max": "344848",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "40631",
                    "gSpan": "312034",
                    "nSpan": "304217"
                  },
                  {
                    "min": "344849",
                    "max": "395563",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "344849",
                    "gSpan": "52017",
                    "nSpan": "50714"
                  },
                  {
                    "min": "395564",
                    "max": "477634",
                    "gLo": "405728",
                    "gHi": "500482",
                    "nLo": "395562",
                    "gSpan": "94754",
                    "nSpan": "82072"
                  },
                  {
                    "min": "477635",
                    "max": "535031",
                    "gLo": "500483",
                    "gHi": "567072",
                    "nLo": "477635",
                    "gSpan": "66589",
                    "nSpan": "57396"
                  },
                  {
                    "min": "535032",
                    "max": "555611",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "508602",
                    "gSpan": "54540",
                    "nSpan": "47009"
                  },
                  {
                    "min": "555612",
                    "max": "587796",
                    "gLo": "621614",
                    "gHi": "661312",
                    "nLo": "555613",
                    "gSpan": "39698",
                    "nSpan": "32183"
                  },
                  {
                    "min": "587797",
                    "max": "637483",
                    "gLo": "661313",
                    "gHi": "722597",
                    "nLo": "587796",
                    "gSpan": "61284",
                    "nSpan": "49687"
                  },
                  {
                    "min": "637484",
                    "max": "750315",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "637483",
                    "gSpan": "142549",
                    "nSpan": "112832"
                  },
                  {
                    "min": "750316",
                    "max": "1416384",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "750316",
                    "gSpan": "879728",
                    "nSpan": "666068"
                  },
                  {
                    "min": "1416385",
                    "max": "2155803",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1416384",
                    "gSpan": "1005288",
                    "nSpan": "739419"
                  },
                  {
                    "min": "2155804",
                    "max": "3108515",
                    "gLo": "2750166",
                    "gHi": "4170577",
                    "nLo": "2155804",
                    "gSpan": "1420411",
                    "nSpan": "952711"
                  },
                  {
                    "min": "3108516",
                    "max": "3864472",
                    "gLo": "4170578",
                    "gHi": "5250518",
                    "nLo": "3108514",
                    "gSpan": "1079940",
                    "nSpan": "755958"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "41674",
                    "gLo": "1",
                    "gHi": "41674",
                    "nLo": "1",
                    "gSpan": "41673",
                    "nSpan": "41673"
                  },
                  {
                    "min": "41675",
                    "max": "353709",
                    "gLo": "41675",
                    "gHi": "353709",
                    "nLo": "41675",
                    "gSpan": "312034",
                    "nSpan": "312034"
                  },
                  {
                    "min": "353710",
                    "max": "405727",
                    "gLo": "353710",
                    "gHi": "405727",
                    "nLo": "353710",
                    "gSpan": "52017",
                    "nSpan": "52017"
                  },
                  {
                    "min": "405728",
                    "max": "490172",
                    "gLo": "405728",
                    "gHi": "500482",
                    "nLo": "405727",
                    "gSpan": "94754",
                    "nSpan": "84445"
                  },
                  {
                    "min": "490173",
                    "max": "549517",
                    "gLo": "500483",
                    "gHi": "567072",
                    "nLo": "490173",
                    "gSpan": "66589",
                    "nSpan": "59344"
                  },
                  {
                    "min": "549518",
                    "max": "571694",
                    "gLo": "567073",
                    "gHi": "621613",
                    "nLo": "523088",
                    "gSpan": "54540",
                    "nSpan": "48606"
                  },
                  {
                    "min": "571695",
                    "max": "605042",
                    "gLo": "621614",
                    "gHi": "661312",
                    "nLo": "571696",
                    "gSpan": "39698",
                    "nSpan": "33346"
                  },
                  {
                    "min": "605043",
                    "max": "637483",
                    "gLo": "661313",
                    "gHi": "722597",
                    "nLo": "587796",
                    "gSpan": "61284",
                    "nSpan": "49687"
                  },
                  {
                    "min": "637484",
                    "max": "750315",
                    "gLo": "722598",
                    "gHi": "865147",
                    "nLo": "637483",
                    "gSpan": "142549",
                    "nSpan": "112832"
                  },
                  {
                    "min": "750316",
                    "max": "1416384",
                    "gLo": "865148",
                    "gHi": "1744876",
                    "nLo": "750316",
                    "gSpan": "879728",
                    "nSpan": "666068"
                  },
                  {
                    "min": "1416385",
                    "max": "2155803",
                    "gLo": "1744877",
                    "gHi": "2750165",
                    "nLo": "1416384",
                    "gSpan": "1005288",
                    "nSpan": "739419"
                  },
                  {
                    "min": "2155804",
                    "max": "3108515",
                    "gLo": "2750166",
                    "gHi": "4170577",
                    "nLo": "2155804",
                    "gSpan": "1420411",
                    "nSpan": "952711"
                  },
                  {
                    "min": "3108516",
                    "max": "3864472",
                    "gLo": "4170578",
                    "gHi": "5250518",
                    "nLo": "3108514",
                    "gSpan": "1079940",
                    "nSpan": "755958"
                  },
                  {
                    "min": "3864473",
                    "max": "5054590",
                    "gLo": "5250519",
                    "gHi": "7000690",
                    "nLo": "3864474",
                    "gSpan": "1750171",
                    "nSpan": "1190116"
                  },
                  {
                    "min": "5054591",
                    "max": "14295501",
                    "gLo": "7000691",
                    "gHi": "21002072",
                    "nLo": "5054590",
                    "gSpan": "14001381",
                    "nSpan": "9240911"
                  },
                  {
                    "min": "14295502",
                    "max": "6500644154",
                    "gLo": "21002073",
                    "gHi": "9999999999",
                    "nLo": "14295502",
                    "gSpan": "9978997926",
                    "nSpan": "6486348652"
                  },
                  {
                    "min": "6500644155",
                    "max": "6500644155",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500644155",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              }
            }
          },
          "semanal": {
            "general": {
              "10000": {
                "0": [
                  {
                    "min": "1",
                    "max": "18985",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "18984"
                  },
                  {
                    "min": "18986",
                    "max": "161143",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "18986",
                    "gSpan": "145615",
                    "nSpan": "142157"
                  },
                  {
                    "min": "161144",
                    "max": "184847",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "161144",
                    "gSpan": "24278",
                    "nSpan": "23703"
                  },
                  {
                    "min": "184848",
                    "max": "211900",
                    "gLo": "189344",
                    "gHi": "220531",
                    "nLo": "184847",
                    "gSpan": "31187",
                    "nSpan": "27053"
                  },
                  {
                    "min": "211901",
                    "max": "234300",
                    "gLo": "220532",
                    "gHi": "246354",
                    "nLo": "211901",
                    "gSpan": "25822",
                    "nSpan": "22399"
                  },
                  {
                    "min": "234301",
                    "max": "250083",
                    "gLo": "246355",
                    "gHi": "264633",
                    "nLo": "234300",
                    "gSpan": "18278",
                    "nSpan": "15783"
                  },
                  {
                    "min": "250084",
                    "max": "259727",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "237750",
                    "gSpan": "25452",
                    "nSpan": "21977"
                  },
                  {
                    "min": "259728",
                    "max": "298004",
                    "gLo": "290087",
                    "gHi": "337212",
                    "nLo": "259728",
                    "gSpan": "47125",
                    "nSpan": "38276"
                  },
                  {
                    "min": "298005",
                    "max": "350761",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "298005",
                    "gSpan": "66522",
                    "nSpan": "52756"
                  },
                  {
                    "min": "350762",
                    "max": "662217",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350762",
                    "gSpan": "410540",
                    "nSpan": "311455"
                  },
                  {
                    "min": "662218",
                    "max": "1007993",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "662217",
                    "gSpan": "469133",
                    "nSpan": "345776"
                  },
                  {
                    "min": "1007994",
                    "max": "1525303",
                    "gLo": "1283411",
                    "gHi": "2052928",
                    "nLo": "1007994",
                    "gSpan": "769517",
                    "nSpan": "517309"
                  },
                  {
                    "min": "1525304",
                    "max": "1803423",
                    "gLo": "2052929",
                    "gHi": "2450242",
                    "nLo": "1525304",
                    "gSpan": "397313",
                    "nSpan": "278119"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "19448",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "19447"
                  },
                  {
                    "min": "19449",
                    "max": "165064",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "19449",
                    "gSpan": "145615",
                    "nSpan": "145615"
                  },
                  {
                    "min": "165065",
                    "max": "189343",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "165065",
                    "gSpan": "24278",
                    "nSpan": "24278"
                  },
                  {
                    "min": "189344",
                    "max": "217137",
                    "gLo": "189344",
                    "gHi": "220531",
                    "nLo": "189343",
                    "gSpan": "31187",
                    "nSpan": "27794"
                  },
                  {
                    "min": "217138",
                    "max": "234300",
                    "gLo": "220532",
                    "gHi": "246354",
                    "nLo": "211901",
                    "gSpan": "25822",
                    "nSpan": "22399"
                  },
                  {
                    "min": "234301",
                    "max": "250083",
                    "gLo": "246355",
                    "gHi": "264633",
                    "nLo": "234300",
                    "gSpan": "18278",
                    "nSpan": "15783"
                  },
                  {
                    "min": "250084",
                    "max": "259727",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "237750",
                    "gSpan": "25452",
                    "nSpan": "21977"
                  },
                  {
                    "min": "259728",
                    "max": "298004",
                    "gLo": "290087",
                    "gHi": "337212",
                    "nLo": "259728",
                    "gSpan": "47125",
                    "nSpan": "38276"
                  },
                  {
                    "min": "298005",
                    "max": "350761",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "298005",
                    "gSpan": "66522",
                    "nSpan": "52756"
                  },
                  {
                    "min": "350762",
                    "max": "662217",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350762",
                    "gSpan": "410540",
                    "nSpan": "311455"
                  },
                  {
                    "min": "662218",
                    "max": "1007993",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "662217",
                    "gSpan": "469133",
                    "nSpan": "345776"
                  },
                  {
                    "min": "1007994",
                    "max": "1525303",
                    "gLo": "1283411",
                    "gHi": "2052928",
                    "nLo": "1007994",
                    "gSpan": "769517",
                    "nSpan": "517309"
                  },
                  {
                    "min": "1525304",
                    "max": "1803423",
                    "gLo": "2052929",
                    "gHi": "2450242",
                    "nLo": "1525304",
                    "gSpan": "397313",
                    "nSpan": "278119"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10493": {
                "0": [
                  {
                    "min": "1",
                    "max": "18962",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "18961"
                  },
                  {
                    "min": "18963",
                    "max": "160951",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "18963",
                    "gSpan": "145615",
                    "nSpan": "141988"
                  },
                  {
                    "min": "160952",
                    "max": "184624",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "160950",
                    "gSpan": "24278",
                    "nSpan": "23674"
                  },
                  {
                    "min": "184625",
                    "max": "211642",
                    "gLo": "189344",
                    "gHi": "220531",
                    "nLo": "184624",
                    "gSpan": "31187",
                    "nSpan": "27018"
                  },
                  {
                    "min": "211643",
                    "max": "223981",
                    "gLo": "220532",
                    "gHi": "234776",
                    "nLo": "211642",
                    "gSpan": "14244",
                    "nSpan": "12339"
                  },
                  {
                    "min": "223982",
                    "max": "249721",
                    "gLo": "234777",
                    "gHi": "264633",
                    "nLo": "223981",
                    "gSpan": "29856",
                    "nSpan": "25740"
                  },
                  {
                    "min": "249722",
                    "max": "259331",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "237388",
                    "gSpan": "25452",
                    "nSpan": "21943"
                  },
                  {
                    "min": "259332",
                    "max": "297543",
                    "gLo": "290087",
                    "gHi": "337212",
                    "nLo": "259332",
                    "gSpan": "47125",
                    "nSpan": "38211"
                  },
                  {
                    "min": "297544",
                    "max": "350208",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "297544",
                    "gSpan": "66522",
                    "nSpan": "52664"
                  },
                  {
                    "min": "350209",
                    "max": "661105",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350209",
                    "gSpan": "410540",
                    "nSpan": "310896"
                  },
                  {
                    "min": "661106",
                    "max": "1006237",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "661105",
                    "gSpan": "469133",
                    "nSpan": "345132"
                  },
                  {
                    "min": "1006238",
                    "max": "1457786",
                    "gLo": "1283411",
                    "gHi": "1956475",
                    "nLo": "1006238",
                    "gSpan": "673064",
                    "nSpan": "451548"
                  },
                  {
                    "min": "1457787",
                    "max": "1803423",
                    "gLo": "1956476",
                    "gHi": "2450242",
                    "nLo": "1457786",
                    "gSpan": "493766",
                    "nSpan": "345637"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "19448",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "19447"
                  },
                  {
                    "min": "19449",
                    "max": "165064",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "19449",
                    "gSpan": "145615",
                    "nSpan": "145615"
                  },
                  {
                    "min": "165065",
                    "max": "189343",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "165065",
                    "gSpan": "24278",
                    "nSpan": "24278"
                  },
                  {
                    "min": "189344",
                    "max": "217137",
                    "gLo": "189344",
                    "gHi": "220531",
                    "nLo": "189343",
                    "gSpan": "31187",
                    "nSpan": "27794"
                  },
                  {
                    "min": "217138",
                    "max": "223981",
                    "gLo": "220532",
                    "gHi": "234776",
                    "nLo": "211642",
                    "gSpan": "14244",
                    "nSpan": "12339"
                  },
                  {
                    "min": "223982",
                    "max": "249721",
                    "gLo": "234777",
                    "gHi": "264633",
                    "nLo": "223981",
                    "gSpan": "29856",
                    "nSpan": "25740"
                  },
                  {
                    "min": "249722",
                    "max": "259331",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "237388",
                    "gSpan": "25452",
                    "nSpan": "21943"
                  },
                  {
                    "min": "259332",
                    "max": "297543",
                    "gLo": "290087",
                    "gHi": "337212",
                    "nLo": "259332",
                    "gSpan": "47125",
                    "nSpan": "38211"
                  },
                  {
                    "min": "297544",
                    "max": "350208",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "297544",
                    "gSpan": "66522",
                    "nSpan": "52664"
                  },
                  {
                    "min": "350209",
                    "max": "661105",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350209",
                    "gSpan": "410540",
                    "nSpan": "310896"
                  },
                  {
                    "min": "661106",
                    "max": "1006237",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "661105",
                    "gSpan": "469133",
                    "nSpan": "345132"
                  },
                  {
                    "min": "1006238",
                    "max": "1457786",
                    "gLo": "1283411",
                    "gHi": "1956475",
                    "nLo": "1006238",
                    "gSpan": "673064",
                    "nSpan": "451548"
                  },
                  {
                    "min": "1457787",
                    "max": "1803423",
                    "gLo": "1956476",
                    "gHi": "2450242",
                    "nLo": "1457786",
                    "gSpan": "493766",
                    "nSpan": "345637"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10507": {
                "0": [
                  {
                    "min": "1",
                    "max": "18962",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "18961"
                  },
                  {
                    "min": "18963",
                    "max": "160945",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "18963",
                    "gSpan": "145615",
                    "nSpan": "141982"
                  },
                  {
                    "min": "160946",
                    "max": "184619",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "160946",
                    "gSpan": "24278",
                    "nSpan": "23673"
                  },
                  {
                    "min": "184620",
                    "max": "211634",
                    "gLo": "189344",
                    "gHi": "220531",
                    "nLo": "184619",
                    "gSpan": "31187",
                    "nSpan": "27015"
                  },
                  {
                    "min": "211635",
                    "max": "223707",
                    "gLo": "220532",
                    "gHi": "234468",
                    "nLo": "211635",
                    "gSpan": "13936",
                    "nSpan": "12072"
                  },
                  {
                    "min": "223708",
                    "max": "249710",
                    "gLo": "234469",
                    "gHi": "264633",
                    "nLo": "223707",
                    "gSpan": "30164",
                    "nSpan": "26003"
                  },
                  {
                    "min": "249711",
                    "max": "259318",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "237377",
                    "gSpan": "25452",
                    "nSpan": "21941"
                  },
                  {
                    "min": "259319",
                    "max": "297530",
                    "gLo": "290087",
                    "gHi": "337212",
                    "nLo": "259319",
                    "gSpan": "47125",
                    "nSpan": "38211"
                  },
                  {
                    "min": "297531",
                    "max": "350193",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "297531",
                    "gSpan": "66522",
                    "nSpan": "52662"
                  },
                  {
                    "min": "350194",
                    "max": "661073",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350194",
                    "gSpan": "410540",
                    "nSpan": "310879"
                  },
                  {
                    "min": "661074",
                    "max": "1006187",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "661073",
                    "gSpan": "469133",
                    "nSpan": "345114"
                  },
                  {
                    "min": "1006188",
                    "max": "1455958",
                    "gLo": "1283411",
                    "gHi": "1953864",
                    "nLo": "1006188",
                    "gSpan": "670453",
                    "nSpan": "449770"
                  },
                  {
                    "min": "1455959",
                    "max": "1803423",
                    "gLo": "1953865",
                    "gHi": "2450242",
                    "nLo": "1455959",
                    "gSpan": "496377",
                    "nSpan": "347464"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "19448",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "19447"
                  },
                  {
                    "min": "19449",
                    "max": "165064",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "19449",
                    "gSpan": "145615",
                    "nSpan": "145615"
                  },
                  {
                    "min": "165065",
                    "max": "189343",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "165065",
                    "gSpan": "24278",
                    "nSpan": "24278"
                  },
                  {
                    "min": "189344",
                    "max": "217137",
                    "gLo": "189344",
                    "gHi": "220531",
                    "nLo": "189343",
                    "gSpan": "31187",
                    "nSpan": "27794"
                  },
                  {
                    "min": "217138",
                    "max": "223707",
                    "gLo": "220532",
                    "gHi": "234468",
                    "nLo": "211635",
                    "gSpan": "13936",
                    "nSpan": "12072"
                  },
                  {
                    "min": "223708",
                    "max": "249710",
                    "gLo": "234469",
                    "gHi": "264633",
                    "nLo": "223707",
                    "gSpan": "30164",
                    "nSpan": "26003"
                  },
                  {
                    "min": "249711",
                    "max": "259318",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "237377",
                    "gSpan": "25452",
                    "nSpan": "21941"
                  },
                  {
                    "min": "259319",
                    "max": "297530",
                    "gLo": "290087",
                    "gHi": "337212",
                    "nLo": "259319",
                    "gSpan": "47125",
                    "nSpan": "38211"
                  },
                  {
                    "min": "297531",
                    "max": "350193",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "297531",
                    "gSpan": "66522",
                    "nSpan": "52662"
                  },
                  {
                    "min": "350194",
                    "max": "661073",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350194",
                    "gSpan": "410540",
                    "nSpan": "310879"
                  },
                  {
                    "min": "661074",
                    "max": "1006187",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "661073",
                    "gSpan": "469133",
                    "nSpan": "345114"
                  },
                  {
                    "min": "1006188",
                    "max": "1455958",
                    "gLo": "1283411",
                    "gHi": "1953864",
                    "nLo": "1006188",
                    "gSpan": "670453",
                    "nSpan": "449770"
                  },
                  {
                    "min": "1455959",
                    "max": "1803423",
                    "gLo": "1953865",
                    "gHi": "2450242",
                    "nLo": "1455959",
                    "gSpan": "496377",
                    "nSpan": "347464"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10521": {
                "0": [
                  {
                    "min": "1",
                    "max": "18962",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "18961"
                  },
                  {
                    "min": "18963",
                    "max": "160940",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "18963",
                    "gSpan": "145615",
                    "nSpan": "141977"
                  },
                  {
                    "min": "160941",
                    "max": "184612",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "160941",
                    "gSpan": "24278",
                    "nSpan": "23671"
                  },
                  {
                    "min": "184613",
                    "max": "211627",
                    "gLo": "189344",
                    "gHi": "220531",
                    "nLo": "184612",
                    "gSpan": "31187",
                    "nSpan": "27015"
                  },
                  {
                    "min": "211628",
                    "max": "223426",
                    "gLo": "220532",
                    "gHi": "234153",
                    "nLo": "211628",
                    "gSpan": "13621",
                    "nSpan": "11798"
                  },
                  {
                    "min": "223427",
                    "max": "249701",
                    "gLo": "234154",
                    "gHi": "264633",
                    "nLo": "223426",
                    "gSpan": "30479",
                    "nSpan": "26275"
                  },
                  {
                    "min": "249702",
                    "max": "259306",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "237368",
                    "gSpan": "25452",
                    "nSpan": "21938"
                  },
                  {
                    "min": "259307",
                    "max": "297518",
                    "gLo": "290087",
                    "gHi": "337212",
                    "nLo": "259307",
                    "gSpan": "47125",
                    "nSpan": "38211"
                  },
                  {
                    "min": "297519",
                    "max": "350176",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "297519",
                    "gSpan": "66522",
                    "nSpan": "52657"
                  },
                  {
                    "min": "350177",
                    "max": "661041",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350177",
                    "gSpan": "410540",
                    "nSpan": "310864"
                  },
                  {
                    "min": "661042",
                    "max": "1006136",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "661041",
                    "gSpan": "469133",
                    "nSpan": "345095"
                  },
                  {
                    "min": "1006137",
                    "max": "1454140",
                    "gLo": "1283411",
                    "gHi": "1951267",
                    "nLo": "1006137",
                    "gSpan": "667856",
                    "nSpan": "448003"
                  },
                  {
                    "min": "1454141",
                    "max": "1803423",
                    "gLo": "1951268",
                    "gHi": "2450242",
                    "nLo": "1454141",
                    "gSpan": "498974",
                    "nSpan": "349282"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "19448",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "19447"
                  },
                  {
                    "min": "19449",
                    "max": "165064",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "19449",
                    "gSpan": "145615",
                    "nSpan": "145615"
                  },
                  {
                    "min": "165065",
                    "max": "189343",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "165065",
                    "gSpan": "24278",
                    "nSpan": "24278"
                  },
                  {
                    "min": "189344",
                    "max": "217137",
                    "gLo": "189344",
                    "gHi": "220531",
                    "nLo": "189343",
                    "gSpan": "31187",
                    "nSpan": "27794"
                  },
                  {
                    "min": "217138",
                    "max": "223426",
                    "gLo": "220532",
                    "gHi": "234153",
                    "nLo": "211628",
                    "gSpan": "13621",
                    "nSpan": "11798"
                  },
                  {
                    "min": "223427",
                    "max": "249701",
                    "gLo": "234154",
                    "gHi": "264633",
                    "nLo": "223426",
                    "gSpan": "30479",
                    "nSpan": "26275"
                  },
                  {
                    "min": "249702",
                    "max": "259306",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "237368",
                    "gSpan": "25452",
                    "nSpan": "21938"
                  },
                  {
                    "min": "259307",
                    "max": "297518",
                    "gLo": "290087",
                    "gHi": "337212",
                    "nLo": "259307",
                    "gSpan": "47125",
                    "nSpan": "38211"
                  },
                  {
                    "min": "297519",
                    "max": "350176",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "297519",
                    "gSpan": "66522",
                    "nSpan": "52657"
                  },
                  {
                    "min": "350177",
                    "max": "661041",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350177",
                    "gSpan": "410540",
                    "nSpan": "310864"
                  },
                  {
                    "min": "661042",
                    "max": "1006136",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "661041",
                    "gSpan": "469133",
                    "nSpan": "345095"
                  },
                  {
                    "min": "1006137",
                    "max": "1454140",
                    "gLo": "1283411",
                    "gHi": "1951267",
                    "nLo": "1006137",
                    "gSpan": "667856",
                    "nSpan": "448003"
                  },
                  {
                    "min": "1454141",
                    "max": "1803423",
                    "gLo": "1951268",
                    "gHi": "2450242",
                    "nLo": "1454141",
                    "gSpan": "498974",
                    "nSpan": "349282"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10548": {
                "0": [
                  {
                    "min": "1",
                    "max": "18961",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "18960"
                  },
                  {
                    "min": "18962",
                    "max": "160929",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "18962",
                    "gSpan": "145615",
                    "nSpan": "141967"
                  },
                  {
                    "min": "160930",
                    "max": "184600",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "160930",
                    "gSpan": "24278",
                    "nSpan": "23670"
                  },
                  {
                    "min": "184601",
                    "max": "211612",
                    "gLo": "189344",
                    "gHi": "220531",
                    "nLo": "184600",
                    "gSpan": "31187",
                    "nSpan": "27012"
                  },
                  {
                    "min": "211613",
                    "max": "222896",
                    "gLo": "220532",
                    "gHi": "233558",
                    "nLo": "211613",
                    "gSpan": "13026",
                    "nSpan": "11283"
                  },
                  {
                    "min": "222897",
                    "max": "249680",
                    "gLo": "233559",
                    "gHi": "264633",
                    "nLo": "222896",
                    "gSpan": "31074",
                    "nSpan": "26784"
                  },
                  {
                    "min": "249681",
                    "max": "259286",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "237347",
                    "gSpan": "25452",
                    "nSpan": "21939"
                  },
                  {
                    "min": "259287",
                    "max": "297492",
                    "gLo": "290087",
                    "gHi": "337212",
                    "nLo": "259287",
                    "gSpan": "47125",
                    "nSpan": "38205"
                  },
                  {
                    "min": "297493",
                    "max": "350146",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "297493",
                    "gSpan": "66522",
                    "nSpan": "52653"
                  },
                  {
                    "min": "350147",
                    "max": "660980",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350147",
                    "gSpan": "410540",
                    "nSpan": "310833"
                  },
                  {
                    "min": "660981",
                    "max": "1006040",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "660980",
                    "gSpan": "469133",
                    "nSpan": "345060"
                  },
                  {
                    "min": "1006041",
                    "max": "1450642",
                    "gLo": "1283411",
                    "gHi": "1946269",
                    "nLo": "1006041",
                    "gSpan": "662858",
                    "nSpan": "444601"
                  },
                  {
                    "min": "1450643",
                    "max": "1803423",
                    "gLo": "1946270",
                    "gHi": "2450242",
                    "nLo": "1450642",
                    "gSpan": "503972",
                    "nSpan": "352781"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "19448",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "19447"
                  },
                  {
                    "min": "19449",
                    "max": "165064",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "19449",
                    "gSpan": "145615",
                    "nSpan": "145615"
                  },
                  {
                    "min": "165065",
                    "max": "189343",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "165065",
                    "gSpan": "24278",
                    "nSpan": "24278"
                  },
                  {
                    "min": "189344",
                    "max": "217137",
                    "gLo": "189344",
                    "gHi": "220531",
                    "nLo": "189343",
                    "gSpan": "31187",
                    "nSpan": "27794"
                  },
                  {
                    "min": "217138",
                    "max": "222896",
                    "gLo": "220532",
                    "gHi": "233558",
                    "nLo": "211613",
                    "gSpan": "13026",
                    "nSpan": "11283"
                  },
                  {
                    "min": "222897",
                    "max": "249680",
                    "gLo": "233559",
                    "gHi": "264633",
                    "nLo": "222896",
                    "gSpan": "31074",
                    "nSpan": "26784"
                  },
                  {
                    "min": "249681",
                    "max": "259286",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "237347",
                    "gSpan": "25452",
                    "nSpan": "21939"
                  },
                  {
                    "min": "259287",
                    "max": "297492",
                    "gLo": "290087",
                    "gHi": "337212",
                    "nLo": "259287",
                    "gSpan": "47125",
                    "nSpan": "38205"
                  },
                  {
                    "min": "297493",
                    "max": "350146",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "297493",
                    "gSpan": "66522",
                    "nSpan": "52653"
                  },
                  {
                    "min": "350147",
                    "max": "660980",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350147",
                    "gSpan": "410540",
                    "nSpan": "310833"
                  },
                  {
                    "min": "660981",
                    "max": "1006040",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "660980",
                    "gSpan": "469133",
                    "nSpan": "345060"
                  },
                  {
                    "min": "1006041",
                    "max": "1450642",
                    "gLo": "1283411",
                    "gHi": "1946269",
                    "nLo": "1006041",
                    "gSpan": "662858",
                    "nSpan": "444601"
                  },
                  {
                    "min": "1450643",
                    "max": "1803423",
                    "gLo": "1946270",
                    "gHi": "2450242",
                    "nLo": "1450642",
                    "gSpan": "503972",
                    "nSpan": "352781"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              }
            },
            "zlfn": {
              "10000": {
                "0": [
                  {
                    "min": "1",
                    "max": "18985",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "18984"
                  },
                  {
                    "min": "18986",
                    "max": "161143",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "18986",
                    "gSpan": "145615",
                    "nSpan": "142157"
                  },
                  {
                    "min": "161144",
                    "max": "184847",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "161144",
                    "gSpan": "24278",
                    "nSpan": "23703"
                  },
                  {
                    "min": "184848",
                    "max": "234300",
                    "gLo": "189344",
                    "gHi": "246354",
                    "nLo": "184847",
                    "gSpan": "57010",
                    "nSpan": "49453"
                  },
                  {
                    "min": "234301",
                    "max": "250083",
                    "gLo": "246355",
                    "gHi": "264633",
                    "nLo": "234300",
                    "gSpan": "18278",
                    "nSpan": "15783"
                  },
                  {
                    "min": "250084",
                    "max": "259727",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "237750",
                    "gSpan": "25452",
                    "nSpan": "21977"
                  },
                  {
                    "min": "259728",
                    "max": "274774",
                    "gLo": "290087",
                    "gHi": "308612",
                    "nLo": "259728",
                    "gSpan": "18525",
                    "nSpan": "15046"
                  },
                  {
                    "min": "274775",
                    "max": "298004",
                    "gLo": "308613",
                    "gHi": "337212",
                    "nLo": "274775",
                    "gSpan": "28599",
                    "nSpan": "23229"
                  },
                  {
                    "min": "298005",
                    "max": "350761",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "298005",
                    "gSpan": "66522",
                    "nSpan": "52756"
                  },
                  {
                    "min": "350762",
                    "max": "662217",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350762",
                    "gSpan": "410540",
                    "nSpan": "311455"
                  },
                  {
                    "min": "662218",
                    "max": "1007993",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "662217",
                    "gSpan": "469133",
                    "nSpan": "345776"
                  },
                  {
                    "min": "1007994",
                    "max": "1525303",
                    "gLo": "1283411",
                    "gHi": "2052928",
                    "nLo": "1007994",
                    "gSpan": "769517",
                    "nSpan": "517309"
                  },
                  {
                    "min": "1525304",
                    "max": "1803423",
                    "gLo": "2052929",
                    "gHi": "2450242",
                    "nLo": "1525304",
                    "gSpan": "397313",
                    "nSpan": "278119"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "19448",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "19447"
                  },
                  {
                    "min": "19449",
                    "max": "165064",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "19449",
                    "gSpan": "145615",
                    "nSpan": "145615"
                  },
                  {
                    "min": "165065",
                    "max": "189343",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "165065",
                    "gSpan": "24278",
                    "nSpan": "24278"
                  },
                  {
                    "min": "189344",
                    "max": "240151",
                    "gLo": "189344",
                    "gHi": "246354",
                    "nLo": "189343",
                    "gSpan": "57010",
                    "nSpan": "50808"
                  },
                  {
                    "min": "240152",
                    "max": "256441",
                    "gLo": "246355",
                    "gHi": "264633",
                    "nLo": "240152",
                    "gSpan": "18278",
                    "nSpan": "16289"
                  },
                  {
                    "min": "256442",
                    "max": "266791",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "244108",
                    "gSpan": "25452",
                    "nSpan": "22683"
                  },
                  {
                    "min": "266792",
                    "max": "282353",
                    "gLo": "290087",
                    "gHi": "308612",
                    "nLo": "266792",
                    "gSpan": "18525",
                    "nSpan": "15561"
                  },
                  {
                    "min": "282354",
                    "max": "298004",
                    "gLo": "308613",
                    "gHi": "337212",
                    "nLo": "274775",
                    "gSpan": "28599",
                    "nSpan": "23229"
                  },
                  {
                    "min": "298005",
                    "max": "350761",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "298005",
                    "gSpan": "66522",
                    "nSpan": "52756"
                  },
                  {
                    "min": "350762",
                    "max": "662217",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350762",
                    "gSpan": "410540",
                    "nSpan": "311455"
                  },
                  {
                    "min": "662218",
                    "max": "1007993",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "662217",
                    "gSpan": "469133",
                    "nSpan": "345776"
                  },
                  {
                    "min": "1007994",
                    "max": "1525303",
                    "gLo": "1283411",
                    "gHi": "2052928",
                    "nLo": "1007994",
                    "gSpan": "769517",
                    "nSpan": "517309"
                  },
                  {
                    "min": "1525304",
                    "max": "1803423",
                    "gLo": "2052929",
                    "gHi": "2450242",
                    "nLo": "1525304",
                    "gSpan": "397313",
                    "nSpan": "278119"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10493": {
                "0": [
                  {
                    "min": "1",
                    "max": "18962",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "18961"
                  },
                  {
                    "min": "18963",
                    "max": "160951",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "18963",
                    "gSpan": "145615",
                    "nSpan": "141988"
                  },
                  {
                    "min": "160952",
                    "max": "184624",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "160950",
                    "gSpan": "24278",
                    "nSpan": "23674"
                  },
                  {
                    "min": "184625",
                    "max": "223981",
                    "gLo": "189344",
                    "gHi": "234776",
                    "nLo": "184624",
                    "gSpan": "45432",
                    "nSpan": "39357"
                  },
                  {
                    "min": "223982",
                    "max": "249721",
                    "gLo": "234777",
                    "gHi": "264633",
                    "nLo": "223981",
                    "gSpan": "29856",
                    "nSpan": "25740"
                  },
                  {
                    "min": "249722",
                    "max": "259331",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "237388",
                    "gSpan": "25452",
                    "nSpan": "21943"
                  },
                  {
                    "min": "259332",
                    "max": "274352",
                    "gLo": "290087",
                    "gHi": "308612",
                    "nLo": "259332",
                    "gSpan": "18525",
                    "nSpan": "15020"
                  },
                  {
                    "min": "274353",
                    "max": "297543",
                    "gLo": "308613",
                    "gHi": "337212",
                    "nLo": "274353",
                    "gSpan": "28599",
                    "nSpan": "23190"
                  },
                  {
                    "min": "297544",
                    "max": "350208",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "297544",
                    "gSpan": "66522",
                    "nSpan": "52664"
                  },
                  {
                    "min": "350209",
                    "max": "661105",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350209",
                    "gSpan": "410540",
                    "nSpan": "310896"
                  },
                  {
                    "min": "661106",
                    "max": "1006237",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "661105",
                    "gSpan": "469133",
                    "nSpan": "345132"
                  },
                  {
                    "min": "1006238",
                    "max": "1457786",
                    "gLo": "1283411",
                    "gHi": "1956475",
                    "nLo": "1006238",
                    "gSpan": "673064",
                    "nSpan": "451548"
                  },
                  {
                    "min": "1457787",
                    "max": "1803423",
                    "gLo": "1956476",
                    "gHi": "2450242",
                    "nLo": "1457786",
                    "gSpan": "493766",
                    "nSpan": "345637"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "19448",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "19447"
                  },
                  {
                    "min": "19449",
                    "max": "165064",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "19449",
                    "gSpan": "145615",
                    "nSpan": "145615"
                  },
                  {
                    "min": "165065",
                    "max": "189343",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "165065",
                    "gSpan": "24278",
                    "nSpan": "24278"
                  },
                  {
                    "min": "189344",
                    "max": "229832",
                    "gLo": "189344",
                    "gHi": "234776",
                    "nLo": "189343",
                    "gSpan": "45432",
                    "nSpan": "40489"
                  },
                  {
                    "min": "229833",
                    "max": "256441",
                    "gLo": "234777",
                    "gHi": "264633",
                    "nLo": "229833",
                    "gSpan": "29856",
                    "nSpan": "26608"
                  },
                  {
                    "min": "256442",
                    "max": "266791",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "244108",
                    "gSpan": "25452",
                    "nSpan": "22683"
                  },
                  {
                    "min": "266792",
                    "max": "282353",
                    "gLo": "290087",
                    "gHi": "308612",
                    "nLo": "266792",
                    "gSpan": "18525",
                    "nSpan": "15561"
                  },
                  {
                    "min": "282354",
                    "max": "297543",
                    "gLo": "308613",
                    "gHi": "337212",
                    "nLo": "274353",
                    "gSpan": "28599",
                    "nSpan": "23190"
                  },
                  {
                    "min": "297544",
                    "max": "350208",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "297544",
                    "gSpan": "66522",
                    "nSpan": "52664"
                  },
                  {
                    "min": "350209",
                    "max": "661105",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350209",
                    "gSpan": "410540",
                    "nSpan": "310896"
                  },
                  {
                    "min": "661106",
                    "max": "1006237",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "661105",
                    "gSpan": "469133",
                    "nSpan": "345132"
                  },
                  {
                    "min": "1006238",
                    "max": "1457786",
                    "gLo": "1283411",
                    "gHi": "1956475",
                    "nLo": "1006238",
                    "gSpan": "673064",
                    "nSpan": "451548"
                  },
                  {
                    "min": "1457787",
                    "max": "1803423",
                    "gLo": "1956476",
                    "gHi": "2450242",
                    "nLo": "1457786",
                    "gSpan": "493766",
                    "nSpan": "345637"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10507": {
                "0": [
                  {
                    "min": "1",
                    "max": "18962",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "18961"
                  },
                  {
                    "min": "18963",
                    "max": "160945",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "18963",
                    "gSpan": "145615",
                    "nSpan": "141982"
                  },
                  {
                    "min": "160946",
                    "max": "184619",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "160946",
                    "gSpan": "24278",
                    "nSpan": "23673"
                  },
                  {
                    "min": "184620",
                    "max": "223707",
                    "gLo": "189344",
                    "gHi": "234468",
                    "nLo": "184619",
                    "gSpan": "45124",
                    "nSpan": "39088"
                  },
                  {
                    "min": "223708",
                    "max": "249710",
                    "gLo": "234469",
                    "gHi": "264633",
                    "nLo": "223707",
                    "gSpan": "30164",
                    "nSpan": "26003"
                  },
                  {
                    "min": "249711",
                    "max": "259318",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "237377",
                    "gSpan": "25452",
                    "nSpan": "21941"
                  },
                  {
                    "min": "259319",
                    "max": "274339",
                    "gLo": "290087",
                    "gHi": "308612",
                    "nLo": "259319",
                    "gSpan": "18525",
                    "nSpan": "15020"
                  },
                  {
                    "min": "274340",
                    "max": "297530",
                    "gLo": "308613",
                    "gHi": "337212",
                    "nLo": "274340",
                    "gSpan": "28599",
                    "nSpan": "23190"
                  },
                  {
                    "min": "297531",
                    "max": "350193",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "297531",
                    "gSpan": "66522",
                    "nSpan": "52662"
                  },
                  {
                    "min": "350194",
                    "max": "661073",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350194",
                    "gSpan": "410540",
                    "nSpan": "310879"
                  },
                  {
                    "min": "661074",
                    "max": "1006187",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "661073",
                    "gSpan": "469133",
                    "nSpan": "345114"
                  },
                  {
                    "min": "1006188",
                    "max": "1455958",
                    "gLo": "1283411",
                    "gHi": "1953864",
                    "nLo": "1006188",
                    "gSpan": "670453",
                    "nSpan": "449770"
                  },
                  {
                    "min": "1455959",
                    "max": "1803423",
                    "gLo": "1953865",
                    "gHi": "2450242",
                    "nLo": "1455959",
                    "gSpan": "496377",
                    "nSpan": "347464"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "19448",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "19447"
                  },
                  {
                    "min": "19449",
                    "max": "165064",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "19449",
                    "gSpan": "145615",
                    "nSpan": "145615"
                  },
                  {
                    "min": "165065",
                    "max": "189343",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "165065",
                    "gSpan": "24278",
                    "nSpan": "24278"
                  },
                  {
                    "min": "189344",
                    "max": "229558",
                    "gLo": "189344",
                    "gHi": "234468",
                    "nLo": "189343",
                    "gSpan": "45124",
                    "nSpan": "40215"
                  },
                  {
                    "min": "229559",
                    "max": "256441",
                    "gLo": "234469",
                    "gHi": "264633",
                    "nLo": "229559",
                    "gSpan": "30164",
                    "nSpan": "26882"
                  },
                  {
                    "min": "256442",
                    "max": "266791",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "244108",
                    "gSpan": "25452",
                    "nSpan": "22683"
                  },
                  {
                    "min": "266792",
                    "max": "282353",
                    "gLo": "290087",
                    "gHi": "308612",
                    "nLo": "266792",
                    "gSpan": "18525",
                    "nSpan": "15561"
                  },
                  {
                    "min": "282354",
                    "max": "297530",
                    "gLo": "308613",
                    "gHi": "337212",
                    "nLo": "274340",
                    "gSpan": "28599",
                    "nSpan": "23190"
                  },
                  {
                    "min": "297531",
                    "max": "350193",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "297531",
                    "gSpan": "66522",
                    "nSpan": "52662"
                  },
                  {
                    "min": "350194",
                    "max": "661073",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350194",
                    "gSpan": "410540",
                    "nSpan": "310879"
                  },
                  {
                    "min": "661074",
                    "max": "1006187",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "661073",
                    "gSpan": "469133",
                    "nSpan": "345114"
                  },
                  {
                    "min": "1006188",
                    "max": "1455958",
                    "gLo": "1283411",
                    "gHi": "1953864",
                    "nLo": "1006188",
                    "gSpan": "670453",
                    "nSpan": "449770"
                  },
                  {
                    "min": "1455959",
                    "max": "1803423",
                    "gLo": "1953865",
                    "gHi": "2450242",
                    "nLo": "1455959",
                    "gSpan": "496377",
                    "nSpan": "347464"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10521": {
                "0": [
                  {
                    "min": "1",
                    "max": "18962",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "18961"
                  },
                  {
                    "min": "18963",
                    "max": "160940",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "18963",
                    "gSpan": "145615",
                    "nSpan": "141977"
                  },
                  {
                    "min": "160941",
                    "max": "184612",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "160941",
                    "gSpan": "24278",
                    "nSpan": "23671"
                  },
                  {
                    "min": "184613",
                    "max": "223426",
                    "gLo": "189344",
                    "gHi": "234153",
                    "nLo": "184612",
                    "gSpan": "44809",
                    "nSpan": "38814"
                  },
                  {
                    "min": "223427",
                    "max": "249701",
                    "gLo": "234154",
                    "gHi": "264633",
                    "nLo": "223426",
                    "gSpan": "30479",
                    "nSpan": "26275"
                  },
                  {
                    "min": "249702",
                    "max": "259306",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "237368",
                    "gSpan": "25452",
                    "nSpan": "21938"
                  },
                  {
                    "min": "259307",
                    "max": "274328",
                    "gLo": "290087",
                    "gHi": "308612",
                    "nLo": "259307",
                    "gSpan": "18525",
                    "nSpan": "15021"
                  },
                  {
                    "min": "274329",
                    "max": "297518",
                    "gLo": "308613",
                    "gHi": "337212",
                    "nLo": "274329",
                    "gSpan": "28599",
                    "nSpan": "23189"
                  },
                  {
                    "min": "297519",
                    "max": "350176",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "297519",
                    "gSpan": "66522",
                    "nSpan": "52657"
                  },
                  {
                    "min": "350177",
                    "max": "661041",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350177",
                    "gSpan": "410540",
                    "nSpan": "310864"
                  },
                  {
                    "min": "661042",
                    "max": "1006136",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "661041",
                    "gSpan": "469133",
                    "nSpan": "345095"
                  },
                  {
                    "min": "1006137",
                    "max": "1454140",
                    "gLo": "1283411",
                    "gHi": "1951267",
                    "nLo": "1006137",
                    "gSpan": "667856",
                    "nSpan": "448003"
                  },
                  {
                    "min": "1454141",
                    "max": "1803423",
                    "gLo": "1951268",
                    "gHi": "2450242",
                    "nLo": "1454141",
                    "gSpan": "498974",
                    "nSpan": "349282"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "19448",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "19447"
                  },
                  {
                    "min": "19449",
                    "max": "165064",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "19449",
                    "gSpan": "145615",
                    "nSpan": "145615"
                  },
                  {
                    "min": "165065",
                    "max": "189343",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "165065",
                    "gSpan": "24278",
                    "nSpan": "24278"
                  },
                  {
                    "min": "189344",
                    "max": "229277",
                    "gLo": "189344",
                    "gHi": "234153",
                    "nLo": "189343",
                    "gSpan": "44809",
                    "nSpan": "39934"
                  },
                  {
                    "min": "229278",
                    "max": "256441",
                    "gLo": "234154",
                    "gHi": "264633",
                    "nLo": "229278",
                    "gSpan": "30479",
                    "nSpan": "27163"
                  },
                  {
                    "min": "256442",
                    "max": "266791",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "244108",
                    "gSpan": "25452",
                    "nSpan": "22683"
                  },
                  {
                    "min": "266792",
                    "max": "282353",
                    "gLo": "290087",
                    "gHi": "308612",
                    "nLo": "266792",
                    "gSpan": "18525",
                    "nSpan": "15561"
                  },
                  {
                    "min": "282354",
                    "max": "297518",
                    "gLo": "308613",
                    "gHi": "337212",
                    "nLo": "274329",
                    "gSpan": "28599",
                    "nSpan": "23189"
                  },
                  {
                    "min": "297519",
                    "max": "350176",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "297519",
                    "gSpan": "66522",
                    "nSpan": "52657"
                  },
                  {
                    "min": "350177",
                    "max": "661041",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350177",
                    "gSpan": "410540",
                    "nSpan": "310864"
                  },
                  {
                    "min": "661042",
                    "max": "1006136",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "661041",
                    "gSpan": "469133",
                    "nSpan": "345095"
                  },
                  {
                    "min": "1006137",
                    "max": "1454140",
                    "gLo": "1283411",
                    "gHi": "1951267",
                    "nLo": "1006137",
                    "gSpan": "667856",
                    "nSpan": "448003"
                  },
                  {
                    "min": "1454141",
                    "max": "1803423",
                    "gLo": "1951268",
                    "gHi": "2450242",
                    "nLo": "1454141",
                    "gSpan": "498974",
                    "nSpan": "349282"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              },
              "10548": {
                "0": [
                  {
                    "min": "1",
                    "max": "18961",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "18960"
                  },
                  {
                    "min": "18962",
                    "max": "160929",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "18962",
                    "gSpan": "145615",
                    "nSpan": "141967"
                  },
                  {
                    "min": "160930",
                    "max": "184600",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "160930",
                    "gSpan": "24278",
                    "nSpan": "23670"
                  },
                  {
                    "min": "184601",
                    "max": "222896",
                    "gLo": "189344",
                    "gHi": "233558",
                    "nLo": "184600",
                    "gSpan": "44214",
                    "nSpan": "38296"
                  },
                  {
                    "min": "222897",
                    "max": "249680",
                    "gLo": "233559",
                    "gHi": "264633",
                    "nLo": "222896",
                    "gSpan": "31074",
                    "nSpan": "26784"
                  },
                  {
                    "min": "249681",
                    "max": "259286",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "237347",
                    "gSpan": "25452",
                    "nSpan": "21939"
                  },
                  {
                    "min": "259287",
                    "max": "274304",
                    "gLo": "290087",
                    "gHi": "308612",
                    "nLo": "259287",
                    "gSpan": "18525",
                    "nSpan": "15017"
                  },
                  {
                    "min": "274305",
                    "max": "297492",
                    "gLo": "308613",
                    "gHi": "337212",
                    "nLo": "274305",
                    "gSpan": "28599",
                    "nSpan": "23187"
                  },
                  {
                    "min": "297493",
                    "max": "350146",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "297493",
                    "gSpan": "66522",
                    "nSpan": "52653"
                  },
                  {
                    "min": "350147",
                    "max": "660980",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350147",
                    "gSpan": "410540",
                    "nSpan": "310833"
                  },
                  {
                    "min": "660981",
                    "max": "1006040",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "660980",
                    "gSpan": "469133",
                    "nSpan": "345060"
                  },
                  {
                    "min": "1006041",
                    "max": "1450642",
                    "gLo": "1283411",
                    "gHi": "1946269",
                    "nLo": "1006041",
                    "gSpan": "662858",
                    "nSpan": "444601"
                  },
                  {
                    "min": "1450643",
                    "max": "1803423",
                    "gLo": "1946270",
                    "gHi": "2450242",
                    "nLo": "1450642",
                    "gSpan": "503972",
                    "nSpan": "352781"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ],
                "1": [
                  {
                    "min": "1",
                    "max": "19448",
                    "gLo": "1",
                    "gHi": "19448",
                    "nLo": "1",
                    "gSpan": "19447",
                    "nSpan": "19447"
                  },
                  {
                    "min": "19449",
                    "max": "165064",
                    "gLo": "19449",
                    "gHi": "165064",
                    "nLo": "19449",
                    "gSpan": "145615",
                    "nSpan": "145615"
                  },
                  {
                    "min": "165065",
                    "max": "189343",
                    "gLo": "165065",
                    "gHi": "189343",
                    "nLo": "165065",
                    "gSpan": "24278",
                    "nSpan": "24278"
                  },
                  {
                    "min": "189344",
                    "max": "228747",
                    "gLo": "189344",
                    "gHi": "233558",
                    "nLo": "189343",
                    "gSpan": "44214",
                    "nSpan": "39404"
                  },
                  {
                    "min": "228748",
                    "max": "256441",
                    "gLo": "233559",
                    "gHi": "264633",
                    "nLo": "228748",
                    "gSpan": "31074",
                    "nSpan": "27693"
                  },
                  {
                    "min": "256442",
                    "max": "266791",
                    "gLo": "264634",
                    "gHi": "290086",
                    "nLo": "244108",
                    "gSpan": "25452",
                    "nSpan": "22683"
                  },
                  {
                    "min": "266792",
                    "max": "282353",
                    "gLo": "290087",
                    "gHi": "308612",
                    "nLo": "266792",
                    "gSpan": "18525",
                    "nSpan": "15561"
                  },
                  {
                    "min": "282354",
                    "max": "297492",
                    "gLo": "308613",
                    "gHi": "337212",
                    "nLo": "274305",
                    "gSpan": "28599",
                    "nSpan": "23187"
                  },
                  {
                    "min": "297493",
                    "max": "350146",
                    "gLo": "337213",
                    "gHi": "403735",
                    "nLo": "297493",
                    "gSpan": "66522",
                    "nSpan": "52653"
                  },
                  {
                    "min": "350147",
                    "max": "660980",
                    "gLo": "403736",
                    "gHi": "814276",
                    "nLo": "350147",
                    "gSpan": "410540",
                    "nSpan": "310833"
                  },
                  {
                    "min": "660981",
                    "max": "1006040",
                    "gLo": "814277",
                    "gHi": "1283410",
                    "nLo": "660980",
                    "gSpan": "469133",
                    "nSpan": "345060"
                  },
                  {
                    "min": "1006041",
                    "max": "1450642",
                    "gLo": "1283411",
                    "gHi": "1946269",
                    "nLo": "1006041",
                    "gSpan": "662858",
                    "nSpan": "444601"
                  },
                  {
                    "min": "1450643",
                    "max": "1803423",
                    "gLo": "1946270",
                    "gHi": "2450242",
                    "nLo": "1450642",
                    "gSpan": "503972",
                    "nSpan": "352781"
                  },
                  {
                    "min": "1803424",
                    "max": "2358810",
                    "gLo": "2450243",
                    "gHi": "3266989",
                    "nLo": "1803423",
                    "gSpan": "816746",
                    "nSpan": "555387"
                  },
                  {
                    "min": "2358811",
                    "max": "6671236",
                    "gLo": "3266990",
                    "gHi": "9800967",
                    "nLo": "2358811",
                    "gSpan": "6533977",
                    "nSpan": "4312425"
                  },
                  {
                    "min": "6671237",
                    "max": "6500300607",
                    "gLo": "9800968",
                    "gHi": "9999999999",
                    "nLo": "6671237",
                    "gSpan": "9990199031",
                    "nSpan": "6493629370"
                  },
                  {
                    "min": "6500300608",
                    "max": "6500300608",
                    "gLo": "10000000000",
                    "gHi": "10000000000",
                    "nLo": "6500300608",
                    "gSpan": "0",
                    "nSpan": "1"
                  }
                ]
              }
            }
          }
        }
      }
    }
  },
  "nodes": [
    {
      "id": "checkedAmount",
      "op": "round.clamp",
      "args": [
        "$in.amountCents"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxSalaryCents",
      "errorField": "amountCents"
    },
    {
      "id": "isReverse",
      "op": "logic.eq",
      "args": [
        "$in.direction",
        {
          "literal": "netToGross"
        }
      ]
    },
    {
      "id": "isZlfn",
      "op": "logic.eq",
      "args": [
        "$in.zone",
        {
          "literal": "zlfn"
        }
      ]
    },
    {
      "id": "amountPos",
      "op": "logic.gt",
      "args": [
        "$n.checkedAmount",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isReversePos",
      "op": "logic.and",
      "args": [
        "$n.isReverse",
        "$n.amountPos"
      ]
    },
    {
      "id": "exemptKey",
      "op": "logic.if",
      "args": [
        "$in.exemptArt36",
        {
          "literal": "1"
        },
        {
          "literal": "0"
        }
      ]
    },
    {
      "id": "yearObj",
      "op": "lookup.exact",
      "args": [
        "$p.years",
        "$in.taxYear"
      ]
    },
    {
      "id": "umaDailyCents",
      "op": "lookup.exact",
      "args": [
        "$p.years",
        "$in.taxYear"
      ],
      "field": "umaDailyCents"
    },
    {
      "id": "uma3DailyCents",
      "op": "lookup.exact",
      "args": [
        "$p.years",
        "$in.taxYear"
      ],
      "field": "uma3DailyCents"
    },
    {
      "id": "sbcCapDailyCents",
      "op": "lookup.exact",
      "args": [
        "$p.years",
        "$in.taxYear"
      ],
      "field": "sbcCapDailyCents"
    },
    {
      "id": "smgGeneralDaily",
      "op": "lookup.exact",
      "args": [
        "$p.years",
        "$in.taxYear"
      ],
      "field": "smgDailyCents"
    },
    {
      "id": "smgZlfnDaily",
      "op": "lookup.exact",
      "args": [
        "$p.years",
        "$in.taxYear"
      ],
      "field": "smgZlfnDailyCents"
    },
    {
      "id": "smgDailyCents",
      "op": "logic.if",
      "args": [
        "$n.isZlfn",
        "$n.smgZlfnDaily",
        "$n.smgGeneralDaily"
      ]
    },
    {
      "id": "subCapMonthly",
      "op": "lookup.exact",
      "args": [
        "$p.years",
        "$in.taxYear"
      ],
      "field": "subsidioCapMonthlyCents"
    },
    {
      "id": "yearTables",
      "op": "lookup.exact",
      "args": [
        "$p.years",
        "$in.taxYear"
      ],
      "field": "tables"
    },
    {
      "id": "activeIsrTable",
      "op": "lookup.exact",
      "args": [
        "$n.yearTables",
        "$in.period"
      ]
    },
    {
      "id": "yearSubPeriods",
      "op": "lookup.exact",
      "args": [
        "$p.years",
        "$in.taxYear"
      ],
      "field": "subsidioPeriod"
    },
    {
      "id": "subPeriodMax",
      "op": "lookup.exact",
      "args": [
        "$n.yearSubPeriods",
        "$in.period"
      ]
    },
    {
      "id": "daysNum",
      "op": "lookup.exact",
      "args": [
        "$p.periods",
        "$in.period"
      ],
      "field": "daysNum"
    },
    {
      "id": "daysDen",
      "op": "lookup.exact",
      "args": [
        "$p.periods",
        "$in.period"
      ],
      "field": "daysDen"
    },
    {
      "id": "excNum",
      "op": "lookup.exact",
      "args": [
        "$p.periods",
        "$in.period"
      ],
      "field": "excNum"
    },
    {
      "id": "excDen",
      "op": "lookup.exact",
      "args": [
        "$p.periods",
        "$in.period"
      ],
      "field": "excDen"
    },
    {
      "id": "dinNum",
      "op": "lookup.exact",
      "args": [
        "$p.periods",
        "$in.period"
      ],
      "field": "dinNum"
    },
    {
      "id": "dinDen",
      "op": "lookup.exact",
      "args": [
        "$p.periods",
        "$in.period"
      ],
      "field": "dinDen"
    },
    {
      "id": "gmpNum",
      "op": "lookup.exact",
      "args": [
        "$p.periods",
        "$in.period"
      ],
      "field": "gmpNum"
    },
    {
      "id": "gmpDen",
      "op": "lookup.exact",
      "args": [
        "$p.periods",
        "$in.period"
      ],
      "field": "gmpDen"
    },
    {
      "id": "ivNum",
      "op": "lookup.exact",
      "args": [
        "$p.periods",
        "$in.period"
      ],
      "field": "ivNum"
    },
    {
      "id": "ivDen",
      "op": "lookup.exact",
      "args": [
        "$p.periods",
        "$in.period"
      ],
      "field": "ivDen"
    },
    {
      "id": "rcvNum",
      "op": "lookup.exact",
      "args": [
        "$p.periods",
        "$in.period"
      ],
      "field": "rcvNum"
    },
    {
      "id": "rcvDen",
      "op": "lookup.exact",
      "args": [
        "$p.periods",
        "$in.period"
      ],
      "field": "rcvDen"
    },
    {
      "id": "monthlyEqNum",
      "op": "lookup.exact",
      "args": [
        "$p.periods",
        "$in.period"
      ],
      "field": "monthlyEqNum"
    },
    {
      "id": "monthlyEqDen",
      "op": "lookup.exact",
      "args": [
        "$p.periods",
        "$in.period"
      ],
      "field": "monthlyEqDen"
    },
    {
      "id": "intBps",
      "op": "lookup.exact",
      "args": [
        "$p.integration",
        "$in.integrationBps"
      ],
      "field": "bps"
    },
    {
      "id": "mn1",
      "op": "lookup.exact",
      "args": [
        "$p.invMaxNets",
        "$in.taxYear"
      ]
    },
    {
      "id": "mn2",
      "op": "lookup.exact",
      "args": [
        "$n.mn1",
        "$in.period"
      ]
    },
    {
      "id": "mn3",
      "op": "lookup.exact",
      "args": [
        "$n.mn2",
        "$in.zone"
      ]
    },
    {
      "id": "mn4",
      "op": "lookup.exact",
      "args": [
        "$n.mn3",
        "$in.integrationBps"
      ]
    },
    {
      "id": "maxNetCents",
      "op": "lookup.exact",
      "args": [
        "$n.mn4",
        "$n.exemptKey"
      ],
      "field": "maxNetCents"
    },
    {
      "id": "it1",
      "op": "lookup.exact",
      "args": [
        "$p.invTables",
        "$in.taxYear"
      ]
    },
    {
      "id": "it2",
      "op": "lookup.exact",
      "args": [
        "$n.it1",
        "$in.period"
      ]
    },
    {
      "id": "it3",
      "op": "lookup.exact",
      "args": [
        "$n.it2",
        "$in.zone"
      ]
    },
    {
      "id": "it4",
      "op": "lookup.exact",
      "args": [
        "$n.it3",
        "$in.integrationBps"
      ]
    },
    {
      "id": "invRows",
      "op": "lookup.exact",
      "args": [
        "$n.it4",
        "$n.exemptKey"
      ]
    },
    {
      "id": "invProbeNet",
      "op": "logic.if",
      "args": [
        "$n.isReversePos",
        "$n.checkedAmount",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "segGLo",
      "op": "lookup.range",
      "args": [
        "$n.invRows",
        "$n.invProbeNet"
      ],
      "field": "gLo",
      "errorField": "amountCents"
    },
    {
      "id": "segGHi",
      "op": "lookup.range",
      "args": [
        "$n.invRows",
        "$n.invProbeNet"
      ],
      "field": "gHi",
      "errorField": "amountCents"
    },
    {
      "id": "segNLo",
      "op": "lookup.range",
      "args": [
        "$n.invRows",
        "$n.invProbeNet"
      ],
      "field": "nLo",
      "errorField": "amountCents"
    },
    {
      "id": "segGSpan",
      "op": "lookup.range",
      "args": [
        "$n.invRows",
        "$n.invProbeNet"
      ],
      "field": "gSpan",
      "errorField": "amountCents"
    },
    {
      "id": "segNSpan",
      "op": "lookup.range",
      "args": [
        "$n.invRows",
        "$n.invProbeNet"
      ],
      "field": "nSpan",
      "errorField": "amountCents"
    },
    {
      "id": "segLower",
      "op": "lookup.range",
      "args": [
        "$n.activeIsrTable",
        "$n.segGLo"
      ],
      "field": "lower"
    },
    {
      "id": "segFixed",
      "op": "lookup.range",
      "args": [
        "$n.activeIsrTable",
        "$n.segGLo"
      ],
      "field": "fixed"
    },
    {
      "id": "segRate",
      "op": "lookup.range",
      "args": [
        "$n.activeIsrTable",
        "$n.segGLo"
      ],
      "field": "rateBps"
    },
    {
      "id": "segMe",
      "op": "math.mulDivRound",
      "args": [
        "$n.segGLo",
        "$n.monthlyEqNum",
        "$n.monthlyEqDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "segSubOk",
      "op": "logic.lte",
      "args": [
        "$n.segMe",
        "$n.subCapMonthly"
      ]
    },
    {
      "id": "segSubMax",
      "op": "logic.if",
      "args": [
        "$n.segSubOk",
        "$n.subPeriodMax",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "segDaily",
      "op": "math.mulDivRound",
      "args": [
        "$n.segGLo",
        "$n.daysDen",
        "$n.daysNum"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "segBelowSmg",
      "op": "logic.lte",
      "args": [
        "$n.segDaily",
        "$n.smgDailyCents"
      ]
    },
    {
      "id": "segImssExempt",
      "op": "logic.and",
      "args": [
        "$in.exemptArt36",
        "$n.segBelowSmg"
      ]
    },
    {
      "id": "segImssActive",
      "op": "logic.not",
      "args": [
        "$n.segImssExempt"
      ]
    },
    {
      "id": "segExcNum",
      "op": "logic.if",
      "args": [
        "$n.segImssActive",
        "$n.excNum",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "segDinNum",
      "op": "logic.if",
      "args": [
        "$n.segImssActive",
        "$n.dinNum",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "segGmpNum",
      "op": "logic.if",
      "args": [
        "$n.segImssActive",
        "$n.gmpNum",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "segIvNum",
      "op": "logic.if",
      "args": [
        "$n.segImssActive",
        "$n.ivNum",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "segRcvNum",
      "op": "logic.if",
      "args": [
        "$n.segImssActive",
        "$n.rcvNum",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "segDeltaN",
      "op": "math.sub",
      "args": [
        "$n.invProbeNet",
        "$n.segNLo"
      ]
    },
    {
      "id": "segDeltaG",
      "op": "math.mulDivRound",
      "args": [
        "$n.segDeltaN",
        "$n.segGSpan",
        "$n.segNSpan"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "gEst",
      "op": "math.add",
      "args": [
        "$n.segGLo",
        "$n.segDeltaG"
      ]
    },
    {
      "id": "c0Raw",
      "op": "math.add",
      "args": [
        "$n.gEst",
        {
          "int": "-5"
        }
      ]
    },
    {
      "id": "c0G",
      "op": "round.clamp",
      "args": [
        "$n.c0Raw"
      ],
      "clampMin": "$n.segGLo",
      "clampMax": "$n.segGHi"
    },
    {
      "id": "c0Exc",
      "op": "math.sub",
      "args": [
        "$n.c0G",
        "$n.segLower"
      ]
    },
    {
      "id": "c0ExcPos",
      "op": "math.max",
      "args": [
        "$n.c0Exc",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c0Mar",
      "op": "math.mulDivRound",
      "args": [
        "$n.c0ExcPos",
        "$n.segRate",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c0Isr",
      "op": "math.add",
      "args": [
        "$n.segFixed",
        "$n.c0Mar"
      ]
    },
    {
      "id": "c0IsrNet0",
      "op": "math.sub",
      "args": [
        "$n.c0Isr",
        "$n.segSubMax"
      ]
    },
    {
      "id": "c0IsrNet",
      "op": "math.max",
      "args": [
        "$n.c0IsrNet0",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c0Daily",
      "op": "math.mulDivRound",
      "args": [
        "$n.c0G",
        "$n.daysDen",
        "$n.daysNum"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c0SbcU",
      "op": "math.mulDivRound",
      "args": [
        "$n.c0Daily",
        "$n.intBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c0Sbc",
      "op": "math.min",
      "args": [
        "$n.c0SbcU",
        "$n.sbcCapDailyCents"
      ]
    },
    {
      "id": "c0U3",
      "op": "math.sub",
      "args": [
        "$n.c0Sbc",
        "$n.uma3DailyCents"
      ]
    },
    {
      "id": "c0U3P",
      "op": "math.max",
      "args": [
        "$n.c0U3",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c0I1",
      "op": "math.mulDivRound",
      "args": [
        "$n.c0U3P",
        "$n.segExcNum",
        "$n.excDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c0I2",
      "op": "math.mulDivRound",
      "args": [
        "$n.c0Sbc",
        "$n.segDinNum",
        "$n.dinDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c0I3",
      "op": "math.mulDivRound",
      "args": [
        "$n.c0Sbc",
        "$n.segGmpNum",
        "$n.gmpDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c0I4",
      "op": "math.mulDivRound",
      "args": [
        "$n.c0Sbc",
        "$n.segIvNum",
        "$n.ivDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c0I5",
      "op": "math.mulDivRound",
      "args": [
        "$n.c0Sbc",
        "$n.segRcvNum",
        "$n.rcvDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c0Ded",
      "op": "agg.sum",
      "args": [
        "$n.c0IsrNet",
        "$n.c0I1",
        "$n.c0I2",
        "$n.c0I3",
        "$n.c0I4",
        "$n.c0I5"
      ]
    },
    {
      "id": "c0Net",
      "op": "math.sub",
      "args": [
        "$n.c0G",
        "$n.c0Ded"
      ]
    },
    {
      "id": "c0DPos",
      "op": "math.sub",
      "args": [
        "$n.c0Net",
        "$n.invProbeNet"
      ]
    },
    {
      "id": "c0DNeg",
      "op": "math.sub",
      "args": [
        "$n.invProbeNet",
        "$n.c0Net"
      ]
    },
    {
      "id": "c0Diff",
      "op": "math.max",
      "args": [
        "$n.c0DPos",
        "$n.c0DNeg"
      ]
    },
    {
      "id": "c0Below",
      "op": "logic.lt",
      "args": [
        "$n.c0DPos",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c0Pen",
      "op": "logic.if",
      "args": [
        "$n.c0Below",
        {
          "int": "200"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c0Rank0",
      "op": "math.mul",
      "args": [
        "$n.c0Diff",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "c0Rank",
      "op": "agg.sum",
      "args": [
        "$n.c0Rank0",
        "$n.c0Pen",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c1Raw",
      "op": "math.add",
      "args": [
        "$n.gEst",
        {
          "int": "-4"
        }
      ]
    },
    {
      "id": "c1G",
      "op": "round.clamp",
      "args": [
        "$n.c1Raw"
      ],
      "clampMin": "$n.segGLo",
      "clampMax": "$n.segGHi"
    },
    {
      "id": "c1Exc",
      "op": "math.sub",
      "args": [
        "$n.c1G",
        "$n.segLower"
      ]
    },
    {
      "id": "c1ExcPos",
      "op": "math.max",
      "args": [
        "$n.c1Exc",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c1Mar",
      "op": "math.mulDivRound",
      "args": [
        "$n.c1ExcPos",
        "$n.segRate",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c1Isr",
      "op": "math.add",
      "args": [
        "$n.segFixed",
        "$n.c1Mar"
      ]
    },
    {
      "id": "c1IsrNet0",
      "op": "math.sub",
      "args": [
        "$n.c1Isr",
        "$n.segSubMax"
      ]
    },
    {
      "id": "c1IsrNet",
      "op": "math.max",
      "args": [
        "$n.c1IsrNet0",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c1Daily",
      "op": "math.mulDivRound",
      "args": [
        "$n.c1G",
        "$n.daysDen",
        "$n.daysNum"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c1SbcU",
      "op": "math.mulDivRound",
      "args": [
        "$n.c1Daily",
        "$n.intBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c1Sbc",
      "op": "math.min",
      "args": [
        "$n.c1SbcU",
        "$n.sbcCapDailyCents"
      ]
    },
    {
      "id": "c1U3",
      "op": "math.sub",
      "args": [
        "$n.c1Sbc",
        "$n.uma3DailyCents"
      ]
    },
    {
      "id": "c1U3P",
      "op": "math.max",
      "args": [
        "$n.c1U3",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c1I1",
      "op": "math.mulDivRound",
      "args": [
        "$n.c1U3P",
        "$n.segExcNum",
        "$n.excDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c1I2",
      "op": "math.mulDivRound",
      "args": [
        "$n.c1Sbc",
        "$n.segDinNum",
        "$n.dinDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c1I3",
      "op": "math.mulDivRound",
      "args": [
        "$n.c1Sbc",
        "$n.segGmpNum",
        "$n.gmpDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c1I4",
      "op": "math.mulDivRound",
      "args": [
        "$n.c1Sbc",
        "$n.segIvNum",
        "$n.ivDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c1I5",
      "op": "math.mulDivRound",
      "args": [
        "$n.c1Sbc",
        "$n.segRcvNum",
        "$n.rcvDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c1Ded",
      "op": "agg.sum",
      "args": [
        "$n.c1IsrNet",
        "$n.c1I1",
        "$n.c1I2",
        "$n.c1I3",
        "$n.c1I4",
        "$n.c1I5"
      ]
    },
    {
      "id": "c1Net",
      "op": "math.sub",
      "args": [
        "$n.c1G",
        "$n.c1Ded"
      ]
    },
    {
      "id": "c1DPos",
      "op": "math.sub",
      "args": [
        "$n.c1Net",
        "$n.invProbeNet"
      ]
    },
    {
      "id": "c1DNeg",
      "op": "math.sub",
      "args": [
        "$n.invProbeNet",
        "$n.c1Net"
      ]
    },
    {
      "id": "c1Diff",
      "op": "math.max",
      "args": [
        "$n.c1DPos",
        "$n.c1DNeg"
      ]
    },
    {
      "id": "c1Below",
      "op": "logic.lt",
      "args": [
        "$n.c1DPos",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c1Pen",
      "op": "logic.if",
      "args": [
        "$n.c1Below",
        {
          "int": "200"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c1Rank0",
      "op": "math.mul",
      "args": [
        "$n.c1Diff",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "c1Rank",
      "op": "agg.sum",
      "args": [
        "$n.c1Rank0",
        "$n.c1Pen",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "c2Raw",
      "op": "math.add",
      "args": [
        "$n.gEst",
        {
          "int": "-3"
        }
      ]
    },
    {
      "id": "c2G",
      "op": "round.clamp",
      "args": [
        "$n.c2Raw"
      ],
      "clampMin": "$n.segGLo",
      "clampMax": "$n.segGHi"
    },
    {
      "id": "c2Exc",
      "op": "math.sub",
      "args": [
        "$n.c2G",
        "$n.segLower"
      ]
    },
    {
      "id": "c2ExcPos",
      "op": "math.max",
      "args": [
        "$n.c2Exc",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c2Mar",
      "op": "math.mulDivRound",
      "args": [
        "$n.c2ExcPos",
        "$n.segRate",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c2Isr",
      "op": "math.add",
      "args": [
        "$n.segFixed",
        "$n.c2Mar"
      ]
    },
    {
      "id": "c2IsrNet0",
      "op": "math.sub",
      "args": [
        "$n.c2Isr",
        "$n.segSubMax"
      ]
    },
    {
      "id": "c2IsrNet",
      "op": "math.max",
      "args": [
        "$n.c2IsrNet0",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c2Daily",
      "op": "math.mulDivRound",
      "args": [
        "$n.c2G",
        "$n.daysDen",
        "$n.daysNum"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c2SbcU",
      "op": "math.mulDivRound",
      "args": [
        "$n.c2Daily",
        "$n.intBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c2Sbc",
      "op": "math.min",
      "args": [
        "$n.c2SbcU",
        "$n.sbcCapDailyCents"
      ]
    },
    {
      "id": "c2U3",
      "op": "math.sub",
      "args": [
        "$n.c2Sbc",
        "$n.uma3DailyCents"
      ]
    },
    {
      "id": "c2U3P",
      "op": "math.max",
      "args": [
        "$n.c2U3",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c2I1",
      "op": "math.mulDivRound",
      "args": [
        "$n.c2U3P",
        "$n.segExcNum",
        "$n.excDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c2I2",
      "op": "math.mulDivRound",
      "args": [
        "$n.c2Sbc",
        "$n.segDinNum",
        "$n.dinDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c2I3",
      "op": "math.mulDivRound",
      "args": [
        "$n.c2Sbc",
        "$n.segGmpNum",
        "$n.gmpDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c2I4",
      "op": "math.mulDivRound",
      "args": [
        "$n.c2Sbc",
        "$n.segIvNum",
        "$n.ivDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c2I5",
      "op": "math.mulDivRound",
      "args": [
        "$n.c2Sbc",
        "$n.segRcvNum",
        "$n.rcvDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c2Ded",
      "op": "agg.sum",
      "args": [
        "$n.c2IsrNet",
        "$n.c2I1",
        "$n.c2I2",
        "$n.c2I3",
        "$n.c2I4",
        "$n.c2I5"
      ]
    },
    {
      "id": "c2Net",
      "op": "math.sub",
      "args": [
        "$n.c2G",
        "$n.c2Ded"
      ]
    },
    {
      "id": "c2DPos",
      "op": "math.sub",
      "args": [
        "$n.c2Net",
        "$n.invProbeNet"
      ]
    },
    {
      "id": "c2DNeg",
      "op": "math.sub",
      "args": [
        "$n.invProbeNet",
        "$n.c2Net"
      ]
    },
    {
      "id": "c2Diff",
      "op": "math.max",
      "args": [
        "$n.c2DPos",
        "$n.c2DNeg"
      ]
    },
    {
      "id": "c2Below",
      "op": "logic.lt",
      "args": [
        "$n.c2DPos",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c2Pen",
      "op": "logic.if",
      "args": [
        "$n.c2Below",
        {
          "int": "200"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c2Rank0",
      "op": "math.mul",
      "args": [
        "$n.c2Diff",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "c2Rank",
      "op": "agg.sum",
      "args": [
        "$n.c2Rank0",
        "$n.c2Pen",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "c3Raw",
      "op": "math.add",
      "args": [
        "$n.gEst",
        {
          "int": "-2"
        }
      ]
    },
    {
      "id": "c3G",
      "op": "round.clamp",
      "args": [
        "$n.c3Raw"
      ],
      "clampMin": "$n.segGLo",
      "clampMax": "$n.segGHi"
    },
    {
      "id": "c3Exc",
      "op": "math.sub",
      "args": [
        "$n.c3G",
        "$n.segLower"
      ]
    },
    {
      "id": "c3ExcPos",
      "op": "math.max",
      "args": [
        "$n.c3Exc",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c3Mar",
      "op": "math.mulDivRound",
      "args": [
        "$n.c3ExcPos",
        "$n.segRate",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c3Isr",
      "op": "math.add",
      "args": [
        "$n.segFixed",
        "$n.c3Mar"
      ]
    },
    {
      "id": "c3IsrNet0",
      "op": "math.sub",
      "args": [
        "$n.c3Isr",
        "$n.segSubMax"
      ]
    },
    {
      "id": "c3IsrNet",
      "op": "math.max",
      "args": [
        "$n.c3IsrNet0",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c3Daily",
      "op": "math.mulDivRound",
      "args": [
        "$n.c3G",
        "$n.daysDen",
        "$n.daysNum"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c3SbcU",
      "op": "math.mulDivRound",
      "args": [
        "$n.c3Daily",
        "$n.intBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c3Sbc",
      "op": "math.min",
      "args": [
        "$n.c3SbcU",
        "$n.sbcCapDailyCents"
      ]
    },
    {
      "id": "c3U3",
      "op": "math.sub",
      "args": [
        "$n.c3Sbc",
        "$n.uma3DailyCents"
      ]
    },
    {
      "id": "c3U3P",
      "op": "math.max",
      "args": [
        "$n.c3U3",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c3I1",
      "op": "math.mulDivRound",
      "args": [
        "$n.c3U3P",
        "$n.segExcNum",
        "$n.excDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c3I2",
      "op": "math.mulDivRound",
      "args": [
        "$n.c3Sbc",
        "$n.segDinNum",
        "$n.dinDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c3I3",
      "op": "math.mulDivRound",
      "args": [
        "$n.c3Sbc",
        "$n.segGmpNum",
        "$n.gmpDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c3I4",
      "op": "math.mulDivRound",
      "args": [
        "$n.c3Sbc",
        "$n.segIvNum",
        "$n.ivDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c3I5",
      "op": "math.mulDivRound",
      "args": [
        "$n.c3Sbc",
        "$n.segRcvNum",
        "$n.rcvDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c3Ded",
      "op": "agg.sum",
      "args": [
        "$n.c3IsrNet",
        "$n.c3I1",
        "$n.c3I2",
        "$n.c3I3",
        "$n.c3I4",
        "$n.c3I5"
      ]
    },
    {
      "id": "c3Net",
      "op": "math.sub",
      "args": [
        "$n.c3G",
        "$n.c3Ded"
      ]
    },
    {
      "id": "c3DPos",
      "op": "math.sub",
      "args": [
        "$n.c3Net",
        "$n.invProbeNet"
      ]
    },
    {
      "id": "c3DNeg",
      "op": "math.sub",
      "args": [
        "$n.invProbeNet",
        "$n.c3Net"
      ]
    },
    {
      "id": "c3Diff",
      "op": "math.max",
      "args": [
        "$n.c3DPos",
        "$n.c3DNeg"
      ]
    },
    {
      "id": "c3Below",
      "op": "logic.lt",
      "args": [
        "$n.c3DPos",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c3Pen",
      "op": "logic.if",
      "args": [
        "$n.c3Below",
        {
          "int": "200"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c3Rank0",
      "op": "math.mul",
      "args": [
        "$n.c3Diff",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "c3Rank",
      "op": "agg.sum",
      "args": [
        "$n.c3Rank0",
        "$n.c3Pen",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "c4Raw",
      "op": "math.add",
      "args": [
        "$n.gEst",
        {
          "int": "-1"
        }
      ]
    },
    {
      "id": "c4G",
      "op": "round.clamp",
      "args": [
        "$n.c4Raw"
      ],
      "clampMin": "$n.segGLo",
      "clampMax": "$n.segGHi"
    },
    {
      "id": "c4Exc",
      "op": "math.sub",
      "args": [
        "$n.c4G",
        "$n.segLower"
      ]
    },
    {
      "id": "c4ExcPos",
      "op": "math.max",
      "args": [
        "$n.c4Exc",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c4Mar",
      "op": "math.mulDivRound",
      "args": [
        "$n.c4ExcPos",
        "$n.segRate",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c4Isr",
      "op": "math.add",
      "args": [
        "$n.segFixed",
        "$n.c4Mar"
      ]
    },
    {
      "id": "c4IsrNet0",
      "op": "math.sub",
      "args": [
        "$n.c4Isr",
        "$n.segSubMax"
      ]
    },
    {
      "id": "c4IsrNet",
      "op": "math.max",
      "args": [
        "$n.c4IsrNet0",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c4Daily",
      "op": "math.mulDivRound",
      "args": [
        "$n.c4G",
        "$n.daysDen",
        "$n.daysNum"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c4SbcU",
      "op": "math.mulDivRound",
      "args": [
        "$n.c4Daily",
        "$n.intBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c4Sbc",
      "op": "math.min",
      "args": [
        "$n.c4SbcU",
        "$n.sbcCapDailyCents"
      ]
    },
    {
      "id": "c4U3",
      "op": "math.sub",
      "args": [
        "$n.c4Sbc",
        "$n.uma3DailyCents"
      ]
    },
    {
      "id": "c4U3P",
      "op": "math.max",
      "args": [
        "$n.c4U3",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c4I1",
      "op": "math.mulDivRound",
      "args": [
        "$n.c4U3P",
        "$n.segExcNum",
        "$n.excDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c4I2",
      "op": "math.mulDivRound",
      "args": [
        "$n.c4Sbc",
        "$n.segDinNum",
        "$n.dinDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c4I3",
      "op": "math.mulDivRound",
      "args": [
        "$n.c4Sbc",
        "$n.segGmpNum",
        "$n.gmpDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c4I4",
      "op": "math.mulDivRound",
      "args": [
        "$n.c4Sbc",
        "$n.segIvNum",
        "$n.ivDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c4I5",
      "op": "math.mulDivRound",
      "args": [
        "$n.c4Sbc",
        "$n.segRcvNum",
        "$n.rcvDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c4Ded",
      "op": "agg.sum",
      "args": [
        "$n.c4IsrNet",
        "$n.c4I1",
        "$n.c4I2",
        "$n.c4I3",
        "$n.c4I4",
        "$n.c4I5"
      ]
    },
    {
      "id": "c4Net",
      "op": "math.sub",
      "args": [
        "$n.c4G",
        "$n.c4Ded"
      ]
    },
    {
      "id": "c4DPos",
      "op": "math.sub",
      "args": [
        "$n.c4Net",
        "$n.invProbeNet"
      ]
    },
    {
      "id": "c4DNeg",
      "op": "math.sub",
      "args": [
        "$n.invProbeNet",
        "$n.c4Net"
      ]
    },
    {
      "id": "c4Diff",
      "op": "math.max",
      "args": [
        "$n.c4DPos",
        "$n.c4DNeg"
      ]
    },
    {
      "id": "c4Below",
      "op": "logic.lt",
      "args": [
        "$n.c4DPos",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c4Pen",
      "op": "logic.if",
      "args": [
        "$n.c4Below",
        {
          "int": "200"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c4Rank0",
      "op": "math.mul",
      "args": [
        "$n.c4Diff",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "c4Rank",
      "op": "agg.sum",
      "args": [
        "$n.c4Rank0",
        "$n.c4Pen",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "c5Raw",
      "op": "math.add",
      "args": [
        "$n.gEst",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c5G",
      "op": "round.clamp",
      "args": [
        "$n.c5Raw"
      ],
      "clampMin": "$n.segGLo",
      "clampMax": "$n.segGHi"
    },
    {
      "id": "c5Exc",
      "op": "math.sub",
      "args": [
        "$n.c5G",
        "$n.segLower"
      ]
    },
    {
      "id": "c5ExcPos",
      "op": "math.max",
      "args": [
        "$n.c5Exc",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c5Mar",
      "op": "math.mulDivRound",
      "args": [
        "$n.c5ExcPos",
        "$n.segRate",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c5Isr",
      "op": "math.add",
      "args": [
        "$n.segFixed",
        "$n.c5Mar"
      ]
    },
    {
      "id": "c5IsrNet0",
      "op": "math.sub",
      "args": [
        "$n.c5Isr",
        "$n.segSubMax"
      ]
    },
    {
      "id": "c5IsrNet",
      "op": "math.max",
      "args": [
        "$n.c5IsrNet0",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c5Daily",
      "op": "math.mulDivRound",
      "args": [
        "$n.c5G",
        "$n.daysDen",
        "$n.daysNum"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c5SbcU",
      "op": "math.mulDivRound",
      "args": [
        "$n.c5Daily",
        "$n.intBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c5Sbc",
      "op": "math.min",
      "args": [
        "$n.c5SbcU",
        "$n.sbcCapDailyCents"
      ]
    },
    {
      "id": "c5U3",
      "op": "math.sub",
      "args": [
        "$n.c5Sbc",
        "$n.uma3DailyCents"
      ]
    },
    {
      "id": "c5U3P",
      "op": "math.max",
      "args": [
        "$n.c5U3",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c5I1",
      "op": "math.mulDivRound",
      "args": [
        "$n.c5U3P",
        "$n.segExcNum",
        "$n.excDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c5I2",
      "op": "math.mulDivRound",
      "args": [
        "$n.c5Sbc",
        "$n.segDinNum",
        "$n.dinDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c5I3",
      "op": "math.mulDivRound",
      "args": [
        "$n.c5Sbc",
        "$n.segGmpNum",
        "$n.gmpDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c5I4",
      "op": "math.mulDivRound",
      "args": [
        "$n.c5Sbc",
        "$n.segIvNum",
        "$n.ivDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c5I5",
      "op": "math.mulDivRound",
      "args": [
        "$n.c5Sbc",
        "$n.segRcvNum",
        "$n.rcvDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c5Ded",
      "op": "agg.sum",
      "args": [
        "$n.c5IsrNet",
        "$n.c5I1",
        "$n.c5I2",
        "$n.c5I3",
        "$n.c5I4",
        "$n.c5I5"
      ]
    },
    {
      "id": "c5Net",
      "op": "math.sub",
      "args": [
        "$n.c5G",
        "$n.c5Ded"
      ]
    },
    {
      "id": "c5DPos",
      "op": "math.sub",
      "args": [
        "$n.c5Net",
        "$n.invProbeNet"
      ]
    },
    {
      "id": "c5DNeg",
      "op": "math.sub",
      "args": [
        "$n.invProbeNet",
        "$n.c5Net"
      ]
    },
    {
      "id": "c5Diff",
      "op": "math.max",
      "args": [
        "$n.c5DPos",
        "$n.c5DNeg"
      ]
    },
    {
      "id": "c5Below",
      "op": "logic.lt",
      "args": [
        "$n.c5DPos",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c5Pen",
      "op": "logic.if",
      "args": [
        "$n.c5Below",
        {
          "int": "200"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c5Rank0",
      "op": "math.mul",
      "args": [
        "$n.c5Diff",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "c5Rank",
      "op": "agg.sum",
      "args": [
        "$n.c5Rank0",
        "$n.c5Pen",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "c6Raw",
      "op": "math.add",
      "args": [
        "$n.gEst",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "c6G",
      "op": "round.clamp",
      "args": [
        "$n.c6Raw"
      ],
      "clampMin": "$n.segGLo",
      "clampMax": "$n.segGHi"
    },
    {
      "id": "c6Exc",
      "op": "math.sub",
      "args": [
        "$n.c6G",
        "$n.segLower"
      ]
    },
    {
      "id": "c6ExcPos",
      "op": "math.max",
      "args": [
        "$n.c6Exc",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c6Mar",
      "op": "math.mulDivRound",
      "args": [
        "$n.c6ExcPos",
        "$n.segRate",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c6Isr",
      "op": "math.add",
      "args": [
        "$n.segFixed",
        "$n.c6Mar"
      ]
    },
    {
      "id": "c6IsrNet0",
      "op": "math.sub",
      "args": [
        "$n.c6Isr",
        "$n.segSubMax"
      ]
    },
    {
      "id": "c6IsrNet",
      "op": "math.max",
      "args": [
        "$n.c6IsrNet0",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c6Daily",
      "op": "math.mulDivRound",
      "args": [
        "$n.c6G",
        "$n.daysDen",
        "$n.daysNum"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c6SbcU",
      "op": "math.mulDivRound",
      "args": [
        "$n.c6Daily",
        "$n.intBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c6Sbc",
      "op": "math.min",
      "args": [
        "$n.c6SbcU",
        "$n.sbcCapDailyCents"
      ]
    },
    {
      "id": "c6U3",
      "op": "math.sub",
      "args": [
        "$n.c6Sbc",
        "$n.uma3DailyCents"
      ]
    },
    {
      "id": "c6U3P",
      "op": "math.max",
      "args": [
        "$n.c6U3",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c6I1",
      "op": "math.mulDivRound",
      "args": [
        "$n.c6U3P",
        "$n.segExcNum",
        "$n.excDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c6I2",
      "op": "math.mulDivRound",
      "args": [
        "$n.c6Sbc",
        "$n.segDinNum",
        "$n.dinDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c6I3",
      "op": "math.mulDivRound",
      "args": [
        "$n.c6Sbc",
        "$n.segGmpNum",
        "$n.gmpDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c6I4",
      "op": "math.mulDivRound",
      "args": [
        "$n.c6Sbc",
        "$n.segIvNum",
        "$n.ivDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c6I5",
      "op": "math.mulDivRound",
      "args": [
        "$n.c6Sbc",
        "$n.segRcvNum",
        "$n.rcvDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c6Ded",
      "op": "agg.sum",
      "args": [
        "$n.c6IsrNet",
        "$n.c6I1",
        "$n.c6I2",
        "$n.c6I3",
        "$n.c6I4",
        "$n.c6I5"
      ]
    },
    {
      "id": "c6Net",
      "op": "math.sub",
      "args": [
        "$n.c6G",
        "$n.c6Ded"
      ]
    },
    {
      "id": "c6DPos",
      "op": "math.sub",
      "args": [
        "$n.c6Net",
        "$n.invProbeNet"
      ]
    },
    {
      "id": "c6DNeg",
      "op": "math.sub",
      "args": [
        "$n.invProbeNet",
        "$n.c6Net"
      ]
    },
    {
      "id": "c6Diff",
      "op": "math.max",
      "args": [
        "$n.c6DPos",
        "$n.c6DNeg"
      ]
    },
    {
      "id": "c6Below",
      "op": "logic.lt",
      "args": [
        "$n.c6DPos",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c6Pen",
      "op": "logic.if",
      "args": [
        "$n.c6Below",
        {
          "int": "200"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c6Rank0",
      "op": "math.mul",
      "args": [
        "$n.c6Diff",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "c6Rank",
      "op": "agg.sum",
      "args": [
        "$n.c6Rank0",
        "$n.c6Pen",
        {
          "int": "6"
        }
      ]
    },
    {
      "id": "c7Raw",
      "op": "math.add",
      "args": [
        "$n.gEst",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "c7G",
      "op": "round.clamp",
      "args": [
        "$n.c7Raw"
      ],
      "clampMin": "$n.segGLo",
      "clampMax": "$n.segGHi"
    },
    {
      "id": "c7Exc",
      "op": "math.sub",
      "args": [
        "$n.c7G",
        "$n.segLower"
      ]
    },
    {
      "id": "c7ExcPos",
      "op": "math.max",
      "args": [
        "$n.c7Exc",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c7Mar",
      "op": "math.mulDivRound",
      "args": [
        "$n.c7ExcPos",
        "$n.segRate",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c7Isr",
      "op": "math.add",
      "args": [
        "$n.segFixed",
        "$n.c7Mar"
      ]
    },
    {
      "id": "c7IsrNet0",
      "op": "math.sub",
      "args": [
        "$n.c7Isr",
        "$n.segSubMax"
      ]
    },
    {
      "id": "c7IsrNet",
      "op": "math.max",
      "args": [
        "$n.c7IsrNet0",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c7Daily",
      "op": "math.mulDivRound",
      "args": [
        "$n.c7G",
        "$n.daysDen",
        "$n.daysNum"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c7SbcU",
      "op": "math.mulDivRound",
      "args": [
        "$n.c7Daily",
        "$n.intBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c7Sbc",
      "op": "math.min",
      "args": [
        "$n.c7SbcU",
        "$n.sbcCapDailyCents"
      ]
    },
    {
      "id": "c7U3",
      "op": "math.sub",
      "args": [
        "$n.c7Sbc",
        "$n.uma3DailyCents"
      ]
    },
    {
      "id": "c7U3P",
      "op": "math.max",
      "args": [
        "$n.c7U3",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c7I1",
      "op": "math.mulDivRound",
      "args": [
        "$n.c7U3P",
        "$n.segExcNum",
        "$n.excDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c7I2",
      "op": "math.mulDivRound",
      "args": [
        "$n.c7Sbc",
        "$n.segDinNum",
        "$n.dinDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c7I3",
      "op": "math.mulDivRound",
      "args": [
        "$n.c7Sbc",
        "$n.segGmpNum",
        "$n.gmpDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c7I4",
      "op": "math.mulDivRound",
      "args": [
        "$n.c7Sbc",
        "$n.segIvNum",
        "$n.ivDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c7I5",
      "op": "math.mulDivRound",
      "args": [
        "$n.c7Sbc",
        "$n.segRcvNum",
        "$n.rcvDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c7Ded",
      "op": "agg.sum",
      "args": [
        "$n.c7IsrNet",
        "$n.c7I1",
        "$n.c7I2",
        "$n.c7I3",
        "$n.c7I4",
        "$n.c7I5"
      ]
    },
    {
      "id": "c7Net",
      "op": "math.sub",
      "args": [
        "$n.c7G",
        "$n.c7Ded"
      ]
    },
    {
      "id": "c7DPos",
      "op": "math.sub",
      "args": [
        "$n.c7Net",
        "$n.invProbeNet"
      ]
    },
    {
      "id": "c7DNeg",
      "op": "math.sub",
      "args": [
        "$n.invProbeNet",
        "$n.c7Net"
      ]
    },
    {
      "id": "c7Diff",
      "op": "math.max",
      "args": [
        "$n.c7DPos",
        "$n.c7DNeg"
      ]
    },
    {
      "id": "c7Below",
      "op": "logic.lt",
      "args": [
        "$n.c7DPos",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c7Pen",
      "op": "logic.if",
      "args": [
        "$n.c7Below",
        {
          "int": "200"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c7Rank0",
      "op": "math.mul",
      "args": [
        "$n.c7Diff",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "c7Rank",
      "op": "agg.sum",
      "args": [
        "$n.c7Rank0",
        "$n.c7Pen",
        {
          "int": "7"
        }
      ]
    },
    {
      "id": "c8Raw",
      "op": "math.add",
      "args": [
        "$n.gEst",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "c8G",
      "op": "round.clamp",
      "args": [
        "$n.c8Raw"
      ],
      "clampMin": "$n.segGLo",
      "clampMax": "$n.segGHi"
    },
    {
      "id": "c8Exc",
      "op": "math.sub",
      "args": [
        "$n.c8G",
        "$n.segLower"
      ]
    },
    {
      "id": "c8ExcPos",
      "op": "math.max",
      "args": [
        "$n.c8Exc",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c8Mar",
      "op": "math.mulDivRound",
      "args": [
        "$n.c8ExcPos",
        "$n.segRate",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c8Isr",
      "op": "math.add",
      "args": [
        "$n.segFixed",
        "$n.c8Mar"
      ]
    },
    {
      "id": "c8IsrNet0",
      "op": "math.sub",
      "args": [
        "$n.c8Isr",
        "$n.segSubMax"
      ]
    },
    {
      "id": "c8IsrNet",
      "op": "math.max",
      "args": [
        "$n.c8IsrNet0",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c8Daily",
      "op": "math.mulDivRound",
      "args": [
        "$n.c8G",
        "$n.daysDen",
        "$n.daysNum"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c8SbcU",
      "op": "math.mulDivRound",
      "args": [
        "$n.c8Daily",
        "$n.intBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c8Sbc",
      "op": "math.min",
      "args": [
        "$n.c8SbcU",
        "$n.sbcCapDailyCents"
      ]
    },
    {
      "id": "c8U3",
      "op": "math.sub",
      "args": [
        "$n.c8Sbc",
        "$n.uma3DailyCents"
      ]
    },
    {
      "id": "c8U3P",
      "op": "math.max",
      "args": [
        "$n.c8U3",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c8I1",
      "op": "math.mulDivRound",
      "args": [
        "$n.c8U3P",
        "$n.segExcNum",
        "$n.excDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c8I2",
      "op": "math.mulDivRound",
      "args": [
        "$n.c8Sbc",
        "$n.segDinNum",
        "$n.dinDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c8I3",
      "op": "math.mulDivRound",
      "args": [
        "$n.c8Sbc",
        "$n.segGmpNum",
        "$n.gmpDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c8I4",
      "op": "math.mulDivRound",
      "args": [
        "$n.c8Sbc",
        "$n.segIvNum",
        "$n.ivDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c8I5",
      "op": "math.mulDivRound",
      "args": [
        "$n.c8Sbc",
        "$n.segRcvNum",
        "$n.rcvDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c8Ded",
      "op": "agg.sum",
      "args": [
        "$n.c8IsrNet",
        "$n.c8I1",
        "$n.c8I2",
        "$n.c8I3",
        "$n.c8I4",
        "$n.c8I5"
      ]
    },
    {
      "id": "c8Net",
      "op": "math.sub",
      "args": [
        "$n.c8G",
        "$n.c8Ded"
      ]
    },
    {
      "id": "c8DPos",
      "op": "math.sub",
      "args": [
        "$n.c8Net",
        "$n.invProbeNet"
      ]
    },
    {
      "id": "c8DNeg",
      "op": "math.sub",
      "args": [
        "$n.invProbeNet",
        "$n.c8Net"
      ]
    },
    {
      "id": "c8Diff",
      "op": "math.max",
      "args": [
        "$n.c8DPos",
        "$n.c8DNeg"
      ]
    },
    {
      "id": "c8Below",
      "op": "logic.lt",
      "args": [
        "$n.c8DPos",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c8Pen",
      "op": "logic.if",
      "args": [
        "$n.c8Below",
        {
          "int": "200"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c8Rank0",
      "op": "math.mul",
      "args": [
        "$n.c8Diff",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "c8Rank",
      "op": "agg.sum",
      "args": [
        "$n.c8Rank0",
        "$n.c8Pen",
        {
          "int": "8"
        }
      ]
    },
    {
      "id": "c9Raw",
      "op": "math.add",
      "args": [
        "$n.gEst",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "c9G",
      "op": "round.clamp",
      "args": [
        "$n.c9Raw"
      ],
      "clampMin": "$n.segGLo",
      "clampMax": "$n.segGHi"
    },
    {
      "id": "c9Exc",
      "op": "math.sub",
      "args": [
        "$n.c9G",
        "$n.segLower"
      ]
    },
    {
      "id": "c9ExcPos",
      "op": "math.max",
      "args": [
        "$n.c9Exc",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c9Mar",
      "op": "math.mulDivRound",
      "args": [
        "$n.c9ExcPos",
        "$n.segRate",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c9Isr",
      "op": "math.add",
      "args": [
        "$n.segFixed",
        "$n.c9Mar"
      ]
    },
    {
      "id": "c9IsrNet0",
      "op": "math.sub",
      "args": [
        "$n.c9Isr",
        "$n.segSubMax"
      ]
    },
    {
      "id": "c9IsrNet",
      "op": "math.max",
      "args": [
        "$n.c9IsrNet0",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c9Daily",
      "op": "math.mulDivRound",
      "args": [
        "$n.c9G",
        "$n.daysDen",
        "$n.daysNum"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c9SbcU",
      "op": "math.mulDivRound",
      "args": [
        "$n.c9Daily",
        "$n.intBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c9Sbc",
      "op": "math.min",
      "args": [
        "$n.c9SbcU",
        "$n.sbcCapDailyCents"
      ]
    },
    {
      "id": "c9U3",
      "op": "math.sub",
      "args": [
        "$n.c9Sbc",
        "$n.uma3DailyCents"
      ]
    },
    {
      "id": "c9U3P",
      "op": "math.max",
      "args": [
        "$n.c9U3",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c9I1",
      "op": "math.mulDivRound",
      "args": [
        "$n.c9U3P",
        "$n.segExcNum",
        "$n.excDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c9I2",
      "op": "math.mulDivRound",
      "args": [
        "$n.c9Sbc",
        "$n.segDinNum",
        "$n.dinDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c9I3",
      "op": "math.mulDivRound",
      "args": [
        "$n.c9Sbc",
        "$n.segGmpNum",
        "$n.gmpDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c9I4",
      "op": "math.mulDivRound",
      "args": [
        "$n.c9Sbc",
        "$n.segIvNum",
        "$n.ivDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c9I5",
      "op": "math.mulDivRound",
      "args": [
        "$n.c9Sbc",
        "$n.segRcvNum",
        "$n.rcvDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c9Ded",
      "op": "agg.sum",
      "args": [
        "$n.c9IsrNet",
        "$n.c9I1",
        "$n.c9I2",
        "$n.c9I3",
        "$n.c9I4",
        "$n.c9I5"
      ]
    },
    {
      "id": "c9Net",
      "op": "math.sub",
      "args": [
        "$n.c9G",
        "$n.c9Ded"
      ]
    },
    {
      "id": "c9DPos",
      "op": "math.sub",
      "args": [
        "$n.c9Net",
        "$n.invProbeNet"
      ]
    },
    {
      "id": "c9DNeg",
      "op": "math.sub",
      "args": [
        "$n.invProbeNet",
        "$n.c9Net"
      ]
    },
    {
      "id": "c9Diff",
      "op": "math.max",
      "args": [
        "$n.c9DPos",
        "$n.c9DNeg"
      ]
    },
    {
      "id": "c9Below",
      "op": "logic.lt",
      "args": [
        "$n.c9DPos",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c9Pen",
      "op": "logic.if",
      "args": [
        "$n.c9Below",
        {
          "int": "200"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c9Rank0",
      "op": "math.mul",
      "args": [
        "$n.c9Diff",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "c9Rank",
      "op": "agg.sum",
      "args": [
        "$n.c9Rank0",
        "$n.c9Pen",
        {
          "int": "9"
        }
      ]
    },
    {
      "id": "c10Raw",
      "op": "math.add",
      "args": [
        "$n.gEst",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "c10G",
      "op": "round.clamp",
      "args": [
        "$n.c10Raw"
      ],
      "clampMin": "$n.segGLo",
      "clampMax": "$n.segGHi"
    },
    {
      "id": "c10Exc",
      "op": "math.sub",
      "args": [
        "$n.c10G",
        "$n.segLower"
      ]
    },
    {
      "id": "c10ExcPos",
      "op": "math.max",
      "args": [
        "$n.c10Exc",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c10Mar",
      "op": "math.mulDivRound",
      "args": [
        "$n.c10ExcPos",
        "$n.segRate",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c10Isr",
      "op": "math.add",
      "args": [
        "$n.segFixed",
        "$n.c10Mar"
      ]
    },
    {
      "id": "c10IsrNet0",
      "op": "math.sub",
      "args": [
        "$n.c10Isr",
        "$n.segSubMax"
      ]
    },
    {
      "id": "c10IsrNet",
      "op": "math.max",
      "args": [
        "$n.c10IsrNet0",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c10Daily",
      "op": "math.mulDivRound",
      "args": [
        "$n.c10G",
        "$n.daysDen",
        "$n.daysNum"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c10SbcU",
      "op": "math.mulDivRound",
      "args": [
        "$n.c10Daily",
        "$n.intBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c10Sbc",
      "op": "math.min",
      "args": [
        "$n.c10SbcU",
        "$n.sbcCapDailyCents"
      ]
    },
    {
      "id": "c10U3",
      "op": "math.sub",
      "args": [
        "$n.c10Sbc",
        "$n.uma3DailyCents"
      ]
    },
    {
      "id": "c10U3P",
      "op": "math.max",
      "args": [
        "$n.c10U3",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c10I1",
      "op": "math.mulDivRound",
      "args": [
        "$n.c10U3P",
        "$n.segExcNum",
        "$n.excDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c10I2",
      "op": "math.mulDivRound",
      "args": [
        "$n.c10Sbc",
        "$n.segDinNum",
        "$n.dinDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c10I3",
      "op": "math.mulDivRound",
      "args": [
        "$n.c10Sbc",
        "$n.segGmpNum",
        "$n.gmpDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c10I4",
      "op": "math.mulDivRound",
      "args": [
        "$n.c10Sbc",
        "$n.segIvNum",
        "$n.ivDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c10I5",
      "op": "math.mulDivRound",
      "args": [
        "$n.c10Sbc",
        "$n.segRcvNum",
        "$n.rcvDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c10Ded",
      "op": "agg.sum",
      "args": [
        "$n.c10IsrNet",
        "$n.c10I1",
        "$n.c10I2",
        "$n.c10I3",
        "$n.c10I4",
        "$n.c10I5"
      ]
    },
    {
      "id": "c10Net",
      "op": "math.sub",
      "args": [
        "$n.c10G",
        "$n.c10Ded"
      ]
    },
    {
      "id": "c10DPos",
      "op": "math.sub",
      "args": [
        "$n.c10Net",
        "$n.invProbeNet"
      ]
    },
    {
      "id": "c10DNeg",
      "op": "math.sub",
      "args": [
        "$n.invProbeNet",
        "$n.c10Net"
      ]
    },
    {
      "id": "c10Diff",
      "op": "math.max",
      "args": [
        "$n.c10DPos",
        "$n.c10DNeg"
      ]
    },
    {
      "id": "c10Below",
      "op": "logic.lt",
      "args": [
        "$n.c10DPos",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c10Pen",
      "op": "logic.if",
      "args": [
        "$n.c10Below",
        {
          "int": "200"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c10Rank0",
      "op": "math.mul",
      "args": [
        "$n.c10Diff",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "c10Rank",
      "op": "agg.sum",
      "args": [
        "$n.c10Rank0",
        "$n.c10Pen",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "bestRank",
      "op": "agg.min",
      "args": [
        "$n.c0Rank",
        "$n.c1Rank",
        "$n.c2Rank",
        "$n.c3Rank",
        "$n.c4Rank",
        "$n.c5Rank",
        "$n.c6Rank",
        "$n.c7Rank",
        "$n.c8Rank",
        "$n.c9Rank",
        "$n.c10Rank"
      ]
    },
    {
      "id": "win0",
      "op": "logic.eq",
      "args": [
        "$n.bestRank",
        "$n.c0Rank"
      ]
    },
    {
      "id": "win1",
      "op": "logic.eq",
      "args": [
        "$n.bestRank",
        "$n.c1Rank"
      ]
    },
    {
      "id": "win2",
      "op": "logic.eq",
      "args": [
        "$n.bestRank",
        "$n.c2Rank"
      ]
    },
    {
      "id": "win3",
      "op": "logic.eq",
      "args": [
        "$n.bestRank",
        "$n.c3Rank"
      ]
    },
    {
      "id": "win4",
      "op": "logic.eq",
      "args": [
        "$n.bestRank",
        "$n.c4Rank"
      ]
    },
    {
      "id": "win5",
      "op": "logic.eq",
      "args": [
        "$n.bestRank",
        "$n.c5Rank"
      ]
    },
    {
      "id": "win6",
      "op": "logic.eq",
      "args": [
        "$n.bestRank",
        "$n.c6Rank"
      ]
    },
    {
      "id": "win7",
      "op": "logic.eq",
      "args": [
        "$n.bestRank",
        "$n.c7Rank"
      ]
    },
    {
      "id": "win8",
      "op": "logic.eq",
      "args": [
        "$n.bestRank",
        "$n.c8Rank"
      ]
    },
    {
      "id": "win9",
      "op": "logic.eq",
      "args": [
        "$n.bestRank",
        "$n.c9Rank"
      ]
    },
    {
      "id": "win10",
      "op": "logic.eq",
      "args": [
        "$n.bestRank",
        "$n.c10Rank"
      ]
    },
    {
      "id": "pk01",
      "op": "logic.if",
      "args": [
        "$n.win0",
        "$n.c0G",
        "$n.c1G"
      ]
    },
    {
      "id": "pk23",
      "op": "logic.if",
      "args": [
        "$n.win2",
        "$n.c2G",
        "$n.c3G"
      ]
    },
    {
      "id": "pk45",
      "op": "logic.if",
      "args": [
        "$n.win4",
        "$n.c4G",
        "$n.c5G"
      ]
    },
    {
      "id": "pk67",
      "op": "logic.if",
      "args": [
        "$n.win6",
        "$n.c6G",
        "$n.c7G"
      ]
    },
    {
      "id": "pk89",
      "op": "logic.if",
      "args": [
        "$n.win8",
        "$n.c8G",
        "$n.c9G"
      ]
    },
    {
      "id": "or01",
      "op": "logic.or",
      "args": [
        "$n.win0",
        "$n.win1"
      ]
    },
    {
      "id": "or45",
      "op": "logic.or",
      "args": [
        "$n.win4",
        "$n.win5"
      ]
    },
    {
      "id": "or89",
      "op": "logic.or",
      "args": [
        "$n.win8",
        "$n.win9"
      ]
    },
    {
      "id": "pk03",
      "op": "logic.if",
      "args": [
        "$n.or01",
        "$n.pk01",
        "$n.pk23"
      ]
    },
    {
      "id": "pk47",
      "op": "logic.if",
      "args": [
        "$n.or45",
        "$n.pk45",
        "$n.pk67"
      ]
    },
    {
      "id": "pk810",
      "op": "logic.if",
      "args": [
        "$n.or89",
        "$n.pk89",
        "$n.c10G"
      ]
    },
    {
      "id": "or03",
      "op": "logic.or",
      "args": [
        "$n.win0",
        "$n.win1",
        "$n.win2",
        "$n.win3"
      ]
    },
    {
      "id": "or47",
      "op": "logic.or",
      "args": [
        "$n.win4",
        "$n.win5",
        "$n.win6",
        "$n.win7"
      ]
    },
    {
      "id": "pk07",
      "op": "logic.if",
      "args": [
        "$n.or03",
        "$n.pk03",
        "$n.pk47"
      ]
    },
    {
      "id": "or07",
      "op": "logic.or",
      "args": [
        "$n.or03",
        "$n.or47"
      ]
    },
    {
      "id": "bestInvG",
      "op": "logic.if",
      "args": [
        "$n.or07",
        "$n.pk07",
        "$n.pk810"
      ]
    },
    {
      "id": "pn01",
      "op": "logic.if",
      "args": [
        "$n.win0",
        "$n.c0Net",
        "$n.c1Net"
      ]
    },
    {
      "id": "pn23",
      "op": "logic.if",
      "args": [
        "$n.win2",
        "$n.c2Net",
        "$n.c3Net"
      ]
    },
    {
      "id": "pn45",
      "op": "logic.if",
      "args": [
        "$n.win4",
        "$n.c4Net",
        "$n.c5Net"
      ]
    },
    {
      "id": "pn67",
      "op": "logic.if",
      "args": [
        "$n.win6",
        "$n.c6Net",
        "$n.c7Net"
      ]
    },
    {
      "id": "pn89",
      "op": "logic.if",
      "args": [
        "$n.win8",
        "$n.c8Net",
        "$n.c9Net"
      ]
    },
    {
      "id": "pn03",
      "op": "logic.if",
      "args": [
        "$n.or01",
        "$n.pn01",
        "$n.pn23"
      ]
    },
    {
      "id": "pn47",
      "op": "logic.if",
      "args": [
        "$n.or45",
        "$n.pn45",
        "$n.pn67"
      ]
    },
    {
      "id": "pn810",
      "op": "logic.if",
      "args": [
        "$n.or89",
        "$n.pn89",
        "$n.c10Net"
      ]
    },
    {
      "id": "pn07",
      "op": "logic.if",
      "args": [
        "$n.or03",
        "$n.pn03",
        "$n.pn47"
      ]
    },
    {
      "id": "bestInvNet",
      "op": "logic.if",
      "args": [
        "$n.or07",
        "$n.pn07",
        "$n.pn810"
      ]
    },
    {
      "id": "invGapDetected",
      "op": "logic.gte",
      "args": [
        "$n.bestRank",
        {
          "int": "800"
        }
      ]
    },
    {
      "id": "invGapRaw",
      "op": "logic.if",
      "args": [
        "$n.invGapDetected",
        {
          "int": "-1"
        },
        "$n.bestInvG"
      ]
    },
    {
      "id": "invGapChecked",
      "op": "round.clamp",
      "args": [
        "$n.invGapRaw"
      ],
      "hardMin": {
        "int": "0"
      },
      "errorField": "amountCents"
    },
    {
      "id": "solvedGrossCents",
      "op": "logic.if",
      "args": [
        "$n.isReversePos",
        "$n.invGapChecked",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "solvedNetCents",
      "op": "logic.if",
      "args": [
        "$n.isReversePos",
        "$n.bestInvNet",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "grossPos",
      "op": "logic.gt",
      "args": [
        "$n.checkedAmount",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isrLookupBase",
      "op": "math.max",
      "args": [
        "$n.checkedAmount",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "isrTierRaw",
      "op": "lookup.range",
      "args": [
        "$n.activeIsrTable",
        "$n.isrLookupBase"
      ],
      "field": "tier"
    },
    {
      "id": "isrTierNum",
      "op": "math.add",
      "args": [
        "$n.isrTierRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isrLowerCents",
      "op": "lookup.range",
      "args": [
        "$n.activeIsrTable",
        "$n.isrLookupBase"
      ],
      "field": "lower"
    },
    {
      "id": "isrFixedRaw",
      "op": "lookup.range",
      "args": [
        "$n.activeIsrTable",
        "$n.isrLookupBase"
      ],
      "field": "fixed"
    },
    {
      "id": "isrRateBps",
      "op": "lookup.range",
      "args": [
        "$n.activeIsrTable",
        "$n.isrLookupBase"
      ],
      "field": "rateBps"
    },
    {
      "id": "isrFixedCents",
      "op": "logic.if",
      "args": [
        "$n.grossPos",
        "$n.isrFixedRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isrExcessRaw",
      "op": "math.sub",
      "args": [
        "$n.checkedAmount",
        "$n.isrLowerCents"
      ]
    },
    {
      "id": "isrExcessPos",
      "op": "math.max",
      "args": [
        "$n.isrExcessRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isrExcessCents",
      "op": "logic.if",
      "args": [
        "$n.grossPos",
        "$n.isrExcessPos",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isrMarginalCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.isrExcessCents",
        "$n.isrRateBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "isrGrossCents",
      "op": "math.add",
      "args": [
        "$n.isrFixedCents",
        "$n.isrMarginalCents"
      ]
    },
    {
      "id": "monthlyEquivCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedAmount",
        "$n.monthlyEqNum",
        "$n.monthlyEqDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "subUnderCap",
      "op": "logic.lte",
      "args": [
        "$n.monthlyEquivCents",
        "$n.subCapMonthly"
      ]
    },
    {
      "id": "subsidioEligible",
      "op": "logic.and",
      "args": [
        "$n.grossPos",
        "$n.subUnderCap"
      ]
    },
    {
      "id": "subsidioAllowedCents",
      "op": "logic.if",
      "args": [
        "$n.subsidioEligible",
        "$n.subPeriodMax",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "subsidioAppliedCents",
      "op": "math.min",
      "args": [
        "$n.isrGrossCents",
        "$n.subsidioAllowedCents"
      ]
    },
    {
      "id": "isrNetCents",
      "op": "math.sub",
      "args": [
        "$n.isrGrossCents",
        "$n.subsidioAppliedCents"
      ]
    },
    {
      "id": "dailyGrossCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedAmount",
        "$n.daysDen",
        "$n.daysNum"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "sbcUncappedDaily",
      "op": "math.mulDivRound",
      "args": [
        "$n.dailyGrossCents",
        "$n.intBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "sbcDailyCents",
      "op": "math.min",
      "args": [
        "$n.sbcCapDailyCents",
        "$n.sbcUncappedDaily"
      ]
    },
    {
      "id": "sbcCapped",
      "op": "logic.gt",
      "args": [
        "$n.sbcUncappedDaily",
        "$n.sbcCapDailyCents"
      ]
    },
    {
      "id": "dailyBelowSmg",
      "op": "logic.lte",
      "args": [
        "$n.dailyGrossCents",
        "$n.smgDailyCents"
      ]
    },
    {
      "id": "isMinWageExempt",
      "op": "logic.and",
      "args": [
        "$in.exemptArt36",
        "$n.grossPos",
        "$n.dailyBelowSmg"
      ]
    },
    {
      "id": "notMinWageExempt",
      "op": "logic.not",
      "args": [
        "$n.isMinWageExempt"
      ]
    },
    {
      "id": "imssActive",
      "op": "logic.and",
      "args": [
        "$n.grossPos",
        "$n.notMinWageExempt"
      ]
    },
    {
      "id": "excDailyRaw",
      "op": "math.sub",
      "args": [
        "$n.sbcDailyCents",
        "$n.uma3DailyCents"
      ]
    },
    {
      "id": "excDailyCents",
      "op": "math.max",
      "args": [
        "$n.excDailyRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "eymExcRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.excDailyCents",
        "$n.excNum",
        "$n.excDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "eymDinRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.sbcDailyCents",
        "$n.dinNum",
        "$n.dinDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "gmpRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.sbcDailyCents",
        "$n.gmpNum",
        "$n.gmpDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ivRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.sbcDailyCents",
        "$n.ivNum",
        "$n.ivDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rcvRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.sbcDailyCents",
        "$n.rcvNum",
        "$n.rcvDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "eymExcedenteCents",
      "op": "logic.if",
      "args": [
        "$n.imssActive",
        "$n.eymExcRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "eymDineroCents",
      "op": "logic.if",
      "args": [
        "$n.imssActive",
        "$n.eymDinRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "gmpCents",
      "op": "logic.if",
      "args": [
        "$n.imssActive",
        "$n.gmpRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "ivCents",
      "op": "logic.if",
      "args": [
        "$n.imssActive",
        "$n.ivRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "rcvCents",
      "op": "logic.if",
      "args": [
        "$n.imssActive",
        "$n.rcvRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "imssTotalCents",
      "op": "agg.sum",
      "args": [
        "$n.eymExcedenteCents",
        "$n.eymDineroCents",
        "$n.gmpCents",
        "$n.ivCents",
        "$n.rcvCents"
      ]
    },
    {
      "id": "totalDeductionsCents",
      "op": "math.add",
      "args": [
        "$n.isrNetCents",
        "$n.imssTotalCents"
      ]
    },
    {
      "id": "netCents",
      "op": "math.sub",
      "args": [
        "$n.checkedAmount",
        "$n.totalDeductionsCents"
      ]
    },
    {
      "id": "netGapRaw",
      "op": "math.sub",
      "args": [
        "$n.solvedNetCents",
        "$n.checkedAmount"
      ]
    },
    {
      "id": "netGapCents",
      "op": "logic.if",
      "args": [
        "$n.isReverse",
        "$n.netGapRaw",
        {
          "int": "0"
        }
      ]
    }
  ],
  "outputs": [
    {
      "id": "grossCents",
      "ref": "$n.checkedAmount",
      "type": "money"
    },
    {
      "id": "solvedGrossCents",
      "ref": "$n.solvedGrossCents",
      "type": "money"
    },
    {
      "id": "solvedNetCents",
      "ref": "$n.solvedNetCents",
      "type": "money"
    },
    {
      "id": "segImssExempt",
      "ref": "$n.segImssExempt",
      "type": "boolean"
    },
    {
      "id": "segSubOk",
      "ref": "$n.segSubOk",
      "type": "boolean"
    },
    {
      "id": "isrTierNum",
      "ref": "$n.isrTierNum",
      "type": "integer"
    },
    {
      "id": "isrLowerCents",
      "ref": "$n.isrLowerCents",
      "type": "money"
    },
    {
      "id": "isrFixedCents",
      "ref": "$n.isrFixedCents",
      "type": "money"
    },
    {
      "id": "isrRateBps",
      "ref": "$n.isrRateBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "isrExcessCents",
      "ref": "$n.isrExcessCents",
      "type": "money"
    },
    {
      "id": "isrMarginalCents",
      "ref": "$n.isrMarginalCents",
      "type": "money"
    },
    {
      "id": "isrGrossCents",
      "ref": "$n.isrGrossCents",
      "type": "money"
    },
    {
      "id": "subsidioEligible",
      "ref": "$n.subsidioEligible",
      "type": "boolean"
    },
    {
      "id": "subsidioAllowedCents",
      "ref": "$n.subsidioAllowedCents",
      "type": "money"
    },
    {
      "id": "subsidioAppliedCents",
      "ref": "$n.subsidioAppliedCents",
      "type": "money"
    },
    {
      "id": "isrNetCents",
      "ref": "$n.isrNetCents",
      "type": "money"
    },
    {
      "id": "dailyGrossCents",
      "ref": "$n.dailyGrossCents",
      "type": "money"
    },
    {
      "id": "sbcDailyCents",
      "ref": "$n.sbcDailyCents",
      "type": "money"
    },
    {
      "id": "sbcCapped",
      "ref": "$n.sbcCapped",
      "type": "boolean"
    },
    {
      "id": "smgDailyCents",
      "ref": "$n.smgDailyCents",
      "type": "money"
    },
    {
      "id": "umaDailyCents",
      "ref": "$n.umaDailyCents",
      "type": "money"
    },
    {
      "id": "uma3DailyCents",
      "ref": "$n.uma3DailyCents",
      "type": "money"
    },
    {
      "id": "sbcCapDailyCents",
      "ref": "$n.sbcCapDailyCents",
      "type": "money"
    },
    {
      "id": "isMinWageExempt",
      "ref": "$n.isMinWageExempt",
      "type": "boolean"
    },
    {
      "id": "eymExcedenteCents",
      "ref": "$n.eymExcedenteCents",
      "type": "money"
    },
    {
      "id": "eymDineroCents",
      "ref": "$n.eymDineroCents",
      "type": "money"
    },
    {
      "id": "gmpCents",
      "ref": "$n.gmpCents",
      "type": "money"
    },
    {
      "id": "ivCents",
      "ref": "$n.ivCents",
      "type": "money"
    },
    {
      "id": "rcvCents",
      "ref": "$n.rcvCents",
      "type": "money"
    },
    {
      "id": "imssTotalCents",
      "ref": "$n.imssTotalCents",
      "type": "money"
    },
    {
      "id": "totalDeductionsCents",
      "ref": "$n.totalDeductionsCents",
      "type": "money"
    },
    {
      "id": "netCents",
      "ref": "$n.netCents",
      "type": "money"
    },
    {
      "id": "netGapCents",
      "ref": "$n.netGapCents",
      "type": "money"
    },
    {
      "id": "maxNetCents",
      "ref": "$n.maxNetCents",
      "type": "money",
      "required": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "netCents",
          "isrNetCents",
          "imssTotalCents",
          "grossCents"
        ]
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "input",
      "result",
      "detail"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "MX-ISR-2026-SPOT-10K",
      "MX-ISR-2026-SPOT-20K",
      "MX-ISR-2026-SPOT-40K",
      "MX-ISR-2026-SPOT-80K",
      "MX-ISR-2026-SPOT-500K",
      "MX-2026-ZERO-BOUNDARY",
      "MX-2026-SAMPLE-15K",
      "MX-2026-ART36-EXEMPT-SMG",
      "MX-2026-SUBSIDIO-CLIFF-AT-CAP",
      "MX-2026-SUBSIDIO-CLIFF-OVER-CAP",
      "MX-2026-25UMA-SBC-CAP",
      "MX-2025-MONTHLY-10K-SUBSIDIO",
      "MX-2026-QUINCENAL-15K",
      "MX-2026-SEMANAL-5K",
      "MX-2026-REV-CLIFF-SMG-940K-MIN-GROSS",
      "MX-2026-REV-CLIFF-SUBSIDIO-1080K-MIN-GROSS",
      "MX-2026-REV-MAX-CAP-EXACT"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field",
      "inverse"
    ],
    "print": true,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
