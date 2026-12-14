import { Link } from "react-router-dom";
import { DISCLAIMER } from "./content";
import { usePageTitle } from "../hooks/usePageTitle";

export function AboutPage() {
  usePageTitle("关于本站");
  return (
    <>
      <section className="about-hero">
        <span className="portal-kicker">ABOUT</span>
        <h1>关于本站</h1>
        <p>一个独立的色谱质谱技术档案与图形化零件定位平台。</p>
      </section>
      <div className="about-body">
        <div className="about-grid">
          <section className="about-card">
            <h2>我们在做什么</h2>
            <p>把分散在厂商手册、快速参考与分解图中的仪器结构知识，整理成统一的技术框架：从分离机理、电离方式到检测与数据合规，并按行业任务组织应用与解决方案。</p>
            <p>图形化零件定位器用统一数据模型描述不同厂商的模块叠放、功能单元与部件构成，支持品牌筛选与型号联动检索，帮助工程师在真实结构上定位零件并理解维护要点。</p>
          </section>
          <aside className="about-aside">
            <h3>入口</h3>
            <Link to="/technologies">技术平台</Link>
            <Link to="/products">产品中心</Link>
            <Link to="/atlas">图形化零件定位</Link>
            <Link to="/atlas/architecture">数据模型与来源</Link>
            <Link to="/catalog">Waters 重建档案</Link>
          </aside>
        </div>

        <section className="about-assumption">
          <h2>资料来源与口径</h2>
          <p>结构信息优先采用厂商官方手册与规格书，其次为官方支持文章，再次为经销商目录；演示数据仅用于界面呈现。资料存在冲突时，采用现行官方命名，并在对应型号页标注差异。</p>
          <ul>
            <li>模块叠放顺序、功能单元构成与部件名称以官方系统指南为准。</li>
            <li>维护周期多以“状态触发”为主，未标注固定周期的，不臆造更换间隔。</li>
            <li>零件号、适配与价格为演示性质，采购前须以厂商最新目录核对。</li>
          </ul>
        </section>

        <section className="about-assumption">
          <h2>免责声明</h2>
          <p>{DISCLAIMER}</p>
          <p>本站与 Waters、Agilent、Shimadzu、Thermo Fisher Scientific 等厂商无隶属或授权关系，相关商标归各自权利人所有。</p>
        </section>
      </div>
    </>
  );
}
