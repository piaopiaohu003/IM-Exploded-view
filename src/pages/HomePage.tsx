import { useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Breadcrumbs } from "../components/Breadcrumbs";
import {
  ArrowRightIcon,
  CompassIcon,
  GridIcon,
  LayersIcon,
  SearchIcon,
  WrenchIcon,
} from "../components/Icons";
import { InstrumentScene } from "../components/InstrumentScene";
import {
  categories,
  families,
  getProductsForFamily,
  partCountForFamily,
  partCountForProduct,
  productById,
} from "../data/catalog";
import { usePageTitle } from "../hooks/usePageTitle";
import { useAppState } from "../state/AppState";

const POPULAR_PARTS = [
  { partNumber: "201000281", label: "2998 / 2489 lamp" },
  { partNumber: "205000399", label: "2998 flow cell" },
  { partNumber: "700011628", label: "SM-FTN needle" },
  { partNumber: "WAT270944", label: "Alliance PM kit" },
  { partNumber: "700002595", label: "QSM pump head" },
];

export function HomePage() {
  usePageTitle("Spare parts by instrument");
  const navigate = useNavigate();
  const { recentProductIds } = useAppState();

  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [familyId, setFamilyId] = useState("");
  const [productId, setProductId] = useState("");

  const availableFamilies = useMemo(
    () => families.filter((family) => !categoryId || family.categoryId === categoryId),
    [categoryId],
  );

  const availableProducts = useMemo(() => {
    const family = families.find((item) => item.id === familyId);
    return family ? getProductsForFamily(family) : [];
  }, [familyId]);

  const recentProducts = recentProductIds
    .map((id) => productById.get(id))
    .filter((product) => Boolean(product));

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    navigate(search.trim() ? `/search?q=${encodeURIComponent(search.trim())}` : "/search");
  }

  function openFinder(event: FormEvent) {
    event.preventDefault();
    if (productId) {
      navigate(`/product/${productId}`);
    } else if (familyId) {
      navigate(`/family/${familyId}`);
    } else {
      document.getElementById("instruments")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="page home-page">
      <div className="container">
        <Breadcrumbs
          items={[
            { label: "首页", to: "/" },
            { label: "Waters 重建档案", to: "/catalog" },
            { label: "Graphical Parts Locator" },
          ]}
        />

        <div className="archive-banner">
          <p>
            <span className="kicker">Waters Archive</span>
            本页是 Waters Graphical Parts Locator 的独立功能重建档案，保留原有分类、系列、机型与零件层级；
            新的通用技术内容与跨品牌零件定位请返回
            <Link to="/"> 平台首页</Link> 或进入 <Link to="/atlas">通用定位器</Link>。
          </p>
          <Link to="/about">关于本站 →</Link>
        </div>
      </div>

      <section className="gpl-hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Services &amp; Support · Spare parts</span>
            <h1>Graphical Parts Locator</h1>
            <p className="hero-lead">
              Navigate through schematics of a selected product to locate components and part
              numbers. Move your cursor over depictions of instruments, click on assemblies, and
              then click on component parts.
            </p>

            <form className="hero-search" onSubmit={submitSearch} role="search">
              <SearchIcon />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Enter a part number, description, or instrument"
                aria-label="Search parts"
              />
              <button type="submit" className="button button-primary">
                Search
              </button>
            </form>

            <div className="popular-parts">
              <span>Frequently ordered:</span>
              {POPULAR_PARTS.map((item) => (
                <Link key={item.partNumber} to={`/part/${encodeURIComponent(item.partNumber)}`}>
                  {item.partNumber}
                  <small>{item.label}</small>
                </Link>
              ))}
            </div>

            <div className="hero-proof">
              <span>
                <LayersIcon /> {families.length} instrument families
              </span>
              <span>
                <GridIcon /> {partsCountLabel()} orderable parts
              </span>
              <span>
                <WrenchIcon /> Click-to-locate assemblies
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-frame">
              <InstrumentScene scene="detector" view="interior" label="2998 photodiode array detector schematic" />
            </div>
            <div className="hero-visual-caption">
              <span className="caption-index">01</span>
              <p>
                <strong>Graphical navigator view.</strong> Select a numbered callout to open the
                subcomponents that can be ordered for that assembly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="retired-notice">
          <span className="notice-kicker">Note</span>
          <p>
            The original Waters Graphical Parts Locator has retired and spare-parts browsing moved
            into the Waters Shop. This independent reconstruction preserves the locate-by-schematic
            workflow for demonstration purposes.
          </p>
          <Link to="/assumptions">
            Read sources &amp; assumptions <ArrowRightIcon />
          </Link>
        </div>
      </div>

      <section className="section finder-section" id="finder">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Product finder</span>
              <h2>Select a product to open its locator</h2>
              <p>Choose a category, system, and module — or jump straight to an instrument family.</p>
            </div>
            <span className="section-aside">Replicates the original dropdown workflow</span>
          </div>

          <form className="finder-form" onSubmit={openFinder}>
            <label>
              <span>Product category</span>
              <select
                value={categoryId}
                onChange={(event) => {
                  setCategoryId(event.target.value);
                  setFamilyId("");
                  setProductId("");
                }}
              >
                <option value="">All categories</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>Instrument family</span>
              <select
                value={familyId}
                onChange={(event) => {
                  setFamilyId(event.target.value);
                  setProductId("");
                }}
              >
                <option value="">All instrument families</option>
                {availableFamilies.map((family) => (
                  <option key={family.id} value={family.id}>
                    {family.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>Model / module</span>
              <select value={productId} onChange={(event) => setProductId(event.target.value)} disabled={!familyId}>
                <option value="">{familyId ? "Select a module" : "Select a family first"}</option>
                {availableProducts.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.shortName}
                  </option>
                ))}
              </select>
            </label>
            <button type="submit" className="button button-primary">
              Open locator <ArrowRightIcon />
            </button>
          </form>

          <div className="finder-hint">
            <CompassIcon />
            <span>
              Prefer to browse? Every family has a system menu with its modules and a schematic-based
              entry point.
            </span>
            <button
              type="button"
              className="link-button"
              onClick={() => document.getElementById("instruments")?.scrollIntoView({ behavior: "smooth" })}
            >
              Browse all instruments
            </button>
          </div>
        </div>
      </section>

      <section className="section categories-section" id="instruments">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Instrument catalogue</span>
              <h2>Browse by product category</h2>
              <p>Open a family to see its modules, then follow the numbered schematic callouts.</p>
            </div>
          </div>

          <div className="category-grid">
            {categories.map((category) => {
              const categoryFamilies = families.filter((family) => family.categoryId === category.id);
              return (
                <article className="category-card" key={category.id}>
                  <header>
                    <span className="category-icon">
                      {category.id === "systems" && <LayersIcon />}
                      {category.id === "pumps" && <WrenchIcon />}
                      {category.id === "detectors" && <GridIcon />}
                      {category.id === "ms" && <CompassIcon />}
                    </span>
                    <div>
                      <h3>{category.name}</h3>
                      <span>{categoryFamilies.length} families</span>
                    </div>
                  </header>
                  <p>{category.description}</p>
                  <ul>
                    {categoryFamilies.map((family) => {
                      const products = getProductsForFamily(family);
                      return (
                        <li key={family.id}>
                          <Link to={`/family/${family.id}`}>
                            <span>
                              <strong>{family.shortName}</strong>
                              <small>
                                {products.length} module{products.length === 1 ? "" : "s"} ·{" "}
                                {partCountForFamily(family)} parts
                              </small>
                            </span>
                            <ArrowRightIcon />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {recentProducts.length > 0 && (
        <section className="section recent-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Continue where you left off</span>
                <h2>Recently viewed instruments</h2>
              </div>
            </div>
            <div className="recent-grid">
              {recentProducts.map((product) =>
                product ? (
                  <Link className="recent-card" to={`/product/${product.id}`} key={product.id}>
                    <span className="recent-thumb">
                      <InstrumentScene scene={product.scene} view="exterior" label="" />
                    </span>
                    <span>
                      <strong>{product.shortName}</strong>
                      <small>{partCountForProduct(product)} parts · Open locator</small>
                    </span>
                    <ArrowRightIcon />
                  </Link>
                ) : null,
              )}
            </div>
          </div>
        </section>
      )}

      <section className="section how-section" id="how-it-works">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">How the locator works</span>
              <h2>Three steps from instrument to part number</h2>
            </div>
          </div>
          <div className="steps-grid">
            <article>
              <span className="step-number">1</span>
              <h3>Choose an instrument</h3>
              <p>
                Pick a product family and module, or use the product finder above. The system menu
                shows every module in the family.
              </p>
            </article>
            <article>
              <span className="step-number">2</span>
              <h3>Click an assembly</h3>
              <p>
                Use the graphical navigator. Numbered callouts correspond to serviceable assemblies
                such as the lamp, flow cell, pump head, or injection valve.
              </p>
            </article>
            <article>
              <span className="step-number">3</span>
              <h3>Review and add parts</h3>
              <p>
                The related window lists orderable components. Open a part for compatibility,
                specifications, indicative pricing, and support documents.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="container search-band">
        <div>
          <span className="eyebrow">Know the part number?</span>
          <h2>Search the reconstructed parts catalogue</h2>
          <p>Filter by instrument, component type, and availability across {families.length} families.</p>
        </div>
        <Link className="button button-secondary" to="/search">
          <SearchIcon /> Go to part search
        </Link>
      </section>
    </div>
  );
}

function partsCountLabel(): number {
  const numbers = new Set(
    families.flatMap((family) =>
      getProductsForFamily(family).flatMap((product) =>
        product.assemblies.flatMap((assembly) => assembly.partNumbers),
      ),
    ),
  );
  return numbers.size;
}
