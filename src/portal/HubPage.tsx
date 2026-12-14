import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { entriesOf, KIND_META, type ContentKind } from "./content";
import { MiniChromatogram } from "./PortalArt";
import { usePageTitle } from "../hooks/usePageTitle";

export function HubPage({ kind }: { kind: ContentKind }) {
  const meta = KIND_META[kind];
  usePageTitle(meta.label);
  const all = useMemo(() => entriesOf(kind), [kind]);
  const [tag, setTag] = useState("all");
  const tags = useMemo(() => Array.from(new Set(all.flatMap((e) => e.tags))).slice(0, 12), [all]);
  const list = tag === "all" ? all : all.filter((e) => e.tags.includes(tag));

  return (
    <>
      <section className="hub-hero">
        <div className="hub-hero-grid">
          <div>
            <span className="portal-kicker">{meta.eyebrow}</span>
            <h1>{meta.label}</h1>
            <p>{meta.description}</p>
          </div>
          <div className="hub-hero-aside">
            <span className="hub-chip">{all.length} 个主题</span>
            <MiniChromatogram seed={all.length} />
          </div>
        </div>
      </section>

      <div className="hub-filters">
        <button type="button" className={tag === "all" ? "is-active" : ""} onClick={() => setTag("all")}>全部</button>
        {tags.map((t) => <button type="button" key={t} className={tag === t ? "is-active" : ""} onClick={() => setTag(t)}>{t}</button>)}
      </div>

      <div className="hub-grid">
        {list.map((entry) => (
          <Link className="entry-card" to={`${meta.path}/${entry.slug}`} key={entry.slug}>
            <div className="entry-card-top"><span className="entry-card-code">{entry.code}</span><MiniChromatogram seed={entry.slug.length} /></div>
            <h3>{entry.shortTitle}</h3>
            <p className="entry-tagline">{entry.tagline}</p>
            <p className="entry-card-summary">{entry.summary}</p>
            <div className="portal-tags">{entry.tags.slice(0, 3).map((t) => <span className="portal-tag" key={t}>{t}</span>)}</div>
            <div className="entry-card-foot"><span>{entry.format ?? meta.label}</span><span className="portal-text-link">阅读 →</span></div>
          </Link>
        ))}
      </div>
    </>
  );
}
