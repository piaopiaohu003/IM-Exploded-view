import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { AssumedBadge } from "../components/Badges";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  GridIcon,
  InfoIcon,
  ResetIcon,
  SearchIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from "../components/Icons";
import { InstrumentScene } from "../components/InstrumentScene";
import { PartRow } from "../components/PartRow";
import {
  categoryById,
  familyById,
  getAssemblyForPart,
  getPart,
  getProductParts,
  getProductsForFamily,
  partCountForProduct,
  productById,
} from "../data/catalog";
import { usePageTitle } from "../hooks/usePageTitle";
import { useAppState } from "../state/AppState";
import { NotFoundPage } from "./NotFoundPage";

export function ProductPage() {
  const { productId = "", assemblyId } = useParams();
  const navigate = useNavigate();
  const { recordProduct } = useAppState();
  const product = productById.get(productId);
  const selectedAssembly = product?.assemblies.find((assembly) => assembly.id === assemblyId);

  const [viewId, setViewId] = useState("");
  const [query, setQuery] = useState("");
  const [zoom, setZoom] = useState(100);

  usePageTitle(product ? product.shortName : "Instrument locator");

  useEffect(() => {
    if (!product) return;
    recordProduct(product.id);
    setQuery("");
    setZoom(100);
    setViewId(selectedAssembly?.viewId ?? product.views[0]?.id ?? "interior");
  }, [product, recordProduct, selectedAssembly?.id]);

  const productParts = useMemo(() => (product ? getProductParts(product) : []), [product]);

  const filteredParts = useMemo(() => {
    if (!product || !query.trim()) return [];
    const haystackFor = (partNumber: string) => {
      const part = getPart(partNumber);
      if (!part) return "";
      const assembly = getAssemblyForPart(product, partNumber);
      return [
        part.partNumber,
        part.name,
        part.description,
        part.category,
        assembly?.name ?? "",
      ]
        .join(" ")
        .toLowerCase();
    };
    const tokens = query.trim().toLowerCase().split(/\s+/);
    return productParts.filter((part) => {
      const haystack = haystackFor(part.partNumber);
      return tokens.every((token) => haystack.includes(token));
    });
  }, [product, productParts, query]);

  if (!product) return <NotFoundPage />;

  const family = familyById.get(product.familyId)!;
  const category = family.categoryId;
  const categoryInfo = categoryById.get(category)!;
  const selectedView =
    product.views.find((view) => view.id === viewId) ?? product.views[0];
  const assemblyIndex = new Map(product.assemblies.map((assembly, index) => [assembly.id, index + 1]));
  const selectedInView =
    selectedAssembly &&
    selectedView.hotspots.some((hotspot) => hotspot.assemblyId === selectedAssembly.id);
  const selectedViewLabel =
    product.views.find((view) => view.id === selectedAssembly?.viewId)?.label ?? "another view";
  const familyProducts = getProductsForFamily(family);

  function openAssembly(id: string) {
    navigate(`/product/${product!.id}/assembly/${id}`);
  }

  function clearAssembly() {
    navigate(`/product/${product!.id}`);
  }

  return (
    <div className="page product-page">
      <div className="container">
        <Breadcrumbs
          items={[
            { label: "首页", to: "/" },
            { label: "Waters 重建档案", to: "/catalog" },
            { label: categoryInfo.shortName },
            { label: `${family.shortName} Menu`, to: `/family/${family.id}` },
            { label: product.shortName },
            ...(selectedAssembly ? [{ label: selectedAssembly.name }] : []),
          ]}
        />

        <div className="product-heading">
          <div className="product-heading-main">
            <span className="eyebrow">
              {category === "systems"
                ? "Chromatography system module"
                : category === "detectors"
                  ? "Detector"
                  : category === "pumps"
                    ? "HPLC pump"
                    : "Mass spectrometry"}
            </span>
            <h1>{product.name}</h1>
            <p>{product.summary}</p>
            <div className="product-meta">
              <span>
                <GridIcon /> {product.assemblies.length} assemblies
              </span>
              <span>{partCountForProduct(product)} orderable parts</span>
              <span className="meta-recon">Schematic reconstruction</span>
            </div>
          </div>
          <div className="product-heading-actions">
            <label className="module-switcher">
              <span>Switch module</span>
              <select
                value={product.id}
                onChange={(event) => navigate(`/product/${event.target.value}`)}
              >
                {familyProducts.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.shortName}
                  </option>
                ))}
              </select>
            </label>
            <Link className="text-link" to={`/family/${family.id}`}>
              Back to system menu <ArrowRightIcon />
            </Link>
          </div>
        </div>

        <div className="locator-grid">
          <section className="locator-panel graphical-panel" aria-label="Graphical navigator view">
            <div className="window-bar">
              <span>Graphical Navigator View</span>
              <div className="view-tabs" role="tablist" aria-label="Schematic views">
                {product.views.map((view) => (
                  <button
                    type="button"
                    key={view.id}
                    role="tab"
                    aria-selected={view.id === selectedView.id}
                    className={view.id === selectedView.id ? "is-active" : ""}
                    onClick={() => setViewId(view.id)}
                  >
                    {view.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="window-subbar">
              <strong>
                {selectedAssembly
                  ? `${selectedAssembly.name}${
                      selectedAssembly.partNumbers[0] ? ` ( # ${selectedAssembly.partNumbers[0]} )` : ""
                    }`
                  : product.shortName}
              </strong>
              <div className="zoom-controls">
                <button
                  type="button"
                  onClick={() => setZoom((value) => Math.max(100, value - 15))}
                  aria-label="Zoom out"
                  disabled={zoom <= 100}
                >
                  <ZoomOutIcon />
                </button>
                <span>{zoom}%</span>
                <button
                  type="button"
                  onClick={() => setZoom((value) => Math.min(150, value + 15))}
                  aria-label="Zoom in"
                  disabled={zoom >= 150}
                >
                  <ZoomInIcon />
                </button>
                <button type="button" onClick={() => setZoom(100)} aria-label="Reset zoom">
                  <ResetIcon />
                </button>
              </div>
            </div>

            <div className="diagram-scroll">
              <div className="diagram-stage" style={{ width: `${zoom}%` }}>
                <InstrumentScene
                  scene={product.scene}
                  view={selectedView.id}
                  label={`${product.name} — ${selectedView.label} schematic`}
                />

                {selectedView.hotspots.map((hotspot) => {
                  const assembly = product.assemblies.find((item) => item.id === hotspot.assemblyId);
                  if (!assembly) return null;
                  const number = assemblyIndex.get(assembly.id);
                  const selected = selectedAssembly?.id === assembly.id;
                  return (
                    <button
                      type="button"
                      key={hotspot.assemblyId}
                      className={`hotspot ${selected ? "is-selected" : ""}`}
                      style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                      onClick={() => openAssembly(assembly.id)}
                      aria-label={`${assembly.name} — ${assembly.partNumbers.length} parts`}
                      aria-pressed={selected}
                    >
                      <span className="hotspot-dot">{number}</span>
                      <span className="hotspot-tooltip">{assembly.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedAssembly && !selectedInView && (
              <div className="diagram-view-note">
                <InfoIcon />
                <span>
                  {selectedAssembly.name} is shown in the {selectedViewLabel} view.
                </span>
                <button
                  type="button"
                  className="text-button"
                  onClick={() => setViewId(selectedAssembly.viewId)}
                >
                  Switch to {selectedViewLabel}
                </button>
              </div>
            )}

            <div className="diagram-legend">
              <span className="legend-swatch" aria-hidden="true" />
              <span>
                Click a numbered callout to open its subcomponents. Callouts match the numbered list
                in the related window.
              </span>
            </div>

            <div className="window-foot">
              <span>Primary Window</span>
              <span>{selectedView.caption} Reconstructed illustration, not to scale.</span>
            </div>
          </section>

          <aside className="locator-panel related-panel" aria-label="Related window">
            <div className="window-bar">
              <span>
                {query.trim()
                  ? "Search Results"
                  : selectedAssembly
                    ? "Available to Order View"
                    : "Subcomponents View"}
              </span>
              <span className="window-bar-meta">
                {query.trim()
                  ? `${filteredParts.length} parts`
                  : selectedAssembly
                    ? `${selectedAssembly.partNumbers.length} parts`
                    : `${product.assemblies.length} assemblies`}
              </span>
            </div>

            <div className="related-search">
              <SearchIcon />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Filter parts in this instrument"
                aria-label="Filter parts in this instrument"
              />
              {query && (
                <button type="button" onClick={() => setQuery("")} aria-label="Clear part filter">
                  <CloseIcon />
                </button>
              )}
            </div>

            <div className="related-body">
              {query.trim() ? (
                <div className="related-search-results">
                  <div className="related-block-head">
                    <div>
                      <strong>Parts matching “{query.trim()}”</strong>
                      <span>{filteredParts.length} result{filteredParts.length === 1 ? "" : "s"} in this instrument</span>
                    </div>
                    <button type="button" className="text-button" onClick={() => setQuery("")}>
                      Clear
                    </button>
                  </div>
                  {filteredParts.length === 0 ? (
                    <div className="pane-empty">
                      <InfoIcon />
                      <p>No parts in this instrument match that filter. Try a part number, lamp, seal, valve, or tubing.</p>
                    </div>
                  ) : (
                    <div className="part-list">
                      {filteredParts.map((part) => (
                        <PartRow
                          key={part.partNumber}
                          part={part}
                          product={product}
                          assembly={getAssemblyForPart(product, part.partNumber)}
                          compact
                        />
                      ))}
                    </div>
                  )}
                </div>
              ) : selectedAssembly ? (
                <div className="assembly-detail">
                  <button type="button" className="back-link" onClick={clearAssembly}>
                    <ChevronLeftIcon /> All subcomponents
                  </button>
                  <div className="assembly-detail-head">
                    <span className="assembly-index">
                      {assemblyIndex.get(selectedAssembly.id)}
                    </span>
                    <div>
                      <h2>{selectedAssembly.name}</h2>
                      <p>{selectedAssembly.description}</p>
                    </div>
                  </div>
                  <div className="assembly-badges">
                    <span className="neutral-badge">{selectedViewLabel} view</span>
                    <span className="neutral-badge">{selectedAssembly.partNumbers.length} parts</span>
                    {selectedAssembly.assumed && <AssumedBadge label="Assembly inferred" />}
                  </div>
                  <p className="window-intro">Click a part below for detailed ordering info:</p>
                  <div className="part-list">
                    {selectedAssembly.partNumbers.map((partNumber) => {
                      const part = getPart(partNumber);
                      if (!part) return null;
                      return (
                        <PartRow
                          key={partNumber}
                          part={part}
                          product={product}
                          assembly={selectedAssembly}
                        />
                      );
                    })}
                  </div>
                  <Link className="button button-secondary button-block" to={`/search?instrument=${product.id}`}>
                    <SearchIcon /> Search all {partCountForProduct(product)} parts in this instrument
                  </Link>
                </div>
              ) : (
                <div className="subcomponents-view">
                  <p className="window-intro">Locate parts you can order:</p>
                  <ul className="assembly-list">
                    {product.assemblies.map((assembly, index) => {
                      const view = product.views.find((item) => item.id === assembly.viewId);
                      const shownInView = selectedView.hotspots.some(
                        (hotspot) => hotspot.assemblyId === assembly.id,
                      );
                      return (
                        <li key={assembly.id}>
                          <button type="button" onClick={() => openAssembly(assembly.id)}>
                            <span className="assembly-index">{index + 1}</span>
                            <span className="assembly-row-copy">
                              <strong>{assembly.name}</strong>
                              <small>
                                {view?.label ?? "View"} · {assembly.partNumbers.length} part
                                {assembly.partNumbers.length === 1 ? "" : "s"}
                                {!shownInView ? " · Not shown in this view" : ""}
                              </small>
                            </span>
                            <ChevronRightIcon />
                          </button>
                        </li>
                      );
                    })}
                    {product.assemblies.some((assembly) => assembly.notShown) && (
                      <li className="assembly-not-shown">
                        Some assemblies are listed but not shown in the current schematic.
                      </li>
                    )}
                  </ul>
                  <div className="related-note">
                    <InfoIcon />
                    <p>
                      Select an assembly to switch to the Available to Order View. Assemblies not
                      visible in the current schematic are still listed here.
                    </p>
                  </div>
                  <Link className="button button-secondary button-block" to={`/search?instrument=${product.id}`}>
                    <SearchIcon /> Search all {partCountForProduct(product)} parts in this instrument
                  </Link>
                </div>
              )}
            </div>

            <div className="window-foot">
              <span>Related Window</span>
              <span>{selectedAssembly ? `Assembly ${assemblyIndex.get(selectedAssembly.id)} of ${product.assemblies.length}` : "Subcomponents list"}</span>
            </div>
          </aside>
        </div>

        <div className="product-details">
          <section className="panel product-about">
            <div className="window-bar">
              <span>About this instrument</span>
              <span className="window-bar-meta">Reconstruction notes</span>
            </div>
            <div className="product-about-body">
              <div>
                <p>{product.description}</p>
                <div className="product-detail-actions">
                  <Link className="button button-secondary" to={`/search?instrument=${product.id}`}>
                    <SearchIcon /> All parts in this instrument
                  </Link>
                  <Link className="text-link" to={`/family/${family.id}`}>
                    View system menu <ArrowRightIcon />
                  </Link>
                </div>
              </div>
              <div className="about-assumption">
                <InfoIcon />
                <p>
                  The schematic, prices, stock status, and some part numbers are demonstration
                  placeholders. Part numbers marked <AssumedBadge /> should be verified before use.
                </p>
              </div>
            </div>
          </section>

          <section className="panel">
            <div className="window-bar">
              <span>Specifications</span>
              <span className="window-bar-meta">Illustrative</span>
            </div>
            <table className="spec-table">
              <tbody>
                {product.specs.map((spec) => (
                  <tr key={spec.label}>
                    <th scope="row">{spec.label}</th>
                    <td>{spec.value}</td>
                  </tr>
                ))}
                <tr>
                  <th scope="row">Assembly count</th>
                  <td>{product.assemblies.length}</td>
                </tr>
                <tr>
                  <th scope="row">Orderable parts</th>
                  <td>{product.assemblies.reduce((total, assembly) => total + assembly.partNumbers.length, 0)}</td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>
      </div>
    </div>
  );
}
