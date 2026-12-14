import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRightIcon, SearchIcon } from "../components/Icons";
import { usePageTitle } from "../hooks/usePageTitle";
import {
  KIND_META,
  getEntryBySlug,
  searchPortal,
  type Entry,
  type EntryKind,
} from "./content";
import "./portal.css";

const KIND_ORDER: EntryKind[] = ["technology", "application", "solution", "case", "resource"];

const SUGGESTIONS = ["MRM", "方法转移", "PFAS", "色谱柱", "数据完整性", "维护"];

const FEATURED: { kind: EntryKind; slug: string }[] = [
  { kind: "technology", slug: "lc-ms" },
  { kind: "solution", slug: "method-development" },
  { kind: "application", slug: "environment" },
  { kind: "resource", slug: "glossary" },
  { kind: "resource", slug: "troubleshooting" },
];

export function ExplorePage() {
  usePageTitle("全站检索");
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const [input, setInput] = useState(query);

  useEffect(() => setInput(query), [query]);

  const results = useMemo(() => searchPortal(query), [query]);

  const grouped = useMemo(
    () =>
      KIND_ORDER.map((kind) => ({
        kind,
        entries: results.filter((entry) => entry.kind === kind),
      })).filter((group) => group.entries.length > 0),
    [results],
  );

  const featured = FEATURED.map((item) => getEntryBySlug(item.slug)).filter(
    (entry): entry is Entry => Boolean(entry),
  );

  function submit(event: FormEvent) {
    event.preventDefault();
    const trimmed = input.trim();
    setParams(trimmed ? { q: trimmed } : {});
  }

  function runSuggestion(value: string) {
    setInput(value);
    setParams({ q: value });
  }

  return (
    <div className="portal-page portal-page-body">
      <section className="explore-hero">
        <div className="portal-container">
          <span className="portal-kicker">Search</span>
          <h1>全站内容检索</h1>
          <p>检索技术原理、行业应用、解决方案、示例案例、资料与术语。支持中文术语、缩写与英文关键词。</p>

          <form className="explore-form" onSubmit={submit} role="search">
            <div className="explore-input-wrap">
              <SearchIcon />
              <input
                className="explore-input"
                type="search"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="例如：MRM、方法转移、PFAS、色谱柱、审计追踪"
                aria-label="检索全站内容"
              />
            </div>
            <button type="submit" className="p-btn p-btn-primary">
              检索
            </button>
          </form>

          <div className="explore-tips">
            <span>常用：</span>
            {SUGGESTIONS.map((item) => (
              <button type="button" key={item} onClick={() => runSuggestion(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="portal-container explore-body">
        {query ? (
          <>
            <div className="explore-summary">
              <span>
                关键词“<strong>{query}</strong>”共找到 <strong>{results.length}</strong> 条内容
              </span>
              <span>按内容类型分组</span>
            </div>

            {grouped.length === 0 && (
              <div className="explore-empty">
                <h2>没有匹配结果</h2>
                <p>尝试更短的关键词，或使用缩写（如 LC-MS/MS、MRM、LOQ）。也可以从推荐条目开始浏览。</p>
                <div className="explore-suggest">
                  {featured.map((entry) => (
                    <Link
                      className="hub-chip"
                      to={`${KIND_META[entry.kind].path}/${entry.slug}`}
                      key={entry.slug}
                    >
                      {entry.shortTitle ?? entry.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {grouped.map((group) => (
              <section className="explore-group" key={group.kind}>
                <h2>
                  {KIND_META[group.kind].label} · {group.entries.length}
                </h2>
                {group.entries.map((entry) => (
                  <Link
                    className="explore-result"
                    to={`${KIND_META[group.kind].path}/${entry.slug}`}
                    key={`${group.kind}-${entry.slug}`}
                  >
                    <span className="explore-result-code">{entry.code}</span>
                    <span>
                      <strong>{entry.title}</strong>
                      <small>{entry.summary}</small>
                    </span>
                    <ArrowRightIcon />
                  </Link>
                ))}
              </section>
            ))}
          </>
        ) : (
          <>
            <div className="explore-summary">
              <span>推荐检索入口</span>
              <span>覆盖 {KIND_ORDER.length} 类内容</span>
            </div>
            <section className="explore-group">
              <h2>从这些条目开始</h2>
              {featured.map((entry) => (
                <Link
                  className="explore-result"
                  to={`${KIND_META[entry.kind].path}/${entry.slug}`}
                  key={entry.slug}
                >
                  <span className="explore-result-code">{entry.code}</span>
                  <span>
                    <strong>{entry.title}</strong>
                    <small>{entry.summary}</small>
                  </span>
                  <ArrowRightIcon />
                </Link>
              ))}
            </section>
          </>
        )}
      </div>
    </div>
  );
}
