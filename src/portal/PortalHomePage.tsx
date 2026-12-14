import { Link } from "react-router-dom";
import { ArrowRightIcon, CompassIcon, DocumentIcon, GridIcon, LayersIcon } from "../components/Icons";
import { families, products } from "../data/catalog";
import { usePageTitle } from "../hooks/usePageTitle";
import { registry } from "../universal/data";
import {
  DISCLAIMER,
  applications,
  cases,
  resources,
  solutions,
  technologies,
} from "./content";
import { MiniChromatogram, SignalPlate, TechGlyph } from "./PortalArt";
import "./portal.css";

const ENTRIES = [
  {
    to: "/technologies",
    title: "按技术原理查阅",
    note: "分离 · 电离 · 检测",
    icon: <LayersIcon />,
  },
  {
    to: "/applications",
    title: "按行业任务找方法",
    note: "制药 · 食品 · 环境",
    icon: <CompassIcon />,
  },
  {
    to: "/resources",
    title: "资料与术语对照",
    note: "简报 · 白皮书 · 清单",
    icon: <DocumentIcon />,
  },
  {
    to: "/atlas",
    title: "定位仪器部件",
    note: "图形热点 · 跨品牌",
    icon: <GridIcon />,
  },
];

export function PortalHomePage() {
  usePageTitle("色谱质谱通用平台", "");

  return (
    <div className="portal-page portal-home">
      <section className="portal-hero">
        <div className="portal-container portal-hero-inner">
          <div className="portal-hero-copy">
            <span className="portal-kicker">Chromatography · Mass Spectrometry</span>
            <h1>
              从分离到检测，
              <br />
              构建<em>色谱质谱</em>的共同语言
            </h1>
            <p className="portal-hero-lead">
              汇总液相与气相色谱、质谱联用、样品前处理与数据合规的技术要点；按行业任务组织应用与解决方案，
              并提供跨品牌的图形化零件定位。面向方法开发、实验室管理与仪器运维的统一入口。
            </p>
            <div className="portal-hero-actions">
              <Link className="p-btn p-btn-primary" to="/technologies">
                探索技术平台 <ArrowRightIcon />
              </Link>
              <Link className="p-btn p-btn-outline" to="/products">
                浏览产品中心
              </Link>
            </div>
            <ul className="portal-hero-meta">
              <li>
                <strong>{technologies.length}</strong> 技术方向
              </li>
              <li>
                <strong>{applications.length}</strong> 应用领域
              </li>
              <li>
                <strong>{products.length}</strong> 机型档案
              </li>
              <li>
                <strong>{registry.stats.parts}</strong> 定位零件
              </li>
            </ul>
          </div>

          <div className="portal-hero-plate">
            <div className="plate-frame">
              <div className="plate-head">
                <span>Signal reference / 001</span>
                <span>LC-MS workflow</span>
              </div>
              <SignalPlate />
              <div className="plate-caption">
                <span className="plate-no">01</span>
                <p>
                  <strong>色谱图与质谱图并置。</strong>
                  保留时间负责分离，离子对与精确质量负责确证；两类证据共同构成定量结果。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="portal-entry-strip">
        <div className="portal-container portal-entry-inner">
          {ENTRIES.map((entry) => (
            <Link className="portal-entry" to={entry.to} key={entry.to}>
              <span className="portal-entry-icon">{entry.icon}</span>
              <span>
                <strong>{entry.title}</strong>
                <small>{entry.note}</small>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="portal-section">
        <div className="portal-container">
          <div className="portal-section-head">
            <div>
              <span className="portal-kicker">Technology</span>
              <h2>六条技术主线，覆盖从进样到报告</h2>
              <p>先理解分离与电离的边界，再谈方法参数与仪器选型。每个方向给出原理、关键参数与联用约束。</p>
            </div>
            <Link className="portal-text-link" to="/technologies">
              全部技术方向 <ArrowRightIcon />
            </Link>
          </div>

          <div className="tech-grid">
            {technologies.map((tech, index) => (
              <Link className="tech-card" to={`/technologies/${tech.slug}`} key={tech.slug}>
                <div className="tech-card-top">
                  <span className="tech-card-glyph">
                    <TechGlyph kind={tech.slug} />
                  </span>
                  <span className="tech-card-meta">
                    <span className="tech-card-code">{tech.code}</span>
                    <span className="tech-card-index">{String(index + 1).padStart(2, "0")}</span>
                  </span>
                </div>
                <h3>{tech.shortTitle ?? tech.title}</h3>
                <div className="tech-card-tagline">{tech.tagline}</div>
                <p>{tech.summary}</p>
                {tech.metrics?.[0] && (
                  <div className="tech-card-stat">
                    <strong>{tech.metrics[0].value}</strong>
                    <span>{tech.metrics[0].label}</span>
                  </div>
                )}
                <div className="tech-card-foot">
                  <div className="portal-tags">
                    {tech.tags.slice(0, 2).map((tag) => (
                      <span className="portal-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="tech-card-more">
                    查看 <ArrowRightIcon />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="portal-section">
        <div className="portal-container">
          <div className="portal-section-head">
            <div>
              <span className="portal-kicker">Applications</span>
              <h2>按行业任务组织的方法路径</h2>
              <p>从目标物、基质与法规关注点出发，选择分离模式、检测手段与前处理策略。</p>
            </div>
            <Link className="portal-text-link" to="/applications">
              全部应用领域 <ArrowRightIcon />
            </Link>
          </div>

          <div className="app-grid">
            {applications.map((app, index) => (
              <Link className="app-card" to={`/applications/${app.slug}`} key={app.slug}>
                <div className="app-card-num">
                  <span>{app.code}</span>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{app.shortTitle ?? app.title}</h3>
                <div className="app-tagline">{app.tagline}</div>
                <p>{app.summary}</p>
                <div className="portal-tags">
                  {app.tags.slice(0, 3).map((tag) => (
                    <span className="portal-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="portal-section">
        <div className="portal-container">
          <div className="portal-section-head">
            <div>
              <span className="portal-kicker">Solutions</span>
              <h2>把技术打包成可执行的流程</h2>
              <p>方法开发、痕量定量、高通量、生物药表征与运维保障，均给出阶段、指标与交付物。</p>
            </div>
            <Link className="portal-text-link" to="/solutions">
              全部解决方案 <ArrowRightIcon />
            </Link>
          </div>

          <div className="solution-list">
            {solutions.map((solution) => (
              <Link className="solution-row" to={`/solutions/${solution.slug}`} key={solution.slug}>
                <span className="solution-row-code">{solution.code}</span>
                <span>
                  <h3>{solution.shortTitle ?? solution.title}</h3>
                  <p>{solution.summary}</p>
                </span>
                <span className="solution-row-tags">
                  {solution.tags.slice(0, 3).map((tag) => (
                    <span className="portal-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </span>
                <span className="solution-row-arrow">
                  <ArrowRightIcon />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="portal-section">
        <div className="portal-container">
          <div className="portal-section-head">
            <div>
              <span className="portal-kicker">Case studies</span>
              <h2>示例项目：路径与结果指标</h2>
              <p>用示例说明方案如何落地，数据仅用于演示方法逻辑，不代表真实客户结果。</p>
            </div>
            <Link className="portal-text-link" to="/cases">
              全部案例 <ArrowRightIcon />
            </Link>
          </div>

          <div className="case-grid">
            {cases.slice(0, 4).map((item) => (
              <Link className="case-card" to={`/cases/${item.slug}`} key={item.slug}>
                <div className="case-card-top">
                  <span className="case-card-code">{item.code}</span>
                  <span className="portal-tag">示例</span>
                </div>
                <h3>{item.shortTitle ?? item.title}</h3>
                <p>{item.summary}</p>
                <div className="case-metrics">
                  {(item.metrics ?? []).map((metric) => (
                    <span key={metric.label}>
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="portal-section">
        <div className="portal-container">
          <div className="portal-section-head">
            <div>
              <span className="portal-kicker">Resources</span>
              <h2>资料中心：简报、白皮书与清单</h2>
              <p>按主题整理方法要点、数据合规、选型与维护资料，配套统一术语对照表。</p>
            </div>
            <Link className="portal-text-link" to="/resources">
              全部资料 <ArrowRightIcon />
            </Link>
          </div>

          <div className="resource-list">
            {resources.slice(0, 5).map((item) => (
              <Link className="resource-row" to={`/resources/${item.slug}`} key={item.slug}>
                <span className="resource-row-code">{item.code}</span>
                <span>
                  <strong>{item.shortTitle ?? item.title}</strong>
                  <small>{item.summary}</small>
                </span>
                <span className="resource-row-meta">
                  {item.format}
                  <br />
                  {item.updated}
                </span>
                <span className="resource-row-arrow">
                  <ArrowRightIcon />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="locator-band">
        <div className="portal-container locator-band-inner">
          <div>
            <span className="portal-kicker">Parts locator</span>
            <h2>图形化零件定位：在结构图上找到部件与零件号</h2>
            <p>
              不绑定单一品牌：选择品牌与型号，在仪器结构图上点击热点，查看部件说明、适配关系与零件号。
              数据模型与品牌解耦，新增厂商只需增加数据包。
            </p>
            <div className="locator-band-actions">
              <Link className="p-btn p-btn-light" to="/atlas">
                打开通用定位器 <ArrowRightIcon />
              </Link>
              <Link className="p-btn p-btn-ghost-dark" to="/atlas/architecture">
                查看数据模型
              </Link>
              <Link className="portal-text-link" to="/catalog" style={{ color: "#e0a17e" }}>
                Waters 重建档案 <ArrowRightIcon />
              </Link>
            </div>
            <MiniChromatogram className="mini-chromatogram" />
          </div>

          <div className="locator-stats">
            <div className="locator-stat">
              <strong>
                {registry.stats.parts}
                <em>件</em>
              </strong>
              <span>已注册零件</span>
            </div>
            <div className="locator-stat">
              <strong>
                {registry.stats.brands}
                <em>个</em>
              </strong>
              <span>品牌数据模型</span>
            </div>
            <div className="locator-stat">
              <strong>
                {registry.stats.hotspots}
                <em>处</em>
              </strong>
              <span>图形定位热点</span>
            </div>
            <div className="locator-stat">
              <strong>
                {families.length}
                <em>类</em>
              </strong>
              <span>色谱质谱系统档案</span>
            </div>
          </div>
        </div>
      </section>

      <div className="disclaimer-bar">
        <div className="portal-container disclaimer-inner">
          <strong>使用说明</strong>
          <p>{DISCLAIMER} 全站术语统一使用“中文名称（缩写）”格式，零件号与型号保持原文。</p>
        </div>
      </div>
    </div>
  );
}
