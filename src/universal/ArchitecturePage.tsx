import { Link } from "react-router-dom";
import { registry } from "./data";
import { AtlasLogo } from "./components/AtlasLogo";

const ADD_BRAND_SAMPLE = `// src/universal/data/shimadzu.ts
export const shimadzuPack: BrandPack = {
  brand: {
    id: "shimadzu",
    name: "Shimadzu",
    status: "live",
    theme: { accent: "#1f5fa9", accentDark: "#123e70" },
    series: [{ id: "shimadzu:nexera", name: "Nexera" }],
  },
  models: [{
    id: "shimadzu:nexera-xr",
    brandId: "shimadzu",
    seriesId: "shimadzu:nexera",
    kind: "LC",
    modules: [{ id: "pump", name: "输液泵", role: "溶剂输送", viewId: "pump" }],
    views: [{
      id: "pump",
      label: "泵内部",
      kind: "interior",
      blocks: [{ id: "head", moduleId: "pump", x: 320, y: 220, w: 180, h: 120 }],
      hotspots: [{ id: "hs-head", moduleId: "pump", x: 360, y: 260 }],
    }],
    parts: [{
      id: "shimadzu:nexera-xr:pump-head",
      sku: "228-XXXXX",
      name: "泵头组件",
      category: "泵头与柱塞",
      moduleIds: ["pump"],
      fits: ["shimadzu:nexera-xr"],
      provenance: { source: "demo", confidence: "placeholder", note: "接入时替换" },
    }],
  }],
};

// src/universal/data/index.ts
export const registry = buildRegistry([
  watersPack, agilentPack, shimadzuPack, thermofisherPack,
]);`;

