import { Link } from "react-router-dom";
import { entriesOf, type ContentEntry } from "./content";
import { registry } from "../universal/schema";
import { MiniChromatogram, SignalPlate, TechGlyph } from "./PortalArt";
import { usePageTitle } from "../hooks/usePageTitle";

function SectionHead({ kicker, title, desc, linkTo, linkLabel }: { kicker: string; title: string; desc?: string; linkTo?: string; linkLabel?: string }) {
  return (
    <div className="portal-section-head">
      <div>
        <span className="portal-kicker">{kicker}</span>
        <h2>{title}</h2>
        {desc && <p>{desc}</p>}
      </div>
      {linkTo && <Link className="portal-text-link" to={linkTo}>{linkLabel ?? "查看全部"} →</Link>}
    </div>
  );
}

function EntryCard({ entry, base }: { entry: ContentEntry; base: string }) {
  return (
    <Link className="entry-card" to={`${base}/${entry.slug}`}>
      <div className="entry-card-top"><span className="entry-card-code">{entry.code}</span><MiniChromatogram seed={entry.slug.length} /></div>
      <h3>{entry.shortTitle}</h3>
      <p className="entry-tagline">{entry.tagline}</p>
      <div className="entry-card-foot"><span>{entry.format ?? "技术档案"}</span><span className="portal-text-link">阅读 →</span></div>
    </Link>
  );
}

