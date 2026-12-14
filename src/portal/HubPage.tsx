import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon } from "../components/Icons";
import { usePageTitle } from "../hooks/usePageTitle";
import {
  DISCLAIMER,
  KIND_META,
  entriesOf,
  glossary,
  type EntryKind,
} from "./content";
import "./portal.css";

const HERO_TITLES: Record<EntryKind, string> = {
  technology: "从分离机理到数据报告的技术框架",
  application: "按行业任务组织的方法路径",
  solution: "可执行的流程、指标与交付物",
  case: "示例项目中的方法路径与结果",
  resource: "可查阅的方法资料与术语规范",
};

const CROSS_LINKS: { kind: EntryKind; note: string }[] = [
  { kind: "technology", note: "原理与参数" },
  { kind: "application", note: "行业方法" },
  { kind: "solution", note: "流程与交付" },
  { kind: "case", note: "示例项目" },
  { kind: "resource", note: "资料与术语" },
];

export function HubPage({ kind }: { kind: EntryKind }) {
  const meta = KIND_META[kind];
  const entries = entriesOf(kind);
  const [activeTag, setActiveTag] = useState("全部");

  usePageTitle(meta.label);

  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    entries.forEach((entry) => {
      entry.tags.forEach((tag) => counts.set(tag, (counts.get(tag) ?? 0) + 1));
    });
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([tag]) => tag);
  }, [entries]);

  const visible = activeTag === "全部" ? entries : entries.filter((entry) => entry.tags.includes(activeTag));

  return (
    <div className="portal-page portal-page-body">
      <section className="hub-hero">
        <div className="portal-container">
          <div className="hub-hero-grid">
            <div>
              <span className="portal-kicker">{meta.eyebrow}</span>
              <h1>{HERO_TITLES[kind]}</h1>
              <p>{meta.description}</p>
            </div>
            <aside className="hub-hero-aside">
              <div>
                <strong>{entries.length}</strong>
                {meta.label}条目
              </div>
              <div>术语格式：中文名称（缩写）</div>
              <div>最近更新：2026.11</div>
            </aside>
          </div>
        </div>
      </section>

      <div className="portal-container">
        <div className="hub-filters" role="group" aria-label="按标签筛选">
          <button
            type="button"
            className={`hub-chip${activeTag === "全部" ? " active" : ""}`}
            onClick={() => setActiveTag("全部")}
          >
            全部 <span>{entries.length}</span>
          </button>
          {tags.map((tag) => (
            <button
              type="button"
              key={tag}
              className={`hub-chip${activeTag === tag ? " active" : ""}`}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className={`hub-grid${kind === "case" ? " hub-grid-case" : ""}`}>
          {visible.map((entry) => (
            <Link className="entry-card" to={`${meta.path}/${entry.slug}`} key={entry.slug}>
              <div className="entry-card-top">
                <span>{entry.code}</span>
                <span>{entry.readingTime ?? entry.format ?? "查阅"}</span>
              </div>
              <h2>{entry.title}</h2>
              <div className="entry-tagline">{entry.tagline}</div>
              <p>{entry.summary}</p>
              <div className="portal-tags">
                {entry.tags.slice(0, 3).map((tag) => (
                  <span className="portal-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <div className="entry-card-foot">
                <span>{entry.updated ?? "2026-11"}</span>
                <ArrowRightIcon />
              </div>
            </Link>
          ))}
        </div>

        {kind === "resource" && (
          <section className="glossary-section" aria-labelledby="glossary-heading">
            <div className="portal-section-head">
              <div>
                <span className="portal-kicker">Glossary</span>
                <h2 id="glossary-heading">术语与缩写对照表</h2>
                <p>全站统一使用的中英文术语与缩写，按中文名称、缩写与英文全称对照。</p>
              </div>
              <span className="portal-section-note">{glossary.length} 条术语</span>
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

        <div className="hub-cross">
          <h2>继续浏览</h2>
          <div className="hub-cross-links">
            {CROSS_LINKS.filter((item) => item.kind !== kind).map((item) => (
              <Link to={KIND_META[item.kind].path} key={item.kind}>
                {KIND_META[item.kind].label} <span>{item.note}</span>
                <ArrowRightIcon />
              </Link>
            ))}
            <Link to="/products">
              产品中心 <span>系统与耗材</span>
              <ArrowRightIcon />
            </Link>
            <Link to="/atlas">
              图形化零件定位 <span>跨品牌</span>
              <ArrowRightIcon />
            </Link>
          </div>
        </div>

        <div className="disclaimer-bar" style={{ marginBottom: 0 }}>
          <div className="disclaimer-inner">
            <strong>内容说明</strong>
            <p>{DISCLAIMER}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
