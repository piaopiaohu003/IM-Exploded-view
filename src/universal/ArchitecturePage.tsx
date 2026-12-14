import { Link } from "react-router-dom";
import { useEffect } from "react";
import { registry } from "./schema";
import { modelReferences, SOURCE_POLICY } from "./knowledge";
import "./universal.css";

const MODEL_FIELDS = [
  ["brandId / seriesId", "品牌与系列归属，决定筛选与分组"],
  ["kind", "LC / LC-MS / MS / GC / GC-MS，用于行业与技术标签"],
  ["modules[]", "功能单元：id、名称、角色、说明、所属视图"],
  ["parts[]", "零件：件号、类别、moduleIds、适配型号、来源"],
  ["views[]", "结构视图：画布区块、热点、流路与说明"],
  ["provenance", "资料来源、置信度与口径备注"],
];

export function ArchitecturePage() {
  useEffect(() => {
    document.title = "数据模型与扩展 | 色谱质谱通用平台";
  }, []);

  return (
    <div className="atlas">
      <header className="at-header">
        <div className="at-header-top">
          <Link className="at-logo" to="/atlas" aria-label="返回图形化定位器">
            <span className="at-logo-mark">
              <svg viewBox="0 0 44 44" width="38" height="38" aria-hidden="true">
                <rect width="44" height="44" rx="3" fill="#0e1214" stroke="#3a4245" />
                <path d="M7 31h30M7 13h30" stroke="#4b5355" />
                <circle cx="14" cy="22" r="3" fill="none" stroke="#e0642a" strokeWidth="1.6" />
                <circle cx="22" cy="22" r="3" fill="none" stroke="#e0642a" strokeWidth="1.6" />
                <circle cx="30" cy="22" r="3" fill="none" stroke="#e0642a" strokeWidth="1.6" />
              </svg>
            </span>
            <span className="at-logo-copy">
              <strong>PARTS ATLAS</strong>
              <small>数据模型与扩展</small>
            </span>
          </Link>
          <div className="at-header-actions">
            <Link className="at-doc-tag" to="/atlas">
              返回定位器
            </Link>
            <Link className="at-doc-tag" to="/">
              平台首页
            </Link>
          </div>
        </div>
      </header>

      <main className="at-docs-main">
        <div className="at-docs-hero">
          <span className="at-eyebrow">DATA MODEL · EXTENSION</span>
          <h1>品牌与型号解耦的结构数据模型</h1>
          <p>
            定位器不写死任何厂商逻辑。品牌数据包描述品牌、系列、型号、功能单元、零件与结构视图；
            界面只消费统一模型，新增品牌只需注册数据包并通过校验。
          </p>
          <div className="at-stats">
            <div className="at-stat-row">
              <span className="at-stat-code">BRANDS</span>
              <strong>{registry.stats.brands}</strong>
            </div>
            <div className="at-stat-row">
              <span className="at-stat-code">MODELS</span>
              <strong>{registry.stats.models}</strong>
            </div>
            <div className="at-stat-row">
              <span className="at-stat-code">MODULES</span>
              <strong>{registry.stats.modules}</strong>
            </div>
            <div className="at-stat-row">
              <span className="at-stat-code">PARTS</span>
              <strong>{registry.stats.parts}</strong>
            </div>
            <div className="at-stat-row">
              <span className="at-stat-code">HOTSPOTS</span>
              <strong>{registry.stats.hotspots}</strong>
            </div>
            <div className="at-stat-row">
              <span className="at-stat-code">ISSUES</span>
              <strong>{registry.stats.errors}</strong>
            </div>
          </div>
        </div>

        <section className="at-docs-section">
          <div className="at-section-head">
            <h2>核心字段</h2>
            <p>统一字段让品牌筛选、型号联动、热点定位与资料标注共享同一套逻辑。</p>
          </div>
          <div className="at-table-wrap">
            <table className="at-table">
              <thead>
                <tr>
                  <th>字段</th>
                  <th>作用</th>
                </tr>
              </thead>
              <tbody>
                {MODEL_FIELDS.map(([field, purpose]) => (
                  <tr key={field}>
                    <td>
                      <code>{field}</code>
                    </td>
                    <td>{purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="at-docs-section">
          <div className="at-section-head">
            <h2>新增品牌的数据步骤</h2>
          </div>
          <ol className="at-steps">
            <li>在品牌数据包中登记品牌名称、状态、主题色与官网。</li>
            <li>按官方资料定义型号与功能单元，保持官方英文名与中文名一致。</li>
            <li>为每个视图绘制区块与编号热点，热点必须指向已存在的 moduleId。</li>
            <li>录入零件件号、类别、所属单元与适配型号；缺失件号时标注“待核实”。</li>
            <li>补充官方资料链接与口径差异，运行校验后即可被搜索与筛选索引。</li>
          </ol>
        </section>

        <section className="at-docs-section">
          <div className="at-section-head">
            <h2>资料来源与冲突处理</h2>
            <p>{SOURCE_POLICY}</p>
          </div>
          <div className="at-table-wrap">
            <table className="at-table">
              <thead>
                <tr>
                  <th>型号</th>
                  <th>官方资料</th>
                  <th>已标注差异</th>
                </tr>
              </thead>
              <tbody>
                {registry.models.map((model) => {
                  const reference = modelReferences[model.id];
                  return (
                    <tr key={model.id}>
                      <td>
                        <strong>{model.shortName}</strong>
                        <br />
                        <small>{registry.brandById.get(model.brandId)?.shortName}</small>
                      </td>
                      <td>
                        {reference?.official.length ?? 0} 条
                        {reference?.note ? <small> · {reference.note}</small> : null}
                      </td>
                      <td>{reference?.conflicts?.length ? `${reference.conflicts.length} 项` : "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="at-docs-section">
          <div className="at-section-head">
            <h2>校验结果</h2>
          </div>
          {registry.issues.length === 0 ? (
            <p className="at-validation-ok">数据包校验通过：无重复 ID、无悬空模块或热点引用。</p>
          ) : (
            <ul className="at-constraint-list">
              {registry.issues.map((issue) => (
                <li key={`${issue.packId}-${issue.message}`}>
                  <strong>{issue.packId}</strong>：{issue.message}
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="at-docs-cta">
          <div>
            <h2>返回定位器</h2>
            <p>品牌筛选、型号联动与零件检索都在同一工作区完成。</p>
          </div>
          <Link className="at-button at-button-primary" to="/atlas">
            打开图形化定位器
          </Link>
        </div>
      </main>
    </div>
  );
}
