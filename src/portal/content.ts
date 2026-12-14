/**
 * 色谱质谱通用平台的内容模型。
 * 所有条目共用一套结构，便于新增分类、检索与详情页复用。
 * 内容为独立整理的示例性技术资料，不代表任何厂商或监管机构的正式文件。
 */

export type EntryKind = "technology" | "application" | "solution" | "case" | "resource";

export interface Metric {
  value: string;
  label: string;
  note?: string;
}

export interface Section {
  heading: string;
  body?: string;
  bullets?: string[];
  note?: string;
}

export interface Entry {
  slug: string;
  kind: EntryKind;
  code: string;
  title: string;
  shortTitle?: string;
  tagline: string;
  summary: string;
  tags: string[];
  metrics?: Metric[];
  sections: Section[];
  related?: string[];
  readingTime?: string;
  format?: string;
  updated?: string;
  audience?: string;
}

export interface GlossaryTerm {
  term: string;
  abbr?: string;
  en: string;
  definition: string;
}

export interface ProductLine {
  id: string;
  code: string;
  name: string;
  summary: string;
  items: { name: string; note: string }[];
  technology: string;
}

export const KIND_META: Record<
  EntryKind,
  { label: string; path: string; eyebrow: string; description: string }
> = {
  technology: {
    label: "技术平台",
    path: "/technologies",
    eyebrow: "Technology",
    description:
      "从分离机理到离子化与检测，建立液相色谱、质谱与联用技术的统一知识框架。",
  },
  application: {
    label: "应用领域",
    path: "/applications",
    eyebrow: "Application",
    description:
      "按行业任务组织方法思路：目标物、基质、法规关注点与常用检测手段。",
  },
  solution: {
    label: "解决方案",
    path: "/solutions",
    eyebrow: "Solution",
    description:
      "围绕方法开发、痕量定量、高通量与生物药表征，打包技术、耗材与服务能力。",
  },
  case: {
    label: "案例中心",
    path: "/cases",
    eyebrow: "Case study",
    description:
      "以示例项目说明方法路径与结果指标，用于理解方案如何落地，非客户实证。",
  },
  resource: {
    label: "资料中心",
    path: "/resources",
    eyebrow: "Resource",
    description:
      "应用简报、白皮书、选型指南与维护手册，按主题整理，便于工程师查阅。",
  },
};