export function PortalHomePage() {
  usePageTitle("首页");
  const tech = entriesOf("technology");
  const apps = entriesOf("application");
  const cases = entriesOf("case");
  const resources = entriesOf("resource");
  const solutions = entriesOf("solution");

  return (
    <>
      <section className="portal-hero">
        <div className="portal-hero-inner">
          <div className="portal-hero-copy">
            <span className="portal-kicker">CHROMATOGRAPHY · MASS SPECTROMETRY</span>
            <h1>从分离到检测，<br />构建色谱质谱的共同语言</h1>
            <p className="portal-hero-lead">汇总液相与气相色谱、质谱联用、样品前处理与数据合规的技术要点；按行业任务组织应用与解决方案，并提供跨品牌的图形化零件定位。面向方法开发、实验室管理与仪器运维的统一入口。</p>
            <div className="portal-hero-actions">
              <Link className="at-button at-button-primary" to="/technologies">探索技术平台 →</Link>
              <Link className="at-button" to="/products">浏览产品中心</Link>
            </div>
            <div className="portal-hero-meta">
              <span><strong>{tech.length}</strong> 技术方向</span>
              <span><strong>{apps.length}</strong> 应用领域</span>
              <span><strong>{registry.stats.models}</strong> 机型档案</span>
              <span><strong>{registry.stats.parts}</strong> 定位零件</span>
            </div>
          </div>
          <div className="portal-hero-plate"><SignalPlate /></div>
        </div>
      </section>

      <section className="portal-section portal-quick">
        <div className="portal-quick-grid">
          <Link className="portal-entry" to="/technologies">
            <span className="portal-entry-icon"><TechGlyph slug="lc" size={30} /></span>
            <span className="portal-entry-inner"><strong>技术平台</strong><small>分离 · 电离 · 检测</small></span>
            <span className="portal-entry-strip">→</span>
          </Link>
          <Link className="portal-entry" to="/products">
            <span className="portal-entry-icon"><TechGlyph slug="columns" size={30} /></span>
            <span className="portal-entry-inner"><strong>产品中心</strong><small>系统 · 耗材 · 模块</small></span>
            <span className="portal-entry-strip">→</span>
          </Link>
          <Link className="portal-entry" to="/atlas">
            <span className="portal-entry-icon"><TechGlyph slug="informatics" size={30} /></span>
            <span className="portal-entry-inner"><strong>图形化零件定位</strong><small>跨品牌 · 型号联动</small></span>
            <span className="portal-entry-strip">→</span>
          </Link>
          <Link className="portal-entry" to="/resources">
            <span className="portal-entry-icon"><TechGlyph slug="sample-prep" size={30} /></span>
            <span className="portal-entry-inner"><strong>资料中心</strong><small>手册 · 术语 · 指南</small></span>
            <span className="portal-entry-strip">→</span>
          </Link>
        </div>
      </section>

      <section className="portal-section">
        <SectionHead kicker="TECHNOLOGY" title="六条技术主线，覆盖从进样到报告" desc="先理解分离与电离的边界，再谈方法参数与仪器选型。每个方向给出原理、关键参数与联用约束。" linkTo="/technologies" linkLabel="全部技术方向" />
        <div className="tech-grid">
          {tech.map((t, i) => (
            <Link className="tech-card" to={`/technologies/${t.slug}`} key={t.slug}>
              <div className="tech-card-top">
                <span className="tech-card-glyph"><TechGlyph slug={t.slug} size={38} /></span>
                <span className="tech-card-code">{t.code}</span>
                <span className="tech-card-index">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3>{t.shortTitle}</h3>
              <p className="tech-card-tagline">{t.tagline}</p>
              <p className="tech-card-desc">{t.summary}</p>
              {t.metrics && t.metrics[0] && <div className="tech-card-stat"><strong>{t.metrics[0].value}</strong><span>{t.metrics[0].label}</span></div>}
              <div className="tech-card-foot">
                <div className="portal-tags">{t.tags.slice(0, 2).map((tag) => <span className="portal-tag" key={tag}>{tag}</span>)}</div>
                <span className="tech-card-more">查看 →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="portal-section">
        <SectionHead kicker="APPLICATION" title="按行业任务组织应用" desc="从目标物与基质出发，匹配前处理、分离与检测手段。" linkTo="/applications" linkLabel="全部应用领域" />
        <div className="app-grid">
          {apps.map((a, i) => (
            <Link className="app-card" to={`/applications/${a.slug}`} key={a.slug}>
              <span className="app-card-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{a.shortTitle}</h3>
              <p className="app-tagline">{a.tagline}</p>
              <div className="portal-tags">{a.tags.slice(0, 2).map((tag) => <span className="portal-tag" key={tag}>{tag}</span>)}</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="portal-section">
        <SectionHead kicker="SOLUTION & CASE" title="解决方案与示例案例" desc="围绕方法开发、痕量定量与高通量，打包技术、耗材与服务能力。" linkTo="/solutions" linkLabel="全部解决方案" />
        <div className="case-grid">
          {solutions.slice(0, 2).map((s) => (
            <Link className="case-card" to={`/solutions/${s.slug}`} key={s.slug}>
              <div className="case-card-top"><span className="case-card-code">{s.code}</span><span className="portal-tag">解决方案</span></div>
              <h3>{s.shortTitle}</h3>
              <p className="entry-tagline">{s.tagline}</p>
              {s.metrics && <div className="case-metrics">{s.metrics.slice(0, 2).map((m) => <span key={m.label}><strong>{m.value}</strong> {m.label}</span>)}</div>}
            </Link>
          ))}
          {cases.slice(0, 2).map((c) => (
            <Link className="case-card" to={`/cases/${c.slug}`} key={c.slug}>
              <div className="case-card-top"><span className="case-card-code">{c.code}</span><span className="portal-tag">示例案例</span></div>
              <h3>{c.shortTitle}</h3>
              <p className="entry-tagline">{c.tagline}</p>
              {c.metrics && <div className="case-metrics">{c.metrics.slice(0, 2).map((m) => <span key={m.label}><strong>{m.value}</strong> {m.label}</span>)}</div>}
            </Link>
          ))}
        </div>
      </section>

      <section className="portal-section">
        <SectionHead kicker="RESOURCES" title="资料中心" desc="手册、术语、选型与维护指南，按主题整理，便于工程师查阅。" linkTo="/resources" linkLabel="全部资料" />
        <div className="hub-grid">
          {resources.slice(0, 4).map((r) => <EntryCard key={r.slug} entry={r} base="/resources" />)}
        </div>
      </section>

      <section className="portal-section portal-locator-band">
        <div className="portal-band-inner">
          <div>
            <span className="portal-kicker">PARTS ATLAS</span>
            <h2>品牌筛选与型号联动的图形化零件定位</h2>
            <p>基于官方手册与分解图还原仪器结构：模块叠放、功能单元、部件名称与维护信息。点击编号角标，即可定位零件并查看官方资料与口径差异。</p>
          </div>
          <Link className="at-button at-button-primary" to="/atlas">打开图形化定位器 →</Link>
        </div>
      </section>
    </>
  );
}
