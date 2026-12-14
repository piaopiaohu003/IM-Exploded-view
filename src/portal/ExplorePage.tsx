import { useMemo, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { glossary, searchPortal } from "./content";
import { registry, searchParts } from "../universal/schema";
import { usePageTitle } from "../hooks/usePageTitle";

export function ExplorePage() {
  usePageTitle("检索中心");
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const query = params.get("q") ?? "";

  const results = useMemo(() => (query ? searchPortal(query) : []), [query]);
  const partHits = useMemo(() => (query ? searchParts(registry, query).slice(0, 8) : []), [query]);
  const terms = useMemo(() => {
    if (!query) return glossary;
    const s = query.toLowerCase();
    return glossary.filter((t) => [t.term, t.abbr, t.en, t.definition].join(" ").toLowerCase().includes(s));
  }, [query]);

  function submit(e: FormEvent) {
    e.preventDefault();
    setParams(q.trim() ? { q: q.trim() } : {});
  }

  return (
    <>
      <section className="explore-hero">
        <span className="portal-kicker">EXPLORE</span>
        <h1>检索中心</h1>
        <p>统一检索技术档案、应用方案、术语与跨品牌零件。</p>
        <form className="explore-form" onSubmit={submit} role="search">
          <div className="explore-input-wrap">
            <input className="explore-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="输入关键词，如 LC-MS、氘灯、QSM、方法开发…" aria-label="检索关键词" />
            <button type="submit" className="at-button at-button-primary">检索</button>
          </div>
        </form>
        <div className="explore-suggest">
          {["LC-MS/MS", "氘灯", "QSM", "方法开发", "数据完整性"].map((s) => (
            <button type="button" key={s} onClick={() => { setQ(s); setParams({ q: s }); }}>{s}</button>
          ))}
        </div>
      </section>

      {query && (
        <div className="explore-summary">“{query}” 命中 {results.length} 条内容、{partHits.length} 个零件、{terms.length} 条术语。</div>
      )}

      {query && partHits.length > 0 && (
        <section className="explore-group">
          <h2>零件</h2>
          <div className="explore-result">
            {partHits.map((hit) => (
              <Link className="explore-result-row" to="/atlas" key={`${hit.model.id}-${hit.part.id}`}>
                <span className="explore-result-code">{hit.part.partNumber}</span>
                <span>{hit.part.name}</span>
                <span className="at-part-scope">{hit.brand.shortName} · {hit.model.shortName}</span>
              </Link>
            ))}
          </div>
          <Link className="portal-text-link" to="/atlas">在定位器中查看全部 →</Link>
        </section>
      )}

      {query && results.length > 0 && (
        <section className="explore-group">
          <h2>技术档案</h2>
          <div className="hub-grid">
            {results.map((entry) => (
              <Link className="entry-card" to={`${{ technology: "/technologies", application: "/applications", solution: "/solutions", case: "/cases", resource: "/resources" }[entry.kind]}/${entry.slug}`} key={entry.slug}>
                <div className="entry-card-top"><span className="entry-card-code">{entry.code}</span></div>
                <h3>{entry.shortTitle}</h3>
                <p className="entry-tagline">{entry.tagline}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="glossary-section">
        <h2>术语表{query ? `（${terms.length}）` : ""}</h2>
        {terms.length === 0 && <div className="explore-empty">没有匹配的术语。</div>}
        {terms.length > 0 && (
          <div className="at-table-wrap">
            <table className="glossary-table">
              <thead><tr><th>术语</th><th>缩写</th><th>英文</th><th>定义</th></tr></thead>
              <tbody>
                {terms.map((t) => (
                  <tr key={t.term}>
                    <td>{t.term}</td>
                    <td className="glossary-abbr">{t.abbr}</td>
                    <td className="glossary-en">{t.en}</td>
                    <td>{t.definition}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