export const technologies: Entry[] = [
  {
    slug: "lc",
    kind: "technology",
    code: "TECH-01",
    title: "液相色谱与超高效液相色谱（LC / UHPLC）",
    shortTitle: "液相色谱 LC / UHPLC",
    tagline: "用分离度换取定量可靠性",
    summary:
      "以液体为流动相，在色谱柱内完成组分分离。亚 2 μm 填料与高压输液把分析时间压缩到分钟级，同时保持峰容量，是制药、食品与环境定量方法的基础平台。",
    tags: ["分离科学", "二元/四元梯度", "方法开发", "系统适用性"],
    metrics: [
      { value: "1.7–2.7 μm", label: "常见 UHPLC 填料粒径" },
      { value: "≤ 2 min", label: "典型超快速分离窗口" },
      { value: "400–1300 bar", label: "超高效系统压力区间" },
    ],
    sections: [
      {
        heading: "分离机理与系统构成",
        body:
          "反相色谱以 C18、C8 或苯基固定相为主，保留强弱由疏水性决定；正相、离子交换、体积排阻与亲水作用（HILIC）覆盖强极性或大分子样品。系统由输液单元、自动进样器、色谱柱恒温箱与检测器构成，柱外体积与梯度延迟体积直接影响峰形。",
        bullets: [
          "输液单元：二元高压梯度适合快速方法，四元低压梯度适合多溶剂筛选。",
          "进样系统：进样量、针洗与样品室温度决定重复性，做痕量分析时需关注 Carryover。",
          "柱温箱：温度每变化 1 ℃，保留时间通常产生可测偏移，方法需固定柱温。",
          "检测器：DAD 提供光谱确认，荧光与电导检测适合特定目标物。",
        ],
      },
      {
        heading: "方法关键参数",
        body:
          "方法开发先确定色谱柱与流动相，再优化梯度斜率、流速与柱温。以峰容量、分离度（Rs ≥ 1.5）与压力上限为约束，最后用系统适用性试验（SST）锁定方法状态。",
        bullets: [
          "流动相：乙腈-水体系黏度低、基线稳定；甲醇体系选择性不同，可作为正交筛选。",
          "梯度：延迟体积大的系统需要更长的初始等度段，避免早流出峰重叠。",
          "缓冲盐：甲酸铵、乙酸铵适合质谱，磷酸盐适合低波长紫外检测。",
          "峰形问题优先排查：样品溶剂强度、柱头污染、进样体积过大与死体积。",
        ],
      },
      {
        heading: "与质谱联用的接口要求",
        body:
          "LC-MS 对流动相提出额外约束：避免不挥发性盐与表面活性剂，控制有机相比例以匹配电喷雾（ESI）或大气压化学电离（APCI）的雾化效率。方法转移时需同时评估分离选择性与离子化抑制。",
        note: "术语统一：本文中 LC 指液相色谱，UHPLC 指超高效液相色谱，DAD 指二极管阵列检测器。",
      },
    ],
    related: ["lc-ms", "columns", "pharma", "method-development"],
    readingTime: "8 分钟",
    updated: "2026-11",
  },
  {
    slug: "lc-ms",
    kind: "technology",
    code: "TECH-02",
    title: "液相色谱-串联质谱（LC-MS/MS）",
    shortTitle: "LC-MS/MS",
    tagline: "把保留时间与离子对同时作为证据",
    summary:
      "液相负责分离，离子源把分子转为气相离子，串联质谱通过母离子—子离子对实现高选择性定量。多反应监测（MRM）是痕量定量与多残留分析的主流模式。",
    tags: ["电喷雾电离 ESI", "多反应监测 MRM", "高分辨质谱", "基质效应"],
    metrics: [
      { value: "ng/L–μg/L", label: "典型定量区间" },
      { value: "2 对", label: "每化合物常用离子对数量" },
      { value: "±20%", label: "示例方法回收率窗口" },
    ],
    sections: [
      {
        heading: "离子源与接口选择",
        body:
          "电喷雾电离（ESI）适合中等极性至强极性化合物，大气压化学电离（APCI）更适合低极性、易挥发目标物。接口温度、雾化气与干燥气流量决定离子化效率，方法开发时应以响应值与基线噪声共同评估。",
        bullets: [
          "ESI：流速 0.2–0.6 mL/min 常规匹配，柱后补液可改善高有机相下的响应。",
          "APCI：适合甾体、脂类等低极性化合物，对流动相组成不敏感。",
          "离子抑制：基质中的盐与共流出物会压低响应，需用基质匹配标准曲线评估。",
        ],
      },
      {
        heading: "MRM 方法与确证",
        body:
          "每个目标物选择两对离子，一对用于定量、一对用于定性确证；离子比偏差超过方法设定阈值即判为阳性可疑。保留时间窗口、峰形对称性与信噪比共同构成判定依据。",
        bullets: [
          "驻留时间：通道越多单通道驻留越短，需在灵敏度与数据点数量之间平衡。",
          "碰撞能量：逐个化合物优化，避免子离子碎裂过度导致灵敏度下降。",
          "内标法：同位素内标可校正前处理损失与离子化波动，优先于外标法。",
          "定量限（LOQ）：以信噪比 ≥ 10 且满足精密度要求的最低浓度确定。",
        ],
      },
      {
        heading: "高分辨质谱的补充价值",
        body:
          "四极杆-飞行时间（QTOF）与静电场轨道阱可提供精确质量数与碎片谱，适合未知物筛查、代谢物鉴定与结构确证。高分辨筛查通常配合质量误差窗口（如 ±5 ppm）与同位素匹配规则使用。",
        note: "示例阈值用于说明方法逻辑，实际方法应按适用法规与验证方案设定。",
      },
    ],
    related: ["lc", "trace-quantitation", "environment", "application-note-lcms"],
    readingTime: "9 分钟",
    updated: "2026-11",
  },
  {
    slug: "gc-ms",
    kind: "technology",
    code: "TECH-03",
    title: "气相色谱与气质联用（GC / GC-MS）",
    shortTitle: "GC / GC-MS",
    tagline: "挥发性与半挥发性物的标准路径",
    summary:
      "以气体为流动相，适合挥发性、半挥发性与热稳定化合物。毛细管柱提供高柱效，质谱检测器用谱库匹配与特征离子完成定性定量，广泛用于残留溶剂、环境污染物与香精香料分析。",
    tags: ["毛细管柱", "顶空进样", "选择离子监测 SIM", "谱库匹配"],
    metrics: [
      { value: "30 m × 0.25 mm", label: "常用毛细管柱规格" },
      { value: "1–3 μL", label: "分流/不分流进样体积" },
      { value: "EI 70 eV", label: "标准电子轰击电离能量" },
    ],
    sections: [
      {
        heading: "进样方式与前处理",
        body:
          "液体进样适合溶解良好的样品；顶空进样避免基质进入色谱系统，适合残留溶剂与香气成分；热脱附与固相微萃取（SPME）用于超痕量挥发物富集。进样口温度需保证目标物瞬间汽化但不分解。",
        bullets: [
          "分流比：高浓度样品用大分流比保护色谱柱与检测器。",
          "衬管：去活衬管与玻璃棉填充影响极性化合物的吸附与峰形。",
          "程序升温：初温、升温速率与终温保持时间共同决定分离与运行时间。",
        ],
      },
      {
        heading: "检测器与定性",
        body:
          "氢火焰离子化检测器（FID）通用、线性宽；电子捕获检测器（ECD）对卤代物敏感；质谱检测器（MSD）可同时给出保留时间与质谱信息。谱库匹配度只是初筛，确证需标准品与特征离子比例。",
        bullets: [
          "SIM 模式：按目标物特征离子分组，提高信噪比。",
          "保留时间锁定：用保留时间标记物校正方法漂移。",
          "柱流失：高温段基线抬升通常来自固定相降解，需检查柱温上限。",
        ],
      },
      {
        heading: "常见方法约束",
        body:
          "GC 方法对样品溶剂、进样体积与柱容量较敏感。基质复杂的样品应先净化，避免不挥发物沉积在柱头。方法转移时需核对柱尺寸、膜厚与载气流速，保持等效线性流速。",
        note: "GC-MS 与 LC-MS 的确证逻辑一致：保留时间 + 特征离子 + 离子比。",
      },
    ],
    related: ["sample-prep", "food", "troubleshooting", "chemical"],
    readingTime: "8 分钟",
    updated: "2026-10",
  },
  {
    slug: "sample-prep",
    kind: "technology",
    code: "TECH-04",
    title: "样品前处理与进样技术",
    shortTitle: "样品前处理",
    tagline: "结果的上限由前处理决定",
    summary:
      "从称样、提取、净化到浓缩与复溶，前处理决定回收率、基质效应与方法稳健性。蛋白沉淀、液液萃取、固相萃取（SPE）、QuEChERS 与在线净化是常见路径。",
    tags: ["固相萃取 SPE", "QuEChERS", "蛋白沉淀", "衍生化"],
    metrics: [
      { value: "70–120%", label: "示例回收率接受区间" },
      { value: "≤ 15%", label: "示例中间精密度目标" },
      { value: "3–7 步", label: "典型前处理步骤数" },
    ],
    sections: [
      {
        heading: "按基质选择路径",
        body:
          "水样常用在线或离线 SPE 富集；食品与农产品多用 QuEChERS 结合分散固相净化；生物基质以蛋白沉淀或固相萃取为主。选择依据是目标物极性、基质干扰类型与所需定量限。",
        bullets: [
          "蛋白沉淀：乙腈或甲醇沉淀后离心，快速但可能稀释样品。",
          "液液萃取：适合中等极性化合物，需关注乳化与溶剂残留。",
          "SPE：按保留机理选择反相、离子交换或混合模式填料。",
          "QuEChERS：盐析分配 + 分散净化，适合多残留高通量场景。",
        ],
      },
      {
        heading: "内标与回收率",
        body:
          "同位素内标在提取前加入，可同时校正提取损失与仪器波动；结构类似物内标次之。回收率试验应覆盖低、中、高三个浓度并评估批间差异。",
        bullets: [
          "加标顺序影响结果解释：提取前加标反映全过程回收。",
          "基质匹配曲线可补偿离子抑制，但需确认基质批次代表性。",
          "容器吸附对疏水性化合物影响明显，必要时使用硅烷化玻璃器皿。",
        ],
      },
      {
        heading: "自动化与交叉污染",
        body:
          "自动化液体处理可提高通量并降低人为差异，但需验证针洗溶剂、清洗次数与移液精度。序列中插入空白与溶剂空白，用于监控携带污染。",
        note: "前处理耗材（滤膜、SPE 柱、进样瓶）属于常规消耗品，应与仪器备件分开管理。",
      },
    ],
    related: ["columns", "food", "high-throughput", "glossary"],
    readingTime: "7 分钟",
    updated: "2026-10",
  },
  {
    slug: "columns",
    kind: "technology",
    code: "TECH-05",
    title: "色谱柱与关键消耗品",
    shortTitle: "色谱柱与耗材",
    tagline: "选择性、柱效与寿命的平衡",
    summary:
      "色谱柱决定分离选择性，保护柱、滤膜、进样瓶与密封件决定方法能稳定运行多久。理解硅胶基质、键合相、封端与粒径，才能把选型从“试柱子”变成可解释的决策。",
    tags: ["C18 / C8", "HILIC", "保护柱", "柱寿命"],
    metrics: [
      { value: "1.8 / 2.7 / 5 μm", label: "常见粒径档位" },
      { value: "2.1 / 3.0 / 4.6 mm", label: "常见内径" },
      { value: "100–150 mm", label: "常用柱长" },
    ],
    sections: [
      {
        heading: "固定相选择",
        body:
          "C18 疏水保留最强、通用性最好；C8 保留略弱，适合高有机相方法；苯基与五氟苯基提供 π-π 与卤素选择性；HILIC 用于强极性化合物；混合模式柱适合离子型目标物。",
        bullets: [
          "封端处理减少残余硅醇基，改善碱性化合物峰形。",
          "耐水柱（AQ）适合高水相起始梯度，避免相塌陷。",
          "宽 pH 填料可支持强碱性流动相，需核对柱说明。",
        ],
      },
      {
        heading: "柱效与压力",
        body:
          "粒径减小提高柱效但压力上升；柱长增加提高分离度但延长运行时间。以 van Deemter 曲线理解流速与柱效关系，超高效方法通常在最佳流速附近运行。",
        bullets: [
          "保护柱应使用与主柱一致的填料，避免选择性偏移。",
          "柱前滤器可拦截颗粒，但增加死体积，超高效方法需谨慎。",
          "柱压异常升高优先排查：缓冲盐析出、样品沉淀与筛板堵塞。",
        ],
      },
      {
        heading: "寿命管理与批次差异",
        body:
          "记录每支柱的序列号、进样次数与系统适用性结果，用趋势判断老化。不同批次固定相的选择性可能存在微小差异，方法转移时应做批次对比。",
        note: "色谱柱与备件不同：耗材按性能衰减更换，备件按故障或预防性维护更换。",
      },
    ],
    related: ["lc", "selection-guide", "pharma", "parts-handbook"],
    readingTime: "7 分钟",
    updated: "2026-09",
  },
  {
    slug: "informatics",
    kind: "technology",
    code: "TECH-06",
    title: "数据系统、定量软件与数据完整性",
    shortTitle: "数据系统与合规",
    tagline: "让每一张谱图可追溯",
    summary:
      "色谱质谱数据系统负责采集、积分、定量与报告。审计追踪、权限分级、版本控制与原始数据留存构成数据完整性的基础，也是实验室通过审计的关键。",
    tags: ["数据完整性", "审计追踪", "权限管理", "电子记录"],
    metrics: [
      { value: "ALCOA+", label: "数据完整性原则" },
      { value: "100%", label: "关键操作应留痕" },
      { value: "3 级", label: "常见权限分层：用户/复核/管理" },
    ],
    sections: [
      {
        heading: "从采集到报告",
        body:
          "数据系统应保证原始数据不可被静默修改：积分参数变更、手动积分、结果覆盖都应记录操作者、时间与原因。报告模板需锁定计算方法与修约规则。",
        bullets: [
          "审计追踪：记录创建、修改、删除与审批动作。",
          "权限分级：分析员、复核员与管理员职责分离。",
          "版本控制：方法、序列模板与报告模板均需版本号。",
          "备份与恢复：定期验证可恢复性，而不只是备份成功。",
        ],
      },
      {
        heading: "定量与统计",
        body:
          "标准曲线优先使用加权最小二乘，低浓度端避免被高浓度点主导。定量结果应报告校准范围、相关系数、残差分布与定量限依据。",
        bullets: [
          "手动积分需附理由，并在复核时重点检查。",
          "异常值处理应有书面规则，不可按结果好坏取舍。",
          "趋势分析可提前发现仪器漂移与色谱柱老化。",
        ],
      },
      {
        heading: "合规表述边界",
        body:
          "本平台内容用于方法理解与内部培训，不构成法规符合性结论。实验室应依据适用的药典、法规与内部 SOP 制定验证方案，并接受质量部门审核。",
        note: "涉及法规要求的最终判定，以官方文本与实验室质量体系为准。",
      },
    ],
    related: ["white-paper-data", "pharma", "method-transfer-checklist", "glossary"],
    readingTime: "9 分钟",
    updated: "2026-11",
  },
];

