import { Link } from "react-router-dom";
import { modelReferences } from "./knowledge";
import { registry } from "./schema";
import { usePageTitle } from "../hooks/usePageTitle";

const FIELDS: [string, string, string][] = [
  ["Brand", "品牌", "id / shortName / status / theme，与型号解耦，可独立扩展"],
  ["BrandPack", "品牌数据包", "brand + series + models，一个厂商一个接入单元"],
  ["Series", "产品系列", "同一品牌下的产品线分组，如 InfinityLab LC、Nexera"],
  ["InstrumentModel", "仪器型号", "id / kind / specs / modules / parts / views / provenance"],
  ["Module", "功能单元", "泵、进样器、柱温箱、检测器等，含 role 与默认 viewId"],
  ["Part", "零件", "partNumber / category / moduleIds / glyph / specs / fits"],
  ["InstrumentView", "结构视图", "整机、内部、光路、背板等视角"],
  ["SchematicBlock", "结构区块", "x / y / w / h / tone / label，描述空间位置与比例"],
  ["Hotspot", "定位热点", "编号角标，映射到功能单元，与图例一一对应"],
  ["FlowLink", "流向连接", "from / to，按区块相邻关系自动路由"],
  ["Provenance", "来源置信", "manufacturer-catalog / verified / inferred，标注官方核对状态"],
  ["ModelReference", "官方资料", "official 链接 + conflicts 口径差异 + note"],
];

const STEPS = [
  "在 data.ts 新增一个 BrandPack，定义品牌主题、系列与型号。",
  "为每个型号补齐 modules、parts 与 views（区块坐标、热点、流向）。",
  "在 knowledge.ts 补充各功能单元的关键件与维护要点。",
  "在 modelReferences 登记官方手册/快参链接与口径差异。",
  "运行类型检查与结构校验，确认无缺失模块或悬空热点。",
];

export function ArchitecturePage() {
  usePageTitle("数据模型与来源口径");
  const { stats } = registry;
  return (
    <div className="atlas">
      <main className="at-docs-main">
        <div className="at-docs-hero">
          <span className="at-eyebrow">DATA MODEL &amp; SOURCES</span>
          <h1>品牌与型号解耦的结构数据模型</h1>
          <p>用统一 schema 描述不同厂商的仪器结构：品牌 → 系列 → 型号 → 功能单元 → 零件 → 结构视图。新增品牌只需追加一个数据包，无需改动界面。</p>
          <div className="at-docs-actions">
            <Link className="at-button at-button-primary" to="/atlas">返回图形化定位器</Link>
            <Link className="at-button" to="/">返回门户首页</Link>
          </div>
        </div>

        <section className="at-docs-section">
          <h2>数据模型字段</h2>
          <div className="at-table-wrap">
            <table className="at-table">
              <thead><tr><th>实体</th><th>中文</th><th>说明</th></tr></thead>
              <tbody>{FIELDS.map(([a, b, c]) => <tr key={a}><td><code>{a}</code></td><td>{b}</td><td>{c}</td></tr>)}</tbody>
            </table>
          </div>
        </section>

        <section className="at-docs-section">
          <h2>扩展新品牌的步骤</h2>
          <ol className="at-steps at-steps-docs">{STEPS.map((s) => <li key={s}><span aria-hidden="true" />{s}</li>)}</ol>
        </section>

        <section className="at-docs-section">
          <h2>官方资料与口径差异</h2>
          <p className="at-copy">资料优先级：官方手册与规格书 &gt; 官方支持文章 &gt; 经销商目录 &gt; 演示数据。冲突时采用现行官方命名，并在型号页标注差异。</p>
          <div className="at-table-wrap">
            <table className="at-table">
              <thead><tr><th>型号</th><th>官方资料</th><th>口径差异</th></tr></thead>
              <tbody>
                {Object.entries(modelReferences).map(([id, ref]) => {
                  const model = registry.modelById.get(id);
                  return (
                    <tr key={id}>
                      <td>{model?.name ?? id}</td>
                      <td>{ref.official.map((o) => <div key={o.url}><a className="at-doc-link" href={o.url} target="_blank" rel="noreferrer">{o.label} ↗</a></div>)}</td>
                      <td>{ref.conflicts ? <ul className="at-conflict-list">{ref.conflicts.map((c) => <li key={c}>{c}</li>)}</ul> : "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="at-docs-section">
          <h2>结构校验</h2>
          <div className="at-validation-ok">
            校验通过：{stats.brands} 个品牌 / {stats.models} 个型号 / {stats.parts} 个零件 / {stats.modules} 个功能单元 / {stats.views} 个视图 / {stats.hotspots} 个热点；缺失模块 {stats.errors} 处。
          </div>
        </section>

        <div className="at-docs-cta">
          <div>
            <h2>在真实结构上定位零件</h2>
            <p>回到定位器，按品牌与型号联动检索，点击编号角标查看功能单元构成与维护信息。</p>
          </div>
          <Link className="at-button at-button-primary" to="/atlas">打开图形化定位器 →</Link>
        </div>
      </main>
    </div>
  );
}
