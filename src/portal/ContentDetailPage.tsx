import { Link, useParams } from "react-router-dom";
import { ArrowRightIcon, ChevronLeftIcon } from "../components/Icons";
import { usePageTitle } from "../hooks/usePageTitle";
import {
  DISCLAIMER,
  KIND_META,
  getEntry,
  glossary,
  relatedEntries,
  type EntryKind,
} from "./content";
import "./portal.css";

export function ContentDetailPage({ kind }: { kind: EntryKind }) {
  const { slug = "" } = useParams();
  const entry = getEntry(kind, slug);
  const meta = KIND_META[kind];

  usePageTitle(entry ? entry.shortTitle ?? entry.title : meta.label);

  if (!entry) {
    return (
      <div className="portal-page portal-page-body">
        <div className="portal-container">
          <div className="explore-empty" style={{ padding: "90px 0" }}>
            <span className="portal-kicker">{meta.eyebrow}</span>
            <h1 style={{ fontSize: 30, marginTop: 14 }}>未找到该条目</h1>
            <p>链接可能已更新。请返回{meta.label}查看全部内容。</p>
            <Link className="p-btn p-btn-primary p-btn-sm" to={meta.path} style={{ marginTop: 18 }}>
              返回{meta.label}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const related = relatedEntries(entry);
  const isGlossary = entry.slug === "glossary";

  return (
    <div className="portal-page portal-page-body">
      <section className="detail-hero">
        <div className="portal-container">
          <Link className="detail-back" to={meta.path}>
            <ChevronLeftIcon /> 返回{meta.label}
          </Link>

          <div className="detail-meta-row">
            <span>{meta.eyebrow}</span>
            <span className="dot" />
            <span>{entry.code}</span>
            {entry.readingTime && (
              <>
                <span className="dot" />
                <span>{entry.readingTime}</span>
              </>
            )}
            {entry.updated && (
              <>
                <span className="dot" />
                <span>更新 {entry.updated}</span>
              </>
            )}
          </div>

          <h1>{entry.title}</h1>
          <div className="detail-tagline">{entry.tagline}</div>
          <p className="detail-summary">{entry.summary}</p>

          <div className="detail-tags">
            {entry.tags.map((tag) => (
              <span className="portal-tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>

          {entry.metrics && entry.metrics.length > 0 && (
            <div className="detail-metrics">
              {entry.metrics.map((metric) => (
                <div className="detail-metric" key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>
                    {metric.label}
                    {metric.note ? ` · ${metric.note}` : ""}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="portal-container">
        <div className="detail-layout">
          <article>
            {entry.sections.map((section, index) => (
              <section className="article-section" key={section.heading}>
                <div className="article-section-head">
                  <span className="article-section-no">{String(index + 1).padStart(2, "0")}</span>
                  <h2>{section.heading}</h2>
                </div>
                {section.body && <p>{section.body}</p>}
                {section.bullets && (
                  <ul className="article-bullets">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.note && <div className="article-note">{section.note}</div>}
              </section>
            ))}

            {isGlossary && (
              <section className="article-section">
                <div className="article-section-head">
                  <span className="article-section-no">
                    {String(entry.sections.length + 1).padStart(2, "0")}
                  </span>
                  <h2>术语对照表</h2>
                </div>
                <table className="glossary-table">
                  <thead>
                    <tr>
                      <th scope="col">中文名称</th>
                      <th scope="col">英文全称</th>
                      <th scope="col">释义</th>
                    </tr>
                  </thead>
                  <tbody>
                    {glossary.map((item) => (
                      <tr key={item.term}>
                        <td>
                          {item.term}
                          {item.abbr && <span className="glossary-abbr">{item.abbr}</span>}
                        </td>
                        <td className="glossary-en">{item.en}</td>
                        <td>{item.definition}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            )}

            <p className="article-note" style={{ marginTop: 24 }}>
              {DISCLAIMER}
            </p>
          </article>

          <aside className="detail-aside">
            {related.length > 0 && (
              <div className="aside-card">
                <h2>相关内容</h2>
                <div className="aside-links">
                  {related.map((item) => (
                    <Link to={`${KIND_META[item.kind].path}/${item.slug}`} key={`${item.kind}-${item.slug}`}>
                      <ArrowRightIcon />
                      {item.shortTitle ?? item.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="aside-card">
              <h2>继续查阅</h2>
              <div className="aside-links">
                <Link to={meta.path}>
                  <ArrowRightIcon /> 全部{meta.label}
                </Link>
                <Link to="/resources/glossary">
                  <ArrowRightIcon /> 术语与缩写对照表
                </Link>
                <Link to="/explore">
                  <ArrowRightIcon /> 全站内容检索
                </Link>
              </div>
            </div>

            <div className="aside-card aside-dark">
              <h2>需要定位部件？</h2>
              <p>在仪器结构图上点击热点，查看部件说明、适配关系与零件号，支持跨品牌数据模型。</p>
              <Link className="p-btn p-btn-primary" to="/atlas">
                打开图形化定位 <ArrowRightIcon />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