export const applications: Entry[] = [
  {
    slug: "pharma",
    kind: "application",
    code: "APP-01",
    title: "制药与生物制药",
    shortTitle: "制药 / 生物制药",
    tagline: "有关物质、含量与稳定性研究",
    summary:
      "小分子药物的有关物质与含量测定以反相 LC 与 UHPLC 为主；生物药则关注完整分子量、肽图、聚集体与电荷变异体，常用 LC-MS 与高分辨质谱完成表征。",
    tags: ["有关物质", "含量测定", "肽图", "稳定性"],
    metrics: [
      { value: "0.05–0.1%", label: "示例杂质定量阈值" },
      { value: "Rs ≥ 1.5", label: "关键分离度目标" },
      { value: "6 个月", label: "典型加速稳定性取样点" },
    ],
    sections: [
      {
        heading: "小分子质量控制",
        body:
          "有关物质方法需覆盖已知杂质与降解产物，以相对保留时间与 DAD 光谱辅助定位。含量测定方法强调专属性、线性、准确度与溶液稳定性。",
        bullets: [
          "强制降解试验用于证明方法能分离降解产物。",
          "校正因子应基于标准品测定，避免用面积归一化代替。",
          "残留溶剂按 GC 顶空方法测定，关注基质效应与线性范围。",
        ],
      },
      {
        heading: "生物药表征",
        body:
          "完整分子量用 LC-MS 或 CE-MS 测定，肽图用酶解后反相分离结合高分辨质谱确认序列。聚集体用体积排阻色谱（SEC）评估，电荷变异体用离子交换色谱（IEX）分离。",
        bullets: [
          "去卷积参数需固定并在报告中说明。",
          "糖型分析关注唾液酸与糖基化位点，方法需有标准品对照。",
          "宿主细胞蛋白（HCP）检测通常采用免疫方法，质谱作为正交补充。",
        ],
      },
      {
        heading: "方法与合规",
        body:
          "分析方法验证按 ICH Q2 逻辑设计，覆盖专属性、准确度、精密度、线性、范围、检测限与定量限。方法转移需比较两实验室的系统适用性数据与样品结果。",
        note: "本页为技术路径说明，具体验证项目与接受标准应由质量体系确定。",
      },
    ],
    related: ["lc", "lc-ms", "biopharma-characterization", "method-transfer-checklist"],
  },
  {
    slug: "food",
    kind: "application",
    code: "APP-02",
    title: "食品与农产品安全",
    shortTitle: "食品 / 农产品",
    tagline: "农残、兽残、添加剂与真伪鉴别",
    summary:
      "多残留分析以 LC-MS/MS 与 GC-MS/MS 为核心，配合 QuEChERS 前处理实现高通量筛查；添加剂、真菌毒素与风味物质则按目标物性质选择检测器与分离模式。",
    tags: ["农药残留", "兽药残留", "真菌毒素", "风味分析"],
    metrics: [
      { value: "数百种", label: "单方法可覆盖目标物量级" },
      { value: "10 μg/kg", label: "示例定量限量级" },
      { value: "1 g", label: "常见称样量" },
    ],
    sections: [
      {
        heading: "多残留方法设计",
        body:
          "先按化合物类别与离子化模式分组，再优化色谱梯度使异构体分离。时间分段 MRM 可在一次进样中覆盖数百个通道，同时保证每个峰有足够数据点。",
        bullets: [
          "QuEChERS 盐包与净化剂需按基质含水量与脂肪含量调整。",
          "基质匹配标准曲线用于补偿离子抑制。",
          "阳性样品需用第二对离子与标准品确证。",
        ],
      },
      {
        heading: "加工与真伪场景",
        body:
          "热处理可能生成新的降解产物，方法需区分原型与代谢物。风味分析常用顶空-气相色谱-质谱；产地与掺假鉴别可结合稳定同位素与代谢指纹。",
        bullets: [
          "高油脂样品需增加冷冻除脂或增强型净化。",
          "香精香料分析关注低阈值化合物，需控制嗅闻口分流比。",
          "真伪判别模型需独立样本验证，避免过拟合。",
        ],
      },
      {
        heading: "结果报告",
        body:
          "报告应包含样品前处理、仪器条件、校准范围、定量限与确证依据。超标结果需按程序复测并保留原始谱图。",
        note: "示例指标仅用于方法设计参考，不构成法规限量结论。",
      },
    ],
    related: ["gc-ms", "sample-prep", "trace-quantitation", "troubleshooting"],
  },
  {
    slug: "environment",
    kind: "application",
    code: "APP-03",
    title: "环境监测与水质分析",
    shortTitle: "环境 / 水质",
    tagline: "从 ng/L 到 mg/L 的跨量级定量",
    summary:
      "饮用水、地表水与废水中污染物浓度跨度大，需结合在线富集、大体积进样与高灵敏质谱。消毒副产物、农药、药物残留与全氟化合物是常见目标物族。",
    tags: ["饮用水", "消毒副产物", "PFAS", "在线 SPE"],
    metrics: [
      { value: "ng/L", label: "超痕量目标物量级" },
      { value: "500–1000 mL", label: "大体积进样常见样品量" },
      { value: "±30%", label: "示例低浓度回收率窗口" },
    ],
    sections: [
      {
        heading: "富集与分离",
        body:
          "在线固相萃取把富集、净化与分离连成一体，减少手工操作与污染风险。反相 LC 适合多数极性污染物，PFAS 分析需使用专用管路与空白控制。",
        bullets: [
          "在线 SPE 柱需定期更换，监控柱压与回收率趋势。",
          "PFAS 应避免使用含氟聚合物耗材，防止背景干扰。",
          "消毒副产物挥发性强，顶空或吹扫捕集更适合 GC-MS。",
        ],
      },
      {
        heading: "定量与筛查",
        body:
          "目标物定量以同位素内标法为主；未知物筛查用高分辨质谱配合可疑清单与碎片谱库。检出即确证的做法不适用于所有场景，应结合浓度与风险分级。",
        bullets: [
          "低浓度端关注仪器检出限与空白污染。",
          "高分辨筛查报告应说明质量误差与同位素匹配规则。",
          "非目标分析结果需谨慎解释，避免过度推断。",
        ],
      },
      {
        heading: "质量保证",
        body:
          "批次中插入空白、加标空白、平行样与标准曲线核查点。长期监测项目应建立质控图，识别季节性波动与仪器漂移。",
        note: "环境样品的采样与保存同样影响结果，需按标准方法执行。",
      },
    ],
    related: ["lc-ms", "trace-quantitation", "sample-prep", "application-note-lcms"],
  },
  {
    slug: "clinical",
    kind: "application",
    code: "APP-04",
    title: "临床检测与生命科学",
    shortTitle: "临床 / 生命科学",
    tagline: "小分子标志物与多组学分析",
    summary:
      "治疗药物监测（TDM）、维生素与激素检测常采用 LC-MS/MS；代谢组学与脂质组学依赖高分辨质谱与多变量统计。临床方法对精密度、干扰与可追溯性要求高。",
    tags: ["治疗药物监测", "维生素", "代谢组学", "干血斑"],
    metrics: [
      { value: "μL 级", label: "常见样本体积" },
      { value: "3 水平", label: "质控品浓度层级" },
      { value: "CV ≤ 15%", label: "示例精密度目标" },
    ],
    sections: [
      {
        heading: "方法设计要点",
        body:
          "临床样本量少、基质复杂，蛋白沉淀结合同位素内标是常见组合。色谱运行时间需兼顾通量与分离，避免内源性干扰共流出。",
        bullets: [
          "干血斑（DBS）需验证血细胞比容对提取回收的影响。",
          "溶血、脂血与黄疸样本应评估基质干扰。",
          "质控品应覆盖医学决定水平附近浓度。",
        ],
      },
      {
        heading: "多组学流程",
        body:
          "代谢组学包括样本淬灭、提取、数据采集与统计分析。数据预处理（峰对齐、归一化、缺失值处理）对结果影响不亚于仪器条件。",
        bullets: [
          "QC 样本用于评估批次效应与信号漂移。",
          "注释结果需用标准品或二级谱库确认。",
          "统计结果应报告效应量与置信区间，而非只看 p 值。",
        ],
      },
      {
        heading: "边界声明",
        body:
          "本平台不提供临床诊断建议。涉及临床检测的方法开发与结果解释，应由具备资质的实验室按相关法规执行。",
        note: "示例内容用于方法学理解与培训。",
      },
    ],
    related: ["lc-ms", "sample-prep", "high-throughput", "glossary"],
  },
  {
    slug: "chemical",
    kind: "application",
    code: "APP-05",
    title: "化工与材料分析",
    shortTitle: "化工 / 材料",
    tagline: "聚合物、添加剂与反应监控",
    summary:
      "化工与材料领域关注分子量分布、添加剂含量、残留单体与反应进程。体积排阻色谱、凝胶渗透色谱、GC-MS 与裂解气质联用是常用工具。",
    tags: ["GPC / SEC", "添加剂", "残留单体", "反应监控"],
    metrics: [
      { value: "Mn / Mw", label: "分子量及分布" },
      { value: "ppm 级", label: "残留单体量级" },
      { value: "高温 GPC", label: "聚烯烃常用平台" },
    ],
    sections: [
      {
        heading: "聚合物表征",
        body:
          "SEC/GPC 按流体力学体积分离，需用已知分子量标准品建立校准曲线，并说明是否使用普适校准。高温 GPC 用于聚烯烃，溶剂与柱温需严格匹配。",
        bullets: [
          "样品溶解与过滤决定是否有凝胶或颗粒进入柱系统。",
          "示差折光检测器通用，但灵敏度受溶剂折射率影响。",
          "多检测器联用可获得绝对分子量与支化信息。",
        ],
      },
      {
        heading: "小分子与添加剂",
        body:
          "增塑剂、抗氧剂与残留单体常用 GC-MS 或 LC-MS 测定。反应监控可用在线采样与快速 LC 方法，关注取样代表性。",
        bullets: [
          "裂解 GC-MS 适合不溶或交联材料的结构指纹。",
          "添加剂迁移试验需模拟实际使用条件。",
          "VOC 分析常用顶空或热脱附结合 GC-MS。",
        ],
      },
      {
        heading: "数据解释",
        body:
          "分子量结果为相对值时应明确校准方法；结构推断需结合光谱与质谱多种证据。方法变化会改变分布曲线，不宜跨方法直接比较。",
        note: "材料分析常需多技术联用，单一结果不足以定论。",
      },
    ],
    related: ["gc-ms", "columns", "troubleshooting", "white-paper-data"],
  },
  {
    slug: "forensic",
    kind: "application",
    code: "APP-06",
    title: "法医毒物与公共安全",
    shortTitle: "法医 / 公共安全",
    tagline: "筛查与确证的双轨结构",
    summary:
      "毒物分析通常先用免疫筛查或高分辨质谱做广谱筛查，再用 LC-MS/MS 或 GC-MS 对阳性目标物确证。样本类型包括血液、尿液、组织与疑似掺假物。",
    tags: ["毒物筛查", "确证分析", "药物滥用", "掺假物"],
    metrics: [
      { value: "双轨", label: "筛查 + 确证" },
      { value: "2 对", label: "确证离子对" },
      { value: "±20%", label: "示例离子比容差" },
    ],
    sections: [
      {
        heading: "筛查策略",
        body:
          "高分辨质谱配合可疑清单可一次覆盖大量化合物，数据可回溯分析。免疫筛查速度快但特异性有限，阳性结果必须用质谱确证。",
        bullets: [
          "筛查方法应记录质量误差、保留时间与阈值规则。",
          "数据可回溯意味着原始文件需长期保存。",
          "疑似掺假物需先做安全评估，避免直接进样。",
        ],
      },
      {
        heading: "确证与解释",
        body:
          "确证要求保留时间一致、两对离子比例在容差内、空白无干扰。定量结果需说明基质校准方式与不确定度。",
        bullets: [
          "死后样本可能存在降解与再分布，解释需谨慎。",
          "尿液中代谢物可延长检出窗口。",
          "结果报告应区分检出、确证与定量三个层级。",
        ],
      },
      {
        heading: "边界声明",
        body:
          "本平台内容不构成司法鉴定意见。实际案件应由具备资质的机构按程序完成检验与解释。",
        note: "示例内容用于方法学理解。",
      },
    ],
    related: ["lc-ms", "gc-ms", "trace-quantitation", "method-transfer-checklist"],
  },
];

