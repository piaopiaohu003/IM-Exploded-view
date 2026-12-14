import { Link } from "react-router-dom";
import { ArrowRightIcon } from "../components/Icons";
import { families, products } from "../data/catalog";
import { usePageTitle } from "../hooks/usePageTitle";
import { registry } from "../universal/schema";
import { DISCLAIMER, productLines } from "./content";
import "./portal.css";

const STATUS_TEXT = { live: "已接入", preview: "模块预览", planned: "规划中" } as const;

export function ProductsPage() {
  usePageTitle("产品中心");

  return (
    <div className="portal-page portal-page-body">
      <section className="hub-hero">
        <div className="portal-container">
          <div className="hub-hero-grid">
            <div>
              <span className="portal-kicker">Products</span>
              <h1>按系统、模块与耗材组织的产品视图</h1>
              <p>
                不按厂商堆叠型号，而按实验任务理解产品：液相系统、质谱系统、检测器、泵与进样、色谱柱耗材与数据服务。
                每一类给出适用场景与关键选择点，便于跨品牌比较。
              </p>
            </div>
            <aside className="hub-hero-aside">
              <div>
                <strong>{productLines.length}</strong>
                产品线
              </div>
              <div>{families.length} 类系统档案 · {products.length} 个机型</div>
              <div>{registry.stats.brands} 个品牌数据模型</div>
            </aside>
          </div>
        </div>
      </section>

      <div className="portal-container">
        <div className="product-lines">
          {productLines.map((line) => (
            <article className="product-line" key={line.id}>
              <div className="product-line-head">
                <div>
                  <span className="product-line-code">{line.code}</span>
                  <h2>{line.name}</h2>
                  <p>{line.summary}</p>
                </div>
              </div>
              <ul className="product-line-items">
                {line.items.map((item) => (
                  <li key={item.name}>
                    <strong>{item.name}</strong>
                    <span>{item.note}</span>
                  </li>
                ))}
              </ul>
              <div className="product-line-foot">
                <Link className="portal-text-link" to={`/technologies/${line.technology}`}>
                  查看技术说明 <ArrowRightIcon />
                </Link>
                <span>{line.code}</span>
              </div>
            </article>
          ))}
        </div>

        <section className="brand-section" aria-labelledby="brand-heading">
          <div className="portal-section-head">
            <div>
              <span className="portal-kicker">Brand coverage</span>
              <h2 id="brand-heading">跨品牌数据接入状态</h2>
              <p>
                通用定位器使用统一数据模型描述品牌、型号、模块、视图与零件。已接入品牌可查看零件级数据，
                预览品牌先提供官方模块级结构。
              </p>
            </div>
            <span className="portal-section-note">
              {registry.stats.liveBrands} 已接入 · {registry.stats.previewBrands} 预览 · {registry.stats.plannedBrands} 规划
            </span>
          </div>

          <p className="table-scroll-hint">左右滑动表格可查看完整列</p>

          <table className="brand-table">
            <thead>
              <tr>
                <th scope="col">品牌</th>
                <th scope="col">状态</th>
                <th scope="col">代表型号</th>
                <th scope="col">覆盖范围</th>
                <th scope="col">入口</th>
              </tr>
            </thead>
            <tbody>
              {registry.brands.map((brand) => {
                const models = registry.modelsByBrand.get(brand.id) ?? [];
                return (
                  <tr key={brand.id}>
                    <td className="brand-name-cell">
                      {brand.name}
                      <small>{brand.country}</small>
                    </td>
                    <td>
                      <span className={`brand-status ${brand.status === "live" || brand.status === "preview" ? "live" : "planned"}`}>
                        {STATUS_TEXT[brand.status]}
                      </span>
                    </td>
                    <td>{models.length > 0 ? models.map((model) => model.shortName).join("、") : "待补充型号与结构视图"}</td>
                    <td>{brand.note}</td>
                    <td>
                      <Link to={models.length > 0 ? "/atlas" : "/atlas/architecture"}>
                        {models.length > 0 ? "打开定位器" : "查看扩展机制"}
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="about-grid">
            <div className="about-card">
              <h2>图形化零件定位</h2>
              <p>
                品牌筛选后型号自动联动，在结构图上点击编号热点查看部件、关键件与维护要点；支持跨品牌零件检索。
              </p>
              <Link className="portal-text-link" to="/atlas">
                打开通用定位器 <ArrowRightIcon />
              </Link>
            </div>
            <div className="about-card">
              <h2>Waters 重建档案</h2>
              <p>
                保留原有的 Graphical Parts Locator 重建内容：4 类系统、8 个系列、10 个机型与 133 个零件，可按原始层级浏览。
              </p>
              <Link className="portal-text-link" to="/catalog">
                进入重建档案 <ArrowRightIcon />
              </Link>
            </div>
            <div className="about-card">
              <h2>数据模型与扩展</h2>
              <p>
                品牌数据包与组件解耦，新增厂商只需注册数据包。查看字段定义、校验规则、官方资料来源与口径差异。
              </p>
              <Link className="portal-text-link" to="/atlas/architecture">
                查看数据模型 <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </section>
      </div>

      <div className="disclaimer-bar">
        <div className="portal-container disclaimer-inner">
          <strong>内容说明</strong>
          <p>{DISCLAIMER} 型号与商标归各自权利人所有。</p>
        </div>
      </div>
    </div>
  );
}
