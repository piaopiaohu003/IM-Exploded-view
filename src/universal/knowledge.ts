export interface ModuleKnowledge { components: string[]; maintenance: string[] }
export interface ModelReference { official: { label: string; url: string }[]; conflicts?: string[]; note?: string }

const KNOWLEDGE: Record<string, ModuleKnowledge> = {
  "waters:h-class:qsm": {
    "components": [
      "四元梯度泵",
      "集成真空脱气",
      "i²Valve 智能入口单向阀",
      "柱塞杆与高压密封",
      "密封清洗（seal wash）"
    ],
    "maintenance": [
      "检查密封清洗液余量与管路，避免柱塞干磨",
      "入口单向阀超声清洗可排除比例波动与压力脉动",
      "柱塞密封按泄漏或压力异常更换，官方未给出固定周期"
    ]
  },
  "waters:h-class:sm": {
    "components": [
      "流通针（FTN）",
      "针座端口组件",
      "进样阀",
      "100 µL 注射器",
      "样品室与针清洗站"
    ],
    "maintenance": [
      "针或针座污染时按官方维护文章更换（WKB7319 / WKB302098）",
      "检查进样阀转子密封与针洗液，关注携带污染",
      "样品室温度与样品稳定性需在方法中固定"
    ]
  },
  "waters:h-class:cm": {
    "components": [
      "两个九口八位切换阀",
      "双温区加热/制冷模块",
      "eCord 柱信息追踪"
    ],
    "maintenance": [
      "切换阀转子与定量环是常见污染点，按峰形与压力判断",
      "核对 eCord 柱信息与柱温设定，避免方法漂移",
      "色谱柱管理器（CM-A）与柱温箱（CH-A）为不同单元"
    ]
  },
  "waters:h-class:pda": {
    "components": [
      "氘灯",
      "流通池",
      "光栅与二极管阵列"
    ],
    "maintenance": [
      "灯能量下降或基线噪声升高时评估更换",
      "流通池按官方维护文章冲洗（WKB48267），避免气泡残留",
      "对比参比波长与采样率，确认方法一致"
    ]
  },
  "waters:h-class:lamp": {
    "components": [
      "长寿命氘灯",
      "灯座与散热结构"
    ],
    "maintenance": [
      "记录灯使用时长",
      "更换后执行灯能量与波长校准"
    ]
  },
  "waters:h-class:flow-cell": {
    "components": [
      "流通池池体",
      "石英窗片",
      "入口/出口管路"
    ],
    "maintenance": [
      "冲洗去除气泡与沉淀",
      "漏液时检查窗片与密封"
    ]
  },
  "waters:h-class:optics": {
    "components": [
      "光栅",
      "二极管阵列",
      "参比光路"
    ],
    "maintenance": [
      "保持光路清洁",
      "按需执行波长准确性验证"
    ]
  },
  "waters:h-class:utilities": {
    "components": [
      "溶剂托盘",
      "漏液传感器",
      "系统管路与接头"
    ],
    "maintenance": [
      "检查漏液传感器与废液管路",
      "溶剂托盘位于叠放体顶部"
    ]
  },
  "waters:xevo-tqs:source": {
    "components": [
      "ZSpray 离子源",
      "ESI / APCI 探头",
      "源外壳",
      "离子源块",
      "源加热器"
    ],
    "maintenance": [
      "灵敏度下降时清洗离子源块（WKB5702）",
      "源 O 形圈更换间隔不超过 1 年",
      "APCI 电晕针污染会导致基线噪声升高"
    ]
  },
  "waters:xevo-tqs:probe": {
    "components": [
      "ESI 探头尖端",
      "毛细管",
      "探头调节组件"
    ],
    "maintenance": [
      "探头尖端或毛细管污染时清洗/更换",
      "调节探头位置后重新优化响应"
    ]
  },
  "waters:xevo-tqs:cone": {
    "components": [
      "采样锥",
      "锥孔密封"
    ],
    "maintenance": [
      "按信号下降情况清洗或更换采样锥",
      "安装时确认密封面无颗粒"
    ]
  },
  "waters:xevo-tqs:ion-guide": {
    "components": [
      "StepWave 两级离轴离子导入"
    ],
    "maintenance": [
      "真空异常或灵敏度下降时检查离子导入污染"
    ]
  },
  "waters:xevo-tqs:quad": {
    "components": [
      "Q1",
      "碰撞室（T-Wave / ScanWave）",
      "Q3"
    ],
    "maintenance": [
      "保持碰撞气纯度",
      "质量轴校准后再做定量"
    ]
  },
  "waters:xevo-tqs:detector": {
    "components": [
      "检测器",
      "信号电子学"
    ],
    "maintenance": [
      "信号漂移时先排查源与真空，再评估检测器"
    ]
  },
  "waters:xevo-tqs:vacuum": {
    "components": [
      "涡轮分子泵",
      "前级泵",
      "Pirani / Penning 真空计"
    ],
    "maintenance": [
      "前级泵 gas ballast：ESI 常规每周一次；频繁 APCI 每日一次",
      "前级泵油与油雾分离芯每年更换",
      "真空异常时检查排气线与漏液传感器"
    ]
  },
  "waters:xevo-tqs:electronics": {
    "components": [
      "IntelliStart",
      "接口板",
      "电源与通信"
    ],
    "maintenance": [
      "保存系统日志",
      "校准与调谐前确认电子学状态正常"
    ]
  },
  "agilent:1260-prime:solvent-cabinet": {
    "components": [
      "溶剂柜",
      "溶剂瓶托盘",
      "溶剂管路"
    ],
    "maintenance": [
      "检查溶剂余量与废液",
      "溶剂柜置于叠放体顶部/后上方"
    ]
  },
  "agilent:1260-prime:pump": {
    "components": [
      "串联双柱塞泵",
      "柱塞密封",
      "密封清洗",
      "purge 阀",
      "混合器/阻尼器"
    ],
    "maintenance": [
      "PM 套件 G7104-68741 含柱塞密封、密封清洗密封、蠕动泵与出口滤芯",
      "purge 前确认流路无气泡",
      "压力脉动优先排查入口阀与密封"
    ]
  },
  "agilent:1260-prime:autosampler": {
    "components": [
      "进样针",
      "针座",
      "进样阀转子密封",
      "计量装置"
    ],
    "maintenance": [
      "针与针座污染时更换",
      "转子密封泄漏会导致保留时间与峰面积异常"
    ]
  },
  "agilent:1260-prime:column": {
    "components": [
      "MCT 柱室",
      "Quick Change 切换阀",
      "柱温传感器"
    ],
    "maintenance": [
      "切换阀最多支持 4 根柱，注意接头死体积",
      "核对柱温与方法设定"
    ]
  },
  "agilent:1260-prime:dad": {
    "components": [
      "氘灯",
      "流通池",
      "狭缝与光栅"
    ],
    "maintenance": [
      "灯能量不足时更换",
      "流通池气泡会造成基线周期噪声"
    ]
  },
  "agilent:1260-prime:lamp": {
    "components": [
      "氘灯",
      "灯座"
    ],
    "maintenance": [
      "记录点火次数与使用时长",
      "更换后执行波长校准"
    ]
  },
  "agilent:1260-prime:flow-cell": {
    "components": [
      "流通池",
      "石英窗片",
      "入口/出口"
    ],
    "maintenance": [
      "按需冲洗",
      "漏液时更换窗片密封"
    ]
  },
  "agilent:1260-prime:optics": {
    "components": [
      "光栅",
      "狭缝",
      "参比光路"
    ],
    "maintenance": [
      "保持光路无尘",
      "按需执行波长准确性测试"
    ]
  },
  "agilent:1260-prime:utilities": {
    "components": [
      "溶剂托盘",
      "漏液传感器",
      "通信接口"
    ],
    "maintenance": [
      "检查漏液与废液",
      "确认模块间通信与固件版本"
    ]
  },
  "agilent:6545-qtof:source": {
    "components": [
      "Dual AJS ESI 离子源",
      "喷雾室",
      "雾化针",
      "毛细管入口"
    ],
    "maintenance": [
      "每日清洗喷雾室",
      "每周检查/补充校正液并清洗雾化器",
      "按需更换或校准雾化针"
    ]
  },
  "agilent:6545-qtof:capillary": {
    "components": [
      "毛细管",
      "skimmer"
    ],
    "maintenance": [
      "按灵敏度与峰形按需清洗或更换毛细管",
      "安装后重新做质量轴校准"
    ]
  },
  "agilent:6545-qtof:ion-optics": {
    "components": [
      "八极杆离子导入",
      "透镜组"
    ],
    "maintenance": [
      "污染时按官方流程清洗",
      "保持真空稳定以避免灵敏度漂移"
    ]
  },
  "agilent:6545-qtof:qtof": {
    "components": [
      "四极杆",
      "碰撞池",
      "TOF 分析器",
      "MCP 检测器"
    ],
    "maintenance": [
      "每日/每周执行质量轴校正",
      "校正液不足会影响质量精度"
    ]
  },
  "agilent:6545-qtof:detector": {
    "components": [
      "MCP 检测器"
    ],
    "maintenance": [
      "增益下降时评估更换",
      "先排除源与离子光学污染"
    ]
  },
  "agilent:6545-qtof:vacuum": {
    "components": [
      "涡轮泵",
      "前级泵",
      "gate valve"
    ],
    "maintenance": [
      "观察真空读数与泵运行状态",
      "gate valve 异常时停止采集"
    ]
  },
  "agilent:6545-qtof:electronics": {
    "components": [
      "Calibrant Delivery System（CDS）",
      "控制电子学",
      "通信接口"
    ],
    "maintenance": [
      "每周检查校正液瓶",
      "按需冲洗 CDS"
    ]
  },
  "shimadzu:nexera-lc40:controller": {
    "components": [
      "SCL-40 系统控制器",
      "通信接口"
    ],
    "maintenance": [
      "核对固件与模块通信",
      "保存系统日志"
    ]
  },
  "shimadzu:nexera-lc40:pump": {
    "components": [
      "LC-40D 输液泵",
      "柱塞密封",
      "脱气单元接口"
    ],
    "maintenance": [
      "按后缀确认耐压等级，不可跨档混用密封件",
      "检查柱塞密封与脉动"
    ]
  },
  "shimadzu:nexera-lc40:autosampler": {
    "components": [
      "SIL-40 自动进样器",
      "进样针",
      "针座",
      "样品仓"
    ],
    "maintenance": [
      "检查针与针座污染",
      "关注样品室温度与携带污染"
    ]
  },
  "shimadzu:nexera-lc40:column": {
    "components": [
      "CTO-40C 柱温箱",
      "柱温传感器"
    ],
    "maintenance": [
      "核对柱温稳定性",
      "注意 CTO-40C 与 CTO-40S 的温控范围差异"
    ]
  },
  "shimadzu:nexera-lc40:detector": {
    "components": [
      "SPD-M40 PDA",
      "氘灯",
      "流通池"
    ],
    "maintenance": [
      "灯能量下降时更换",
      "流通池冲洗去除气泡"
    ]
  },
  "shimadzu:nexera-lc40:degasser": {
    "components": [
      "DGU-403（3 路）/ DGU-405（5 路）"
    ],
    "maintenance": [
      "检查脱气膜与管路",
      "确认溶剂路数与实际配置一致"
    ]
  },
  "thermofisher:vanquish:pump": {
    "components": [
      "Binary Pump F",
      "串联双柱塞",
      "密封清洗"
    ],
    "maintenance": [
      "H/F/C 前缀对应不同档次，备件不可跨档混填",
      "检查密封清洗与压力脉动"
    ]
  },
  "thermofisher:vanquish:autosampler": {
    "components": [
      "Split Sampler FT",
      "进样针",
      "针座",
      "进样阀"
    ],
    "maintenance": [
      "按官方手册冲洗进样流路",
      "检查针座与转子密封"
    ]
  },
  "thermofisher:vanquish:column": {
    "components": [
      "Column Compartment",
      "柱温控制",
      "切换阀"
    ],
    "maintenance": [
      "核对柱温与阀切换",
      "避免接头死体积"
    ]
  },
  "thermofisher:vanquish:dad": {
    "components": [
      "DAD",
      "氘灯",
      "流通池"
    ],
    "maintenance": [
      "灯能量下降时更换",
      "流通池气泡会造成基线噪声"
    ]
  },
  "thermofisher:vanquish:monitor": {
    "components": [
      "Solvent Monitor",
      "溶剂余量传感"
    ],
    "maintenance": [
      "确认溶剂余量报警阈值",
      "检查通信状态"
    ]
  }
};
const FALLBACK: ModuleKnowledge = {
  "components": [
    "模块本体",
    "接口与连接件"
  ],
  "maintenance": [
    "按厂商维护手册执行预防性维护",
    "记录部件批次与运行时长"
  ]
};

