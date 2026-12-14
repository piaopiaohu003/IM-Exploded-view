import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRightIcon, CloseIcon, SearchIcon } from "../components/Icons";
import { registry } from "./data";
import { partViewId, searchParts, viewForModule } from "./schema";
import { SchematicCanvas } from "./components/SchematicCanvas";
import { PartGlyph } from "./components/PartGlyph";
import { AtlasLogo } from "./components/AtlasLogo";
import type {
  Availability,
  Brand,
  InstrumentModel,
  Part,
  PartRecord,
  Provenance,
  SearchHit,
} from "./types";

const AVAILABILITY: Record<Availability, { label: string; tone: string }> = {
  "in-stock": { label: "现货", tone: "ok" },
  "lead-time": { label: "3–5 天", tone: "warn" },
  quote: { label: "询价", tone: "muted" },
};

const PROVENANCE_LABEL: Record<Provenance["confidence"], string> = {
  verified: "目录核对",
  inferred: "推断数据",
  placeholder: "演示占位",
};

function formatPrice(price: number) {
  return `¥${price.toLocaleString("zh-CN")}`;
}

function ProvenanceTag({ provenance }: { provenance: Provenance }) {
  return (
    <span className={`at-prov at-prov-${provenance.confidence}`} title={provenance.note}>
      {PROVENANCE_LABEL[provenance.confidence]}
    </span>
  );
}

function AvailabilityTag({ availability }: { availability: Availability }) {
  const item = AVAILABILITY[availability];
  return <span className={`at-avail at-avail-${item.tone}`}>{item.label}</span>;
}

interface PartDetailProps {
  part: Part;
  model: InstrumentModel;
  onLocate: () => void;
  onSelectModule: (moduleId: string) => void;
  onOpenModel: (modelId: string) => void;
}

