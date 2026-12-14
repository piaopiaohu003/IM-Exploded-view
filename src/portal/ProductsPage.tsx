import { Link } from "react-router-dom";
import { productLines } from "./content";
import { registry } from "../universal/schema";
import { usePageTitle } from "../hooks/usePageTitle";

const STATUS: Record<string, { label: string; tone: string }> = {
  live: { label: "已接入", tone: "ok" },
  preview: { label: "模块预览", tone: "warn" },
  planned: { label: "规划中", tone: "muted" },
};

export function ProductsPage() {
  usePageTitle("产品中心");
  return (
    <>
      <section className="hub-hero">
        <span className="portal-kicker">PRODUCTS</span>
        <h1>产品中心</h1>
        <p>按系统、耗材与模块组织产品线；下方列出各品牌在图形化定位器中的接入状态与覆盖范围。</p>
      </section>

      <div className="product-lines">
        {productLines.map((line) => (
          <article className="product-line" key={line.id}>
            <div className="product-line-head">
              <span className="product-line-code">{line.code}</span>
              <h2>{line.name}</h2>
            </div>
            <p>{line.summary}</p>
            <ul className="product-line-items">
              {line.items.map((item) => <li key={item.name}><strong>{item.name}</strong><span>{item.note}</span></li>)}
            </ul>
            <div className="product-line-foot">
              <Link className="portal-text-link" to={`/technologies/${line.technology}`}>相关技术 →</Link>
            </div>
          </article>
        ))}
      </div>

      <section className="portal-section">
        <div className="portal-section-head">
          <div><span className="portal-kicker">BRAND COVERAGE</span><h2>图形化定位器 · 品牌接入状态</h2></div>
          <Link className="portal-text-link" to="/atlas">打开定位器 →</Link>
        </div>
        <div className="at-table-wrap">
          <table className="at-table">
            <thead><tr><th>品牌</th><th>状态</th><th>型号数</th><th>覆盖范围</th></tr></thead>
            <tbody>
              {registry.brands.map((brand) => {
                const models = registry.modelsByBrand.get(brand.id) ?? [];
                const st = STATUS[brand.status];
                return (
                  <tr key={brand.id}>
                    <td><span className="at-hit-brand" style={{ background: brand.theme.accent, display: "inline-block", width: 8, height: 8, borderRadius: 2, marginRight: 8 }} />{brand.name}</td>
                    <td><span className={`at-prov at-prov-${brand.status === "live" ? "verified" : "inferred"}`}>{st.label}</span></td>
                    <td>{models.length}</td>
                    <td>{models.map((m) => m.shortName).join("、") || brand.note}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