export function moduleKnowledge(modelId: string, moduleId: string): ModuleKnowledge {
  return KNOWLEDGE[`${modelId}:${moduleId}`] ?? FALLBACK;
}

export const modelReferences: Record<string, ModelReference> = {
  "waters:h-class": {
    "official": [
      {
        "label": "ACQUITY UPLC H-Class PLUS 系统规格书 720006160",
        "url": "https://www.waters.com/content/dam/waters/fr/library/specifications/2021/waters-specification-ACQUITYUPLCH-ClassPLUSSystem-720006160.pdf"
      },
      {
        "label": "H-Class PLUS 产品页（中文）",
        "url": "https://www.waters.com/nextgen/cn/zh/products/chromatography/chromatography-systems/acquity-uplc-h-class-plus-system.html"
      },
      {
        "label": "流通针更换 WKB7319",
        "url": "https://cn-support.waters.com/KB_Inst/Chromatography/WKB7319_How_to_replace_the_sample_needle_on_an_ACQUITY_flow_through_needle_FTN_sample_manager"
      },
      {
        "label": "PDA 流通池清洗 WKB48267",
        "url": "https://cn-support.waters.com/KB_Inst/Chromatography/WKB48267_How_to_clean_the_ACQUITY_PDA_Detector_flow_cell"
      }
    ],
    "conflicts": [
      "官方现行名为 H-Class PLUS；本档案沿用 H-Class 命名以匹配既有型号标签。",
      "柱温箱（CH-A）与色谱柱管理器（CM-A）是两个不同单元，中文资料常混译，界面分列标注。",
      "PDA 检测器存在 ACQUITY UPLC PDA、PDA eλ 与 2998 等代际，本档案的 2998 属独立型号。",
      "叠放布局：Waters H-Class 官方为“检测器在上、溶剂管理器(泵)在下”，与 Agilent“泵在上、检测器在下”相反；结构图已按官方系统指南绘制。"
    ],
    "note": "官方资料优先；维护周期以“状态触发”为主，未标注固定周期。"
  },
  "waters:xevo-tqs": {
    "official": [
      {
        "label": "Xevo TQ-S IVD 用户手册 715002212",
        "url": "https://help.waters.com/content/dam/waters/en/support/usermanuals/2020/715002212IVD/715002212ivdv03.pdf"
      },
      {
        "label": "离子源块清洗 WKB5702",
        "url": "https://support.waters.com/KB_Inst/Mass_Spectrometry/WKB5702_How_to_clean_the_ion_block_on_a_Xevo_TQS_Xevo_G2-S_Xevo_G2-XS_Synapt_G2-S_or_Synapt_G2-Si_style_source"
      },
      {
        "label": "Xevo TQ-S cronos 产品页（现行同档）",
        "url": "https://www.waters.com/nextgen/hk/en/products/mass-spectrometry/mass-spectrometry-systems/xevo-tq-s-cronos.html"
      }
    ],
    "conflicts": [
      "Xevo TQ-S、TQ-S micro、TQ-S cronos、TQ-XS、TQ Absolute 为不同代际，备件不可跨代混用。",
      "TQ-S 已非在售主推，现行同档为 TQ-S cronos；本档案保留 TQ-S 以匹配既有结构图。",
      "715002212 为 IVD 版本，硬件同族但合规表述不同。"
    ],
    "note": "前级泵维护周期来自官方手册明确条款。"
  },
  "agilent:1260-prime": {
    "official": [
      {
        "label": "1260 Infinity II Prime 系统手册 G7104C",
        "url": "https://www.agilent.com/cs/library/usermanuals/public/G7104CSystem.pdf"
      },
      {
        "label": "InfinityLab Prime LC 快速参考 5991-8743EN",
        "url": "https://www.agilent.com/cs/library/quickreference/public/5991-8743EN_infinitylab_prime_LC_quickreference.pdf"
      }
    ],
    "conflicts": [
      "1260 Infinity II 与 1260 Infinity III 并存，III 为现行后继；界面按 II 代型号标注。",
      "泵的中文名有“柔性泵/四元泵”两套译法，界面统一使用“四元泵（Flexible Pump）”。"
    ],
    "note": "官方叠放顺序：泵 → 进样器 → 柱温箱 → 检测器，溶剂柜在顶部/后上方。"
  },
  "agilent:6545-qtof": {
    "official": [
      {
        "label": "6545XT AdvanceBio LC/Q-TOF 用户指南",
        "url": "https://www.agilent.com/cs/library/usermanuals/public/D0121397%206545XT%20AdvanceBio%20LCQTOF%20System%20User%20Guide.pdf"
      }
    ],
    "conflicts": [
      "6545 与 6545XT 属同族，6546/6560 为不同型号，不可混用部件图。",
      "离子源为 Dual AJS ESI，喷雾室与雾化针的维护频次按官方任务清单执行。"
    ],
    "note": "每日清洗喷雾室；每周检查校正液并清洗雾化器。"
  },
  "shimadzu:nexera-lc40": {
    "official": [
      {
        "label": "Shimadzu Nexera 系列配置页",
        "url": "https://www.shimadzu.com/an/products/liquid-chromatography/hplcuhplc/nexera-series/configurations.html"
      },
      {
        "label": "Nexera LC-40 系列样本",
        "url": "https://www.shimadzu.com/an/sites/shimadzu.com.an/files/pim/pim_document_file/brochures/10306/c146-e232.pdf"
      }
    ],
    "conflicts": [
      "LC-40 后缀 D/B、XR、XS/XSi、X3 对应不同耐压等级，模块名相同但件号不同。",
      "CTO-40C 与 CTO-40S 的温控范围差异未在公开页面完整核实。"
    ],
    "note": "仅模块级预览：官方模块名已核对，零件数据待接入。"
  },
  "thermofisher:vanquish": {
    "official": [
      {
        "label": "Vanquish Split Sampler 操作手册（中文）",
        "url": "https://qa1-assets.thermofisher.cn/TFS-Assets/CMD/manuals/Man-4828-5001-LC-Vanquish-Split-Sampler-Man48285001-ZH.pdf"
      },
      {
        "label": "Vanquish Pump H 操作手册",
        "url": "https://docs.thermofisher.com/r/Vanquish-Pump-H-VH-P10-A-02-Operating-Manual/102077451v23en-US"
      }
    ],
    "conflicts": [
      "Vanquish 以 H/F/C 前缀区分档次，同功能模块有 H/F/C 三种料号，不可跨档混填。",
      "TSQ Altis/Quantis 与 Fortis 离子光学结构不同，不可共用部件图。",
      "叠放布局：Vanquish 官方为“检测器在上、泵在下”，柱温箱标准配置位于系统右侧，与 Agilent 布局不同；结构图按官方操作手册绘制。"
    ],
    "note": "仅模块级预览：官方模块名已核对，零件数据待接入。"
  }
};

export const SOURCE_POLICY = "资料优先级：厂商官方手册与规格书 > 官方支持文章 > 经销商目录 > 演示数据。存在冲突时采用现行官方命名，并在型号页标注差异。";