export const solutions: Entry[] = [
  {
    slug: "method-development",
    kind: "solution",
    code: "SOL-01",
    title: "方法开发与方法转移",
    shortTitle: "方法开发与转移",
    tagline: "从筛选到可复现的 SOP",
    summary:
      "把色谱柱筛选、梯度优化、样品前处理与验证打包为可执行流程，输出方法参数、系统适用性标准与转移核对清单，降低实验室间差异。",
    tags: ["方法筛选", "稳健性", "SST", "技术转移"],
    metrics: [
      { value: "3 阶段", label: "筛选 → 优化 → 验证" },
      { value: "≥ 1.5", label: "关键峰分离度目标" },
      { value: "2 实验室", label: "转移对比范围" },
    ],
    sections: [
      {
        heading: "流程设计",
        body:
          "先定义目标物清单与定量限，再做色谱柱与流动相的正交筛选，随后优化梯度与温度。阶段之间设置决策点，避免在未确认专属性前进入验证。",
        bullets: [
          "筛选阶段用短柱与快梯度，快速排除选择性不佳的组合。",
          "优化阶段评估流动相 pH、缓冲盐浓度与柱温的稳健性。",
          "验证前完成强制降解与峰纯度检查。",
        ],
      },
      {
        heading: "转移与核对",
        body:
          "方法转移文件应包含方法全文、系统适用性标准、对照品信息、色谱柱批次与关键操作提示。两实验室用同一批样品对比结果，评估是否等效。",
        bullets: [
          "核对梯度延迟体积，必要时调整初始等度时间。",
          "比较两地的柱压、峰形与分离度趋势。",
          "转移失败优先排查色谱柱批次与流动相配制差异。",
        ],
      },
      {
        heading: "交付物",
        body:
          "方法开发报告、SOP 草案、SST 标准、转移方案与培训材料。所有交付物标注版本与适用范围。",
        note: "本方案为方法论示例，具体验证接受标准由质量体系确定。",
      },
    ],
    related: ["method-transfer-checklist", "lc", "pharma", "troubleshooting"],
  },
  {
    slug: "trace-quantitation",
    kind: "solution",
    code: "SOL-02",
    title: "痕量定量与法规方法",
    shortTitle: "痕量定量",
    tagline: "低浓度端的信噪比与空白控制",
    summary:
      "针对 ng/L–μg/kg 级目标物，组合在线富集、同位素内标、时间分段 MRM 与空白管理，建立可重复的低浓度定量能力。",
    tags: ["在线 SPE", "同位素内标", "MRM", "空白控制"],
    metrics: [
      { value: "ng/L", label: "可达定量量级" },
      { value: "S/N ≥ 10", label: "定量限判定依据" },
      { value: "≤ 30%", label: "示例低端精密度" },
    ],
    sections: [
      {
        heading: "系统配置",
        body:
          "在线 SPE 或大体积进样提高富集倍数；高灵敏离子源与分段 MRM 提高占空比。系统需专用管路以降低背景，尤其在做 PFAS 等易污染项目时。",
        bullets: [
          "在线富集柱按进样次数预防性更换。",
          "流动相与耗材做批次空白筛查。",
          "使用惰性化流路减少吸附损失。",
        ],
      },
      {
        heading: "校准与质控",
        body:
          "校准曲线覆盖定量限至上限，低端点位重复进样。每批插入空白、加标空白与质控样，建立控制限并绘制趋势图。",
        bullets: [
          "同位素内标在提取前加入，校正全过程损失。",
          "空白超标时先排查耗材与溶剂，再怀疑仪器。",
          "长期项目用质控图识别漂移与季节变化。",
        ],
      },
      {
        heading: "报告要求",
        body:
          "报告定量限、校准范围、回收率、精密度与确证依据。低于定量限的结果表述为“未检出”或“低于定量限”，并注明判定限。",
        note: "示例指标不是法规限值，仅用于方法设计。",
      },
    ],
    related: ["lc-ms", "environment", "sample-prep", "application-note-lcms"],
  },
  {
    slug: "high-throughput",
    kind: "solution",
    code: "SOL-03",
    title: "高通量筛查与自动化",
    shortTitle: "高通量与自动化",
    tagline: "把重复操作交给系统",
    summary:
      "面向大批量样品，整合自动进样、快速色谱、并行分析、自动积分与结果审核，缩短周转时间，同时用空白与质控守住数据质量。",
    tags: ["快速色谱", "自动进样", "批处理", "数据审核"],
    metrics: [
      { value: "≤ 2 min", label: "单针运行时间示例" },
      { value: "24/7", label: "无人值守运行" },
      { value: "自动", label: "积分与报告生成" },
    ],
    sections: [
      {
        heading: "通量设计",
        body:
          "缩短柱长与粒径、提高流速可压缩运行时间；多流路并行适合大批量同类样品。通量提升必须与分离度和灵敏度一起评估。",
        bullets: [
          "快速梯度需确认携带污染与柱压上限。",
          "自动进样器容量与样品稳定性决定无人值守时长。",
          "序列设计把空白与质控均匀分布，避免集中在前段。",
        ],
      },
      {
        heading: "自动化边界",
        body:
          "自动积分规则应版本化管理，异常峰仍需人工复核。自动审核可标记超标与趋势异常，但最终放行责任仍在人员。",
        bullets: [
          "建立积分参数变更的审计追踪。",
          "自动报告模板锁定计算与修约规则。",
          "异常结果进入人工复核队列。",
        ],
      },
      {
        heading: "交付指标",
        body:
          "以周转时间、一次通过率、复测率与质控合格率衡量成效，而不是只看单针时间。",
        note: "自动化不替代方法验证与质量责任。",
      },
    ],
    related: ["informatics", "clinical", "sample-prep", "parts-handbook"],
  },
  {
    slug: "biopharma-characterization",
    kind: "solution",
    code: "SOL-04",
    title: "生物药表征与质量研究",
    shortTitle: "生物药表征",
    tagline: "多属性、多技术、可解释",
    summary:
      "围绕完整分子量、肽图、聚集体、电荷变异体与糖型，组合 LC-MS、SEC、IEX 与高分辨质谱，形成相互印证的表征数据包。",
    tags: ["完整分子量", "肽图", "SEC", "糖型"],
    metrics: [
      { value: "ppm 级", label: "高分辨质量精度示例" },
      { value: "多属性", label: "表征覆盖维度" },
      { value: "正交", label: "技术互证原则" },
    ],
    sections: [
      {
        heading: "表征组合",
        body:
          "完整分子量给出整体一致性，肽图确认序列与修饰，SEC 评估聚集体，IEX 分离电荷变异体，糖型分析关注糖基化分布。各技术结果需相互解释。",
        bullets: [
          "去卷积前固定背景扣除与平滑参数。",
          "肽图酶解条件需验证完全性与重复性。",
          "SEC 流动相需抑制非特异性吸附。",
        ],
      },
      {
        heading: "稳定性与可比性",
        body:
          "稳定性研究按时间点比较各属性趋势；工艺变更做可比性研究，先定义关键质量属性与判定标准，再选择统计方法。",
        bullets: [
          "趋势判断优于单点比较。",
          "可比性标准需在数据产生前确定。",
          "异常批次先做调查再下结论。",
        ],
      },
      {
        heading: "数据与报告",
        body:
          "表征报告应说明样品、方法、软件版本与参数、结果与不确定度。原始数据与处理流程需可追溯。",
        note: "本方案为技术示例，不构成注册申报建议。",
      },
    ],
    related: ["pharma", "lc-ms", "white-paper-data", "method-development"],
  },
  {
    slug: "service-parts",
    kind: "solution",
    code: "SOL-05",
    title: "仪器维护与备件保障",
    shortTitle: "维护与备件",
    tagline: "把停机时间压到最短",
    summary:
      "以预防性维护计划、关键备件库存与图形化定位为组合，缩短故障排查与更换时间。平台内置跨品牌通用定位器，可按仪器结构定位部件与零件号。",
    tags: ["预防性维护", "关键备件", "图形化定位", "跨品牌"],
    metrics: [
      { value: "跨品牌", label: "定位器覆盖方式" },
      { value: "4 类", label: "系统/泵/检测器/质谱" },
      { value: "可视化", label: "部件定位方式" },
    ],
    sections: [
      {
        heading: "维护策略",
        body:
          "按厂商建议与历史故障率制定 PM 周期；对易损件（密封、灯、针、滤芯）设置安全库存；记录每次维护的部件批次与运行时长。",
        bullets: [
          "预防性维护优先于故障后维修，减少非计划停机。",
          "关键备件按采购周期与消耗速率设定库存下限。",
          "维护记录用于识别高频故障与设计缺陷。",
        ],
      },
      {
        heading: "图形化定位",
        body:
          "平台提供通用的部件定位视图：选择品牌与型号，在仪器结构图上点击热点，查看部件信息、适配关系与零件号。数据模型与品牌解耦，便于后续接入更多厂商。",
        bullets: [
          "定位器不写死品牌逻辑，新增品牌只需增加数据包。",
          "热点与零件通过配置关联，便于维护与校验。",
          "定位结果可回到零件档案核对适配信息。",
        ],
      },
      {
        heading: "执行建议",
        body:
          "先梳理关键仪器清单与易损件，再建立定位与库存的对应关系。每次维修后更新记录，形成可复用的维护知识库。",
        note: "定位器为演示性通用实现，零件信息以厂商最新目录为准。",
      },
    ],
    related: ["parts-handbook", "maintenance-guide", "troubleshooting", "columns"],
  },
];

