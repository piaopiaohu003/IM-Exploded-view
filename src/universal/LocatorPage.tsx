import { useEffect, useMemo, useState, type FormEvent, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { PartGlyph } from "./components/PartGlyph";
import { SchematicCanvas } from "./components/SchematicCanvas";
import {
  moduleKnowledge,
  modelReferences,
  SOURCE_POLICY,
} from "./knowledge";
import { moduleViewId, partViewId, registry, searchParts } from "./schema";
import type { Availability, Part, PartRecord } from "./types";
import "./universal.css";

type Selection = { kind: "module"; id: string; modelId: string } | { kind: "part"; id: string; modelId: string } | null;

const AVAILABILITY: Record<Availability, { label: string; tone: string }> = {
  "in-stock": { label: "现货", tone: "ok" },
  "lead-time": { label: "订货", tone: "warn" },
  quote: { label: "询价", tone: "muted" },
};

const STATUS_LABEL: Record<string, string> = {
  live: "已接入",
  preview: "预览",
  planned: "规划",
};

const money = (value?: number) =>
  typeof value === "number" ? `¥${value.toLocaleString("zh-CN")}` : "询价";

const availabilityOf = (part: Part) => AVAILABILITY[part.availability ?? "quote"];

export function LocatorPage() {
  const liveBrand = registry.brands.find((brand) => brand.status === "live") ?? registry.brands[0];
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
  const view = model.views.find((item) => item.id === viewId) ?? model.views[0];

  useEffect(() => {
    document.title = `${model.name} · 图形化零件定位 | 色谱质谱通用平台`;
  }, [model.name]);

  const selectedPart = selection?.kind === "part" ? model.parts.find((part) => part.id === selection.id) : undefined;
  const selectedModule =
    selection?.kind === "module"
      ? model.modules.find((module) => module.id === selection.id)
      : selectedPart
        ? model.modules.find((module) => selectedPart.moduleIds.includes(module.id))
        : undefined;
  const activeModuleId = selectedModule?.id;

  const scopeBrands = useMemo(
    () => registry.brands.filter((item) => (registry.modelsByBrand.get(item.id)?.length ?? 0) > 0),
    [],
  );

  const scopeModels = useMemo(() => {
    if (scopeBrandId === "all") {
      return scopeBrands.flatMap((item) => registry.modelsByBrand.get(item.id) ?? []);
    }
    return registry.modelsByBrand.get(scopeBrandId) ?? [];
  }, [scopeBrandId, scopeBrands]);

  const scopeRecords = useMemo(
    () =>
      registry.partRecords.filter((record) => {
        if (record.brand.status === "planned") return false;
        if (scopeBrandId !== "all" && record.brand.id !== scopeBrandId) return false;
        if (scopeModelId !== "all" && record.model.id !== scopeModelId) return false;
        return true;
      }),
    [scopeBrandId, scopeModelId],
  );

  const hits = useMemo(
    () =>
      searchParts(registry, query).filter((hit) =>
        scopeRecords.some(
          (record) => record.part.id === hit.part.id && record.model.id === hit.model.id,
        ),
      ),
    [query, scopeRecords],
  );

  const categories = useMemo(
    () => Array.from(new Set(scopeRecords.map((record) => record.part.category))),
    [scopeRecords],
  );

  const listedRecords = useMemo(
    () => scopeRecords.filter((record) => category === "all" || record.part.category === category),
    [scopeRecords, category],
  );

  const grouped = useMemo(() => {
    const map = new Map<string, PartRecord[]>();
    for (const record of listedRecords) {
      const list = map.get(record.part.category) ?? [];
      list.push(record);
      map.set(record.part.category, list);
    }
    return Array.from(map.entries());
  }, [listedRecords]);

  const scopeBrandLabel =
    scopeBrandId === "all" ? "全部品牌" : registry.brandById.get(scopeBrandId)?.shortName ?? "";
  const scopeModelLabel =
    scopeModelId === "all" ? "全部型号" : registry.modelById.get(scopeModelId)?.shortName ?? "";

  const references = modelReferences[model.id];
  const knowledge = selectedModule ? moduleKnowledge(model.id, selectedModule.id) : null;

  function applyBrand(nextBrandId: string) {
    const nextModels = registry.modelsByBrand.get(nextBrandId) ?? [];
    const nextModel = nextModels[0];
    setBrandId(nextBrandId);
    if (nextModel) {
      setModelId(nextModel.id);
      setViewId(nextModel.views[0]?.id ?? "");
    }
    setSelection(null);
    setCategory("all");
    setMobileTab("stage");
    setScopeBrandId(nextBrandId);
    setScopeModelId(nextModel?.id ?? "all");
  }

  function applyModel(nextModelId: string) {
    const next = registry.modelById.get(nextModelId);
    if (!next) return;
    setBrandId(next.brandId);
    setModelId(next.id);
    setViewId(next.views[0]?.id ?? "");
    setSelection(null);
    setCategory("all");
    setMobileTab("stage");
    setScopeBrandId(next.brandId);
    setScopeModelId(next.id);
  }

  function applyScopeBrand(nextScopeId: string) {
    setScopeBrandId(nextScopeId);
    setCategory("all");
    if (nextScopeId === "all") {
      setScopeModelId("all");
      return;
    }
    const nextModel = (registry.modelsByBrand.get(nextScopeId) ?? [])[0];
    setScopeModelId(nextModel?.id ?? "all");
    if (nextModel) {
      setBrandId(nextScopeId);
      setModelId(nextModel.id);
      setViewId(nextModel.views[0]?.id ?? "");
      setSelection(null);
    }
  }

  function applyScopeModel(nextScopeId: string) {
    setScopeModelId(nextScopeId);
    setCategory("all");
    if (nextScopeId === "all") {
      if (scopeBrandId === "all") return;
      const first = (registry.modelsByBrand.get(scopeBrandId) ?? [])[0];
      if (first) {
        setBrandId(first.brandId);
        setModelId(first.id);
        setViewId(first.views[0]?.id ?? "");
        setSelection(null);
      }
      return;
    }
    const next = registry.modelById.get(nextScopeId);
    if (!next) return;
    setBrandId(next.brandId);
    setModelId(next.id);
    setViewId(next.views[0]?.id ?? "");
    setSelection(null);
  }

  function selectModule(moduleId: string) {
    setSelection({ kind: "module", id: moduleId, modelId: model.id });
    setMobileTab("detail");
  }

  function openRecord(record: PartRecord) {
    setBrandId(record.brand.id);
    setModelId(record.model.id);
    setViewId(partViewId(record.model, record.part.id));
    setSelection({ kind: "part", id: record.part.id, modelId: record.model.id });
    setScopeBrandId(record.brand.id);
    setScopeModelId(record.model.id);
    setMobileTab("detail");
  }

  function openPart(part: Part) {
    setViewId(partViewId(model, part.id));
    setSelection({ kind: "part", id: part.id, modelId: model.id });
    setMobileTab("detail");
  }

  function locateSelection() {
    if (!selectedModule) return;
    setViewId(moduleViewId(model, selectedModule.id));
    setMobileTab("stage");
  }

  function submitSearch(event: FormEvent) {
    event.preventDefault();
  }

  function onSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") setQuery("");
  }

  const searchScopeText =
    scopeBrandId === "all" ? "全品牌检索" : `${scopeBrandLabel} · ${scopeModelLabel}`;

  return (
    <div className="atlas">
      <header className="at-header">
        <div className="at-header-top">
          <Link className="at-logo" to="/" aria-label="返回色谱质谱通用平台首页">
            <span className="at-logo-mark">
              <svg viewBox="0 0 44 44" width="38" height="38" aria-hidden="true">
                <rect width="44" height="44" rx="3" fill="#0e1214" stroke="#3a4245" />
                <path
                  d="M7 31h5c1.5 0 2-.7 2.4-3 .8-5 2-8 3.5-8s2.8 3 3.6 8c.4 2.3.9 3 2.4 3h3.5c1.3 0 1.8-.6 2.2-2.4.7-3.3 1.6-5.2 2.7-5.2s2 1.9 2.7 5.2c.4 1.8.9 2.4 2.2 2.4H37"
                  fill="none"
                  stroke="#e0642a"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path d="M7 13h30" stroke="#4b5355" />
              </svg>
            </span>
            <span className="at-logo-copy">
              <strong>PARTS ATLAS</strong>
              <small>通用图形化零件定位</small>
            </span>
          </Link>

          <nav className="at-brands" aria-label="品牌切换">
            {registry.brands.map((item) => {
              const count = registry.modelsByBrand.get(item.id)?.length ?? 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`at-brand${item.id === brand.id ? " is-active" : ""}`}
                  onClick={() => applyBrand(item.id)}
                  aria-pressed={item.id === brand.id}
                >
                  <span className={`at-status-dot at-status-${item.status}`} />
                  {item.shortName}
                  <small>{count}</small>
                </button>
              );
            })}
          </nav>

          <div className="at-header-actions">
            <form className="at-search" onSubmit={submitSearch} role="search">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" />
              </svg>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={onSearchKeyDown}
                placeholder="零件号 / 名称 / 品牌 / 型号"
                aria-label="联动搜索零件"
              />
              {query && (
                <button type="button" className="at-search-clear" onClick={() => setQuery("")} aria-label="清除搜索">
                  ×
                </button>
              )}
            </form>
            <Link className="at-doc-tag" to="/atlas/architecture">
              数据模型
            </Link>
            <Link className="at-doc-tag" to="/">
              返回门户
            </Link>
          </div>
        </div>

        <div className="at-header-sub">
          <div className="at-model-picker">
            <span className="at-eyebrow">当前机型</span>
            <label className="at-select-wrap">
              <select value={model.id} onChange={(event) => applyModel(event.target.value)} aria-label="切换仪器型号">
                {models.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
            <span className={`at-prov at-prov-${model.provenance?.confidence ?? "verified"}`}>
              {model.provenance?.confidence === "inferred" ? "部分资料未核实" : "官方资料已核对"}
            </span>
          </div>
          <div className="at-header-meta">
            <span>{models.length} 个型号</span>
            <span>{model.parts.length} 个零件</span>
            <span>{model.views.length} 个视图</span>
            <Link to="/atlas/architecture">来源与口径 →</Link>
          </div>
        </div>
      </header>

      <div className="at-mobile-tabs">
        {(
          [
            ["stage", "结构图"],
            ["index", "零件清单"],
            ["detail", "详情"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={mobileTab === key ? "is-active" : ""}
            onClick={() => setMobileTab(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={`at-workspace at-mobile-${mobileTab}`}>
        <aside className="at-index at-panel" aria-label="零件清单">
          <div className="at-panel-head">
            <div>
              <span className="at-eyebrow">{query ? "LINKED SEARCH" : "PARTS INDEX"}</span>
              <h2>{query ? "联动搜索结果" : "零件清单"}</h2>
              {!query && (
                <small className="at-scope-summary">
                  {scopeBrandLabel} · {scopeModelLabel}
                </small>
              )}
            </div>
            <span className="at-count-pill">{query ? hits.length : listedRecords.length}</span>
          </div>

          <div className="at-scope-bar">
            <label className="at-scope-field">
              <span>品牌筛选</span>
              <select value={scopeBrandId} onChange={(event) => applyScopeBrand(event.target.value)} aria-label="按品牌筛选">
                <option value="all">全部品牌</option>
                {scopeBrands.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="at-scope-field">
              <span>型号联动</span>
              <select value={scopeModelId} onChange={(event) => applyScopeModel(event.target.value)} aria-label="按型号筛选">
                <option value="all">全部型号</option>
                {scopeModels.map((item) => (
                  <option key={item.id} value={item.id}>
                    {scopeBrandId === "all"
                      ? `${registry.brandById.get(item.brandId)?.shortName ?? ""} ${item.shortName}`
                      : item.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {query ? (
            <div className="at-search-results">
              <div className="at-search-banner">
                <span>范围：{searchScopeText}</span>
                <span>{hits.length} 个结果</span>
              </div>
              {hits.length === 0 && (
                <div className="at-empty-list">
                  <p>当前范围内没有匹配零件。</p>
                  <small>可将品牌切换为“全部品牌”，或缩短关键词。</small>
                  {scopeBrandId !== "all" && (
                    <button
                      type="button"
                      className="at-button"
                      onClick={() => {
                        setScopeBrandId("all");
                        setScopeModelId("all");
                      }}
                    >
                      在全部品牌中搜索
                    </button>
                  )}
                </div>
              )}
              {hits.map((hit) => {
                const avail = availabilityOf(hit.part);
                return (
                  <button
                    type="button"
                    className="at-search-hit"
                    key={`${hit.model.id}-${hit.part.id}`}
                    onClick={() => openRecord(hit)}
                  >
                    <span className="at-hit-brand" style={{ background: hit.brand.theme.accent }} />
                    <span className="at-hit-main">
                      <span className="at-part-name">{hit.part.name}</span>
                      <span className="at-part-sku">{hit.part.partNumber}</span>
                      <span className="at-part-scope">
                        {hit.brand.shortName} · {hit.model.shortName}
                      </span>
                    </span>
                    <span className={`at-avail at-avail-${avail.tone}`}>{avail.label}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <>
              <div className="at-filter-chips" role="group" aria-label="按零件类别筛选">
                <button type="button" className={category === "all" ? "is-active" : ""} onClick={() => setCategory("all")}>
                  全部
                </button>
                {categories.map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={category === item ? "is-active" : ""}
                    onClick={() => setCategory(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="at-part-groups">
                {grouped.length === 0 && (
                  <div className="at-empty-list">
                    <p>该筛选下暂无零件。</p>
                    <small>尝试切换品牌、型号或零件类别。</small>
                  </div>
                )}
                {grouped.map(([group, records]) => (
                  <section className="at-part-group" key={group}>
                    <h3>
                      {group}
                      <span>{records.length}</span>
                    </h3>
                    {records.map((record) => {
                      const part = record.part;
                      const active =
                        selection?.kind === "part" &&
                        selection.id === part.id &&
                        selection.modelId === record.model.id;
                      return (
                        <button
                          type="button"
                          key={`${record.model.id}-${part.id}`}
                          className={`at-part-row${active ? " is-selected" : ""}`}
                          onClick={() => openRecord(record)}
                          aria-pressed={active}
                        >
                          <span className="at-part-glyph">
                            <PartGlyph glyph={part.glyph} size={30} />
                          </span>
                          <span className="at-part-main">
                            <span className="at-part-name">{part.name}</span>
                            <span className="at-part-sku">{part.partNumber}</span>
                            {scopeModelId === "all" && (
                              <span className="at-part-scope">
                                {record.brand.shortName} · {record.model.shortName}
                              </span>
                            )}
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
              <span className="at-eyebrow">
                {brand.shortName} / {model.kind}
              </span>
              <h1>{model.shortName}</h1>
              <p>{model.summary}</p>
            </div>
            <div className="at-view-tabs" role="tablist" aria-label="结构视图">
              {model.views.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={item.id === view.id}
                  className={item.id === view.id ? "is-active" : ""}
                  onClick={() => {
                    setViewId(item.id);
                    setSelection(null);
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <SchematicCanvas
            model={model}
            view={view}
            selectedModuleId={activeModuleId}
            onSelectModule={selectModule}
          />

          <div className="at-canvas-swipe">← 左右滑动查看完整结构图 →</div>

          <div className="at-canvas-hud">
            <span>结构说明：{view.caption}</span>
            {references?.note && <span className="at-hud-note">· {references.note}</span>}
          </div>

          <div className="at-legend at-stage-legend">
            {view.hotspots.map((hotspot, index) => {
              const module = model.modules.find((item) => item.id === hotspot.moduleId);
              const active = hotspot.moduleId === activeModuleId;
              return (
                <button
                  key={hotspot.id}
                  type="button"
                  className={`at-legend-item${active ? " is-active" : ""}`}
                  onClick={() => selectModule(hotspot.moduleId)}
                >
                  <span className="at-legend-dot">{String(index + 1).padStart(2, "0")}</span>
                  <span>{module?.name ?? hotspot.label}</span>
                  <small>{model.parts.filter((part) => part.moduleIds.includes(hotspot.moduleId)).length}</small>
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
                <div className="at-detail-head">
                  <span className="at-detail-category">{selectedPart.category}</span>
                  <button type="button" className="at-text-link" onClick={() => setSelection(null)}>
                    型号总览
                  </button>
                </div>
                <div className="at-part-hero">
                  <span className="at-part-hero-glyph">
                    <PartGlyph glyph={selectedPart.glyph} size={44} />
                  </span>
                  <div>
                    <h2>{selectedPart.name}</h2>
                    <span className="at-sku">{selectedPart.partNumber}</span>
                  </div>
                </div>
                <div className="at-detail-actions">
                  <span className="at-price">{money(selectedPart.price)}</span>
                  <span className={`at-avail at-avail-${availabilityOf(selectedPart).tone}`}>
                    {availabilityOf(selectedPart).label}
                  </span>
                  <button type="button" className="at-button at-button-primary" onClick={locateSelection}>
                    在图中定位
                  </button>
                </div>
                <p className="at-copy">{selectedPart.description}</p>

                {selectedPart.moduleIds.length > 0 && (
                  <div className="at-detail-section">
                    <h3>所属功能单元</h3>
                    <div className="at-chip-row">
                      {selectedPart.moduleIds.map((moduleId) => {
                        const module = model.modules.find((item) => item.id === moduleId);
                        if (!module) return null;
                        return (
                          <button
                            type="button"
                            key={moduleId}
                            className="at-role-tag"
                            onClick={() => selectModule(moduleId)}
                          >
                            {module.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {selectedPart.specs && selectedPart.specs.length > 0 && (
                  <div className="at-detail-section">
                    <h3>规格与适配</h3>
                    <dl className="at-spec-list">
                      {selectedPart.specs.map((spec) => (
                        <div key={spec.label}>
                          <dt>{spec.label}</dt>
                          <dd>{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                {selectedPart.fits && selectedPart.fits.length > 0 && (
                  <div className="at-detail-section">
                    <h3>适配机型</h3>
                    <ul className="at-fit-list">
                      {selectedPart.fits.map((id) => {
                        const fit = registry.modelById.get(id);
                        return fit ? (
                          <li key={id} className="at-fit-row">
                            <span>{fit.name}</span>
                            <button type="button" className="at-fit-action" onClick={() => applyModel(fit.id)}>
                              切换
                            </button>
                          </li>
                        ) : null;
                      })}
                    </ul>
                  </div>
                )}

                <div className="at-docs-callout">
                  零件号与适配信息以厂商最新目录为准；本页用于结构理解与维护定位，不构成报价或供货承诺。
                </div>
              </>
            ) : selectedModule && knowledge ? (
              <>
                <div className="at-detail-head">
                  <span className="at-detail-category">功能单元 · {selectedModule.role}</span>
                  <button type="button" className="at-text-link" onClick={() => setSelection(null)}>
                    型号总览
                  </button>
                </div>
                <h2>{selectedModule.name}</h2>
                <p className="at-copy">{selectedModule.description}</p>
                <div className="at-detail-actions">
                  <span className="at-role-tag">{selectedModule.shortName}</span>
                  <span className="at-prov at-prov-verified">
                    {model.parts.filter((part) => part.moduleIds.includes(selectedModule.id)).length} 个相关零件
                  </span>
                  <button type="button" className="at-button at-button-primary" onClick={locateSelection}>
                    在图中定位
                  </button>
                </div>

                <div className="at-detail-section">
                  <h3>关键件构成</h3>
                  <ul className="at-checklist">
                    {knowledge.components.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="at-detail-section">
                  <h3>维护要点</h3>
                  <ul className="at-checklist">
                    {knowledge.maintenance.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                {model.parts.some((part) => part.moduleIds.includes(selectedModule.id)) && (
                  <div className="at-detail-section">
                    <h3>可定位零件</h3>
                    <div className="at-module-parts">
                      {model.parts
                        .filter((part) => part.moduleIds.includes(selectedModule.id))
                        .map((part) => (
                          <button key={part.id} type="button" className="at-module-part" onClick={() => openPart(part)}>
                            <span className="at-module-part-glyph">
                              <PartGlyph glyph={part.glyph} size={28} />
                            </span>
                            <span className="at-module-part-copy">
                              <strong>{part.name}</strong>
                              <small>{part.partNumber}</small>
                            </span>
                          </button>
                        ))}
                    </div>
                  </div>
                )}

                {references && (
                  <div className="at-detail-section">
                    <h3>官方资料</h3>
                    <div className="at-link-list">
                      {references.official.map((item) => (
                        <a key={item.url} className="at-doc-link" href={item.url} target="_blank" rel="noreferrer">
                          {item.label} ↗
                        </a>
                      ))}
                    </div>
                    {references.conflicts && (
                      <div className="at-docs-callout">
                        <strong>口径差异：</strong>
                        <ul>
                          {references.conflicts.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                <div className="at-docs-callout">{SOURCE_POLICY}</div>
              </>
            ) : (
              <>
                <div className="at-detail-head">
                  <span className="at-detail-category">型号总览</span>
                  <span className="at-prov at-prov-verified">
                    {model.parts.length} 个零件
                  </span>
                </div>
                <h2>{model.name}</h2>
                <p className="at-copy">{model.summary}</p>

                {model.provenance?.note && (
                  <div className="at-prov-note">
                    <strong>资料来源：</strong>
                    {model.provenance.note}
                  </div>
                )}

                <div className="at-detail-section">
                  <h3>功能单元</h3>
                  <div className="at-hierarchy">
                    {model.modules.map((module) => {
                      const count = model.parts.filter((part) => part.moduleIds.includes(module.id)).length;
                      return (
                        <button key={module.id} type="button" className="at-hierarchy-node" onClick={() => selectModule(module.id)}>
                          <span>
                            <strong>{module.name}</strong>
                            <small>{module.shortName} · {module.role}</small>
                          </span>
                          <span className="at-count-pill">{count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {model.specs.length > 0 && (
                  <div className="at-detail-section">
                    <h3>关键规格</h3>
                    <dl className="at-spec-list">
                      {model.specs.map((spec) => (
                        <div key={spec.label}>
                          <dt>{spec.label}</dt>
                          <dd>{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                {references && (
                  <div className="at-detail-section">
                    <h3>官方资料</h3>
                    <div className="at-link-list">
                      {references.official.slice(0, 3).map((item) => (
                        <a key={item.url} className="at-doc-link" href={item.url} target="_blank" rel="noreferrer">
                          {item.label} ↗
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <div className="at-docs-callout">{SOURCE_POLICY}</div>
              </>
            )}
          </div>
        </aside>
      </div>

      <footer className="at-footer">
        <div>
          <strong>PARTS ATLAS</strong> · {registry.stats.brands} 个品牌 / {registry.stats.models} 个型号 /{" "}
          {registry.stats.parts} 个零件 / {registry.stats.hotspots} 个热点
        </div>
        <div className="at-footer-links">
          <Link to="/atlas/architecture">数据模型与扩展</Link>
          <Link to="/about">关于本站</Link>
          <span>{STATUS_LABEL.live} · 官方资料优先</span>
        </div>
      </footer>
    </div>
  );
}
