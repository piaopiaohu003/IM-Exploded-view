import { Link } from "react-router-dom";
import { ArrowRightIcon } from "../components/Icons";
import { families, parts, products } from "../data/catalog";
import { usePageTitle } from "../hooks/usePageTitle";
import { registry } from "../universal/data";
import { DISCLAIMER, applications, resources, solutions, technologies } from "./content";
import "./portal.css";

export function AboutPage() {
  usePageTitle("关于本站");

  return (
    <div className="portal-page portal-page-body">
      <section className="about-hero">
        <div className="portal-container">
          <span className="portal-kicker">About</span>
          <h1>一个不绑定品牌的色谱质谱知识平台</h1>
          <p>
            本站以原有的 Waters Graphical Parts Locator 重建档案为起点，扩展为面向色谱与质谱从业者的通用型网站：
            统一术语、重整信息层级，把技术原理、行业应用、解决方案、示例案例、资料查阅与跨品牌零件定位放在同一套结构里。
          </p>
        </div>
      </section>

      <div className="portal-container">
        <div className="about-grid">
          <div className="about-card">
            <h2>平台定位</h2>
            <p>
              面向方法开发、实验室管理与仪器运维的通用入口。不替代厂商官网与法规文本，而是把分散的概念与方法逻辑整理成可查阅的结构。
            </p>
          </div>
          <div className="about-card">
            <h2>内容原则</h2>
            <ul>
              <li>术语统一：中文名称（缩写），品牌与型号保持原文。</li>
              <li>示例标注：案例与指标明确标注为演示用途。</li>
              <li>边界清晰：不给出法规符合性结论或临床诊断建议。</li>
            </ul>
          </div>
          <div className="about-card">
            <h2>技术底座</h2>
            <p>
              统一的品牌数据包与零件模型，界面不写死厂商逻辑；新增品牌只需注册数据包，即可复用图形化定位与检索能力。
            </p>
          </div>
        </div>

        <div className="about-body">
          <article>
            <h2>为什么做这个站点</h2>
            <p>
              色谱与质谱的资料常以厂商、法规与产品线为边界分散组织，同一概念在不同文档中使用不同缩写，工程师需要在多个系统之间切换。
              本站保留原有的零件定位与档案浏览能力，同时用统一的分类与术语把技术、应用、方案、案例与资料串起来，让“查一个概念”与“找一个零件”在同一入口完成。
            </p>

            <h2>内容结构</h2>
            <ul>
              <li>{technologies.length} 个技术方向：液相与气相色谱、LC-MS/MS、样品前处理、色谱柱耗材、数据与合规。</li>
              <li>{applications.length} 个应用领域：制药、食品、环境、临床、化工材料、法医毒物。</li>
              <li>{solutions.length} 个解决方案：方法开发与转移、痕量定量、高通量、生物药表征、维护与备件。</li>
              <li>{resources.length} 份资料：应用简报、白皮书、选型指南、维护手册、核对清单与术语表。</li>
            </ul>

            <h2>数据来源与可追溯</h2>
            <p>
              技术条目为独立整理的示例性资料，引用通用方法学概念，不复制厂商受版权保护的文档。Waters 档案页基于公开目录、支持文章与存档截图重建，
              重建过程中的假设与缺口记录在“数据来源与假设”页面。通用定位器的品牌数据包区分“厂商目录 / 经销商目录 / 演示数据”三种来源标记。
            </p>
            <ul>
              <li>
                Waters 重建档案：{families.length} 个系列、{products.length} 个机型、{parts.length} 个零件。
              </li>
              <li>
                通用零件定位：{registry.stats.brands} 个品牌数据模型、{registry.stats.models} 个型号、{registry.stats.parts} 个零件、
                {registry.stats.hotspots} 个定位热点。
              </li>
              <li>校验结果：{registry.stats.errors} 个错误、{registry.stats.warnings} 个警告。</li>
            </ul>

            <h2>扩展路线</h2>
            <ul>
              <li>继续补充 Shimadzu、Thermo Fisher 等品牌的型号与结构视图。</li>
              <li>扩充应用条目与资料类型，增加可下载的核对清单模板。</li>
              <li>为定位器增加零件对比、库存标记与维护记录关联。</li>
              <li>补充术语的多语言对照，服务跨团队协作。</li>
            </ul>

            <h2>使用边界</h2>
            <p>
              {DISCLAIMER} 商标、型号与产品名称归各自权利人所有；本站与任何仪器厂商无隶属或背书关系。
              涉及法规判定、临床诊断或司法鉴定的场景，应以官方文本、质量体系与具备资质的机构意见为准。
            </p>
          </article>

          <aside className="about-aside">
            <h3>本页目录</h3>
            <ol>
              <li>为什么做这个站点</li>
              <li>内容结构</li>
              <li>数据来源与可追溯</li>
              <li>扩展路线</li>
              <li>使用边界</li>
            </ol>

            <h3>相关入口</h3>
            <div className="aside-links">
              <Link to="/atlas/architecture">
                <ArrowRightIcon /> 定位器数据模型
              </Link>
              <Link to="/assumptions">
                <ArrowRightIcon /> 数据来源与假设
              </Link>
              <Link to="/catalog">
                <ArrowRightIcon /> Waters 重建档案
              </Link>
              <Link to="/explore">
                <ArrowRightIcon /> 全站内容检索
              </Link>
            </div>
          </aside>
        </div>
      </div>

      <div className="disclaimer-bar">
        <div className="portal-container disclaimer-inner">
          <strong>声明</strong>
          <p>{DISCLAIMER}</p>
        </div>
      </div>
    </div>
  );
}