export const cases: Entry[] = [
  {
    slug: "case-pharma",
    kind: "case",
    code: "CASE-01",
    title: "多组分有关物质方法的跨实验室迁移",
    shortTitle: "有关物质方法迁移",
    tagline: "示例项目 · 制药质量控制",
    summary:
      "某口服固体制剂的方法从 4.6 mm 柱迁移到 2.1 mm 超高效柱，运行时间缩短约 60%，通过调整梯度延迟与进样溶剂保持分离度。",
    tags: ["方法转移", "UHPLC", "有关物质"],
    metrics: [
      { value: "−60%", label: "单针运行时间" },
      { value: "≥ 1.5", label: "关键峰分离度" },
      { value: "0.10%", label: "杂质定量阈值" },
    ],
    sections: [
      {
        heading: "背景与目标",
        body:
          "原方法运行 38 分钟，难以支撑放行检测的通量需求。目标是在不改变杂质相对保留顺序的前提下压缩运行时间，并完成两实验室转移。",
      },
      {
        heading: "做法",
        bullets: [
          "用 2.1 mm × 100 mm、1.8 μm 柱替换原 4.6 mm × 250 mm、5 μm 柱。",
          "按系统延迟体积重算初始等度段，保持早流出杂质的分离。",
          "降低进样体积并调整样品溶剂，控制峰形与溶剂效应。",
          "两实验室用同一批样品对比系统适用性与测定结果。",
        ],
      },
      {
        heading: "结果与启示",
        body:
          "运行时间降至 15 分钟，关键分离度维持在 1.8 以上，两实验室含量结果偏差小于 1%。启示是：方法转移的核心不是照搬参数，而是理解延迟体积、柱外体积与溶剂效应的等效关系。",
        note: "示例项目，数据为演示用途，不代表真实客户结果。",
      },
    ],
    related: ["method-development", "method-transfer-checklist", "pharma"],
  },
  {
    slug: "case-environment",
    kind: "case",
    code: "CASE-02",
    title: "饮用水中消毒副产物与农药的同步筛查",
    shortTitle: "饮用水同步筛查",
    tagline: "示例项目 · 环境监测",
    summary:
      "通过在线固相萃取结合 LC-MS/MS 与顶空气相色谱-质谱，把两类目标物分平台并行检测，单批样品周转从 3 天缩短到 1 天。",
    tags: ["在线 SPE", "消毒副产物", "饮用水"],
    metrics: [
      { value: "ng/L", label: "方法定量量级" },
      { value: "1 天", label: "批次周转时间" },
      { value: "2 平台", label: "并行检测路径" },
    ],
    sections: [
      {
        heading: "背景与目标",
        body:
          "监测站需要在有限人员条件下覆盖挥发性消毒副产物与极性农药。原流程分两次送样、两次前处理，周转慢且易引入污染。",
      },
      {
        heading: "做法",
        bullets: [
          "挥发性副产物用顶空-气相色谱-质谱，一次进样覆盖多个目标物。",
          "极性农药用在线固相萃取-LC-MS/MS，减少手工富集。",
          "两类方法共用样品登记与质控规则，统一批次编号。",
          "每批插入空白与加标空白，监控背景污染。",
        ],
      },
      {
        heading: "结果与启示",
        body:
          "周转时间缩短，空白值稳定，低浓度端重复性改善。启示是：并行平台的价值来自流程重组，而不只是换一台更灵敏的仪器。",
        note: "示例项目，数据为演示用途。",
      },
    ],
    related: ["environment", "trace-quantitation", "application-note-lcms"],
  },
  {
    slug: "case-food",
    kind: "case",
    code: "CASE-03",
    title: "果蔬多残留方法的通道分组优化",
    shortTitle: "果蔬多残留优化",
    tagline: "示例项目 · 食品检测",
    summary:
      "针对 200 余种农药，通过离子化模式分组、时间分段 MRM 与 QuEChERS 净化调整，在保持灵敏度的同时把单针通道数提升约 40%。",
    tags: ["多残留", "QuEChERS", "MRM"],
    metrics: [
      { value: "200+", label: "覆盖目标物数量" },
      { value: "+40%", label: "单针通道数提升" },
      { value: "≤ 15%", label: "示例精密度" },
    ],
    sections: [
      {
        heading: "背景与目标",
        body:
          "原方法分三针完成，样品量大时排程紧张。目标是在一针内覆盖更多目标物，同时保证每个峰有足够数据点。",
      },
      {
        heading: "做法",
        bullets: [
          "按 ESI 正负模式与保留时间窗口分组，减少同时驻留的通道数。",
          "优化梯度使同分异构体分离，避免离子对相互干扰。",
          "按基质含水量调整 QuEChERS 盐析与净化剂用量。",
          "用基质匹配曲线评估低浓度端的离子抑制。",
        ],
      },
      {
        heading: "结果与启示",
        body:
          "单针覆盖通道增加，定量限满足方法要求，质控样通过率提升。启示是：多残留方法的瓶颈常在色谱分离与通道调度，而不是仪器灵敏度本身。",
        note: "示例项目，数据为演示用途。",
      },
    ],
    related: ["food", "lc-ms", "sample-prep", "high-throughput"],
  },
  {
    slug: "case-service",
    kind: "case",
    code: "CASE-04",
    title: "跨品牌仪器部件梳理与备件定位",
    shortTitle: "跨品牌备件定位",
    tagline: "示例项目 · 实验室运维",
    summary:
      "实验室把多品牌液相与质谱的易损件整理为统一编码，配合图形化定位与库存下限，平均故障确认时间从数小时降到分钟级。",
    tags: ["备件管理", "图形化定位", "运维"],
    metrics: [
      { value: "4 品牌", label: "统一数据模型" },
      { value: "分钟级", label: "部件定位耗时" },
      { value: "2 类", label: "在线/规划接入状态" },
    ],
    sections: [
      {
        heading: "背景与目标",
        body:
          "实验室仪器来自多个厂商，备件命名与结构视图不一致，维修时需要在不同系统间反复查找。目标是建立统一的部件视图与库存规则。",
      },
      {
        heading: "做法",
        bullets: [
          "用统一数据模型描述品牌、型号、模块、视图、热点与零件。",
          "先接入液相与检测器平台，再规划气质与质谱型号。",
          "为高频故障部件设置库存下限与采购提前期。",
          "维修记录关联定位结果，形成可检索的维护档案。",
        ],
      },
      {
        heading: "结果与启示",
        body:
          "工程师可在结构图上直接定位部件并核对适配信息，减少误订与反复确认。启示是：跨品牌管理的关键是数据模型统一，而不是为每个品牌写一套逻辑。",
        note: "示例项目；定位器为演示实现，零件信息以厂商目录为准。",
      },
    ],
    related: ["service-parts", "parts-handbook", "maintenance-guide"],
  },
];

