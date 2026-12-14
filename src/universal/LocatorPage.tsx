import { useMemo, useState, type FormEvent, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { PartGlyph } from "./components/PartGlyph";
import { SchematicCanvas } from "./components/SchematicCanvas";
import { moduleKnowledge, modelReferences, SOURCE_POLICY } from "./knowledge";
import { moduleViewId, partViewId, registry, searchParts } from "./schema";
import type { Availability, Part, PartRecord } from "./types";

type Selection = { kind: "module"; id: string; modelId: string } | { kind: "part"; id: string; modelId: string } | null;

const AVAILABILITY: Record<Availability, { label: string; tone: string }> = {
  "in-stock": { label: "现货", tone: "ok" },
  "lead-time": { label: "订货", tone: "warn" },
  quote: { label: "询价", tone: "muted" },
};
const STATUS_LABEL: Record<string, string> = { live: "已接入", preview: "预览", planned: "规划" };
const money = (v?: number) => (typeof v === "number" ? `¥${v.toLocaleString("zh-CN")}` : "询价");
const availabilityOf = (part: Part) => AVAILABILITY[part.availability ?? "quote"];

export function LocatorPage() {
  const liveBrand = registry.brands.find((b) => b.status === "live") ?? registry.brands[0];
  const initialModels = registry.modelsByBrand.get(liveBrand.id) ?? [];
  const initialModel = initialModels[0] ?? registry.models[0];

  const [brandId, setBrandId] = useState(liveBrand.id);
  const [modelId, setModelId] = useState(initialModel.id);
  const [viewId, setViewId] = useState(initialModel.views[0]?.id ?? "");
  const [selection, setSelection] = useState<Selection>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [scopeBrandId, setScopeBrandId] = useState(liveBrand.id);
  const [scopeModelId, setScopeModelId] = useState(initialModel.id);
  const [mobileTab, setMobileTab] = useState<"stage" | "index" | "detail">("stage");

  const brand = registry.brandById.get(brandId) ?? liveBrand;
  const models = registry.modelsByBrand.get(brand.id) ?? [];
  const model = registry.modelById.get(modelId) ?? models[0] ?? initialModel;
  const view = model.views.find((v) => v.id === viewId) ?? model.views[0];

  const selectedPart = selection?.kind === "part" ? model.parts.find((p) => p.id === selection.id) : undefined;
  const selectedModule = selection?.kind === "module"
    ? model.modules.find((m) => m.id === selection.id)
    : selectedPart ? model.modules.find((m) => selectedPart.moduleIds.includes(m.id)) : undefined;
  const activeModuleId = selectedModule?.id;

  const scopeBrands = useMemo(() => registry.brands.filter((b) => (registry.modelsByBrand.get(b.id)?.length ?? 0) > 0), []);
  const scopeModels = useMemo(() => {
    if (scopeBrandId === "all") return scopeBrands.flatMap((b) => registry.modelsByBrand.get(b.id) ?? []);
    return registry.modelsByBrand.get(scopeBrandId) ?? [];
  }, [scopeBrandId, scopeBrands]);

  const scopeRecords = useMemo(() => registry.partRecords.filter((r) => {
    if (r.brand.status === "planned") return false;
    if (scopeBrandId !== "all" && r.brand.id !== scopeBrandId) return false;
    if (scopeModelId !== "all" && r.model.id !== scopeModelId) return false;
    return true;
  }), [scopeBrandId, scopeModelId]);

  const hits = useMemo(() => searchParts(registry, query).filter((hit) =>
    scopeRecords.some((r) => r.part.id === hit.part.id && r.model.id === hit.model.id)
  ), [query, scopeRecords]);

  const categories = useMemo(() => Array.from(new Set(scopeRecords.map((r) => r.part.category))), [scopeRecords]);
  const listedRecords = useMemo(() => scopeRecords.filter((r) => category === "all" || r.part.category === category), [scopeRecords, category]);
  const grouped = useMemo(() => {
    const map = new Map<string, PartRecord[]>();
    for (const r of listedRecords) { const list = map.get(r.part.category) ?? []; list.push(r); map.set(r.part.category, list); }
    return Array.from(map.entries());
  }, [listedRecords]);

  const scopeBrandLabel = scopeBrandId === "all" ? "全部品牌" : registry.brandById.get(scopeBrandId)?.shortName ?? "";
  const scopeModelLabel = scopeModelId === "all" ? "全部型号" : registry.modelById.get(scopeModelId)?.shortName ?? "";
  const references = modelReferences[model.id];
  const knowledge = selectedModule ? moduleKnowledge(model.id, selectedModule.id) : null;
  const searchScopeText = scopeBrandId === "all" ? "全品牌检索" : `${scopeBrandLabel} · ${scopeModelLabel}`;

  function applyBrand(next: string) {
    const nextModels = registry.modelsByBrand.get(next) ?? [];
    const nextModel = nextModels[0];
    setBrandId(next);
    if (nextModel) { setModelId(nextModel.id); setViewId(nextModel.views[0]?.id ?? ""); }
    setSelection(null); setCategory("all"); setMobileTab("stage");
    setScopeBrandId(next); setScopeModelId(nextModel?.id ?? "all");
  }
  function applyModel(next: string) {
    const m = registry.modelById.get(next); if (!m) return;
    setBrandId(m.brandId); setModelId(m.id); setViewId(m.views[0]?.id ?? "");
    setSelection(null); setCategory("all"); setMobileTab("stage");
    setScopeBrandId(m.brandId); setScopeModelId(m.id);
  }
  function applyScopeBrand(next: string) {
    setScopeBrandId(next); setCategory("all");
    if (next === "all") { setScopeModelId("all"); return; }
    const first = (registry.modelsByBrand.get(next) ?? [])[0];
    setScopeModelId(first?.id ?? "all");
    if (first) { setBrandId(next); setModelId(first.id); setViewId(first.views[0]?.id ?? ""); setSelection(null); }
  }
  function applyScopeModel(next: string) {
    setScopeModelId(next); setCategory("all");
    if (next === "all") {
      if (scopeBrandId === "all") return;
      const first = (registry.modelsByBrand.get(scopeBrandId) ?? [])[0];
      if (first) { setBrandId(first.brandId); setModelId(first.id); setViewId(first.views[0]?.id ?? ""); setSelection(null); }
      return;
    }
    const m = registry.modelById.get(next); if (!m) return;
    setBrandId(m.brandId); setModelId(m.id); setViewId(m.views[0]?.id ?? ""); setSelection(null);
  }
  function selectModule(moduleId: string) { setSelection({ kind: "module", id: moduleId, modelId: model.id }); setMobileTab("detail"); }
  function openRecord(record: PartRecord) {
    setBrandId(record.brand.id); setModelId(record.model.id);
    setViewId(partViewId(record.model, record.part.id));
    setSelection({ kind: "part", id: record.part.id, modelId: record.model.id });
    setScopeBrandId(record.brand.id); setScopeModelId(record.model.id); setMobileTab("detail");
  }
  function openPart(part: Part) { setViewId(partViewId(model, part.id)); setSelection({ kind: "part", id: part.id, modelId: model.id }); setMobileTab("detail"); }
  function locateSelection() { if (!selectedModule) return; setViewId(moduleViewId(model, selectedModule.id)); setMobileTab("stage"); }
  function submitSearch(e: FormEvent) { e.preventDefault(); }
  function onSearchKeyDown(e: KeyboardEvent<HTMLInputElement>) { if (e.key === "Escape") setQuery(""); }

  return (
    <div className="atlas">
      <header className="at-header">
        <div className="at-header-top">
          <Link className="at-logo" to="/" aria-label="返回色谱质谱通用平台首页">
            <span className="at-logo-mark">
              <svg viewBox="0 0 44 44" width="38" height="38" aria-hidden="true">
                <rect width="44" height="44" rx="3" fill="#0e1214" stroke="#3a4245" />
                <path d="M7 31h5c1.5 0 2-.7 2.4-3 .8-5 2-8 3.5-8s2.8 3 3.6 8c.4 2.3.9 3 2.4 3h3.5c1.3 0 1.8-.6 2.2-2.4.7-3.3 1.6-5.2 2.7-5.2s2 1.9 2.7 5.2c.4 1.8.9 2.4 2.2 2.4H37" fill="none" stroke="#e0642a" strokeWidth="2" strokeLinecap="round" />
                <path d="M7 13h30" stroke="#4b5355" />
              </svg>
            </span>
            <span className="at-logo-copy"><strong>PARTS ATLAS</strong><small>通用图形化零件定位</small></span>
          </Link>
          <nav className="at-brands" aria-label="品牌切换">
            {registry.brands.map((item) => {
              const count = registry.modelsByBrand.get(item.id)?.length ?? 0;
              return (
                <button key={item.id} type="button" className={`at-brand${item.id === brand.id ? " is-active" : ""}`} onClick={() => applyBrand(item.id)} aria-pressed={item.id === brand.id}>
                  <span className={`at-status-dot at-status-${item.status}`} />{item.shortName}<small>{count}</small>
                </button>
              );
            })}
          </nav>
          <div className="at-header-actions">
            <form className="at-search" onSubmit={submitSearch} role="search">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
              <input value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={onSearchKeyDown} placeholder="零件号 / 名称 / 品牌 / 型号" aria-label="联动搜索零件" />
              {query && <button type="button" className="at-search-clear" onClick={() => setQuery("")} aria-label="清除搜索">×</button>}
            </form>
            <Link className="at-doc-tag" to="/atlas/architecture">数据模型</Link>
            <Link className="at-doc-tag" to="/">返回门户</Link>
          </div>
        </div>
        <div className="at-header-sub">
          <div className="at-model-picker">
            <span className="at-eyebrow">当前机型</span>
            <label className="at-select-wrap">
              <select value={model.id} onChange={(e) => applyModel(e.target.value)} aria-label="切换仪器型号">
                {models.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            </label>
            <span className={`at-prov at-prov-${model.provenance?.confidence ?? "verified"}`}>
              {model.provenance?.confidence === "inferred" ? "部分资料未核实" : "官方资料已核对"}
            </span>
          </div>
          <div className="at-header-meta">
            <span>{models.length} 个型号</span><span>{model.parts.length} 个零件</span><span>{model.views.length} 个视图</span>
            <Link to="/atlas/architecture">来源与口径 →</Link>
          </div>
        </div>
      </header>

      <div className="at-mobile-tabs">
        {([["stage", "结构图"], ["index", "零件清单"], ["detail", "详情"]] as const).map(([key, label]) => (
          <button key={key} type="button" className={mobileTab === key ? "is-active" : ""} onClick={() => setMobileTab(key)}>{label}</button>
        ))}
      </div>

      <div className={`at-workspace at-mobile-${mobileTab}`}>
        <aside className="at-index at-panel" aria-label="零件清单">
          <div className="at-panel-head">
            <div>
              <span className="at-eyebrow">{query ? "LINKED SEARCH" : "PARTS INDEX"}</span>
              <h2>{query ? "联动搜索结果" : "零件清单"}</h2>
              {!query && <small className="at-scope-summary">{scopeBrandLabel} · {scopeModelLabel}</small>}
            </div>
            <span className="at-count-pill">{query ? hits.length : listedRecords.length}</span>
          </div>
          <div className="at-scope-bar">
            <label className="at-scope-field">
              <span>品牌筛选</span>
              <select value={scopeBrandId} onChange={(e) => applyScopeBrand(e.target.value)} aria-label="按品牌筛选">
                <option value="all">全部品牌</option>
                {scopeBrands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </label>
            <label className="at-scope-field">
              <span>型号联动</span>
              <select value={scopeModelId} onChange={(e) => applyScopeModel(e.target.value)} aria-label="按型号筛选">
                <option value="all">全部型号</option>
                {scopeModels.map((m) => <option key={m.id} value={m.id}>{scopeBrandId === "all" ? `${registry.brandById.get(m.brandId)?.shortName ?? ""} ${m.shortName}` : m.name}</option>)}
              </select>
            </label>
          </div>

          {query ? (
            <div className="at-search-results">
              <div className="at-search-banner"><span>范围：{searchScopeText}</span><span>{hits.length} 个结果</span></div>
              {hits.length === 0 && (
                <div className="at-empty-list">
                  <p>当前范围内没有匹配零件。</p>
                  <small>可将品牌切换为“全部品牌”，或缩短关键词。</small>
                  {scopeBrandId !== "all" && <button type="button" className="at-button" onClick={() => { setScopeBrandId("all"); setScopeModelId("all"); }}>在全部品牌中搜索</button>}
                </div>
              )}
              {hits.map((hit) => {
                const avail = availabilityOf(hit.part);
                return (
                  <button type="button" className="at-search-hit" key={`${hit.model.id}-${hit.part.id}`} onClick={() => openRecord(hit)}>
                    <span className="at-hit-brand" style={{ background: hit.brand.theme.accent }} />
                    <span className="at-hit-main">
                      <span className="at-part-name">{hit.part.name}</span>
                      <span className="at-part-sku">{hit.part.partNumber}</span>
                      <span className="at-part-scope">{hit.brand.shortName} · {hit.model.shortName}</span>
                    </span>
                    <span className={`at-avail at-avail-${avail.tone}`}>{avail.label}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <>
              <div className="at-filter-chips" role="group" aria-label="按零件类别筛选">
                <button type="button" className={category === "all" ? "is-active" : ""} onClick={() => setCategory("all")}>全部</button>
                {categories.map((c) => <button type="button" key={c} className={category === c ? "is-active" : ""} onClick={() => setCategory(c)}>{c}</button>)}
              </div>
              <div className="at-part-groups">
                {grouped.length === 0 && <div className="at-empty-list"><p>该筛选下暂无零件。</p><small>尝试切换品牌、型号或零件类别。</small></div>}
                {grouped.map(([group, records]) => (
                  <section className="at-part-group" key={group}>
                    <h3>{group}<span>{records.length}</span></h3>
                    {records.map((record) => {
                      const part = record.part;
                      const active = selection?.kind === "part" && selection.id === part.id && selection.modelId === record.model.id;
                      return (
                        <button type="button" key={`${record.model.id}-${part.id}`} className={`at-part-row${active ? " is-selected" : ""}`} onClick={() => openRecord(record)} aria-pressed={active}>
                          <span className="at-part-glyph"><PartGlyph glyph={part.glyph} size={30} /></span>
                          <span className="at-part-main">
                            <span className="at-part-name">{part.name}</span>
                            <span className="at-part-sku">{part.partNumber}</span>
                            {scopeModelId === "all" && <span className="at-part-scope">{record.brand.shortName} · {record.model.shortName}</span>}
                          </span>
                          <span className={`at-avail-dot at-avail-dot-${availabilityOf(part).tone}`} title={availabilityOf(part).label} />
                        </button>
                      );
                    })}
                  </section>
                ))}
              </div>
            </>
          )}
        </aside>

        <main className="at-stage">
          <div className="at-stage-head">
            <div className="at-stage-title">
              <span className="at-eyebrow">{brand.shortName} / {model.kind}</span>
              <h1>{model.shortName}</h1>
              <p>{model.summary}</p>
            </div>
            <div className="at-view-tabs" role="tablist" aria-label="结构视图">
              {model.views.map((v) => (
                <button key={v.id} type="button" role="tab" aria-selected={v.id === view.id} className={v.id === view.id ? "is-active" : ""} onClick={() => { setViewId(v.id); setSelection(null); }}>{v.label}</button>
              ))}
            </div>
          </div>

          <SchematicCanvas model={model} view={view} selectedModuleId={activeModuleId} accent={brand.theme.accent} onSelectModule={selectModule} />
          <div className="at-canvas-swipe">← 左右滑动查看完整结构图 →</div>

          <div className="at-canvas-hud">
            <span>结构说明：{view.caption}</span>
            {references?.note && <span className="at-hud-note">· {references.note}</span>}
          </div>

          <div className="at-legend at-stage-legend">
            {view.hotspots.map((hotspot, index) => {
              const module = model.modules.find((m) => m.id === hotspot.moduleId);
              const active = hotspot.moduleId === activeModuleId;
              return (
                <button key={hotspot.id} type="button" className={`at-legend-item${active ? " is-active" : ""}`} onClick={() => selectModule(hotspot.moduleId)}>
                  <span className="at-legend-dot">{String(index + 1).padStart(2, "0")}</span>
                  <span>{module?.name ?? hotspot.label}</span>
                  <small>{model.parts.filter((p) => p.moduleIds.includes(hotspot.moduleId)).length}</small>
                </button>
              );
            })}
            <span className="at-legend-sep" aria-hidden="true" />
            <span className="at-legend-note">
              <i className="at-legend-swatch" /> 中性模块
              <i className="at-legend-swatch at-legend-swatch-dark" /> 检测/光学
              <i className="at-legend-swatch at-legend-swatch-accent" /> 选中单元
            </span>
          </div>
        </main>

        <aside className="at-detail at-panel" aria-label="详细信息">
          <div className="at-detail-inner">
            {selection?.kind === "part" && selectedPart ? (
              <>
                <div className="at-detail-head"><span className="at-detail-category">{selectedPart.category}</span><button type="button" className="at-text-link" onClick={() => setSelection(null)}>型号总览</button></div>
                <div className="at-part-hero">
                  <span className="at-part-hero-glyph"><PartGlyph glyph={selectedPart.glyph} size={44} /></span>
                  <div><h2>{selectedPart.name}</h2><span className="at-sku">{selectedPart.partNumber}</span></div>
                </div>
                <div className="at-detail-actions">
                  <span className="at-price">{money(selectedPart.price)}</span>
                  <span className={`at-avail at-avail-${availabilityOf(selectedPart).tone}`}>{availabilityOf(selectedPart).label}</span>
                  <button type="button" className="at-button at-button-primary" onClick={locateSelection}>在图中定位</button>
                </div>
                <p className="at-copy">{selectedPart.description}</p>
                {selectedPart.moduleIds.length > 0 && (
                  <div className="at-detail-section"><h3>所属功能单元</h3>
                    <div className="at-chip-row">
                      {selectedPart.moduleIds.map((mid) => { const m = model.modules.find((x) => x.id === mid); return m ? <button type="button" key={mid} className="at-role-tag" onClick={() => selectModule(mid)}>{m.name}</button> : null; })}
                    </div>
                  </div>
                )}
                {selectedPart.specs && selectedPart.specs.length > 0 && (
                  <div className="at-detail-section"><h3>规格与适配</h3>
                    <dl className="at-spec-list">{selectedPart.specs.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl>
                  </div>
                )}
                {selectedPart.fits && selectedPart.fits.length > 0 && (
                  <div className="at-detail-section"><h3>适配机型</h3>
                    <ul className="at-fit-list">{selectedPart.fits.map((id) => { const fit = registry.modelById.get(id); return fit ? <li key={id} className="at-fit-row"><span>{fit.name}</span><button type="button" className="at-fit-action" onClick={() => applyModel(fit.id)}>切换</button></li> : null; })}</ul>
                  </div>
                )}
                <div className="at-docs-callout">零件号与适配信息以厂商最新目录为准；本页用于结构理解与维护定位，不构成报价或供货承诺。</div>
              </>
            ) : selectedModule && knowledge ? (
              <>
                <div className="at-detail-head"><span className="at-detail-category">功能单元 · {selectedModule.role}</span><button type="button" className="at-text-link" onClick={() => setSelection(null)}>型号总览</button></div>
                <h2>{selectedModule.name}</h2>
                <p className="at-copy">{selectedModule.description}</p>
                <div className="at-detail-actions">
                  <span className="at-role-tag">{selectedModule.shortName}</span>
                  <span className="at-prov at-prov-verified">{model.parts.filter((p) => p.moduleIds.includes(selectedModule.id)).length} 个相关零件</span>
                  <button type="button" className="at-button at-button-primary" onClick={locateSelection}>在图中定位</button>
                </div>
                <div className="at-detail-section"><h3>关键件构成</h3><ul className="at-checklist">{knowledge.components.map((c) => <li key={c}>{c}</li>)}</ul></div>
                <div className="at-detail-section"><h3>维护要点</h3><ul className="at-checklist">{knowledge.maintenance.map((c) => <li key={c}>{c}</li>)}</ul></div>
                {model.parts.some((p) => p.moduleIds.includes(selectedModule.id)) && (
                  <div className="at-detail-section"><h3>可定位零件</h3>
                    <div className="at-module-parts">
                      {model.parts.filter((p) => p.moduleIds.includes(selectedModule.id)).map((part) => (
                        <button key={part.id} type="button" className="at-module-part" onClick={() => openPart(part)}>
                          <span className="at-module-part-glyph"><PartGlyph glyph={part.glyph} size={28} /></span>
                          <span className="at-module-part-copy"><strong>{part.name}</strong><small>{part.partNumber}</small></span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {references && (
                  <div className="at-detail-section"><h3>官方资料</h3>
                    <div className="at-link-list">{references.official.map((o) => <a key={o.url} className="at-doc-link" href={o.url} target="_blank" rel="noreferrer">{o.label} ↗</a>)}</div>
                    {references.conflicts && <div className="at-docs-callout"><strong>口径差异：</strong><ul>{references.conflicts.map((c) => <li key={c}>{c}</li>)}</ul></div>}
                  </div>
                )}
                <div className="at-docs-callout">{SOURCE_POLICY}</div>
              </>
            ) : (
              <>
                <div className="at-detail-head"><span className="at-detail-category">型号总览</span><span className="at-prov at-prov-verified">{model.parts.length} 个零件</span></div>
                <h2>{model.name}</h2>
                <p className="at-copy">{model.summary}</p>
                {model.provenance?.note && <div className="at-prov-note"><strong>资料来源：</strong>{model.provenance.note}</div>}
                <div className="at-detail-section"><h3>功能单元</h3>
                  <div className="at-hierarchy">
                    {model.modules.map((m) => {
                      const count = model.parts.filter((p) => p.moduleIds.includes(m.id)).length;
                      return <button key={m.id} type="button" className="at-hierarchy-node" onClick={() => selectModule(m.id)}><span><strong>{m.name}</strong><small>{m.shortName} · {m.role}</small></span><span className="at-count-pill">{count}</span></button>;
                    })}
                  </div>
                </div>
                {model.specs.length > 0 && (
                  <div className="at-detail-section"><h3>关键规格</h3><dl className="at-spec-list">{model.specs.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl></div>
                )}
                {references && (
                  <div className="at-detail-section"><h3>官方资料</h3><div className="at-link-list">{references.official.slice(0, 3).map((o) => <a key={o.url} className="at-doc-link" href={o.url} target="_blank" rel="noreferrer">{o.label} ↗</a>)}</div></div>
                )}
                <div className="at-docs-callout">{SOURCE_POLICY}</div>
              </>
            )}
          </div>
        </aside>
      </div>

      <footer className="at-footer">
        <div><strong>PARTS ATLAS</strong> · {registry.stats.brands} 个品牌 / {registry.stats.models} 个型号 / {registry.stats.parts} 个零件 / {registry.stats.hotspots} 个热点</div>
        <div className="at-footer-links"><Link to="/atlas/architecture">数据模型与扩展</Link><Link to="/about">关于本站</Link><span>{STATUS_LABEL.live} · 官方资料优先</span></div>
      </footer>
    </div>
  );
}
