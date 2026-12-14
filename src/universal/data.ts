import type { BrandPack } from "./types";

/** 品牌数据包：从既有站点恢复，并按官方资料补充预览品牌与来源说明。 */
export const packs = [
  {
    "brand": {
      "id": "agilent",
      "name": "Agilent",
      "shortName": "Agilent",
      "status": "live",
      "country": "美国",
      "theme": {
        "accent": "#b4232c",
        "accentDark": "#7c1119"
      },
      "website": "https://www.agilent.com",
      "note": "接入 1260 Infinity II Prime LC 与 6545 LC/Q-TOF 两套适配器示例，用于验证同一套 UI 的跨品牌能力。",
      "series": [
        {
          "id": "agilent:infinitylab-lc",
          "name": "InfinityLab LC",
          "description": "模块化高效液相色谱。"
        },
        {
          "id": "agilent:infinitylab-lcms",
          "name": "InfinityLab LC/MS",
          "description": "液质联用与飞行时间质谱。"
        }
      ]
    },
    "series": [
      {
        "id": "agilent:infinitylab-lc",
        "name": "InfinityLab LC",
        "description": "模块化高效液相色谱。"
      },
      {
        "id": "agilent:infinitylab-lcms",
        "name": "InfinityLab LC/MS",
        "description": "液质联用与飞行时间质谱。"
      }
    ],
    "models": [
      {
        "id": "agilent:1260-prime",
        "brandId": "agilent",
        "seriesId": "agilent:infinitylab-lc",
        "name": "1260 Infinity II Prime LC",
        "shortName": "1260 Prime",
        "kind": "LC",
        "summary": "模块化四元液相色谱系统，覆盖常规分析与方法开发。",
        "specs": [
          {
            "label": "流速范围",
            "value": "0.001–10 mL/min"
          },
          {
            "label": "最大压力",
            "value": "600 bar"
          },
          {
            "label": "溶剂通道",
            "value": "4"
          },
          {
            "label": "检测器",
            "value": "DAD"
          }
        ],
        "modules": [
          {
            "id": "solvent-cabinet",
            "name": "溶剂柜",
            "shortName": "Solvent cabinet",
            "role": "溶剂输送",
            "description": "四路溶剂瓶、溶剂过滤头与托盘。",
            "viewId": "stack"
          },
          {
            "id": "pump",
            "name": "四元泵",
            "shortName": "Quaternary pump",
            "role": "溶剂输送",
            "description": "四元梯度泵，包含泵头、单向阀、 purge 阀与混合器。",
            "viewId": "pump"
          },
          {
            "id": "autosampler",
            "name": "自动进样器",
            "shortName": "Autosampler",
            "role": "进样",
            "description": "样品盘、进样针、针座、定量环与进样阀。",
            "viewId": "sampler"
          },
          {
            "id": "column",
            "name": "柱温箱",
            "shortName": "Column compartment",
            "role": "分离",
            "description": "柱温箱、加热模块与柱切换阀。",
            "viewId": "stack"
          },
          {
            "id": "dad",
            "name": "二极管阵列检测器",
            "shortName": "DAD",
            "role": "检测",
            "description": "检测器主机、快门与信号采集电子学。",
            "viewId": "dad"
          },
          {
            "id": "lamp",
            "name": "光源灯",
            "shortName": "Lamp",
            "role": "检测",
            "description": "氘灯与灯室。",
            "viewId": "dad"
          },
          {
            "id": "flow-cell",
            "name": "流通池",
            "shortName": "Flow cell",
            "role": "检测",
            "description": "标准分析型流通池。",
            "viewId": "dad"
          },
          {
            "id": "optics",
            "name": "光路",
            "shortName": "Optics",
            "role": "检测",
            "description": "光栅、聚焦镜与阵列检测单元。",
            "viewId": "dad"
          },
          {
            "id": "utilities",
            "name": "接口与附件",
            "shortName": "Utilities",
            "role": "整机",
            "description": "电源、网络、废液与标签等整机附件。",
            "viewId": "rear"
          }
        ],
        "parts": [
          {
            "id": "pump-head",
            "partNumber": "AGT-1260-PH",
            "name": "四元泵泵头",
            "category": "泵头与柱塞",
            "moduleIds": [
              "pump"
            ],
            "description": "四元泵主泵头总成，适配器示例 SKU。",
            "price": 2600,
            "glyph": "pump",
            "availability": "in-stock",
            "specs": [
              {
                "label": "最大压力",
                "value": "600 bar（演示值）"
              },
              {
                "label": "材质",
                "value": "不锈钢"
              }
            ]
          },
          {
            "id": "plunger-seal",
            "partNumber": "AGT-1260-SEAL",
            "name": "柱塞密封（2 件装）",
            "category": "密封与清洗",
            "moduleIds": [
              "pump"
            ],
            "description": "泵头高压密封，两件一包。",
            "price": 560,
            "glyph": "seal",
            "availability": "in-stock"
          },
          {
            "id": "check-valve",
            "partNumber": "AGT-1260-CV",
            "name": "单向阀芯",
            "category": "阀与流路",
            "moduleIds": [
              "pump"
            ],
            "description": "入口与出口单向阀，适配器示例 SKU。",
            "price": 720,
            "glyph": "valve"
          },
          {
            "id": "purge-valve",
            "partNumber": "AGT-1260-PV",
            "name": "Purge 阀",
            "category": "阀与流路",
            "moduleIds": [
              "pump"
            ],
            "description": "排气与冲洗用 purge 阀。",
            "price": 1450,
            "glyph": "valve",
            "availability": "quote"
          },
          {
            "id": "mixer",
            "partNumber": "AGT-1260-MIX",
            "name": "混合器",
            "category": "阀与流路",
            "moduleIds": [
              "pump"
            ],
            "description": "四元梯度混合器。",
            "price": 980,
            "glyph": "valve"
          },
          {
            "id": "solvent-filter",
            "partNumber": "AGT-1260-SF",
            "name": "溶剂过滤头",
            "category": "过滤与管路",
            "moduleIds": [
              "pump",
              "solvent-cabinet"
            ],
            "description": "溶剂瓶入口过滤头，四件装。",
            "price": 420,
            "glyph": "generic",
            "availability": "in-stock"
          },
          {
            "id": "needle",
            "partNumber": "AGT-1260-NDL",
            "name": "进样针",
            "category": "进样与针座",
            "moduleIds": [
              "autosampler"
            ],
            "description": "自动进样器进样针，适配器示例 SKU。",
            "price": 1280,
            "glyph": "probe"
          },
          {
            "id": "needle-seat",
            "partNumber": "AGT-1260-SEAT",
            "name": "针座",
            "category": "进样与针座",
            "moduleIds": [
              "autosampler"
            ],
            "description": "进样针密封座。",
            "price": 760,
            "glyph": "seal",
            "availability": "in-stock"
          },
          {
            "id": "sample-loop",
            "partNumber": "AGT-1260-LOOP",
            "name": "定量环",
            "category": "阀与流路",
            "moduleIds": [
              "autosampler"
            ],
            "description": "进样阀定量环，适配器示例 SKU。",
            "price": 480,
            "glyph": "tubing"
          },
          {
            "id": "injection-valve",
            "partNumber": "AGT-1260-IV",
            "name": "进样阀",
            "category": "阀与流路",
            "moduleIds": [
              "autosampler"
            ],
            "description": "自动进样器高压进样阀。",
            "price": 3200,
            "glyph": "valve",
            "availability": "quote"
          },
          {
            "id": "vial-tray",
            "partNumber": "AGT-1260-TRAY",
            "name": "样品盘",
            "category": "进样与针座",
            "moduleIds": [
              "autosampler"
            ],
            "description": "标准样品盘，适配器示例 SKU。",
            "price": 980,
            "glyph": "generic"
          },
          {
            "id": "column-heater",
            "partNumber": "AGT-1260-CH",
            "name": "柱温箱加热模块",
            "category": "柱温控制",
            "moduleIds": [
              "column"
            ],
            "description": "柱温箱加热与风扇组件。",
            "price": 3900,
            "glyph": "sensor",
            "availability": "quote"
          },
          {
            "id": "column-clamp",
            "partNumber": "AGT-1260-CLAMP",
            "name": "色谱柱夹具",
            "category": "柱温控制",
            "moduleIds": [
              "column"
            ],
            "description": "标准柱夹具，适配 4.6 mm 色谱柱。",
            "price": 520,
            "glyph": "generic"
          },
          {
            "id": "switching-valve",
            "partNumber": "AGT-1260-SV",
            "name": "柱切换阀",
            "category": "阀与流路",
            "moduleIds": [
              "column"
            ],
            "description": "多柱切换阀，适配器示例 SKU。",
            "price": 4600,
            "glyph": "valve",
            "availability": "quote"
          },
          {
            "id": "dad-lamp",
            "partNumber": "AGT-1260-LAMP",
            "name": "氘灯",
            "category": "光源与光路",
            "moduleIds": [
              "lamp"
            ],
            "description": "二极管阵列检测器光源灯。",
            "price": 4200,
            "glyph": "lamp",
            "availability": "in-stock"
          },
          {
            "id": "dad-flow-cell",
            "partNumber": "AGT-1260-FC",
            "name": "分析型流通池",
            "category": "光源与光路",
            "moduleIds": [
              "flow-cell"
            ],
            "description": "标准分析型流通池，适配器示例 SKU。",
            "price": 5600,
            "glyph": "flowcell",
            "specs": [
              {
                "label": "池体积",
                "value": "10 µL（演示值）"
              }
            ]
          },
          {
            "id": "dad-grating",
            "partNumber": "AGT-1260-GRATING",
            "name": "光栅组件",
            "category": "光源与光路",
            "moduleIds": [
              "optics"
            ],
            "description": "光栅与聚焦光路组件。",
            "price": 7200,
            "glyph": "generic",
            "availability": "quote"
          },
          {
            "id": "power-cable",
            "partNumber": "AGT-PWR-CN",
            "name": "电源线（国标）",
            "category": "接口与附件",
            "moduleIds": [
              "utilities"
            ],
            "description": "整机电源线，兼容 1260 与 6545 系列。",
            "price": 130,
            "glyph": "generic",
            "availability": "in-stock",
            "fits": [
              "agilent:1260-prime",
              "agilent:6545-qtof"
            ]
          },
          {
            "id": "dad-shutter",
            "partNumber": "AGT-1260-SHUTTER",
            "name": "快门组件",
            "category": "光源与光路",
            "moduleIds": [
              "dad"
            ],
            "description": "DAD 快门与触发机构，适配器示例 SKU。",
            "price": 1800,
            "glyph": "sensor"
          },
          {
            "id": "lan-cable",
            "partNumber": "AGT-LAN-3M",
            "name": "屏蔽网线 3 m",
            "category": "接口与附件",
            "moduleIds": [
              "utilities"
            ],
            "description": "仪器与工作站之间的通信线。",
            "price": 90,
            "glyph": "generic"
          },
          {
            "id": "waste-kit",
            "partNumber": "AGT-WASTE",
            "name": "废液管路套件",
            "category": "接口与附件",
            "moduleIds": [
              "utilities"
            ],
            "description": "废液管与接头套件。",
            "price": 260,
            "glyph": "tubing"
          }
        ],
        "views": [
          {
            "id": "stack",
            "label": "整机",
            "caption": "溶剂柜、四元泵、自动进样器、柱温箱与 DAD 的自下而上布局。",
            "kind": "overview",
            "blocks": [
              {
                "id": "solvent",
                "moduleId": "solvent-cabinet",
                "x": 150,
                "y": 60,
                "w": 660,
                "h": 80,
                "tone": "metal",
                "label": "溶剂柜",
                "sublabel": "SOLVENT CABINET"
              },
              {
                "id": "pump",
                "moduleId": "pump",
                "x": 150,
                "y": 160,
                "w": 660,
                "h": 90,
                "tone": "metal",
                "label": "四元泵",
                "sublabel": "QUATERNARY PUMP"
              },
              {
                "id": "autosampler",
                "moduleId": "autosampler",
                "x": 150,
                "y": 270,
                "w": 660,
                "h": 100,
                "tone": "metal",
                "label": "自动进样器",
                "sublabel": "AUTOSAMPLER"
              },
              {
                "id": "column",
                "moduleId": "column",
                "x": 150,
                "y": 390,
                "w": 660,
                "h": 80,
                "tone": "metal",
                "label": "柱温箱",
                "sublabel": "COLUMN COMPARTMENT"
              },
              {
                "id": "dad",
                "moduleId": "dad",
                "x": 150,
                "y": 490,
                "w": 660,
                "h": 70,
                "tone": "dark",
                "label": "二极管阵列检测器",
                "sublabel": "DAD"
              }
            ],
            "hotspots": [
              {
                "id": "hs-solvent",
                "moduleId": "solvent-cabinet",
                "x": 190,
                "y": 100,
                "label": "溶剂柜"
              },
              {
                "id": "hs-pump",
                "moduleId": "pump",
                "x": 190,
                "y": 205,
                "label": "四元泵"
              },
              {
                "id": "hs-autosampler",
                "moduleId": "autosampler",
                "x": 190,
                "y": 320,
                "label": "自动进样器"
              },
              {
                "id": "hs-column",
                "moduleId": "column",
                "x": 190,
                "y": 430,
                "label": "柱温箱"
              },
              {
                "id": "hs-dad",
                "moduleId": "dad",
                "x": 190,
                "y": 525,
                "label": "DAD"
              }
            ],
            "flow": [
              {
                "from": "solvent",
                "to": "pump"
              },
              {
                "from": "pump",
                "to": "autosampler"
              },
              {
                "from": "autosampler",
                "to": "column"
              },
              {
                "from": "column",
                "to": "dad"
              }
            ]
          },
          {
            "id": "pump",
            "label": "泵内部",
            "caption": "溶剂过滤、泵头、单向阀、混合器与 purge 阀。",
            "kind": "interior",
            "blocks": [
              {
                "id": "chassis",
                "x": 100,
                "y": 70,
                "w": 760,
                "h": 450,
                "tone": "ghost",
                "shape": "chamber"
              },
              {
                "id": "filter",
                "moduleId": "pump",
                "x": 150,
                "y": 120,
                "w": 150,
                "h": 90,
                "tone": "glass",
                "label": "溶剂过滤",
                "sublabel": "FILTER"
              },
              {
                "id": "head",
                "moduleId": "pump",
                "x": 340,
                "y": 120,
                "w": 170,
                "h": 120,
                "tone": "metal",
                "label": "泵头",
                "sublabel": "PUMP HEAD"
              },
              {
                "id": "check",
                "moduleId": "pump",
                "x": 560,
                "y": 120,
                "w": 130,
                "h": 80,
                "tone": "accent",
                "label": "单向阀",
                "sublabel": "CHECK VALVE"
              },
              {
                "id": "purge",
                "moduleId": "pump",
                "x": 560,
                "y": 240,
                "w": 130,
                "h": 80,
                "tone": "amber",
                "label": "Purge 阀",
                "sublabel": "PURGE VALVE"
              },
              {
                "id": "mixer",
                "moduleId": "pump",
                "x": 340,
                "y": 290,
                "w": 170,
                "h": 90,
                "tone": "metal",
                "label": "混合器",
                "sublabel": "MIXER"
              },
              {
                "id": "seal",
                "moduleId": "pump",
                "x": 150,
                "y": 290,
                "w": 150,
                "h": 80,
                "tone": "metal",
                "label": "密封清洗",
                "sublabel": "SEAL WASH"
              }
            ],
            "hotspots": [
              {
                "id": "hs-filter",
                "moduleId": "pump",
                "x": 220,
                "y": 150,
                "label": "溶剂过滤"
              },
              {
                "id": "hs-head",
                "moduleId": "pump",
                "x": 420,
                "y": 150,
                "label": "泵头"
              },
              {
                "id": "hs-check",
                "moduleId": "pump",
                "x": 620,
                "y": 150,
                "label": "单向阀"
              },
              {
                "id": "hs-purge",
                "moduleId": "pump",
                "x": 620,
                "y": 270,
                "label": "Purge 阀"
              },
              {
                "id": "hs-mixer",
                "moduleId": "pump",
                "x": 420,
                "y": 320,
                "label": "混合器"
              },
              {
                "id": "hs-seal",
                "moduleId": "pump",
                "x": 220,
                "y": 320,
                "label": "柱塞密封"
              }
            ],
            "flow": [
              {
                "from": "filter",
                "to": "head"
              },
              {
                "from": "head",
                "to": "check"
              },
              {
                "from": "check",
                "to": "mixer"
              },
              {
                "from": "mixer",
                "to": "purge"
              }
            ]
          },
          {
            "id": "sampler",
            "label": "进样器",
            "caption": "样品盘、进样针、针座、进样阀与定量环。",
            "kind": "interior",
            "blocks": [
              {
                "id": "chassis",
                "x": 90,
                "y": 80,
                "w": 780,
                "h": 440,
                "tone": "ghost",
                "shape": "chamber"
              },
              {
                "id": "needle",
                "moduleId": "autosampler",
                "x": 150,
                "y": 120,
                "w": 140,
                "h": 110,
                "tone": "metal",
                "label": "进样针",
                "sublabel": "NEEDLE"
              },
              {
                "id": "seat",
                "moduleId": "autosampler",
                "x": 330,
                "y": 140,
                "w": 100,
                "h": 70,
                "tone": "metal",
                "label": "针座",
                "sublabel": "SEAT"
              },
              {
                "id": "valve",
                "moduleId": "autosampler",
                "x": 470,
                "y": 110,
                "w": 150,
                "h": 110,
                "tone": "accent",
                "label": "进样阀",
                "sublabel": "VALVE"
              },
              {
                "id": "loop",
                "moduleId": "autosampler",
                "x": 660,
                "y": 110,
                "w": 140,
                "h": 110,
                "tone": "glass",
                "label": "定量环",
                "sublabel": "LOOP"
              },
              {
                "id": "tray",
                "moduleId": "autosampler",
                "x": 150,
                "y": 310,
                "w": 260,
                "h": 150,
                "tone": "dark",
                "label": "样品盘",
                "sublabel": "VIAL TRAY"
              },
              {
                "id": "wash",
                "moduleId": "autosampler",
                "x": 470,
                "y": 290,
                "w": 150,
                "h": 90,
                "tone": "metal",
                "label": "清洗",
                "sublabel": "WASH"
              }
            ],
            "hotspots": [
              {
                "id": "hs-needle",
                "moduleId": "autosampler",
                "x": 285,
                "y": 150,
                "label": "进样针"
              },
              {
                "id": "hs-seat",
                "moduleId": "autosampler",
                "x": 380,
                "y": 165,
                "label": "针座"
              },
              {
                "id": "hs-valve",
                "moduleId": "autosampler",
                "x": 545,
                "y": 150,
                "label": "进样阀"
              },
              {
                "id": "hs-loop",
                "moduleId": "autosampler",
                "x": 730,
                "y": 150,
                "label": "定量环"
              },
              {
                "id": "hs-tray",
                "moduleId": "autosampler",
                "x": 280,
                "y": 370,
                "label": "样品盘"
              }
            ],
            "flow": [
              {
                "from": "tray",
                "to": "needle"
              },
              {
                "from": "needle",
                "to": "seat"
              },
              {
                "from": "seat",
                "to": "valve"
              },
              {
                "from": "valve",
                "to": "loop"
              }
            ]
          },
          {
            "id": "dad",
            "label": "DAD 光路",
            "caption": "光源、快门、流通池、光栅与阵列的信号路径。",
            "kind": "interior",
            "blocks": [
              {
                "id": "chassis",
                "x": 100,
                "y": 80,
                "w": 760,
                "h": 440,
                "tone": "ghost",
                "shape": "chamber"
              },
              {
                "id": "lamp",
                "moduleId": "lamp",
                "x": 160,
                "y": 170,
                "w": 130,
                "h": 120,
                "tone": "amber",
                "shape": "lamp",
                "label": "氘灯",
                "sublabel": "LAMP"
              },
              {
                "id": "shutter",
                "moduleId": "dad",
                "x": 340,
                "y": 190,
                "w": 90,
                "h": 70,
                "tone": "metal",
                "label": "快门",
                "sublabel": "SHUTTER"
              },
              {
                "id": "cell",
                "moduleId": "flow-cell",
                "x": 480,
                "y": 160,
                "w": 140,
                "h": 130,
                "tone": "glass",
                "label": "流通池",
                "sublabel": "FLOW CELL"
              },
              {
                "id": "grating",
                "moduleId": "optics",
                "x": 690,
                "y": 170,
                "w": 110,
                "h": 90,
                "tone": "metal",
                "label": "光栅",
                "sublabel": "GRATING"
              },
              {
                "id": "array",
                "moduleId": "optics",
                "x": 690,
                "y": 330,
                "w": 110,
                "h": 90,
                "tone": "dark",
                "label": "阵列",
                "sublabel": "ARRAY"
              }
            ],
            "hotspots": [
              {
                "id": "hs-lamp",
                "moduleId": "lamp",
                "x": 225,
                "y": 195,
                "label": "氘灯"
              },
              {
                "id": "hs-shutter",
                "moduleId": "dad",
                "x": 385,
                "y": 215,
                "label": "快门"
              },
              {
                "id": "hs-cell",
                "moduleId": "flow-cell",
                "x": 550,
                "y": 185,
                "label": "流通池"
              },
              {
                "id": "hs-grating",
                "moduleId": "optics",
                "x": 745,
                "y": 195,
                "label": "光栅与阵列"
              }
            ],
            "flow": [
              {
                "from": "lamp",
                "to": "shutter"
              },
              {
                "from": "shutter",
                "to": "cell"
              },
              {
                "from": "cell",
                "to": "grating"
              },
              {
                "from": "grating",
                "to": "array"
              }
            ]
          },
          {
            "id": "rear",
            "label": "背板",
            "caption": "电源、网络、流路与废液接口。",
            "kind": "rear",
            "blocks": [
              {
                "id": "chassis",
                "x": 150,
                "y": 100,
                "w": 660,
                "h": 380,
                "tone": "ghost",
                "shape": "chamber"
              },
              {
                "id": "power",
                "moduleId": "utilities",
                "x": 220,
                "y": 180,
                "w": 120,
                "h": 90,
                "tone": "dark",
                "label": "电源",
                "sublabel": "POWER"
              },
              {
                "id": "lan",
                "moduleId": "utilities",
                "x": 400,
                "y": 180,
                "w": 120,
                "h": 80,
                "tone": "dark",
                "label": "以太网",
                "sublabel": "LAN"
              },
              {
                "id": "fluidics",
                "moduleId": "pump",
                "x": 600,
                "y": 170,
                "w": 150,
                "h": 120,
                "tone": "metal",
                "label": "流路接口",
                "sublabel": "FLUIDICS"
              },
              {
                "id": "waste",
                "moduleId": "autosampler",
                "x": 380,
                "y": 360,
                "w": 180,
                "h": 80,
                "tone": "glass",
                "label": "废液",
                "sublabel": "WASTE"
              }
            ],
            "hotspots": [
              {
                "id": "hs-power",
                "moduleId": "utilities",
                "x": 280,
                "y": 225,
                "label": "电源与网络"
              },
              {
                "id": "hs-fluidics",
                "moduleId": "pump",
                "x": 675,
                "y": 230,
                "label": "流路接口"
              },
              {
                "id": "hs-waste",
                "moduleId": "autosampler",
                "x": 470,
                "y": 400,
                "label": "废液接口"
              }
            ]
          }
        ],
        "provenance": {
          "source": "manufacturer-catalog",
          "confidence": "verified",
          "note": "Agilent G7104C 系统手册与 InfinityLab Prime 快速参考；1260 Infinity III 为现行后继。"
        }
      },
      {
        "id": "agilent:6545-qtof",
        "brandId": "agilent",
        "seriesId": "agilent:infinitylab-lcms",
        "name": "6545 LC/Q-TOF 四极杆飞行时间质谱",
        "shortName": "6545 Q-TOF",
        "kind": "LC-MS",
        "summary": "面向高分辨定性分析的 LC/Q-TOF 系统。",
        "specs": [
          {
            "label": "质量范围",
            "value": "m/z 50–10,000"
          },
          {
            "label": "分辨率",
            "value": "约 30,000 FWHM"
          },
          {
            "label": "离子源",
            "value": "双喷雾 ESI / APCI"
          },
          {
            "label": "分析器",
            "value": "四极杆 + 飞行时间"
          }
        ],
        "modules": [
          {
            "id": "source",
            "name": "离子源",
            "shortName": "Source",
            "role": "离子化",
            "description": "双喷雾离子源腔体、加热器与密封。",
            "viewId": "source"
          },
          {
            "id": "capillary",
            "name": "毛细管与雾化",
            "shortName": "Capillary",
            "role": "离子化",
            "description": "毛细管、雾化器与喷雾气路。",
            "viewId": "source"
          },
          {
            "id": "ion-optics",
            "name": "离子光学",
            "shortName": "Ion optics",
            "role": "离子导入",
            "description": "离子导向、孔径与预过滤。",
            "viewId": "analyzer"
          },
          {
            "id": "qtof",
            "name": "Q-TOF 分析器",
            "shortName": "Q-TOF",
            "role": "质量分析",
            "description": "碰撞池、飞行管与反射器组成的飞行时间分析器。",
            "viewId": "analyzer"
          },
          {
            "id": "detector",
            "name": "检测器",
            "shortName": "Detector",
            "role": "检测",
            "description": "离子检测与信号放大。",
            "viewId": "analyzer"
          },
          {
            "id": "vacuum",
            "name": "真空系统",
            "shortName": "Vacuum",
            "role": "真空",
            "description": "涡轮泵与前级泵。",
            "viewId": "analyzer"
          },
          {
            "id": "electronics",
            "name": "电子与接口",
            "shortName": "Electronics",
            "role": "整机",
            "description": "采集板、供电与外部接口。",
            "viewId": "overview"
          }
        ],
        "parts": [
          {
            "id": "source-enclosure",
            "partNumber": "AGT-QS-ENCL",
            "name": "源腔组件",
            "category": "离子源",
            "moduleIds": [
              "source"
            ],
            "description": "双喷雾源腔与观察窗，示例占位 SKU。",
            "price": 9200,
            "glyph": "generic",
            "availability": "quote"
          },
          {
            "id": "source-heater",
            "partNumber": "AGT-QS-HEAT",
            "name": "源加热器",
            "category": "离子源",
            "moduleIds": [
              "source"
            ],
            "description": "脱溶剂加热组件，示例占位 SKU。",
            "price": 5400,
            "glyph": "sensor",
            "availability": "quote"
          },
          {
            "id": "source-seal",
            "partNumber": "AGT-QS-SEAL",
            "name": "源腔密封圈",
            "category": "离子源",
            "moduleIds": [
              "source"
            ],
            "description": "源腔门密封圈，示例占位 SKU。",
            "price": 460,
            "glyph": "seal",
            "availability": "in-stock"
          },
          {
            "id": "capillary",
            "partNumber": "AGT-QC-CAP",
            "name": "毛细管",
            "category": "毛细管与雾化",
            "moduleIds": [
              "capillary"
            ],
            "description": "输样毛细管，示例占位 SKU。",
            "price": 1380,
            "glyph": "tubing"
          },
          {
            "id": "nebulizer",
            "partNumber": "AGT-QC-NEB",
            "name": "雾化器",
            "category": "毛细管与雾化",
            "moduleIds": [
              "capillary"
            ],
            "description": "雾化气路与喷嘴，示例占位 SKU。",
            "price": 2600,
            "glyph": "probe"
          },
          {
            "id": "ion-guide",
            "partNumber": "AGT-QI-GUIDE",
            "name": "离子导向",
            "category": "离子光学",
            "moduleIds": [
              "ion-optics"
            ],
            "description": "源后离子导向组件，示例占位 SKU。",
            "price": 9600,
            "glyph": "generic",
            "availability": "quote"
          },
          {
            "id": "aperture",
            "partNumber": "AGT-QI-APERTURE",
            "name": "孔径板",
            "category": "离子光学",
            "moduleIds": [
              "ion-optics"
            ],
            "description": "离子导入孔径板，示例占位 SKU。",
            "price": 1800,
            "glyph": "generic"
          },
          {
            "id": "collision-cell",
            "partNumber": "AGT-QT-COLL",
            "name": "碰撞池",
            "category": "质量分析",
            "moduleIds": [
              "qtof"
            ],
            "description": "碰撞诱导解离池，示例占位 SKU。",
            "price": 12500,
            "glyph": "generic",
            "availability": "quote"
          },
          {
            "id": "flight-tube",
            "partNumber": "AGT-QT-TUBE",
            "name": "飞行管组件",
            "category": "质量分析",
            "moduleIds": [
              "qtof"
            ],
            "description": "飞行时间质量分析器核心组件，示例占位 SKU。",
            "price": 58000,
            "availability": "quote",
            "glyph": "generic"
          },
          {
            "id": "reflectron",
            "partNumber": "AGT-QT-REFL",
            "name": "反射器",
            "category": "质量分析",
            "moduleIds": [
              "qtof"
            ],
            "description": "离子反射器与聚焦电极，示例占位 SKU。",
            "price": 18500,
            "availability": "quote",
            "glyph": "generic"
          },
          {
            "id": "detector-assembly",
            "partNumber": "AGT-QD-DET",
            "name": "检测器组件",
            "category": "检测",
            "moduleIds": [
              "detector"
            ],
            "description": "飞行时间检测器与放大器，示例占位 SKU。",
            "price": 21000,
            "availability": "quote",
            "glyph": "sensor"
          },
          {
            "id": "turbo-pump",
            "partNumber": "AGT-QV-TURBO",
            "name": "涡轮泵",
            "category": "真空",
            "moduleIds": [
              "vacuum"
            ],
            "description": "高真空涡轮泵，示例占位 SKU。",
            "price": 42000,
            "availability": "quote",
            "glyph": "pump"
          },
          {
            "id": "pump-oil",
            "partNumber": "AGT-QV-OIL",
            "name": "真空泵油",
            "category": "真空",
            "moduleIds": [
              "vacuum"
            ],
            "description": "前级泵维护用泵油，示例占位 SKU。",
            "price": 350,
            "glyph": "generic",
            "availability": "in-stock"
          },
          {
            "id": "acquisition-board",
            "partNumber": "AGT-QE-BOARD",
            "name": "数据采集板",
            "category": "电子与接口",
            "moduleIds": [
              "electronics"
            ],
            "description": "飞行时间数据采集与通信板，示例占位 SKU。",
            "price": 12600,
            "availability": "quote",
            "glyph": "board"
          }
        ],
        "views": [
          {
            "id": "overview",
            "label": "整机",
            "caption": "离子源、离子光学、Q-TOF 分析器、检测器与真空布局。",
            "kind": "overview",
            "blocks": [
              {
                "id": "chassis",
                "x": 100,
                "y": 80,
                "w": 760,
                "h": 440,
                "tone": "ghost",
                "shape": "chamber"
              },
              {
                "id": "source",
                "moduleId": "source",
                "x": 140,
                "y": 180,
                "w": 200,
                "h": 190,
                "tone": "accent",
                "label": "离子源",
                "sublabel": "SOURCE"
              },
              {
                "id": "optics",
                "moduleId": "ion-optics",
                "x": 370,
                "y": 200,
                "w": 150,
                "h": 120,
                "tone": "metal",
                "label": "离子光学",
                "sublabel": "ION OPTICS"
              },
              {
                "id": "qtof",
                "moduleId": "qtof",
                "x": 550,
                "y": 150,
                "w": 190,
                "h": 250,
                "tone": "dark",
                "label": "Q-TOF 分析器",
                "sublabel": "Q-TOF ANALYZER"
              },
              {
                "id": "detector",
                "moduleId": "detector",
                "x": 770,
                "y": 210,
                "w": 70,
                "h": 90,
                "tone": "dark",
                "label": "检测器",
                "sublabel": "DETECTOR"
              },
              {
                "id": "vacuum",
                "moduleId": "vacuum",
                "x": 200,
                "y": 420,
                "w": 180,
                "h": 70,
                "tone": "metal",
                "label": "真空泵",
                "sublabel": "VACUUM"
              },
              {
                "id": "electronics",
                "moduleId": "electronics",
                "x": 450,
                "y": 420,
                "w": 240,
                "h": 60,
                "tone": "dark",
                "shape": "board",
                "label": "电子学",
                "sublabel": "ELECTRONICS"
              }
            ],
            "hotspots": [
              {
                "id": "hs-source",
                "moduleId": "source",
                "x": 240,
                "y": 230,
                "label": "离子源"
              },
              {
                "id": "hs-optics",
                "moduleId": "ion-optics",
                "x": 445,
                "y": 235,
                "label": "离子光学"
              },
              {
                "id": "hs-qtof",
                "moduleId": "qtof",
                "x": 640,
                "y": 220,
                "label": "Q-TOF 分析器"
              },
              {
                "id": "hs-detector",
                "moduleId": "detector",
                "x": 805,
                "y": 240,
                "label": "检测器"
              },
              {
                "id": "hs-vacuum",
                "moduleId": "vacuum",
                "x": 290,
                "y": 455,
                "label": "真空系统"
              },
              {
                "id": "hs-electronics",
                "moduleId": "electronics",
                "x": 570,
                "y": 450,
                "label": "电子与接口"
              }
            ],
            "flow": [
              {
                "from": "source",
                "to": "optics"
              },
              {
                "from": "optics",
                "to": "qtof"
              },
              {
                "from": "qtof",
                "to": "detector"
              },
              {
                "from": "vacuum",
                "to": "qtof"
              }
            ]
          },
          {
            "id": "source",
            "label": "离子源",
            "caption": "探头、毛细管、源腔、加热器与孔径。",
            "kind": "interior",
            "blocks": [
              {
                "id": "chassis",
                "x": 120,
                "y": 70,
                "w": 720,
                "h": 460,
                "tone": "ghost",
                "shape": "chamber"
              },
              {
                "id": "probe",
                "moduleId": "capillary",
                "x": 160,
                "y": 110,
                "w": 230,
                "h": 70,
                "tone": "metal",
                "shape": "cylinder",
                "label": "雾化探头",
                "sublabel": "NEBULIZER"
              },
              {
                "id": "capillary",
                "moduleId": "capillary",
                "x": 390,
                "y": 195,
                "w": 150,
                "h": 50,
                "tone": "metal",
                "shape": "cylinder",
                "label": "毛细管",
                "sublabel": "CAPILLARY"
              },
              {
                "id": "source",
                "moduleId": "source",
                "x": 150,
                "y": 280,
                "w": 340,
                "h": 170,
                "tone": "dark",
                "shape": "chamber",
                "label": "源腔与加热",
                "sublabel": "SOURCE"
              },
              {
                "id": "skimmer",
                "moduleId": "ion-optics",
                "x": 550,
                "y": 290,
                "w": 110,
                "h": 90,
                "tone": "metal",
                "shape": "cylinder",
                "label": "孔径",
                "sublabel": "APERTURE"
              },
              {
                "id": "heater",
                "moduleId": "source",
                "x": 550,
                "y": 410,
                "w": 120,
                "h": 60,
                "tone": "amber",
                "label": "加热器",
                "sublabel": "HEATER"
              }
            ],
            "hotspots": [
              {
                "id": "hs-probe",
                "moduleId": "capillary",
                "x": 280,
                "y": 140,
                "label": "雾化探头"
              },
              {
                "id": "hs-capillary",
                "moduleId": "capillary",
                "x": 465,
                "y": 220,
                "label": "毛细管"
              },
              {
                "id": "hs-source",
                "moduleId": "source",
                "x": 330,
                "y": 350,
                "label": "源腔"
              },
              {
                "id": "hs-skimmer",
                "moduleId": "ion-optics",
                "x": 605,
                "y": 330,
                "label": "孔径"
              }
            ],
            "flow": [
              {
                "from": "probe",
                "to": "capillary"
              },
              {
                "from": "capillary",
                "to": "source"
              },
              {
                "from": "source",
                "to": "skimmer"
              }
            ]
          },
          {
            "id": "analyzer",
            "label": "分析器",
            "caption": "离子导向、碰撞池、飞行管、反射器、检测器与涡轮泵。",
            "kind": "interior",
            "blocks": [
              {
                "id": "chassis",
                "x": 100,
                "y": 80,
                "w": 760,
                "h": 440,
                "tone": "ghost",
                "shape": "chamber"
              },
              {
                "id": "guide",
                "moduleId": "ion-optics",
                "x": 140,
                "y": 220,
                "w": 150,
                "h": 100,
                "tone": "metal",
                "label": "离子导向",
                "sublabel": "ION GUIDE"
              },
              {
                "id": "collision",
                "moduleId": "qtof",
                "x": 330,
                "y": 220,
                "w": 140,
                "h": 90,
                "tone": "metal",
                "shape": "chamber",
                "label": "碰撞池",
                "sublabel": "COLLISION CELL"
              },
              {
                "id": "tube",
                "moduleId": "qtof",
                "x": 510,
                "y": 150,
                "w": 120,
                "h": 260,
                "tone": "accent",
                "shape": "chamber",
                "label": "飞行管",
                "sublabel": "FLIGHT TUBE"
              },
              {
                "id": "reflector",
                "moduleId": "qtof",
                "x": 670,
                "y": 170,
                "w": 110,
                "h": 180,
                "tone": "metal",
                "label": "反射器",
                "sublabel": "REFLECTRON"
              },
              {
                "id": "detector",
                "moduleId": "detector",
                "x": 670,
                "y": 380,
                "w": 110,
                "h": 80,
                "tone": "dark",
                "label": "检测器",
                "sublabel": "DETECTOR"
              },
              {
                "id": "turbo",
                "moduleId": "vacuum",
                "x": 300,
                "y": 400,
                "w": 150,
                "h": 80,
                "tone": "metal",
                "shape": "cylinder",
                "label": "涡轮泵",
                "sublabel": "TURBO"
              }
            ],
            "hotspots": [
              {
                "id": "hs-guide",
                "moduleId": "ion-optics",
                "x": 215,
                "y": 245,
                "label": "离子导向"
              },
              {
                "id": "hs-collision",
                "moduleId": "qtof",
                "x": 400,
                "y": 245,
                "label": "Q-TOF 分析器"
              },
              {
                "id": "hs-detector",
                "moduleId": "detector",
                "x": 725,
                "y": 410,
                "label": "检测器"
              },
              {
                "id": "hs-turbo",
                "moduleId": "vacuum",
                "x": 375,
                "y": 430,
                "label": "涡轮泵"
              }
            ],
            "flow": [
              {
                "from": "guide",
                "to": "collision"
              },
              {
                "from": "collision",
                "to": "tube"
              },
              {
                "from": "tube",
                "to": "reflector"
              },
              {
                "from": "reflector",
                "to": "detector"
              },
              {
                "from": "turbo",
                "to": "tube"
              }
            ]
          }
        ],
        "provenance": {
          "source": "manufacturer-catalog",
          "confidence": "verified",
          "note": "Agilent 6545XT 用户指南 D0121397；6545 与 6545XT 属同族，勿与 6546/6560 混用。"
        }
      }
    ]
  },
  {
    "brand": {
      "id": "shimadzu",
      "name": "Shimadzu",
      "shortName": "岛津",
      "status": "preview",
      "country": "日本",
      "theme": {
        "accent": "#1f5fa9",
        "accentDark": "#123e70"
      },
      "website": "https://www.shimadzu.com",
      "note": "模块级预览：Nexera LC-40 系列官方模块名已核对，零件级数据待接入。",
      "series": [
        {
          "id": "shimadzu:nexera",
          "name": "Nexera",
          "description": "LC-40 系列模块化液相色谱。"
        }
      ]
    },
    "series": [
      {
        "id": "shimadzu:nexera",
        "name": "Nexera",
        "description": "模块化超高效液相色谱。"
      },
      {
        "id": "shimadzu:lcms",
        "name": "LCMS",
        "description": "三重四极杆液质联用系统。"
      }
    ],
    "models": [
      {
        "id": "shimadzu:nexera-lc40",
        "brandId": "shimadzu",
        "seriesId": "shimadzu:nexera",
        "name": "Nexera LC-40 系列",
        "shortName": "Nexera LC-40",
        "kind": "LC",
        "summary": "由 SCL-40 系统控制器、LC-40D 输液泵、SIL-40 自动进样器、CTO-40C 柱温箱与 SPD-M40 PDA 组成的模块化平台。",
        "specs": [
          {
            "label": "官方模块",
            "value": "LC-40D / SIL-40 / CTO-40C / SPD-M40"
          },
          {
            "label": "脱气机",
            "value": "DGU-403 / DGU-405"
          },
          {
            "label": "数据状态",
            "value": "仅模块级预览"
          }
        ],
        "provenance": {
          "source": "manufacturer-catalog",
          "confidence": "inferred",
          "note": "Shimadzu 官方 Nexera 配置页与 LC-40 系列样本；后缀 D/XR/XS/X3 对应不同耐压等级。"
        },
        "modules": [
          {
            "id": "controller",
            "name": "系统控制器",
            "shortName": "SCL-40",
            "role": "控制",
            "description": "系统控制与通信单元，协调各模块运行。",
            "viewId": "stack"
          },
          {
            "id": "pump",
            "name": "输液泵",
            "shortName": "LC-40D",
            "role": "溶剂输送",
            "description": "LC-40D 系列输液单元，按后缀区分耐压等级。",
            "viewId": "stack"
          },
          {
            "id": "autosampler",
            "name": "自动进样器",
            "shortName": "SIL-40",
            "role": "进样",
            "description": "SIL-40 系列自动进样器，含样品仓与进样阀。",
            "viewId": "stack"
          },
          {
            "id": "column",
            "name": "柱温箱",
            "shortName": "CTO-40C",
            "role": "分离",
            "description": "CTO-40C 柱温箱，提供柱温控制与手动进样接口。",
            "viewId": "stack"
          },
          {
            "id": "detector",
            "name": "二极管阵列检测器",
            "shortName": "SPD-M40",
            "role": "检测",
            "description": "SPD-M40 PDA 检测器，支持光谱扫描。",
            "viewId": "stack"
          },
          {
            "id": "degasser",
            "name": "脱气机",
            "shortName": "DGU-403",
            "role": "溶剂输送",
            "description": "3 路或 5 路在线脱气单元。",
            "viewId": "stack"
          }
        ],
        "parts": [],
        "views": [
          {
            "id": "stack",
            "label": "模块叠放",
            "caption": "官方模块化叠放示意：控制器与贮液托盘在上，输液泵、进样器、柱温箱与检测器依次向下。",
            "kind": "overview",
            "blocks": [
              {
                "id": "controller",
                "moduleId": "controller",
                "x": 150,
                "y": 50,
                "w": 660,
                "h": 54,
                "tone": "ghost",
                "label": "系统控制器",
                "sublabel": "SCL-40"
              },
              {
                "id": "pump",
                "moduleId": "pump",
                "x": 150,
                "y": 128,
                "w": 660,
                "h": 92,
                "tone": "metal",
                "label": "输液泵",
                "sublabel": "LC-40D"
              },
              {
                "id": "autosampler",
                "moduleId": "autosampler",
                "x": 150,
                "y": 244,
                "w": 660,
                "h": 92,
                "tone": "metal",
                "label": "自动进样器",
                "sublabel": "SIL-40"
              },
              {
                "id": "column",
                "moduleId": "column",
                "x": 150,
                "y": 360,
                "w": 660,
                "h": 82,
                "tone": "metal",
                "label": "柱温箱",
                "sublabel": "CTO-40C"
              },
              {
                "id": "detector",
                "moduleId": "detector",
                "x": 150,
                "y": 466,
                "w": 660,
                "h": 92,
                "tone": "dark",
                "label": "二极管阵列检测器",
                "sublabel": "SPD-M40"
              },
              {
                "id": "degasser",
                "moduleId": "degasser",
                "x": 690,
                "y": 50,
                "w": 120,
                "h": 54,
                "tone": "accent",
                "label": "脱气机",
                "sublabel": "DGU"
              }
            ],
            "hotspots": [
              {
                "id": "hs-controller",
                "moduleId": "controller",
                "x": 300,
                "y": 78,
                "label": "系统控制器"
              },
              {
                "id": "hs-pump",
                "moduleId": "pump",
                "x": 780,
                "y": 174,
                "label": "输液泵"
              },
              {
                "id": "hs-autosampler",
                "moduleId": "autosampler",
                "x": 780,
                "y": 290,
                "label": "自动进样器"
              },
              {
                "id": "hs-column",
                "moduleId": "column",
                "x": 780,
                "y": 401,
                "label": "柱温箱"
              },
              {
                "id": "hs-detector",
                "moduleId": "detector",
                "x": 780,
                "y": 512,
                "label": "PDA 检测器"
              }
            ],
            "flow": [
              {
                "from": "pump",
                "to": "autosampler"
              },
              {
                "from": "autosampler",
                "to": "column"
              },
              {
                "from": "column",
                "to": "detector"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "brand": {
      "id": "thermofisher",
      "name": "Thermo Fisher Scientific",
      "shortName": "Thermo Fisher",
      "status": "preview",
      "country": "美国",
      "theme": {
        "accent": "#c25e00",
        "accentDark": "#7f3d00"
      },
      "website": "https://www.thermofisher.com",
      "note": "模块级预览：Vanquish 官方模块名已核对，零件级数据待接入。",
      "series": [
        {
          "id": "thermofisher:vanquish",
          "name": "Vanquish",
          "description": "模块化超高效液相色谱。"
        }
      ]
    },
    "series": [
      {
        "id": "thermofisher:vanquish",
        "name": "Vanquish",
        "description": "超高效液相色谱系统。"
      },
      {
        "id": "thermofisher:orbitrap",
        "name": "Orbitrap",
        "description": "高分辨静电场轨道阱质谱。"
      }
    ],
    "models": [
      {
        "id": "thermofisher:vanquish",
        "brandId": "thermofisher",
        "seriesId": "thermofisher:vanquish",
        "name": "Vanquish Flex 系列",
        "shortName": "Vanquish Flex",
        "kind": "LC",
        "summary": "由 Binary Pump F、Split Sampler FT、Column Compartment、DAD 与 Solvent Monitor 组成的模块化 UHPLC。",
        "specs": [
          {
            "label": "官方模块",
            "value": "Binary Pump F / Split Sampler FT"
          },
          {
            "label": "检测器",
            "value": "DAD / MWD / VWD"
          },
          {
            "label": "数据状态",
            "value": "仅模块级预览"
          }
        ],
        "provenance": {
          "source": "manufacturer-catalog",
          "confidence": "inferred",
          "note": "Thermo Scientific Vanquish 官方组件页与 Split Sampler 操作手册；H/F/C 前缀对应不同档次，不可跨档混填。"
        },
        "modules": [
          {
            "id": "pump",
            "name": "二元泵",
            "shortName": "Binary Pump F",
            "role": "溶剂输送",
            "description": "Vanquish Binary Pump F，串联双柱塞设计。",
            "viewId": "stack"
          },
          {
            "id": "autosampler",
            "name": "分流进样器",
            "shortName": "Split Sampler FT",
            "role": "进样",
            "description": "分流进样器，含针、针座与进样阀。",
            "viewId": "stack"
          },
          {
            "id": "column",
            "name": "柱温箱",
            "shortName": "Column Compartment",
            "role": "分离",
            "description": "主动温控柱室，支持多柱切换。",
            "viewId": "stack"
          },
          {
            "id": "dad",
            "name": "二极管阵列检测器",
            "shortName": "DAD",
            "role": "检测",
            "description": "Vanquish DAD，含灯、流通池与光路。",
            "viewId": "stack"
          },
          {
            "id": "monitor",
            "name": "溶剂监测器",
            "shortName": "Solvent Monitor",
            "role": "溶剂输送",
            "description": "溶剂余量与状态监测。",
            "viewId": "stack"
          }
        ],
        "parts": [],
        "views": [
          {
            "id": "stack",
            "label": "模块叠放",
            "caption": "官方模块化布局示意：溶剂监测与泵在上，进样器、柱温箱与检测器依次向下。",
            "kind": "overview",
            "blocks": [
              {
                "id": "monitor",
                "moduleId": "monitor",
                "x": 150,
                "y": 52,
                "w": 660,
                "h": 54,
                "tone": "ghost",
                "label": "溶剂监测器",
                "sublabel": "SOLVENT MONITOR"
              },
              {
                "id": "pump",
                "moduleId": "pump",
                "x": 150,
                "y": 130,
                "w": 660,
                "h": 96,
                "tone": "metal",
                "label": "二元泵",
                "sublabel": "BINARY PUMP F"
              },
              {
                "id": "autosampler",
                "moduleId": "autosampler",
                "x": 150,
                "y": 250,
                "w": 660,
                "h": 96,
                "tone": "metal",
                "label": "分流进样器",
                "sublabel": "SPLIT SAMPLER FT"
              },
              {
                "id": "column",
                "moduleId": "column",
                "x": 150,
                "y": 370,
                "w": 660,
                "h": 82,
                "tone": "metal",
                "label": "柱温箱",
                "sublabel": "COLUMN COMPARTMENT"
              },
              {
                "id": "dad",
                "moduleId": "dad",
                "x": 150,
                "y": 476,
                "w": 660,
                "h": 88,
                "tone": "dark",
                "label": "二极管阵列检测器",
                "sublabel": "DAD"
              }
            ],
            "hotspots": [
              {
                "id": "hs-pump",
                "moduleId": "pump",
                "x": 780,
                "y": 178,
                "label": "二元泵"
              },
              {
                "id": "hs-autosampler",
                "moduleId": "autosampler",
                "x": 780,
                "y": 298,
                "label": "分流进样器"
              },
              {
                "id": "hs-column",
                "moduleId": "column",
                "x": 780,
                "y": 411,
                "label": "柱温箱"
              },
              {
                "id": "hs-dad",
                "moduleId": "dad",
                "x": 780,
                "y": 520,
                "label": "DAD 检测器"
              }
            ],
            "flow": [
              {
                "from": "pump",
                "to": "autosampler"
              },
              {
                "from": "autosampler",
                "to": "column"
              },
              {
                "from": "column",
                "to": "dad"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "brand": {
      "id": "waters",
      "name": "Waters",
      "shortName": "Waters",
      "status": "live",
      "country": "美国",
      "theme": {
        "accent": "#0b6f7d",
        "accentDark": "#064e59"
      },
      "website": "https://www.waters.com",
      "note": "已接入两套机型数据包：ACQUITY UPLC H-Class 与 Xevo TQ-S。",
      "series": [
        {
          "id": "waters:acquity",
          "name": "ACQUITY UPLC",
          "description": "超高效液相色谱系统与模块。"
        },
        {
          "id": "waters:xevo",
          "name": "Xevo",
          "description": "串联四极杆与飞行时间质谱。"
        }
      ]
    },
    "series": [
      {
        "id": "waters:acquity",
        "name": "ACQUITY UPLC",
        "description": "超高效液相色谱系统与模块。"
      },
      {
        "id": "waters:xevo",
        "name": "Xevo",
        "description": "串联四极杆与飞行时间质谱。"
      }
    ],
    "models": [
      {
        "id": "waters:h-class",
        "brandId": "waters",
        "seriesId": "waters:acquity",
        "name": "ACQUITY UPLC H-Class Plus",
        "shortName": "H-Class Plus",
        "kind": "LC",
        "summary": "四元超高效液相色谱系统，适合方法开发与常规分析。",
        "specs": [
          {
            "label": "流速范围",
            "value": "0.001–5.000 mL/min"
          },
          {
            "label": "最大压力",
            "value": "18,000 psi"
          },
          {
            "label": "溶剂通道",
            "value": "4"
          },
          {
            "label": "检测器",
            "value": "2998 PDA"
          }
        ],
        "modules": [
          {
            "id": "qsm",
            "name": "四元溶剂管理器",
            "shortName": "QSM",
            "role": "溶剂输送",
            "description": "集成脱气、梯度比例阀、泵头、混合器与 i2V 进样阀的输液模块。",
            "viewId": "qsm-interior"
          },
          {
            "id": "sm",
            "name": "样品管理器 FTN",
            "shortName": "SM-FTN",
            "role": "进样",
            "description": "流通针式进样模块，包含针座、高压进样阀、注射器与清洗工位。",
            "viewId": "sm-interior"
          },
          {
            "id": "cm",
            "name": "柱温箱 CM-A",
            "shortName": "CM-A",
            "role": "分离",
            "description": "主动预热与多柱切换的柱温箱，最多容纳六根分析柱。",
            "viewId": "stack"
          },
          {
            "id": "pda",
            "name": "2998 二极管阵列检测器",
            "shortName": "2998 PDA",
            "role": "检测",
            "description": "检测器主机、快门与数据采集电子学。",
            "viewId": "detector"
          },
          {
            "id": "lamp",
            "name": "光源灯",
            "shortName": "Lamp",
            "role": "检测",
            "description": "氘灯与灯室散热结构。",
            "viewId": "detector"
          },
          {
            "id": "flow-cell",
            "name": "流通池",
            "shortName": "Flow cell",
            "role": "检测",
            "description": "分析型流通池，决定检测池体积与光程。",
            "viewId": "detector"
          },
          {
            "id": "optics",
            "name": "光路与阵列",
            "shortName": "Optics",
            "role": "检测",
            "description": "光栅、聚焦镜与二极管阵列检测单元。",
            "viewId": "detector"
          },
          {
            "id": "utilities",
            "name": "接口与附件",
            "shortName": "Utilities",
            "role": "整机",
            "description": "电源、网络、废液与标签等整机级附件。",
            "viewId": "rear"
          }
        ],
        "parts": [
          {
            "id": "qsm-pump-head",
            "partNumber": "700002595",
            "name": "泵头组件",
            "category": "泵头与柱塞",
            "moduleIds": [
              "qsm"
            ],
            "description": "QSM 不锈钢泵头总成，用于密封或柱塞维护后的整体更换。",
            "price": 1980,
            "availability": "in-stock",
            "glyph": "pump",
            "specs": [
              {
                "label": "材质",
                "value": "316 不锈钢"
              },
              {
                "label": "最大压力",
                "value": "18,000 psi"
              },
              {
                "label": "包含",
                "value": "泵头本体、固定螺钉"
              }
            ]
          },
          {
            "id": "qsm-plunger",
            "partNumber": "700002600",
            "name": "蓝宝石柱塞（2 件装）",
            "category": "泵头与柱塞",
            "moduleIds": [
              "qsm"
            ],
            "description": "与 QSM 泵头配套的蓝宝石柱塞，两件一包。",
            "price": 680,
            "glyph": "seal",
            "specs": [
              {
                "label": "材质",
                "value": "蓝宝石"
              },
              {
                "label": "包装",
                "value": "2 件 / 包"
              }
            ]
          },
          {
            "id": "qsm-seal",
            "partNumber": "700002599",
            "name": "高压柱塞密封（2 件装）",
            "category": "密封与清洗",
            "moduleIds": [
              "qsm"
            ],
            "description": "泵头高压侧密封，建议与柱塞同时检查。",
            "price": 420,
            "availability": "in-stock",
            "glyph": "seal",
            "specs": [
              {
                "label": "材质",
                "value": "PTFE 复合"
              },
              {
                "label": "包装",
                "value": "2 件 / 包"
              }
            ]
          },
          {
            "id": "qsm-check-valve",
            "partNumber": "700005164",
            "name": "双球单向阀",
            "category": "阀与流路",
            "moduleIds": [
              "qsm"
            ],
            "description": "双球双座结构单向阀芯，控制泵头进出口流向。",
            "price": 390,
            "glyph": "valve",
            "specs": [
              {
                "label": "结构",
                "value": "双球双座"
              }
            ]
          },
          {
            "id": "qsm-seal-wash",
            "partNumber": "700002597",
            "name": "密封清洗腔",
            "category": "密封与清洗",
            "moduleIds": [
              "qsm"
            ],
            "description": "冲洗柱塞背侧的密封清洗腔体。",
            "price": 760,
            "glyph": "seal"
          },
          {
            "id": "qsm-mixer",
            "partNumber": "700005119",
            "name": "静态混合器",
            "category": "阀与流路",
            "moduleIds": [
              "qsm"
            ],
            "description": "高压静态混合器，用于四元梯度混合。",
            "price": 540,
            "glyph": "valve"
          },
          {
            "id": "qsm-i2v",
            "partNumber": "700005165",
            "name": "i2V 阀芯",
            "category": "阀与流路",
            "moduleIds": [
              "qsm"
            ],
            "description": "集成式进样阀阀芯，属于流路中的高频维护件。",
            "price": 1250,
            "availability": "in-stock",
            "glyph": "valve",
            "specs": [
              {
                "label": "类型",
                "value": "集成式 i2V"
              }
            ]
          },
          {
            "id": "qsm-gpv",
            "partNumber": "700005173",
            "name": "GPV 过滤芯",
            "category": "阀与流路",
            "moduleIds": [
              "qsm"
            ],
            "description": "梯度比例阀入口过滤芯，防止颗粒进入流路。",
            "price": 180,
            "glyph": "generic"
          },
          {
            "id": "qsm-degasser-tubing",
            "partNumber": "430002208",
            "name": "脱气管路组件",
            "category": "阀与流路",
            "moduleIds": [
              "qsm"
            ],
            "description": "脱气机至 GPV 的溶剂管路组件。",
            "price": 260,
            "glyph": "tubing"
          },
          {
            "id": "sm-needle",
            "partNumber": "700011628",
            "name": "流通针组件",
            "category": "进样与针座",
            "moduleIds": [
              "sm"
            ],
            "description": "FTN 流通针，样品直接进入针内完成进样。",
            "price": 890,
            "glyph": "probe",
            "specs": [
              {
                "label": "针体积",
                "value": "15 µL"
              }
            ]
          },
          {
            "id": "sm-seat",
            "partNumber": "405008854",
            "name": "针座（Vespel）",
            "category": "进样与针座",
            "moduleIds": [
              "sm"
            ],
            "description": "流通针密封座，与针尖共同形成高压密封。",
            "price": 620,
            "glyph": "seal"
          },
          {
            "id": "sm-inject-valve",
            "partNumber": "700005236",
            "name": "高压进样阀芯",
            "category": "阀与流路",
            "moduleIds": [
              "sm"
            ],
            "description": "样品管理器高压进样阀阀芯。",
            "price": 1680,
            "availability": "in-stock",
            "glyph": "valve"
          },
          {
            "id": "sm-syringe",
            "partNumber": "700002570",
            "name": "高压注射器",
            "category": "进样与针座",
            "moduleIds": [
              "sm"
            ],
            "description": "用于样品抽取与计量的高压注射器。",
            "price": 980,
            "glyph": "pump"
          },
          {
            "id": "sm-loop",
            "partNumber": "430002939",
            "name": "样品环",
            "category": "阀与流路",
            "moduleIds": [
              "sm"
            ],
            "description": "进样阀样品定量环。",
            "price": 340,
            "glyph": "tubing"
          },
          {
            "id": "cm-heater",
            "partNumber": "DEMO-CM-HEATER",
            "name": "柱温箱加热模块",
            "category": "柱温控制",
            "moduleIds": [
              "cm"
            ],
            "description": "主动预热与柱温箱加热组件，示例占位 SKU。",
            "price": 4200,
            "availability": "quote",
            "glyph": "sensor"
          },
          {
            "id": "cm-valve",
            "partNumber": "DEMO-CM-VALVE",
            "name": "九通阀阀芯",
            "category": "阀与流路",
            "moduleIds": [
              "cm"
            ],
            "description": "多柱切换用九通阀阀芯，示例占位 SKU。",
            "price": 3100,
            "availability": "quote",
            "glyph": "valve"
          },
          {
            "id": "pda-shutter",
            "partNumber": "DEMO-PDA-SHUTTER",
            "name": "快门组件",
            "category": "光源与光路",
            "moduleIds": [
              "pda"
            ],
            "description": "检测器快门与触发机构，示例占位 SKU。",
            "price": 1500,
            "glyph": "sensor"
          },
          {
            "id": "pda-lamp",
            "partNumber": "DEMO-PDA-LAMP",
            "name": "氘灯",
            "category": "光源与光路",
            "moduleIds": [
              "lamp"
            ],
            "description": "PDA 光源灯，示例占位 SKU。",
            "price": 3600,
            "availability": "in-stock",
            "glyph": "lamp",
            "specs": [
              {
                "label": "类型",
                "value": "氘灯"
              },
              {
                "label": "典型寿命",
                "value": "约 2,000 h（演示值）"
              }
            ]
          },
          {
            "id": "pda-flow-cell",
            "partNumber": "DEMO-PDA-FLOWCELL",
            "name": "分析型流通池",
            "category": "光源与光路",
            "moduleIds": [
              "flow-cell"
            ],
            "description": "标准分析型流通池，示例占位 SKU。",
            "price": 5200,
            "glyph": "flowcell",
            "specs": [
              {
                "label": "池体积",
                "value": "10 µL（演示值）"
              }
            ]
          },
          {
            "id": "pda-grating",
            "partNumber": "DEMO-PDA-GRATING",
            "name": "光栅组件",
            "category": "光源与光路",
            "moduleIds": [
              "optics"
            ],
            "description": "全息光栅与聚焦光路组件，示例占位 SKU。",
            "price": 6800,
            "availability": "quote",
            "glyph": "generic"
          },
          {
            "id": "util-power",
            "partNumber": "700009960",
            "name": "电源线（国标）",
            "category": "接口与附件",
            "moduleIds": [
              "utilities"
            ],
            "description": "整机电源线，兼容 H-Class 与 Xevo 系列。",
            "price": 120,
            "availability": "in-stock",
            "glyph": "generic",
            "fits": [
              "waters:h-class",
              "waters:xevo-tqs"
            ]
          },
          {
            "id": "util-ethernet",
            "partNumber": "DEMO-ETH-3M",
            "name": "屏蔽网线 3 m",
            "category": "接口与附件",
            "moduleIds": [
              "utilities"
            ],
            "description": "仪器与工作站之间的屏蔽以太网线，示例占位 SKU。",
            "price": 80,
            "glyph": "generic"
          },
          {
            "id": "util-waste",
            "partNumber": "DEMO-WASTE-KIT",
            "name": "废液管路套件",
            "category": "接口与附件",
            "moduleIds": [
              "utilities"
            ],
            "description": "废液管、接头与固定夹，示例占位 SKU。",
            "price": 220,
            "glyph": "tubing"
          },
          {
            "id": "util-labels",
            "partNumber": "700009951",
            "name": "标签套件",
            "category": "接口与附件",
            "moduleIds": [
              "utilities"
            ],
            "description": "整机警示与接口标签。",
            "price": 45,
            "glyph": "generic"
          }
        ],
        "views": [
          {
            "id": "stack",
            "label": "整机",
            "caption": "从前向后依次为溶剂托盘、QSM、SM-FTN、柱温箱与 PDA 检测器。",
            "kind": "overview",
            "blocks": [
              {
                "id": "tray",
                "x": 170,
                "y": 54,
                "w": 560,
                "h": 52,
                "tone": "metal",
                "label": "溶剂托盘",
                "sublabel": "SOLVENT TRAY"
              },
              {
                "id": "qsm",
                "moduleId": "qsm",
                "x": 170,
                "y": 128,
                "w": 560,
                "h": 102,
                "tone": "metal",
                "label": "四元溶剂管理器",
                "sublabel": "QSM"
              },
              {
                "id": "sm",
                "moduleId": "sm",
                "x": 170,
                "y": 252,
                "w": 560,
                "h": 102,
                "tone": "metal",
                "label": "样品管理器 FTN",
                "sublabel": "SM-FTN"
              },
              {
                "id": "cm",
                "moduleId": "cm",
                "x": 170,
                "y": 376,
                "w": 560,
                "h": 80,
                "tone": "metal",
                "label": "柱温箱 CM-A",
                "sublabel": "COLUMN MANAGER"
              },
              {
                "id": "pda",
                "moduleId": "pda",
                "x": 170,
                "y": 478,
                "w": 560,
                "h": 92,
                "tone": "dark",
                "label": "2998 二极管阵列检测器",
                "sublabel": "PDA DETECTOR"
              }
            ],
            "hotspots": [
              {
                "id": "hs-qsm",
                "moduleId": "qsm",
                "x": 210,
                "y": 180,
                "label": "四元溶剂管理器"
              },
              {
                "id": "hs-sm",
                "moduleId": "sm",
                "x": 210,
                "y": 303,
                "label": "样品管理器"
              },
              {
                "id": "hs-cm",
                "moduleId": "cm",
                "x": 210,
                "y": 416,
                "label": "柱温箱"
              },
              {
                "id": "hs-pda",
                "moduleId": "pda",
                "x": 210,
                "y": 524,
                "label": "PDA 检测器"
              }
            ],
            "flow": [
              {
                "from": "tray",
                "to": "qsm"
              },
              {
                "from": "qsm",
                "to": "sm",
                "label": "高压流路"
              },
              {
                "from": "sm",
                "to": "cm"
              },
              {
                "from": "cm",
                "to": "pda"
              }
            ]
          },
          {
            "id": "qsm-interior",
            "label": "QSM 内部",
            "caption": "拆下前门后的溶剂输送流路：脱气、GPV、泵头、混合器与 i2V。",
            "kind": "interior",
            "blocks": [
              {
                "id": "chassis",
                "x": 90,
                "y": 60,
                "w": 780,
                "h": 480,
                "tone": "ghost",
                "shape": "chamber"
              },
              {
                "id": "degasser",
                "moduleId": "qsm",
                "x": 140,
                "y": 105,
                "w": 170,
                "h": 110,
                "tone": "glass",
                "label": "真空脱气机",
                "sublabel": "DEGASSER"
              },
              {
                "id": "gpv",
                "moduleId": "qsm",
                "x": 345,
                "y": 105,
                "w": 150,
                "h": 80,
                "tone": "metal",
                "label": "GPV 比例阀",
                "sublabel": "GRADIENT VALVE"
              },
              {
                "id": "pump-head",
                "moduleId": "qsm",
                "x": 140,
                "y": 275,
                "w": 190,
                "h": 130,
                "tone": "metal",
                "label": "泵头",
                "sublabel": "PUMP HEAD"
              },
              {
                "id": "check-valves",
                "moduleId": "qsm",
                "x": 365,
                "y": 275,
                "w": 125,
                "h": 72,
                "tone": "metal",
                "label": "单向阀",
                "sublabel": "CHECK VALVES"
              },
              {
                "id": "seal-wash",
                "moduleId": "qsm",
                "x": 365,
                "y": 375,
                "w": 125,
                "h": 64,
                "tone": "metal",
                "label": "密封清洗",
                "sublabel": "SEAL WASH"
              },
              {
                "id": "mixer",
                "moduleId": "qsm",
                "x": 540,
                "y": 180,
                "w": 150,
                "h": 100,
                "tone": "metal",
                "label": "静态混合器",
                "sublabel": "MIXER"
              },
              {
                "id": "i2v",
                "moduleId": "qsm",
                "x": 720,
                "y": 290,
                "w": 110,
                "h": 110,
                "tone": "amber",
                "label": "i2V 阀",
                "sublabel": "INJECTION VALVE"
              },
              {
                "id": "waste",
                "x": 540,
                "y": 330,
                "w": 150,
                "h": 60,
                "tone": "ghost",
                "label": "清洗 / 废液",
                "sublabel": "WASTE"
              }
            ],
            "hotspots": [
              {
                "id": "hs-degasser",
                "moduleId": "qsm",
                "x": 290,
                "y": 130,
                "label": "脱气机"
              },
              {
                "id": "hs-gpv",
                "moduleId": "qsm",
                "x": 470,
                "y": 130,
                "label": "GPV 与过滤芯"
              },
              {
                "id": "hs-pump-head",
                "moduleId": "qsm",
                "x": 310,
                "y": 300,
                "label": "泵头与柱塞"
              },
              {
                "id": "hs-check",
                "moduleId": "qsm",
                "x": 480,
                "y": 295,
                "label": "单向阀"
              },
              {
                "id": "hs-seal-wash",
                "moduleId": "qsm",
                "x": 480,
                "y": 395,
                "label": "密封清洗"
              },
              {
                "id": "hs-mixer",
                "moduleId": "qsm",
                "x": 665,
                "y": 205,
                "label": "混合器"
              },
              {
                "id": "hs-i2v",
                "moduleId": "qsm",
                "x": 805,
                "y": 320,
                "label": "i2V 阀"
              }
            ],
            "flow": [
              {
                "from": "degasser",
                "to": "gpv"
              },
              {
                "from": "gpv",
                "to": "pump-head"
              },
              {
                "from": "pump-head",
                "to": "check-valves"
              },
              {
                "from": "check-valves",
                "to": "mixer"
              },
              {
                "from": "mixer",
                "to": "i2v"
              }
            ]
          },
          {
            "id": "sm-interior",
            "label": "SM 内部",
            "caption": "样品仓、流通针、高压进样阀与注射器。",
            "kind": "interior",
            "blocks": [
              {
                "id": "chassis",
                "x": 90,
                "y": 60,
                "w": 780,
                "h": 480,
                "tone": "ghost",
                "shape": "chamber"
              },
              {
                "id": "needle",
                "moduleId": "sm",
                "x": 140,
                "y": 100,
                "w": 150,
                "h": 120,
                "tone": "metal",
                "label": "流通针",
                "sublabel": "FLOW-THROUGH NEEDLE"
              },
              {
                "id": "inject-valve",
                "moduleId": "sm",
                "x": 350,
                "y": 100,
                "w": 160,
                "h": 110,
                "tone": "accent",
                "label": "进样阀",
                "sublabel": "INJECTION VALVE"
              },
              {
                "id": "syringe",
                "moduleId": "sm",
                "x": 600,
                "y": 100,
                "w": 130,
                "h": 150,
                "tone": "glass",
                "label": "注射器",
                "sublabel": "SYRINGE"
              },
              {
                "id": "wash",
                "moduleId": "sm",
                "x": 350,
                "y": 280,
                "w": 160,
                "h": 90,
                "tone": "metal",
                "label": "清洗工位",
                "sublabel": "WASH STATION"
              },
              {
                "id": "sample",
                "moduleId": "sm",
                "x": 120,
                "y": 330,
                "w": 190,
                "h": 140,
                "tone": "dark",
                "label": "样品仓",
                "sublabel": "SAMPLE COMPARTMENT"
              },
              {
                "id": "tubing",
                "x": 600,
                "y": 330,
                "w": 170,
                "h": 80,
                "tone": "ghost",
                "label": "管路",
                "sublabel": "TUBING"
              }
            ],
            "hotspots": [
              {
                "id": "hs-needle",
                "moduleId": "sm",
                "x": 285,
                "y": 145,
                "label": "流通针与针座"
              },
              {
                "id": "hs-inject-valve",
                "moduleId": "sm",
                "x": 495,
                "y": 145,
                "label": "进样阀"
              },
              {
                "id": "hs-syringe",
                "moduleId": "sm",
                "x": 725,
                "y": 150,
                "label": "注射器"
              },
              {
                "id": "hs-wash",
                "moduleId": "sm",
                "x": 495,
                "y": 310,
                "label": "清洗工位"
              },
              {
                "id": "hs-sample",
                "moduleId": "sm",
                "x": 300,
                "y": 380,
                "label": "样品仓"
              }
            ],
            "flow": [
              {
                "from": "needle",
                "to": "inject-valve"
              },
              {
                "from": "syringe",
                "to": "inject-valve"
              },
              {
                "from": "wash",
                "to": "needle"
              }
            ]
          },
          {
            "id": "detector",
            "label": "检测器光路",
            "caption": "光源、快门、流通池、光栅与二极管阵列的信号路径。",
            "kind": "interior",
            "blocks": [
              {
                "id": "chassis",
                "x": 100,
                "y": 80,
                "w": 760,
                "h": 440,
                "tone": "ghost",
                "shape": "chamber"
              },
              {
                "id": "lamp",
                "moduleId": "lamp",
                "x": 150,
                "y": 160,
                "w": 140,
                "h": 130,
                "tone": "amber",
                "shape": "lamp",
                "label": "光源灯",
                "sublabel": "LAMP"
              },
              {
                "id": "shutter",
                "moduleId": "pda",
                "x": 340,
                "y": 190,
                "w": 100,
                "h": 70,
                "tone": "metal",
                "label": "快门",
                "sublabel": "SHUTTER"
              },
              {
                "id": "flow-cell",
                "moduleId": "flow-cell",
                "x": 500,
                "y": 160,
                "w": 130,
                "h": 130,
                "tone": "glass",
                "label": "流通池",
                "sublabel": "FLOW CELL"
              },
              {
                "id": "grating",
                "moduleId": "optics",
                "x": 680,
                "y": 170,
                "w": 120,
                "h": 100,
                "tone": "metal",
                "label": "光栅",
                "sublabel": "GRATING"
              },
              {
                "id": "array",
                "moduleId": "optics",
                "x": 680,
                "y": 330,
                "w": 120,
                "h": 100,
                "tone": "dark",
                "label": "二极管阵列",
                "sublabel": "DIODE ARRAY"
              }
            ],
            "hotspots": [
              {
                "id": "hs-lamp",
                "moduleId": "lamp",
                "x": 215,
                "y": 185,
                "label": "光源灯"
              },
              {
                "id": "hs-shutter",
                "moduleId": "pda",
                "x": 390,
                "y": 215,
                "label": "快门组件"
              },
              {
                "id": "hs-flow-cell",
                "moduleId": "flow-cell",
                "x": 565,
                "y": 185,
                "label": "流通池"
              },
              {
                "id": "hs-optics",
                "moduleId": "optics",
                "x": 740,
                "y": 195,
                "label": "光栅与阵列"
              }
            ],
            "flow": [
              {
                "from": "lamp",
                "to": "shutter"
              },
              {
                "from": "shutter",
                "to": "flow-cell"
              },
              {
                "from": "flow-cell",
                "to": "grating"
              },
              {
                "from": "grating",
                "to": "array"
              }
            ]
          },
          {
            "id": "rear",
            "label": "背板",
            "caption": "电源、网络、流路与废液接口。",
            "kind": "rear",
            "blocks": [
              {
                "id": "chassis",
                "x": 150,
                "y": 100,
                "w": 660,
                "h": 380,
                "tone": "ghost",
                "shape": "chamber"
              },
              {
                "id": "power",
                "moduleId": "utilities",
                "x": 220,
                "y": 180,
                "w": 120,
                "h": 90,
                "tone": "dark",
                "label": "电源",
                "sublabel": "POWER"
              },
              {
                "id": "ethernet",
                "moduleId": "utilities",
                "x": 400,
                "y": 180,
                "w": 120,
                "h": 80,
                "tone": "dark",
                "label": "以太网",
                "sublabel": "LAN"
              },
              {
                "id": "fluidics",
                "moduleId": "qsm",
                "x": 600,
                "y": 170,
                "w": 150,
                "h": 120,
                "tone": "metal",
                "label": "流路接口",
                "sublabel": "FLUIDICS"
              },
              {
                "id": "drain",
                "moduleId": "sm",
                "x": 380,
                "y": 360,
                "w": 180,
                "h": 80,
                "tone": "glass",
                "label": "废液",
                "sublabel": "DRAIN"
              },
              {
                "id": "label",
                "x": 220,
                "y": 340,
                "w": 100,
                "h": 60,
                "tone": "ghost",
                "label": "标签",
                "sublabel": "LABEL"
              }
            ],
            "hotspots": [
              {
                "id": "hs-power",
                "moduleId": "utilities",
                "x": 280,
                "y": 225,
                "label": "电源与网络接口"
              },
              {
                "id": "hs-fluidics",
                "moduleId": "qsm",
                "x": 675,
                "y": 230,
                "label": "流路接口"
              },
              {
                "id": "hs-drain",
                "moduleId": "sm",
                "x": 470,
                "y": 400,
                "label": "废液接口"
              }
            ]
          }
        ],
        "provenance": {
          "source": "manufacturer-catalog",
          "confidence": "verified",
          "note": "官方规格书 720006160、产品页与维护文章 WKB7319 / WKB302098；H-Class PLUS 为现行名称。"
        }
      },
      {
        "id": "waters:xevo-tqs",
        "brandId": "waters",
        "seriesId": "waters:xevo",
        "name": "Xevo TQ-S 三重四极杆质谱",
        "shortName": "Xevo TQ-S",
        "kind": "LC-MS",
        "summary": "面向痕量定量的串联四极杆 LC-MS/MS 系统。",
        "specs": [
          {
            "label": "质量范围",
            "value": "m/z 2–2,048"
          },
          {
            "label": "离子源",
            "value": "ESI / APCI"
          },
          {
            "label": "分析器",
            "value": "串联四极杆"
          },
          {
            "label": "真空",
            "value": "涡轮泵 + 前级泵"
          }
        ],
        "modules": [
          {
            "id": "source",
            "name": "离子源",
            "shortName": "Source",
            "role": "离子化",
            "description": "常压离子源腔体、加热器与源视窗。",
            "viewId": "source"
          },
          {
            "id": "probe",
            "name": "ESI 探头",
            "shortName": "Probe",
            "role": "离子化",
            "description": "雾化与喷雾探头，包含毛细管与雾化气路。",
            "viewId": "source"
          },
          {
            "id": "cone",
            "name": "采样锥",
            "shortName": "Cone",
            "role": "离子导入",
            "description": "采样锥、锥气路喷嘴与密封圈。",
            "viewId": "source"
          },
          {
            "id": "ion-guide",
            "name": "离子导向",
            "shortName": "Ion guide",
            "role": "离子导入",
            "description": "将离子从源区导入四极杆的导向组件。",
            "viewId": "analyzer"
          },
          {
            "id": "quad",
            "name": "串联四极杆",
            "shortName": "Tandem quad",
            "role": "质量分析",
            "description": "Q1、碰撞池与 Q2 组成的串联质量分析器。",
            "viewId": "analyzer"
          },
          {
            "id": "detector",
            "name": "检测器",
            "shortName": "Detector",
            "role": "检测",
            "description": "离子检测与信号放大组件。",
            "viewId": "analyzer"
          },
          {
            "id": "vacuum",
            "name": "真空系统",
            "shortName": "Vacuum",
            "role": "真空",
            "description": "涡轮泵与前级泵组成的真空系统。",
            "viewId": "analyzer"
          },
          {
            "id": "electronics",
            "name": "电子与接口",
            "shortName": "Electronics",
            "role": "整机",
            "description": "信号采集板、供电与外部接口。",
            "viewId": "overview"
          }
        ],
        "parts": [
          {
            "id": "src-seal",
            "partNumber": "DEMO-XS-SEAL",
            "name": "源腔密封条",
            "category": "离子源",
            "moduleIds": [
              "source"
            ],
            "description": "离子源腔体门密封条，示例占位 SKU。",
            "price": 380,
            "glyph": "seal"
          },
          {
            "id": "src-heater",
            "partNumber": "DEMO-XS-HEATER",
            "name": "源加热器",
            "category": "离子源",
            "moduleIds": [
              "source"
            ],
            "description": "离子源脱溶剂加热组件，示例占位 SKU。",
            "price": 4600,
            "availability": "quote",
            "glyph": "sensor"
          },
          {
            "id": "src-window",
            "partNumber": "DEMO-XS-WINDOW",
            "name": "源视窗",
            "category": "离子源",
            "moduleIds": [
              "source"
            ],
            "description": "离子源观察窗，示例占位 SKU。",
            "price": 520,
            "glyph": "generic"
          },
          {
            "id": "probe-assembly",
            "partNumber": "DEMO-XP-PROBE",
            "name": "ESI 探头组件",
            "category": "探头与毛细管",
            "moduleIds": [
              "probe"
            ],
            "description": "完整电喷雾探头，示例占位 SKU。",
            "price": 12800,
            "availability": "quote",
            "glyph": "probe"
          },
          {
            "id": "probe-capillary",
            "partNumber": "DEMO-XP-CAP",
            "name": "不锈钢毛细管",
            "category": "探头与毛细管",
            "moduleIds": [
              "probe"
            ],
            "description": "探头内部输样毛细管，示例占位 SKU。",
            "price": 960,
            "glyph": "tubing",
            "specs": [
              {
                "label": "内径",
                "value": "0.005 in（演示值）"
              }
            ]
          },
          {
            "id": "probe-nebulizer",
            "partNumber": "DEMO-XP-NEB",
            "name": "雾化气路组件",
            "category": "探头与毛细管",
            "moduleIds": [
              "probe"
            ],
            "description": "雾化气接头与管路，示例占位 SKU。",
            "price": 740,
            "glyph": "tubing"
          },
          {
            "id": "sample-cone",
            "partNumber": "700005350",
            "name": "采样锥",
            "category": "锥与密封",
            "moduleIds": [
              "cone"
            ],
            "description": "镍采样锥，0.8 mm 孔径。",
            "price": 2350,
            "availability": "in-stock",
            "glyph": "cone",
            "specs": [
              {
                "label": "材质",
                "value": "镍"
              },
              {
                "label": "孔径",
                "value": "0.8 mm"
              }
            ]
          },
          {
            "id": "cone-nozzle",
            "partNumber": "DEMO-XC-NOZZLE",
            "name": "锥气路喷嘴",
            "category": "锥与密封",
            "moduleIds": [
              "cone"
            ],
            "description": "锥气路喷嘴与固定件，示例占位 SKU。",
            "price": 860,
            "glyph": "generic"
          },
          {
            "id": "cone-oring",
            "partNumber": "DEMO-XC-ORING",
            "name": "采样锥 O 形圈",
            "category": "锥与密封",
            "moduleIds": [
              "cone"
            ],
            "description": "采样锥密封圈，示例占位 SKU。",
            "price": 120,
            "availability": "in-stock",
            "glyph": "seal"
          },
          {
            "id": "ion-guide",
            "partNumber": "DEMO-XI-GUIDE",
            "name": "离子导向组件",
            "category": "离子光学",
            "moduleIds": [
              "ion-guide"
            ],
            "description": "源后离子导向与聚焦组件，示例占位 SKU。",
            "price": 8800,
            "availability": "quote",
            "glyph": "generic"
          },
          {
            "id": "aperture",
            "partNumber": "DEMO-XI-APERTURE",
            "name": "孔径板",
            "category": "离子光学",
            "moduleIds": [
              "ion-guide"
            ],
            "description": "离子导入孔径板，示例占位 SKU。",
            "price": 1450,
            "glyph": "generic"
          },
          {
            "id": "prefilter",
            "partNumber": "DEMO-XQ-PREFILTER",
            "name": "预过滤器",
            "category": "质量分析",
            "moduleIds": [
              "quad"
            ],
            "description": "Q1 前级离子预过滤组件，示例占位 SKU。",
            "price": 2200,
            "glyph": "generic"
          },
          {
            "id": "collision-liner",
            "partNumber": "DEMO-XQ-LINER",
            "name": "碰撞池衬套",
            "category": "质量分析",
            "moduleIds": [
              "quad"
            ],
            "description": "碰撞池可更换衬套，示例占位 SKU。",
            "price": 1900,
            "glyph": "generic"
          },
          {
            "id": "rods",
            "partNumber": "DEMO-XQ-RODS",
            "name": "四极杆组件",
            "category": "质量分析",
            "moduleIds": [
              "quad"
            ],
            "description": "串联四极杆分析器组件，示例占位 SKU。",
            "price": 42000,
            "availability": "quote",
            "glyph": "generic"
          },
          {
            "id": "detector-assembly",
            "partNumber": "DEMO-XD-DETECTOR",
            "name": "检测器组件",
            "category": "检测",
            "moduleIds": [
              "detector"
            ],
            "description": "离子检测与信号放大组件，示例占位 SKU。",
            "price": 16500,
            "availability": "quote",
            "glyph": "sensor"
          },
          {
            "id": "pump-oil",
            "partNumber": "DEMO-XV-OIL",
            "name": "真空泵油",
            "category": "真空",
            "moduleIds": [
              "vacuum"
            ],
            "description": "前级泵维护用真空泵油，示例占位 SKU。",
            "price": 320,
            "availability": "in-stock",
            "glyph": "generic"
          },
          {
            "id": "turbo-pump",
            "partNumber": "DEMO-XV-TURBO",
            "name": "涡轮泵",
            "category": "真空",
            "moduleIds": [
              "vacuum"
            ],
            "description": "高真空涡轮泵，示例占位 SKU。",
            "price": 38000,
            "availability": "quote",
            "glyph": "pump"
          },
          {
            "id": "signal-board",
            "partNumber": "DEMO-XE-BOARD",
            "name": "信号采集板",
            "category": "电子与接口",
            "moduleIds": [
              "electronics"
            ],
            "description": "检测信号采集与通信板卡，示例占位 SKU。",
            "price": 9800,
            "availability": "quote",
            "glyph": "board"
          },
          {
            "id": "cable",
            "partNumber": "DEMO-XE-CABLE",
            "name": "仪器通信电缆",
            "category": "电子与接口",
            "moduleIds": [
              "electronics"
            ],
            "description": "仪器与工作站之间的通信电缆，示例占位 SKU。",
            "price": 460,
            "glyph": "generic"
          }
        ],
        "views": [
          {
            "id": "overview",
            "label": "整机",
            "caption": "离子源、质量分析器、检测器、真空与电子学布局示意。",
            "kind": "overview",
            "blocks": [
              {
                "id": "chassis",
                "x": 110,
                "y": 90,
                "w": 740,
                "h": 420,
                "tone": "ghost",
                "shape": "chamber"
              },
              {
                "id": "source",
                "moduleId": "source",
                "x": 150,
                "y": 180,
                "w": 200,
                "h": 180,
                "tone": "accent",
                "label": "离子源",
                "sublabel": "ION SOURCE"
              },
              {
                "id": "analyzer",
                "moduleId": "quad",
                "x": 400,
                "y": 160,
                "w": 260,
                "h": 220,
                "tone": "dark",
                "label": "质量分析器",
                "sublabel": "ANALYZER"
              },
              {
                "id": "detector",
                "moduleId": "detector",
                "x": 700,
                "y": 190,
                "w": 100,
                "h": 100,
                "tone": "dark",
                "label": "检测器",
                "sublabel": "DETECTOR"
              },
              {
                "id": "vacuum",
                "moduleId": "vacuum",
                "x": 180,
                "y": 410,
                "w": 180,
                "h": 80,
                "tone": "metal",
                "label": "真空泵",
                "sublabel": "VACUUM"
              },
              {
                "id": "electronics",
                "moduleId": "electronics",
                "x": 430,
                "y": 415,
                "w": 250,
                "h": 60,
                "tone": "dark",
                "shape": "board",
                "label": "电子学",
                "sublabel": "ELECTRONICS"
              }
            ],
            "hotspots": [
              {
                "id": "hs-source",
                "moduleId": "source",
                "x": 310,
                "y": 230,
                "label": "离子源"
              },
              {
                "id": "hs-analyzer",
                "moduleId": "quad",
                "x": 530,
                "y": 210,
                "label": "质量分析器"
              },
              {
                "id": "hs-detector",
                "moduleId": "detector",
                "x": 750,
                "y": 230,
                "label": "检测器"
              },
              {
                "id": "hs-vacuum",
                "moduleId": "vacuum",
                "x": 270,
                "y": 445,
                "label": "真空系统"
              },
              {
                "id": "hs-electronics",
                "moduleId": "electronics",
                "x": 530,
                "y": 445,
                "label": "电子与接口"
              }
            ],
            "flow": [
              {
                "from": "source",
                "to": "analyzer"
              },
              {
                "from": "analyzer",
                "to": "detector"
              },
              {
                "from": "vacuum",
                "to": "analyzer"
              }
            ]
          },
          {
            "id": "source",
            "label": "离子源",
            "caption": "探头、毛细管、源腔与采样锥的相对位置。",
            "kind": "interior",
            "blocks": [
              {
                "id": "chassis",
                "x": 120,
                "y": 70,
                "w": 720,
                "h": 460,
                "tone": "ghost",
                "shape": "chamber"
              },
              {
                "id": "probe",
                "moduleId": "probe",
                "x": 180,
                "y": 120,
                "w": 240,
                "h": 70,
                "tone": "metal",
                "shape": "cylinder",
                "label": "ESI 探头",
                "sublabel": "PROBE"
              },
              {
                "id": "capillary",
                "moduleId": "probe",
                "x": 380,
                "y": 215,
                "w": 160,
                "h": 50,
                "tone": "metal",
                "shape": "cylinder",
                "label": "毛细管",
                "sublabel": "CAPILLARY"
              },
              {
                "id": "source",
                "moduleId": "source",
                "x": 160,
                "y": 290,
                "w": 330,
                "h": 170,
                "tone": "dark",
                "shape": "chamber",
                "label": "源腔与加热",
                "sublabel": "SOURCE ENCLOSURE"
              },
              {
                "id": "cone",
                "moduleId": "cone",
                "x": 560,
                "y": 280,
                "w": 100,
                "h": 90,
                "tone": "metal",
                "shape": "cylinder",
                "label": "采样锥",
                "sublabel": "SAMPLE CONE"
              },
              {
                "id": "cone-gas",
                "moduleId": "cone",
                "x": 560,
                "y": 390,
                "w": 120,
                "h": 60,
                "tone": "metal",
                "label": "锥气路",
                "sublabel": "CONE GAS"
              }
            ],
            "hotspots": [
              {
                "id": "hs-probe",
                "moduleId": "probe",
                "x": 300,
                "y": 150,
                "label": "ESI 探头"
              },
              {
                "id": "hs-capillary",
                "moduleId": "probe",
                "x": 460,
                "y": 240,
                "label": "毛细管"
              },
              {
                "id": "hs-source",
                "moduleId": "source",
                "x": 340,
                "y": 360,
                "label": "源腔与加热"
              },
              {
                "id": "hs-cone",
                "moduleId": "cone",
                "x": 610,
                "y": 320,
                "label": "采样锥"
              },
              {
                "id": "hs-cone-gas",
                "moduleId": "cone",
                "x": 620,
                "y": 420,
                "label": "锥气路"
              }
            ],
            "flow": [
              {
                "from": "probe",
                "to": "capillary"
              },
              {
                "from": "capillary",
                "to": "source"
              },
              {
                "from": "source",
                "to": "cone"
              }
            ]
          },
          {
            "id": "analyzer",
            "label": "质量分析器",
            "caption": "离子导向、Q1、碰撞池、Q2、检测器与涡轮泵。",
            "kind": "interior",
            "blocks": [
              {
                "id": "chassis",
                "x": 120,
                "y": 80,
                "w": 720,
                "h": 440,
                "tone": "ghost",
                "shape": "chamber"
              },
              {
                "id": "ion-guide",
                "moduleId": "ion-guide",
                "x": 160,
                "y": 190,
                "w": 150,
                "h": 100,
                "tone": "metal",
                "label": "离子导向",
                "sublabel": "ION GUIDE"
              },
              {
                "id": "q1",
                "moduleId": "quad",
                "x": 350,
                "y": 175,
                "w": 200,
                "h": 56,
                "tone": "accent",
                "shape": "rod",
                "label": "Q1",
                "sublabel": "FIRST QUADRUPOLE"
              },
              {
                "id": "collision",
                "moduleId": "quad",
                "x": 350,
                "y": 270,
                "w": 200,
                "h": 80,
                "tone": "metal",
                "shape": "chamber",
                "label": "碰撞池",
                "sublabel": "COLLISION CELL"
              },
              {
                "id": "q2",
                "moduleId": "quad",
                "x": 350,
                "y": 385,
                "w": 200,
                "h": 56,
                "tone": "accent",
                "shape": "rod",
                "label": "Q2",
                "sublabel": "SECOND QUADRUPOLE"
              },
              {
                "id": "detector",
                "moduleId": "detector",
                "x": 620,
                "y": 220,
                "w": 110,
                "h": 110,
                "tone": "dark",
                "label": "检测器",
                "sublabel": "DETECTOR"
              },
              {
                "id": "turbo",
                "moduleId": "vacuum",
                "x": 620,
                "y": 390,
                "w": 130,
                "h": 80,
                "tone": "metal",
                "shape": "cylinder",
                "label": "涡轮泵",
                "sublabel": "TURBO PUMP"
              }
            ],
            "hotspots": [
              {
                "id": "hs-ion-guide",
                "moduleId": "ion-guide",
                "x": 235,
                "y": 215,
                "label": "离子导向"
              },
              {
                "id": "hs-q1",
                "moduleId": "quad",
                "x": 450,
                "y": 200,
                "label": "串联四极杆"
              },
              {
                "id": "hs-detector",
                "moduleId": "detector",
                "x": 675,
                "y": 250,
                "label": "检测器"
              },
              {
                "id": "hs-turbo",
                "moduleId": "vacuum",
                "x": 685,
                "y": 420,
                "label": "涡轮泵"
              }
            ],
            "flow": [
              {
                "from": "ion-guide",
                "to": "q1"
              },
              {
                "from": "q1",
                "to": "collision"
              },
              {
                "from": "collision",
                "to": "q2"
              },
              {
                "from": "q2",
                "to": "detector"
              },
              {
                "from": "turbo",
                "to": "q2"
              }
            ]
          }
        ],
        "provenance": {
          "source": "manufacturer-catalog",
          "confidence": "inferred",
          "note": "官方用户手册 715002212（IVD 版）与 WKB5702；TQ-S 属上一代命名，现行同档为 TQ-S cronos。"
        }
      }
    ]
  }
] as unknown as BrandPack[];