export function ArchitecturePage() {
  const { stats, issues } = registry;
  const liveBrands = registry.brands.filter((brand) => brand.status !== "planned");

  return (
    <div className="atlas at-docs">
      <header className="at-header at-header-docs">
        <div className="at-header-top">
          <Link to="/atlas" className="at-logo">
            <AtlasLogo />
            <span className="at-logo-copy">
              <strong>PARTS ATLAS</strong>
              <small>通用图形化零件定位</small>
            </span>
          </Link>
          <nav className="at-docs-nav" aria-label="文档导航">
            <Link to="/atlas">← 返回定位器</Link>
            <Link to="/">Waters 重建站点</Link>
          </nav>
        </div>
      </header>

      <main className="at-docs-main">
        <section className="at-docs-hero">
          <span className="at-eyebrow">ARCHITECTURE · CONFIG-DRIVEN</span>
          <h1>
            一套数据模型，
            <br />
            四个品牌，后续只加数据包
          </h1>
          <p>
            定位器把“品牌、机型、模块、零件、视图、热点”拆成可配置的数据契约。组件只消费契约，
            不为任何厂商写条件分支；新增品牌时补充一个 <code>BrandPack</code> 并注册即可。
          </p>
          <div className="at-stats">
            <div>
              <strong>{stats.brands}</strong>
              <span>已登记品牌</span>
            </div>
            <div>
              <strong>{stats.models}</strong>
              <span>机型</span>
            </div>
            <div>
              <strong>{stats.parts}</strong>
              <span>零件</span>
            </div>
            <div>
              <strong>{stats.hotspots}</strong>
              <span>可定位热点</span>
            </div>
            <div className={stats.errors > 0 ? "is-alert" : "is-ok"}>
              <strong>{stats.errors}</strong>
              <span>校验错误</span>
            </div>
            <div>
              <strong>{stats.warnings}</strong>
              <span>校验警告</span>
            </div>
          </div>
        </section>

        <section className="at-docs-section" id="modules">
          <div className="at-section-head">
            <span className="at-eyebrow">01</span>
            <h2>核心模块</h2>
            <p>数据、校验、渲染、交互四层解耦，品牌差异只存在于数据包。</p>
          </div>
          <div className="at-table-wrap">
            <table className="at-table">
              <thead>
                <tr>
                  <th>模块</th>
                  <th>职责</th>
                  <th>位置</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>类型契约</td>
                  <td>Brand / Series / Model / Module / Part / View / Block / Hotspot / Provenance</td>
                  <td><code>src/universal/types.ts</code></td>
                </tr>
                <tr>
                  <td>注册表与校验</td>
                  <td>构建索引、跨品牌搜索、热点与模块引用校验、统计</td>
                  <td><code>src/universal/schema.ts</code></td>
                </tr>
                <tr>
                  <td>品牌数据包</td>
                  <td>机型结构、视图几何、热点坐标、零件与来源标记</td>
                  <td><code>src/universal/data/*.ts</code></td>
                </tr>
                <tr>
                  <td>图形渲染器</td>
                  <td>按 Block 形状 / 色调渲染 SVG，叠加编号热点与流路线</td>
                  <td><code>components/SchematicCanvas.tsx</code></td>
                </tr>
                <tr>
                  <td>定位工作区</td>
                  <td>品牌 / 机型 / 视图切换、零件列表、搜索结果、选中与自动切视图</td>
                  <td><code>LocatorPage.tsx</code></td>
                </tr>
                <tr>
                  <td>零件与模块详情</td>
                  <td>规格、适配机型、来源标记、所属模块、跨机型跳转</td>
                  <td><code>LocatorPage.tsx</code></td>
                </tr>
                <tr>
                  <td>架构说明</td>
                  <td>字段、扩展步骤、约束与运行时校验结果</td>
                  <td><code>ArchitecturePage.tsx</code></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="at-docs-callout">
            关键约束：<strong>组件层不出现品牌名判断</strong>。当前 Waters / Agilent / Shimadzu /
            Thermo Fisher 的差异全部由 <code>BrandPack</code> 表达。
          </p>
        </section>

        <section className="at-docs-section" id="hierarchy">
          <div className="at-section-head">
            <span className="at-eyebrow">02</span>
            <h2>数据层级</h2>
            <p>产品层级负责“是什么”，视图层级负责“画在哪里、点哪里”。</p>
          </div>
          <div className="at-hierarchy">
            {["Brand 品牌", "Series 系列", "Model 机型", "Module 模块", "Part 零件"].map((label, index) => (
              <div key={label} className="at-hierarchy-node">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{label}</strong>
              </div>
            ))}
          </div>
          <div className="at-hierarchy at-hierarchy-secondary">
            {["View 视图", "Block 图块", "Hotspot 热点"].map((label, index) => (
              <div key={label} className="at-hierarchy-node">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{label}</strong>
              </div>
            ))}
            <p>
              热点通过 <code>moduleId</code> 回指模块，因此同一套图形可以服务多个零件分类，
              零件也不必重复保存坐标。
            </p>
          </div>
        </section>

        <section className="at-docs-section" id="fields">
          <div className="at-section-head">
            <span className="at-eyebrow">03</span>
            <h2>关键字段</h2>
            <p>下列字段是数据包必须理解的最小集合；其余为可选扩展。</p>
          </div>

          <h3>品牌与机型</h3>
          <div className="at-table-wrap">
            <table className="at-table">
              <thead>
                <tr><th>对象 / 字段</th><th>类型</th><th>说明</th></tr>
              </thead>
              <tbody>
                <tr><td>Brand.id / name / status</td><td>string / enum</td><td>命名空间前缀；live / preview / planned 控制空状态。</td></tr>
                <tr><td>Brand.theme</td><td>{`{ accent, accentDark }`}</td><td>图形高亮与品牌标识使用的两个颜色，不做品牌 CSS 分支。</td></tr>
                <tr><td>Brand.series</td><td>Series[]</td><td>系列分组；机型通过 seriesId 关联。</td></tr>
                <tr><td>Model.id / brandId / seriesId</td><td>string</td><td>全局唯一机型键与归属关系。</td></tr>
                <tr><td>Model.kind</td><td>LC / LC-MS / MS / GC / GC-MS</td><td>用于展示与检索，不驱动布局。</td></tr>
                <tr><td>Model.modules / parts / views</td><td>数组</td><td>一个机型内的完整可定位内容。</td></tr>
                <tr><td>Model.provenance</td><td>Provenance</td><td>机型级数据来源，零件可覆盖。</td></tr>
              </tbody>
            </table>
          </div>

          <h3>模块与零件</h3>
          <div className="at-table-wrap">
            <table className="at-table">
              <thead>
                <tr><th>对象 / 字段</th><th>类型</th><th>说明</th></tr>
              </thead>
              <tbody>
                <tr><td>Module.id / name / role</td><td>string</td><td>模块 ID 在机型内唯一；role 用于同角色模块关联。</td></tr>
                <tr><td>Module.viewId</td><td>string?</td><td>从列表定位该模块时优先打开的视图。</td></tr>
                <tr><td>Part.id</td><td>string</td><td>建议 <code>modelId:localKey</code>，保证跨品牌唯一。</td></tr>
                <tr><td>Part.moduleIds</td><td>string[]</td><td>多对多：一个零件可以出现在多个模块，不重复建记录。</td></tr>
                <tr><td>Part.fits</td><td>modelId[]</td><td>适配机型；详情页据此生成跨机型入口。</td></tr>
                <tr><td>Part.availability / price</td><td>enum / number?</td><td>现货、交期、询价；价格只作为演示参考。</td></tr>
                <tr><td>Part.glyph</td><td>枚举</td><td>通用零件图标类型，避免为每个 SKU 配图。</td></tr>
                <tr><td>Part.provenance</td><td>Provenance</td><td>source + confidence + note；非 verified 必须写说明。</td></tr>
              </tbody>
            </table>
          </div>

          <h3>视图、图块与热点</h3>
          <div className="at-table-wrap">
            <table className="at-table">
              <thead>
                <tr><th>对象 / 字段</th><th>类型</th><th>说明</th></tr>
              </thead>
              <tbody>
                <tr><td>View.id / label / kind</td><td>string / enum</td><td>整机、内部、背板、流路四类视图。</td></tr>
                <tr><td>Block.x / y / w / h</td><td>number</td><td>960 × 600 画布坐标；越界会触发校验警告。</td></tr>
                <tr><td>Block.shape / tone</td><td>枚举</td><td>block、cylinder、chamber、board、rod、lamp；metal、dark、glass、accent、amber、ghost。</td></tr>
                <tr><td>Block.moduleId</td><td>string?</td><td>可选；装饰性底盘不关联模块。</td></tr>
                <tr><td>Hotspot.x / y / moduleId</td><td>number / string</td><td>编号点击后选中模块；坐标应落在图块内。</td></tr>
                <tr><td>View.flow</td><td>{`{ from, to }[]`}</td><td>图块之间的流路连线，仅影响表现。</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="at-docs-section" id="extend">
          <div className="at-section-head">
            <span className="at-eyebrow">04</span>
            <h2>扩展机制</h2>
            <p>新增品牌或型号 = 新增数据包 + 注册，不改组件。</p>
          </div>
          <ol className="at-steps at-steps-docs">
            <li><span>01</span>新建 <code>data/&lt;brand&gt;.ts</code>，用 <code>BrandPack</code> 描述品牌与机型。</li>
            <li><span>02</span>为每个机型定义 <code>modules</code>、<code>parts</code> 与至少一个 <code>view</code>。</li>
            <li><span>03</span>在 960 × 600 画布上摆放 <code>blocks</code>，再放置 <code>hotspots</code> 并回指模块。</li>
            <li><span>04</span>在 <code>data/index.ts</code> 的 <code>buildRegistry</code> 中注册数据包。</li>
            <li><span>05</span>运行构建；校验器会报告重复 ID、悬空模块、越界热点与缺失来源说明。</li>
          </ol>
          <pre className="at-code-block"><code>{ADD_BRAND_SAMPLE}</code></pre>
          <p className="at-docs-callout">
            品牌切换、机型下拉、跨品牌搜索、视图标签、热点编号、详情面板和空状态都由注册表自动生成。
            Shimadzu 与 Thermo Fisher 目前就是“已注册、零机型”的占位适配器。
          </p>
        </section>

        <section className="at-docs-section" id="constraints">
          <div className="at-section-head">
            <span className="at-eyebrow">05</span>
            <h2>实现约束</h2>
            <p>这些约束决定了后续接入能否继续“只加数据”。</p>
          </div>
          <ul className="at-constraint-list">
            <li><strong>品牌无关。</strong>组件内禁止出现 <code>brand === "waters"</code> 之类的分支；差异写入 theme、数据与视图。</li>
            <li><strong>ID 稳定。</strong>ID 采用 <code>brand:model:local</code> 命名空间；显示名可改，ID 不可复用。</li>
            <li><strong>坐标归一。</strong>所有几何基于 960 × 600 视口，热点必须落在关联图块内，校验器会给出警告。</li>
            <li><strong>来源可追溯。</strong>每个机型与零件都带 provenance；非 verified 数据必须写 note，并在 UI 显示“推断 / 演示”标签。</li>
            <li><strong>不冒充官方。</strong>图形是原创示意图，不使用厂商受版权保护的图片；价格、库存与交期为演示值。</li>
            <li><strong>视图可复用。</strong>同一模块可出现在多个视图中；同一零件可关联多个模块，避免重复数据。</li>
            <li><strong>可访问性。</strong>热点支持 Tab / Enter，选中状态同时通过颜色、描边与 <code>aria-pressed</code> 表达，并尊重减少动效偏好。</li>
            <li><strong>先校验后发布。</strong><code>buildRegistry</code> 在应用启动时执行；生产接入时应把 <code>stats.errors === 0</code> 作为构建门槛。</li>
            <li><strong>按需扩展。</strong>数据包是静态模块，当前体量无需异步加载；品牌数量增大后可改为路由级懒加载。</li>
          </ul>
        </section>

        <section className="at-docs-section" id="validation">
          <div className="at-section-head">
            <span className="at-eyebrow">06</span>
            <h2>运行时校验</h2>
            <p>以下结果来自当前注册表的实时校验，而不是文档中的静态描述。</p>
          </div>
          <div className="at-validation-summary">
            <div>
              <strong>{stats.errors}</strong>
              <span>错误</span>
            </div>
            <div>
              <strong>{stats.warnings}</strong>
              <span>警告</span>
            </div>
            <div>
              <strong>{liveBrands.length}</strong>
              <span>已接入品牌</span>
            </div>
            <div>
              <strong>{stats.views}</strong>
              <span>视图</span>
            </div>
          </div>
          {issues.length === 0 ? (
            <p className="at-validation-ok">当前数据包通过全部结构校验：模块引用、热点落点、零件归属与来源说明均无异常。</p>
          ) : (
            <div className="at-table-wrap">
              <table className="at-table at-table-issues">
                <thead>
                  <tr><th>级别</th><th>数据包</th><th>说明</th></tr>
                </thead>
                <tbody>
                  {issues.slice(0, 14).map((issue, index) => (
                    <tr key={`${issue.packId}-${index}`}>
                      <td><span className={`at-issue at-issue-${issue.level}`}>{issue.level}</span></td>
                      <td><code>{issue.packId}</code></td>
                      <td>{issue.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {issues.length > 14 && <p className="at-docs-callout">另有 {issues.length - 14} 条记录未展开。</p>}
            </div>
          )}
        </section>

        <section className="at-docs-section" id="onboarding">
          <div className="at-section-head">
            <span className="at-eyebrow">07</span>
            <h2>接入检查清单</h2>
          </div>
          <ul className="at-checklist">
            <li>品牌 ID、机型 ID、系列 ID 使用小写命名空间，且全局唯一。</li>
            <li>每个模块至少关联一个零件；每个零件至少关联一个模块。</li>
            <li>每个视图至少一个热点；热点落在图块上，且对应模块存在。</li>
            <li>零件来源、适配机型、可用状态齐全；非核对数据写明 note。</li>
            <li>新增品牌后运行 <code>npm run build</code>，确认校验错误为 0。</li>
          </ul>
        </section>

        <div className="at-docs-cta">
          <div>
            <span className="at-eyebrow">TRY IT</span>
            <h2>回到图形化定位</h2>
            <p>切换品牌与机型，点击编号或搜索 SKU，验证同一套交互是否成立。</p>
          </div>
          <Link className="at-button at-button-primary" to="/atlas">进入定位器</Link>
        </div>
      </main>

      <footer className="at-footer">
        <span>通用图形化零件定位 · 演示数据，不构成订购依据。厂商名称与商标归各自所有者。</span>
        <div>
          <Link to="/atlas">图形化定位</Link>
          <Link to="/">Waters 重建站点</Link>
        </div>
      </footer>
    </div>
  );
}