function PartDetail({ part, model, onLocate, onSelectModule, onOpenModel }: PartDetailProps) {
  const [copied, setCopied] = useState(false);
  const module = model.modules.find((item) => part.moduleIds.includes(item.id));

  async function copySku() {
    try {
      await navigator.clipboard.writeText(part.sku);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="at-detail-inner">
      <div className="at-detail-head">
        <span className="at-eyebrow">PART RECORD</span>
        <ProvenanceTag provenance={part.provenance} />
      </div>

      <div className="at-part-hero">
        <span className="at-part-hero-glyph">
          <PartGlyph glyph={part.glyph} size={52} />
        </span>
        <div>
          <p className="at-detail-category">{part.category}</p>
          <h2>{part.name}</h2>
          <button type="button" className="at-sku" onClick={copySku} aria-label={`复制零件号 ${part.sku}`}>
            <span>{part.sku}</span>
            <span className="at-copy">{copied ? "已复制" : "复制"}</span>
          </button>
        </div>
      </div>

      <div className="at-chip-row">
        <AvailabilityTag availability={part.availability} />
        {part.price !== undefined && <span className="at-price">{formatPrice(part.price)}<small> 参考价</small></span>}
      </div>

      <p className="at-summary">{part.summary}</p>

      {part.specs.length > 0 && (
        <section className="at-detail-section">
          <h3>规格</h3>
          <dl className="at-spec-list">
            {part.specs.map((spec) => (
              <div key={spec.label}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="at-detail-section">
        <h3>所属模块</h3>
        <div className="at-link-list">
          {part.moduleIds.map((moduleId) => {
            const item = model.modules.find((entry) => entry.id === moduleId);
            if (!item) return null;
            return (
              <button type="button" key={moduleId} className="at-link-row" onClick={() => onSelectModule(moduleId)}>
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.role}</small>
                </span>
                <ChevronRightIcon />
              </button>
            );
          })}
        </div>
      </section>

      <section className="at-detail-section">
        <h3>适配机型</h3>
        <div className="at-fit-list">
          {part.fits.map((modelId) => {
            const fitted = registry.modelById.get(modelId);
            if (!fitted) return null;
            const current = fitted.id === model.id;
            return (
              <button
                type="button"
                key={modelId}
                className={`at-fit-row${current ? " is-current" : ""}`}
                onClick={() => !current && onOpenModel(modelId)}
                disabled={current}
              >
                <span>
                  <strong>{fitted.name}</strong>
                  <small>{registry.brandById.get(fitted.brandId)?.name}</small>
                </span>
                <span className="at-fit-action">{current ? "当前机型" : "查看机型"}</span>
              </button>
            );
          })}
        </div>
      </section>

      {part.kit && (
        <section className="at-detail-section">
          <h3>包装内容</h3>
          <p className="at-body-copy">{part.kit}</p>
        </section>
      )}

      {part.notes && <p className="at-note">{part.notes}</p>}

      <section className="at-detail-section">
        <h3>数据来源</h3>
        <p className="at-body-copy">
          {part.provenance.source === "manufacturer-catalog"
            ? "厂商公开目录"
            : part.provenance.source === "distributor-catalog"
              ? "经销商公开目录"
              : "演示数据"}
          {part.provenance.note ? ` · ${part.provenance.note}` : ""}
        </p>
        {part.docs && part.docs.length > 0 && (
          <div className="at-doc-tags">
            {part.docs.map((doc) => (
              <span key={doc.label} className="at-doc-tag">
                {doc.type === "drawing" ? "图" : doc.type === "pdf" ? "PDF" : "页"} · {doc.label}
              </span>
            ))}
          </div>
        )}
      </section>

      <div className="at-detail-actions">
        <button type="button" className="at-button at-button-primary" onClick={onLocate}>
          在图中定位
        </button>
        {module && (
          <button type="button" className="at-button" onClick={() => onSelectModule(module.id)}>
            查看模块
          </button>
        )}
      </div>
    </div>
  );
}

interface ModuleDetailProps {
  model: InstrumentModel;
  moduleId: string;
  onSelectPart: (part: Part) => void;
  onSelectModule: (moduleId: string) => void;
}

function ModuleDetail({ model, moduleId, onSelectPart, onSelectModule }: ModuleDetailProps) {
  const module = model.modules.find((item) => item.id === moduleId);
  if (!module) return null;
  const parts = model.parts.filter((part) => part.moduleIds.includes(module.id));
  const related = model.modules.filter(
    (item) => item.id !== module.id && item.role === module.role,
  );

  return (
    <div className="at-detail-inner">
      <div className="at-detail-head">
        <span className="at-eyebrow">MODULE</span>
        <span className="at-role-tag">{module.role}</span>
      </div>
      <h2>{module.name}</h2>
      <p className="at-summary">{module.description}</p>

      <div className="at-stat-row">
        <div>
          <strong>{parts.length}</strong>
          <span>关联零件</span>
        </div>
        <div>
          <strong className="at-stat-code">{module.shortName}</strong>
          <span>模块代号</span>
        </div>
      </div>

      <section className="at-detail-section">
        <h3>该模块的零件</h3>
        {parts.length === 0 ? (
          <p className="at-empty-copy">该模块尚未关联零件，接入数据包时补充 part.moduleIds 即可。</p>
        ) : (
          <div className="at-module-parts">
            {parts.map((part) => (
              <button type="button" key={part.id} className="at-module-part" onClick={() => onSelectPart(part)}>
                <span className="at-module-part-glyph">
                  <PartGlyph glyph={part.glyph} size={30} />
                </span>
                <span className="at-module-part-copy">
                  <strong>{part.name}</strong>
                  <small>{part.sku}</small>
                </span>
                <AvailabilityTag availability={part.availability} />
              </button>
            ))}
          </div>
        )}
      </section>

      {related.length > 0 && (
        <section className="at-detail-section">
          <h3>同角色模块</h3>
          <div className="at-inline-links">
            {related.map((item) => (
              <button type="button" key={item.id} className="at-text-link" onClick={() => onSelectModule(item.id)}>
                {item.name}
              </button>
            ))}
          </div>
        </section>
      )}

      <p className="at-note">
        通过热点选中的模块会在图中高亮；从零件列表选择时会自动切换到该模块的首选视图。
      </p>
    </div>
  );
}

function ModelOverview({ model, brand }: { model: InstrumentModel; brand: Brand }) {
  return (
    <div className="at-detail-inner">
      <div className="at-detail-head">
        <span className="at-eyebrow">MODEL OVERVIEW</span>
        <ProvenanceTag provenance={model.provenance} />
      </div>
      <h2>{model.name}</h2>
      <p className="at-summary">{model.summary}</p>

      <div className="at-spec-grid">
        {model.specs.map((spec) => (
          <div key={spec.label}>
            <span>{spec.label}</span>
            <strong>{spec.value}</strong>
          </div>
        ))}
      </div>

      <section className="at-detail-section">
        <h3>定位方式</h3>
        <ol className="at-steps">
          <li>
            <span>01</span>
            从图形视图点击编号热点，或从左侧选择零件。
          </li>
          <li>
            <span>02</span>
            选中零件后自动切换到对应视图并高亮所属模块。
          </li>
          <li>
            <span>03</span>
            在详情中查看规格、适配机型与数据来源。
          </li>
        </ol>
      </section>

      <section className="at-detail-section">
        <h3>模块覆盖</h3>
        <div className="at-coverage">
          {model.modules.map((module) => {
            const count = model.parts.filter((part) => part.moduleIds.includes(module.id)).length;
            return (
              <div key={module.id}>
                <span>{module.name}</span>
                <strong>{count}</strong>
              </div>
            );
          })}
        </div>
      </section>

      <p className="at-note">{brand.note}</p>
    </div>
  );
}

interface SearchResultListProps {
  query: string;
  hits: SearchHit[];
  selectedId?: string;
  onOpen: (hit: SearchHit) => void;
  onClear: () => void;
}

function SearchResultList({ query, hits, selectedId, onOpen, onClear }: SearchResultListProps) {
  return (
    <div className="at-search-results">
      <div className="at-search-banner">
        <span>
          “{query}” · 跨 {registry.brands.filter((item) => item.status !== "planned").length} 个品牌
        </span>
        <button type="button" onClick={onClear} aria-label="清除搜索">
          <CloseIcon />
        </button>
      </div>
      {hits.length === 0 ? (
        <div className="at-empty-list">
          <p>没有匹配的零件。</p>
          <small>尝试 SKU、零件名、模块名或品牌名。</small>
        </div>
      ) : (
        hits.map((hit) => (
          <button
            type="button"
            key={hit.part.id}
            className={`at-search-hit${selectedId === hit.part.id ? " is-selected" : ""}`}
            onClick={() => onOpen(hit)}
          >
            <span className="at-hit-brand" style={{ background: hit.brand.theme.accent }} aria-hidden="true" />
            <span className="at-hit-main">
              <strong>{hit.part.name}</strong>
              <small>
                {hit.part.sku} · {hit.brand.shortName} {hit.model.shortName}
              </small>
            </span>
            <ChevronRightIcon />
          </button>
        ))
      )}
    </div>
  );
}

export function LocatorPage() {
  const liveBrand =
    registry.brands.find(
      (brand) => brand.status !== "planned" && (registry.modelsByBrand.get(brand.id)?.length ?? 0) > 0,
    ) ?? registry.brands[0];
  const initialModels = registry.modelsByBrand.get(liveBrand.id) ?? [];

  const [brandId, setBrandId] = useState(liveBrand.id);
  const [modelId, setModelId] = useState(initialModels[0]?.id ?? "");
  const [viewId, setViewId] = useState(initialModels[0]?.views[0]?.id ?? "");
  const [selection, setSelection] = useState<{ kind: "module" | "part"; id: string } | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [scopeBrandId, setScopeBrandId] = useState(liveBrand.id);
  const [scopeModelId, setScopeModelId] = useState(initialModels[0]?.id ?? "all");
  const searchRef = useRef<HTMLInputElement>(null);

  const brand = registry.brandById.get(brandId) ?? registry.brands[0];
  const models = registry.modelsByBrand.get(brand.id) ?? [];
  const model = models.find((item) => item.id === modelId) ?? models[0];
  const view = model ? model.views.find((item) => item.id === viewId) ?? model.views[0] : undefined;

  const selectedPart =
    model && selection?.kind === "part" ? model.parts.find((part) => part.id === selection.id) : undefined;
  const selectedModuleId =
    selection?.kind === "module" ? selection.id : selectedPart?.moduleIds[0];

  const hits = useMemo(() => searchParts(registry, query), [query]);

  const scopeBrands = useMemo(
    () =>
      registry.brands.filter(
        (item) => item.status !== "planned" && (registry.modelsByBrand.get(item.id)?.length ?? 0) > 0,
      ),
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

  function selectBrand(nextBrandId: string) {
    const nextModels = registry.modelsByBrand.get(nextBrandId) ?? [];
    setBrandId(nextBrandId);
    setModelId(nextModels[0]?.id ?? "");
    setViewId(nextModels[0]?.views[0]?.id ?? "");
    setSelection(null);
    setQuery("");
    setCategory("all");
    setScopeBrandId(nextBrandId);
    setScopeModelId(nextModels[0]?.id ?? "all");
  }

  function selectModel(nextModelId: string) {
    const next = registry.modelById.get(nextModelId);
    setModelId(nextModelId);
    setViewId(next?.views[0]?.id ?? "");
    setSelection(null);
    setQuery("");
    setCategory("all");
    if (next) {
      setScopeBrandId(next.brandId);
      setScopeModelId(next.id);
    }
  }

  function selectScopeBrand(nextScopeId: string) {
    setScopeBrandId(nextScopeId);
    setCategory("all");
    setQuery("");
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

  function selectScopeModel(nextScopeId: string) {
    setScopeModelId(nextScopeId);
    setCategory("all");
    setQuery("");
    if (nextScopeId === "all") {
      if (scopeBrandId === "all") return;
      const first = (registry.modelsByBrand.get(scopeBrandId) ?? [])[0];
      if (first) {
        setBrandId(scopeBrandId);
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

  function openRecord(record: PartRecord) {
    setBrandId(record.brand.id);
    setModelId(record.model.id);
    setViewId(partViewId(record.model, record.part.id));
    setSelection({ kind: "part", id: record.part.id });
    setQuery("");
    setCategory("all");
  }

  function openIndexRecord(record: PartRecord) {
    setScopeBrandId(record.brand.id);
    setScopeModelId(record.model.id);
    openRecord(record);
  }

  function selectView(nextViewId: string) {
    setViewId(nextViewId);
    setSelection(null);
  }

  function focusPart(part: Part) {
    if (!model) return;
    setSelection({ kind: "part", id: part.id });
    setCategory("all");
    const nextView = partViewId(model, part.id);
    if (nextView) setViewId(nextView);
  }

  function focusModule(moduleId: string, navigate = false) {
    setSelection({ kind: "module", id: moduleId });
    if (navigate && model) setViewId(viewForModule(model, moduleId));
  }

  function openSearchHit(hit: SearchHit) {
    setScopeBrandId(hit.brand.id);
    setScopeModelId(hit.model.id);
    openRecord(hit);
  }

  function openModel(nextModelId: string) {
    const next = registry.modelById.get(nextModelId);
    if (!next) return;
    const nextBrand = registry.brandById.get(next.brandId);
    if (nextBrand) setBrandId(nextBrand.id);
    setModelId(next.id);
    setViewId(next.views[0]?.id ?? "");
    setSelection(null);
    setQuery("");
    setCategory("all");
    setScopeBrandId(next.brandId);
    setScopeModelId(next.id);
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || target?.tagName === "SELECT";
      if (event.key === "/" && !typing) {
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === "Escape") {
        if (query) setQuery("");
        else setSelection(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [query]);

  const selectedModule =
    model && selectedModuleId ? model.modules.find((module) => module.id === selectedModuleId) : undefined;
  const series = model ? brand.series.find((item) => item.id === model.seriesId) : undefined;
  const announcement = selectedPart
    ? `已选择零件 ${selectedPart.name}`
    : selectedModule
      ? `已选择模块 ${selectedModule.name}`
      : model
        ? `已选择机型 ${model.name}`
        : "请选择品牌";

  return (
    <div className="atlas">
      <header className="at-header">
        <div className="at-header-top">
          <Link to="/" className="at-logo" aria-label="返回 Waters 重建站点">
            <AtlasLogo />
            <span className="at-logo-copy">
              <strong>PARTS ATLAS</strong>
              <small>色谱质谱通用零件定位</small>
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
                  onClick={() => selectBrand(item.id)}
                  aria-pressed={item.id === brand.id}
                  title={item.note}
                >
                  <span className={`at-status-dot at-status-${item.status}`} aria-hidden="true" />
                  {item.shortName}
                  <small>{count > 0 ? count : "待接入"}</small>
                </button>
              );
            })}
          </nav>

          <div className="at-header-actions">
            <div className="at-search">
              <SearchIcon />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜索全部品牌、型号、SKU 或零件名"
                aria-label="搜索全部品牌与型号的零件"
              />
              <kbd>/</kbd>
            </div>
            <Link className="at-doc-link" to="/atlas/architecture">
              数据模型
            </Link>
          </div>
        </div>

        <div className="at-header-sub">
          <div className="at-model-picker">
            <span className="at-eyebrow">当前机型</span>
            {models.length > 0 ? (
              <label className="at-select-wrap">
                <select
                  value={model?.id ?? ""}
                  onChange={(event) => selectModel(event.target.value)}
                  aria-label="选择仪器型号"
                >
                  {models.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <span className="at-muted">该品牌数据包待接入</span>
            )}
            {series && (
              <span className="at-crumb">
                {brand.name} <span aria-hidden="true">/</span> {series.name}
              </span>
            )}
          </div>

          <div className="at-header-meta">
            {model && (
              <>
                <span>{model.modules.length} 模块</span>
                <span>{model.parts.length} 零件</span>
                <span>{model.views.length} 视图</span>
                <ProvenanceTag provenance={model.provenance} />
              </>
            )}
          </div>
        </div>
      </header>

      {!model || !view ? (
        <main className="at-empty-brand">
          <div className="at-empty-card">
            <span className="at-eyebrow">ADAPTER REGISTERED · DATA PENDING</span>
            <h1>{brand.name} 已登记，等待数据包</h1>
            <p>{brand.note}</p>
            <div className="at-empty-grid">
              <div>
                <strong>01</strong>
                <span>品牌与系列已注册</span>
              </div>
              <div>
                <strong>02</strong>
                <span>机型 / 视图 / 零件待补充</span>
              </div>
              <div>
                <strong>03</strong>
                <span>无需修改 UI 或检索逻辑</span>
              </div>
            </div>
            <div className="at-empty-actions">
              <Link className="at-button at-button-primary" to="/atlas/architecture">
                查看接入说明
              </Link>
              <button type="button" className="at-button" onClick={() => selectBrand(liveBrand.id)}>
                返回已接入品牌
              </button>
            </div>
          </div>
          {query && (
            <div className="at-panel at-empty-search">
              <SearchResultList
                query={query}
                hits={hits}
                selectedId={selectedPart?.id}
                onOpen={openSearchHit}
                onClear={() => setQuery("")}
              />
            </div>
          )}
        </main>
      ) : (
        <main className="at-workspace">
          <aside className="at-panel at-index" aria-label="零件清单">
            <div className="at-panel-head">
              <div>
                <span className="at-eyebrow">{query ? "GLOBAL SEARCH" : "PARTS INDEX"}</span>
                <h2>{query ? "全局搜索结果" : "零件清单"}</h2>
                {!query && (
                  <small className="at-scope-summary">
                    {scopeBrandLabel} · {scopeModelLabel}
                  </small>
                )}
              </div>
              <span className="at-count-pill">{query ? hits.length : listedRecords.length}</span>
            </div>

            {query ? (
              <SearchResultList
                query={query}
                hits={hits}
                selectedId={selectedPart?.id}
                onOpen={openSearchHit}
                onClear={() => setQuery("")}
              />
            ) : (
              <>
                <div className="at-scope-bar">
                  <label className="at-scope-field">
                    <span>品牌筛选</span>
                    <select
                      value={scopeBrandId}
                      onChange={(event) => selectScopeBrand(event.target.value)}
                      aria-label="按品牌筛选零件"
                    >
                      <option value="all">全部品牌</option>
                      {scopeBrands.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="at-scope-field">
                    <span>型号切换</span>
                    <select
                      value={scopeModelId}
                      onChange={(event) => selectScopeModel(event.target.value)}
                      aria-label="按型号筛选零件"
                    >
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

                <div className="at-filter-chips" role="group" aria-label="按零件类别筛选">
                  <button
                    type="button"
                    className={category === "all" ? "is-active" : ""}
                    onClick={() => setCategory("all")}
                  >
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
                    <section key={group} className="at-part-group">
                      <h3>
                        {group}
                        <span>{records.length}</span>
                      </h3>
                      {records.map((record) => {
                        const part = record.part;
                        const active = selectedPart?.id === part.id && model?.id === record.model.id;
                        return (
                          <button
                            type="button"
                            key={`${record.model.id}-${part.id}`}
                            className={`at-part-row${active ? " is-selected" : ""}`}
                            onClick={() => openIndexRecord(record)}
                            aria-pressed={active}
                          >
                            <span className="at-part-glyph">
                              <PartGlyph glyph={part.glyph} size={30} />
                            </span>
                            <span className="at-part-main">
                              <span className="at-part-name">{part.name}</span>
                              <span className="at-part-sku">{part.sku}</span>
                              {scopeModelId === "all" && (
                                <span className="at-part-scope">
                                  {record.brand.shortName} · {record.model.shortName}
                                </span>
                              )}
                            </span>
                            <span
                              className={`at-avail-dot at-avail-dot-${AVAILABILITY[part.availability].tone}`}
                              title={AVAILABILITY[part.availability].label}
                            />
                          </button>
                        );
                      })}
                    </section>
                  ))}
                </div>
              </>
            )}
          </aside>

          <section className="at-stage" aria-label="图形化定位视图">
            <div className="at-stage-head">
              <div className="at-stage-title">
                <span className="at-eyebrow">
                  {brand.name} / {series?.name}
                </span>
                <h1>{model.name}</h1>
                <p>{view.caption}</p>
              </div>
              <div className="at-view-tabs" role="tablist" aria-label="切换视图">
                {model.views.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={item.id === view.id}
                    className={item.id === view.id ? "is-active" : ""}
                    onClick={() => selectView(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <SchematicCanvas
              brand={brand}
              model={model}
              view={view}
              selectedModuleId={selectedModuleId}
              onSelectModule={(moduleId) => focusModule(moduleId)}
            />

            <div className="at-stage-foot">
              <div className="at-legend">
                <span className="at-legend-dot" style={{ background: brand.theme.accent }} />
                <span>{view.hotspots.length} 个可定位热点</span>
                <span className="at-legend-sep" />
                <span>点击编号或左侧零件即可定位</span>
                <span className="at-legend-sep at-legend-sep-mobile" />
                <span className="at-mobile-hint">左右滑动查看完整示意图</span>
              </div>
              <Link to="/atlas/architecture" className="at-text-link">
                结构如何扩展
              </Link>
            </div>
          </section>

          <aside className="at-panel at-detail" aria-label="零件与模块详情">
            {selectedPart ? (
              <PartDetail
                part={selectedPart}
                model={model}
                onLocate={() => {
                  const nextView = partViewId(model, selectedPart.id);
                  if (nextView) setViewId(nextView);
                }}
                onSelectModule={(moduleId) => focusModule(moduleId, true)}
                onOpenModel={openModel}
              />
            ) : selectedModule ? (
              <ModuleDetail
                model={model}
                moduleId={selectedModule.id}
                onSelectPart={focusPart}
                onSelectModule={(moduleId) => focusModule(moduleId, true)}
              />
            ) : (
              <ModelOverview model={model} brand={brand} />
            )}
          </aside>
        </main>
      )}

      <p className="at-sr-only" aria-live="polite">
        {announcement}
      </p>

      <footer className="at-footer">
        <span>通用图形化零件定位 · 演示数据，不构成订购依据。厂商名称与商标归各自所有者。</span>
        <div>
          <Link to="/atlas/architecture">核心模块与扩展机制</Link>
          <Link to="/">返回 Waters 重建站点</Link>
        </div>
      </footer>
    </div>
  );
}