export const resources: Entry[] = [
  {
    slug: "application-note-lcms",
    kind: "resource",
    code: "RES-01",
    title: "应用简报：LC-MS/MS 定量方法的六个关键点",
    shortTitle: "LC-MS/MS 定量要点",
    tagline: "应用简报 · 6 页",
    summary:
      "从离子源选择、离子对优化到基质效应评估，梳理建立可靠定量方法的检查顺序，附方法参数记录模板。",
    tags: ["应用简报", "LC-MS/MS", "定量"],
    format: "应用简报",
    readingTime: "12 分钟",
    updated: "2026-11",
    sections: [
      {
        heading: "内容提纲",
        bullets: [
          "离子源与接口：ESI 与 APCI 的适用边界。",
          "离子对优化：母离子、子离子与碰撞能量的取舍。",
          "色谱条件：保留时间窗口与共流出干扰。",
          "基质效应：基质匹配曲线与内标策略。",
          "质控设计：空白、加标与质控样布局。",
          "数据审核：离子比、信噪比与积分规则。",
        ],
      },
      {
        heading: "适用对象",
        body:
          "适合从事食品、环境与临床定量分析的实验人员，以及需要审核质谱数据的方法负责人。",
      },
      {
        heading: "使用说明",
        body:
          "本简报为独立整理的学习材料，参数示例用于说明逻辑，实际方法应按实验室 SOP 与适用法规建立并验证。",
      },
    ],
    related: ["lc-ms", "trace-quantitation", "environment"],
  },
  {
    slug: "white-paper-data",
    kind: "resource",
    code: "RES-02",
    title: "白皮书：色谱质谱数据完整性的落地要点",
    shortTitle: "数据完整性白皮书",
    tagline: "白皮书 · 10 页",
    summary:
      "围绕审计追踪、权限分级、原始数据留存与备份恢复，给出可操作的检查清单，帮助实验室把原则落到日常操作。",
    tags: ["白皮书", "数据完整性", "合规"],
    format: "白皮书",
    readingTime: "18 分钟",
    updated: "2026-11",
    sections: [
      {
        heading: "核心观点",
        body:
          "数据完整性不是软件功能清单，而是流程、权限与文化的组合。系统能记录操作，但需要制度规定谁在什么条件下可以修改数据。",
      },
      {
        heading: "检查清单",
        bullets: [
          "关键操作是否全部留痕，包括手动积分与结果覆盖。",
          "权限是否按职责分离，管理员账号是否受控。",
          "方法与模板是否有版本号与变更记录。",
          "备份是否定期验证可恢复，而不仅是备份成功。",
          "异常数据是否保留原始记录与处理理由。",
        ],
      },
      {
        heading: "边界声明",
        body:
          "本文不构成合规认证或法律意见。实验室应依据适用法规与质量体系要求执行。",
      },
    ],
    related: ["informatics", "pharma", "method-transfer-checklist"],
  },
  {
    slug: "selection-guide",
    kind: "resource",
    code: "RES-03",
    title: "选型指南：色谱柱、检测器与系统配置",
    shortTitle: "色谱柱与系统选型",
    tagline: "选型指南 · 8 页",
    summary:
      "按目标物性质、基质与通量需求选择固定相、柱尺寸与检测器，附常见组合的适用与不适用场景。",
    tags: ["选型", "色谱柱", "检测器"],
    format: "选型指南",
    readingTime: "15 分钟",
    updated: "2026-10",
    sections: [
      {
        heading: "选型顺序",
        body:
          "先确定目标物极性与所需定量限，再选择分离模式与检测器，最后确定柱尺寸与系统压力等级。顺序颠倒容易得到“能出峰但不好用”的方法。",
      },
      {
        heading: "常见组合",
        bullets: [
          "反相 C18 + DAD：通用小分子筛查与含量测定。",
          "反相 C18 + 三重四极杆：痕量定量与多残留。",
          "HILIC + 质谱：强极性代谢物与糖类。",
          "SEC + 示差折光：聚合物与蛋白聚集体。",
          "GC 毛细管柱 + MSD：挥发性与半挥发性物。",
        ],
      },
      {
        heading: "注意事项",
        body:
          "柱尺寸变化会同时改变柱效、压力与灵敏度，方法转移需整体评估。检测器选择还应考虑流动相兼容性与维护成本。",
      },
    ],
    related: ["columns", "lc", "troubleshooting"],
  },
  {
    slug: "glossary",
    kind: "resource",
    code: "RES-04",
    title: "术语与缩写对照表",
    shortTitle: "术语与缩写",
    tagline: "参考资料 · 持续更新",
    summary:
      "统一全站专业术语的中文名称、英文全称与缩写，覆盖色谱、质谱、样品前处理与数据合规四类，便于跨团队沟通。",
    tags: ["术语", "缩略语", "写作规范"],
    format: "对照表",
    readingTime: "查阅型",
    updated: "2026-11",
    sections: [
      {
        heading: "使用约定",
        body:
          "正文首次出现时使用“中文名称（缩写）”，后续使用缩写；英文全称仅在对照表与首次定义处出现。品牌与型号保持原文。",
      },
      {
        heading: "常见易混点",
        bullets: [
          "LC-MS/MS 指液相色谱-串联质谱，不等于高分辨质谱。",
          "LOQ 是定量限，LOD 是检出限，两者判定依据不同。",
          "SST 是系统适用性试验，属于方法的一部分。",
          "MRM 与 SIM 都是监测模式，前者用于串联质谱。",
        ],
      },
      {
        heading: "查阅方式",
        body: "下方对照表可按缩写或中文名称检索；如需补充术语，可在资料中心反馈。",
      },
    ],
    related: ["informatics", "lc", "lc-ms"],
  },
  {
    slug: "maintenance-guide",
    kind: "resource",
    code: "RES-05",
    title: "维护指南：输液、进样与检测系统的保养节奏",
    shortTitle: "仪器维护指南",
    tagline: "维护手册 · 9 页",
    summary:
      "按日、周、月与季度整理液相系统与质谱接口的保养项目，说明易损件更换信号与记录方式。",
    tags: ["维护", "PM", "易损件"],
    format: "维护手册",
    readingTime: "16 分钟",
    updated: "2026-10",
    sections: [
      {
        heading: "保养节奏",
        bullets: [
          "每日：检查柱压、基线、进样针与废液。",
          "每周：冲洗流路，检查密封与接头渗漏。",
          "每月：更换或清洗在线滤器，校验流速。",
          "每季度：评估灯能量、泵密封与进样阀状态。",
        ],
      },
      {
        heading: "更换信号",
        body:
          "柱压波动、峰面积重复性下降、基线噪声升高与保留时间漂移，往往是易损件老化的早期信号。先用趋势数据判断，再决定是否更换。",
      },
      {
        heading: "记录与备件",
        body:
          "每次维护记录部件批次、运行时长与更换原因，并核对库存下限。图形化定位器可用于确认部件位置与零件号。",
      },
    ],
    related: ["service-parts", "parts-handbook", "troubleshooting"],
  },
  {
    slug: "method-transfer-checklist",
    kind: "resource",
    code: "RES-06",
    title: "方法转移核对清单",
    shortTitle: "方法转移清单",
    tagline: "模板 · 2 页",
    summary:
      "把方法转移拆成文件、仪器、色谱柱、样品与数据五个维度，逐项核对，减少因系统差异导致的重做。",
    tags: ["方法转移", "模板", "SOP"],
    format: "核对清单",
    readingTime: "10 分钟",
    updated: "2026-11",
    sections: [
      {
        heading: "文件维度",
        bullets: [
          "方法全文、版本号与变更记录齐全。",
          "系统适用性标准与判定规则明确。",
          "对照品与样品信息可追溯。",
        ],
      },
      {
        heading: "仪器与耗材",
        bullets: [
          "梯度延迟体积与柱外体积已核对。",
          "色谱柱批次、尺寸与填料一致或已评估差异。",
          "检测器波长、采样率与参比设置一致。",
        ],
      },
      {
        heading: "数据维度",
        body:
          "两实验室用同一批样品与相同积分参数处理数据，比较系统适用性、含量与杂质结果；差异超出预设标准时启动调查。",
      },
    ],
    related: ["method-development", "case-pharma", "informatics"],
  },
  {
    slug: "troubleshooting",
    kind: "resource",
    code: "RES-07",
    title: "故障排查手册：峰形、保留时间与灵敏度异常",
    shortTitle: "故障排查手册",
    tagline: "排查手册 · 7 页",
    summary:
      "按现象组织排查顺序：峰形异常、保留时间漂移、灵敏度下降与基线噪声，给出从易到难的检查路径。",
    tags: ["故障排查", "峰形", "基线"],
    format: "排查手册",
    readingTime: "14 分钟",
    updated: "2026-10",
    sections: [
      {
        heading: "峰形异常",
        bullets: [
          "前延：样品溶剂过强、进样体积过大或柱头污染。",
          "拖尾：硅醇基相互作用、柱老化或流动相 pH 不当。",
          "分裂：柱头空隙、保护柱失效或接头死体积。",
        ],
      },
      {
        heading: "保留时间漂移",
        bullets: [
          "检查柱温稳定性与流动相配制体积。",
          "确认梯度比例阀与脱气状态。",
          "评估色谱柱批次与使用次数。",
        ],
      },
      {
        heading: "灵敏度与基线",
        body:
          "灵敏度下降先看灯能量与离子源清洁度，再查样品与内标。基线噪声升高常见于流动相污染、检测器气泡与电子干扰。",
        note: "排查前先保存当前谱图与系统日志，便于回溯。",
      },
    ],
    related: ["lc", "maintenance-guide", "columns", "service-parts"],
  },
  {
    slug: "parts-handbook",
    kind: "resource",
    code: "RES-08",
    title: "备件与耗材管理手册",
    shortTitle: "备件管理手册",
    tagline: "管理手册 · 6 页",
    summary:
      "区分备件与耗材，建立关键件清单、库存下限与供应商评估规则，把维护从被动响应变成可计划的工作。",
    tags: ["备件", "库存", "运维"],
    format: "管理手册",
    readingTime: "11 分钟",
    updated: "2026-11",
    sections: [
      {
        heading: "分类原则",
        body:
          "备件按故障更换，耗材按性能衰减更换。密封、灯、针、滤芯属于高频消耗；泵头、阀、电路板属于关键备件。分类决定库存策略。",
      },
      {
        heading: "库存规则",
        bullets: [
          "按历史消耗与采购提前期设定下限。",
          "关键单点故障件保持最小安全库存。",
          "定期盘点并清理过期或型号淘汰件。",
        ],
      },
      {
        heading: "与定位器配合",
        body:
          "用图形化定位器确认部件位置与零件号，再与库存编码对应。跨品牌场景下，统一数据模型可减少误订与重复编码。",
      },
    ],
    related: ["service-parts", "maintenance-guide", "columns"],
  },
];

