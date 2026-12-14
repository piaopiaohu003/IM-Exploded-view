import { Link, useParams } from "react-router-dom";
import { getEntryBySlug, relatedEntries, KIND_META } from "./content";
import { MiniChromatogram } from "./PortalArt";
import { usePageTitle } from "../hooks/usePageTitle";

export function ContentDetailPage() {
  const { slug = "" } = useParams();
  const entry = getEntryBySlug(slug);
  usePageTitle(entry?.shortTitle ?? "内容未找到");

  if (!entry) {
    return (
      <div className="portal-page-body">
        <h1>未找到该内容</h1>
        <p>链接可能已更新。<Link className="portal-text-link" to="/">返回首页 →</Link></p>
      </div>
    );
  }

  const related = relatedEntries(entry);
  const base = `/${{ technology: "technologies", application: "applications", solution: "solutions", case: "cases", resource: "resources" }[entry.kind]}`;

  return (
    <>
      <nav className="portal-breadcrumb">
        <Link to="/">首页</Link><span>/</span><Link to={base}>{KIND_META[entry.kind].label}</Link><span>/</span><span>{entry.shortTitle}</span>
      </nav>
      <section className="hub-hero">
        <span className="portal-kicker">{entry.code}</span>
        <h1>{entry.title}</h1>
        <p className="hub-hero-tagline">{entry.tagline}</p>
        <p>{entry.summary}</p>
        <div className="portal-tags">{entry.tags.map((t) => <span className="portal-tag" key={t}>{t}</span>)}</div>
        <div className="product-meta">
          {entry.format && <span>{entry.format}</span>}
          {entry.readingTime && <span>阅读 {entry.readingTime}</span>}
          {entry.updated && <span>更新 {entry.updated}</span>}
        </div>
      </section>

      {entry.metrics && entry.metrics.length > 0 && (
        <div className="case-metrics detail-metrics">
          {entry.metrics.map((m) => <div key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}
        </div>
      )}

      <div className="portal-page-body">
        {entry.sections.map((section) => (
          <section className="content-section" key={section.heading}>
            <h2>{section.heading}</h2>
            {section.body && <p>{section.body}</p>}
            {section.bullets && <ul>{section.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
          </section>
        ))}
      </div>

      {related.length > 0 && (
        <section className="portal-section">
          <div className="portal-section-head"><h2>相关阅读</h2></div>
          <div className="hub-grid">
            {related.map((r) => (
              <Link className="entry-card" to={`${{ technology: "/technologies", application: "/applications", solution: "/solutions", case: "/cases", resource: "/resources" }[r.kind]}/${r.slug}`} key={r.slug}>
                <div className="entry-card-top"><span className="entry-card-code">{r.code}</span><MiniChromatogram seed={r.slug.length} /></div>
                <h3>{r.shortTitle}</h3>
                <p className="entry-tagline">{r.tagline}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="at-docs-cta">
        <div><h2>需要在真实仪器上定位零件？</h2><p>打开图形化定位器，按品牌与型号检索功能单元与零件。</p></div>
        <Link className="at-button at-button-primary" to="/atlas">打开定位器 →</Link>
      </div>
    </>
  );
}