export const glossary: GlossaryTerm[] = [
  { term: "液相色谱", abbr: "LC", en: "Liquid Chromatography", definition: "以液体为流动相，在色谱柱内分离混合物的分析技术。" },
  { term: "超高效液相色谱", abbr: "UHPLC", en: "Ultra-High Performance Liquid Chromatography", definition: "使用小粒径填料与高压系统，获得更高柱效与更快分离的液相色谱。" },
  { term: "气相色谱", abbr: "GC", en: "Gas Chromatography", definition: "以气体为流动相，分离挥发性与半挥发性化合物的技术。" },
  { term: "液相色谱-串联质谱", abbr: "LC-MS/MS", en: "Liquid Chromatography–Tandem Mass Spectrometry", definition: "液相分离后经离子源进入串联质谱，通过多级碎裂实现高选择性定量。" },
  { term: "气相色谱-质谱", abbr: "GC-MS", en: "Gas Chromatography–Mass Spectrometry", definition: "气相分离后进入质谱检测，常用于挥发性有机物与残留溶剂分析。" },
  { term: "二极管阵列检测器", abbr: "DAD", en: "Diode Array Detector", definition: "同时采集多波长紫外-可见吸收光谱的液相检测器，可用于峰纯度评估。" },
  { term: "电喷雾电离", abbr: "ESI", en: "Electrospray Ionization", definition: "将溶液雾化并带电，使分子转为气相离子的软电离方式，适合极性化合物。" },
  { term: "大气压化学电离", abbr: "APCI", en: "Atmospheric Pressure Chemical Ionization", definition: "适合低极性、易挥发化合物的常压电离方式。" },
  { term: "多反应监测", abbr: "MRM", en: "Multiple Reaction Monitoring", definition: "串联质谱中选择母离子并监测特定子离子的采集模式，用于痕量定量。" },
  { term: "选择离子监测", abbr: "SIM", en: "Selected Ion Monitoring", definition: "单级质谱中仅监测特定质荷比离子的采集模式。" },
  { term: "定量限", abbr: "LOQ", en: "Limit of Quantitation", definition: "在满足精密度与准确度要求的前提下可定量的最低浓度。" },
  { term: "检出限", abbr: "LOD", en: "Limit of Detection", definition: "能以规定置信度检出但通常不能准确定量的最低浓度。" },
  { term: "系统适用性试验", abbr: "SST", en: "System Suitability Test", definition: "在分析前确认系统状态满足方法要求的试验，含分离度、重复性等指标。" },
  { term: "相对标准偏差", abbr: "RSD", en: "Relative Standard Deviation", definition: "标准差与平均值之比，用于表示方法精密度。" },
  { term: "固相萃取", abbr: "SPE", en: "Solid-Phase Extraction", definition: "利用固体吸附剂富集与净化目标物的样品前处理技术。" },
  { term: "亲水作用色谱", abbr: "HILIC", en: "Hydrophilic Interaction Chromatography", definition: "以极性固定相与高有机相流动相分离强极性化合物的模式。" },
  { term: "体积排阻色谱", abbr: "SEC", en: "Size Exclusion Chromatography", definition: "按分子流体力学体积分离的色谱模式，用于蛋白聚集体与聚合物。" },
  { term: "离子交换色谱", abbr: "IEX", en: "Ion Exchange Chromatography", definition: "按电荷差异分离的色谱模式，常用于电荷变异体分析。" },
  { term: "飞行时间质谱", abbr: "TOF", en: "Time-of-Flight Mass Spectrometry", definition: "按离子飞行时间测定质荷比的高分辨质谱技术。" },
  { term: "四极杆", abbr: "Q", en: "Quadrupole", definition: "利用射频电场筛选特定质荷比离子的质量分析器。" },
  { term: "数据完整性", abbr: "DI", en: "Data Integrity", definition: "数据在其生命周期内保持完整、一致、准确与可追溯的状态。" },
  { term: "审计追踪", abbr: "AT", en: "Audit Trail", definition: "记录数据创建、修改、删除及操作者与时间的系统日志。" },
  { term: "治疗药物监测", abbr: "TDM", en: "Therapeutic Drug Monitoring", definition: "测定血药浓度以指导个体化给药方案的临床实践。" },
  { term: "全氟和多氟烷基物质", abbr: "PFAS", en: "Per- and Polyfluoroalkyl Substances", definition: "一类持久性有机氟化合物，环境分析需专门控制背景污染。" },
];

export const productLines: ProductLine[] = [
  {
    id: "lc-systems",
    code: "PL-01",
    name: "液相色谱系统",
    summary: "从常规分析型 HPLC 到超高效 UHPLC，覆盖二元/四元梯度、方法筛选与高通量场景。",
    technology: "lc",
    items: [
      { name: "分析型 HPLC", note: "常规含量测定与有关物质，稳定耐用" },
      { name: "超高效 UHPLC", note: "小粒径柱、高压输液，适合快速方法" },
      { name: "纳升/毛细管 LC", note: "微量样品与蛋白质组学" },
      { name: "在线 SPE-LC", note: "水样与生物样本的自动富集" },
    ],
  },
  {
    id: "ms-systems",
    code: "PL-02",
    name: "质谱系统",
    summary: "三重四极杆用于痕量定量，高分辨质谱用于筛查与结构确证，可覆盖 LC 与 GC 接口。",
    technology: "lc-ms",
    items: [
      { name: "三重四极杆 LC-MS/MS", note: "MRM 定量，适合多残留与TDM" },
      { name: "四极杆-飞行时间 QTOF", note: "精确质量筛查与代谢物鉴定" },
      { name: "静电场轨道阱高分辨", note: "高分辨、高灵敏度全谱采集" },
      { name: "GC-MS / GC-MS/MS", note: "挥发性与半挥发性物分析" },
    ],
  },
  {
    id: "detectors",
    code: "PL-03",
    name: "检测器与光学模块",
    summary: "紫外-可见、二极管阵列、荧光、示差折光与电导检测，按目标物与流动相选择。",
    technology: "lc",
    items: [
      { name: "二极管阵列检测器 DAD", note: "光谱扫描与峰纯度评估" },
      { name: "可变波长紫外检测器", note: "常规定量，维护成本低" },
      { name: "荧光检测器", note: "高灵敏，适合衍生化目标物" },
      { name: "示差折光检测器", note: "聚合物与糖类通用检测" },
    ],
  },
  {
    id: "pumps-samplers",
    code: "PL-04",
    name: "泵、进样器与柱温模块",
    summary: "输液单元、自动进样器与柱温箱决定保留时间稳定性与进样重复性。",
    technology: "lc",
    items: [
      { name: "二元高压梯度泵", note: "快速方法，延迟体积小" },
      { name: "四元低压梯度泵", note: "多溶剂筛选，成本友好" },
      { name: "自动进样器", note: "大容量样品盘与针洗程序" },
      { name: "柱温箱", note: "强制风冷/加热，稳定保留时间" },
    ],
  },
  {
    id: "columns-consumables",
    code: "PL-05",
    name: "色谱柱与消耗品",
    summary: "反相、HILIC、离子交换与 SEC 柱，配套保护柱、滤膜、进样瓶与密封件。",
    technology: "columns",
    items: [
      { name: "C18 / C8 反相柱", note: "通用小分子分离" },
      { name: "HILIC 与混合模式柱", note: "强极性、离子型化合物" },
      { name: "SEC / GPC 柱", note: "蛋白聚集体与聚合物分子量" },
      { name: "保护柱与在线滤器", note: "延长主柱寿命" },
    ],
  },
  {
    id: "data-service",
    code: "PL-06",
    name: "数据系统与服务",
    summary: "色谱数据系统、定量软件、审计追踪与合规支持，配合维护与备件保障。",
    technology: "informatics",
    items: [
      { name: "色谱数据系统 CDS", note: "采集、积分、报告与审计追踪" },
      { name: "质谱数据处理软件", note: "定量、筛查与谱库匹配" },
      { name: "预防性维护计划", note: "按周期保养，降低非计划停机" },
      { name: "图形化备件定位", note: "跨品牌部件可视化定位" },
    ],
  },
];

export const brandMatrix = [
  {
    brand: "Waters",
    region: "美国",
    status: "已接入",
    models: "Alliance、ACQUITY UPLC H-Class、2998 PDA、Xevo TQD",
    coverage: "系统 / 泵 / 检测器 / 质谱",
    live: true,
  },
  {
    brand: "Agilent",
    region: "美国",
    status: "已接入",
    models: "1260 Infinity II 系列",
    coverage: "液相平台示意",
    live: true,
  },
  {
    brand: "Shimadzu",
    region: "日本",
    status: "规划中",
    models: "待补充型号与结构视图",
    coverage: "预留数据包接口",
    live: false,
  },
  {
    brand: "Thermo Fisher",
    region: "美国",
    status: "规划中",
    models: "待补充型号与结构视图",
    coverage: "预留数据包接口",
    live: false,
  },
];

export const allEntries: Entry[] = [
  ...technologies,
  ...applications,
  ...solutions,
  ...cases,
  ...resources,
];

export function entriesOf(kind: EntryKind): Entry[] {
  return allEntries.filter((entry) => entry.kind === kind);
}

export function getEntry(kind: EntryKind, slug: string): Entry | undefined {
  return allEntries.find((entry) => entry.kind === kind && entry.slug === slug);
}

export function getEntryBySlug(slug: string): Entry | undefined {
  return allEntries.find((entry) => entry.slug === slug);
}

export function searchPortal(query: string): Entry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return allEntries.filter((entry) => {
    const haystack = [
      entry.title,
      entry.shortTitle ?? "",
      entry.tagline,
      entry.summary,
      entry.tags.join(" "),
      entry.sections.map((section) => `${section.heading} ${section.body ?? ""} ${(section.bullets ?? []).join(" ")}`).join(" "),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function relatedEntries(entry: Entry): Entry[] {
  return (entry.related ?? [])
    .map((slug) => getEntryBySlug(slug))
    .filter((item): item is Entry => Boolean(item));
}

export const DISCLAIMER =
  "本站为独立整理的色谱质谱学习与演示平台，内容用于技术理解与方法设计参考，不构成厂商官方资料、法规结论或临床诊断建议。";
