import { Link, useParams } from "react-router-dom";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { InstrumentScene } from "../components/InstrumentScene";
import {
  ArrowRightIcon,
  CompassIcon,
  SearchIcon,
  WrenchIcon,
} from "../components/Icons";
import {
  categoryById,
  familyById,
  getProductsForFamily,
  partCountForFamily,
  partCountForProduct,
} from "../data/catalog";
import { usePageTitle } from "../hooks/usePageTitle";
import { NotFoundPage } from "./NotFoundPage";

export function FamilyPage() {
  const { familyId = "" } = useParams();
  const family = familyById.get(familyId);

  usePageTitle(family ? family.name : "Instrument family");

  if (!family) return <NotFoundPage />;

  const category = categoryById.get(family.categoryId)!;
  const products = getProductsForFamily(family);
  const totalParts = partCountForFamily(family);

  return (
    <div className="page family-page">
      <div className="container">
        <Breadcrumbs
          items={[
            { label: "首页", to: "/" },
            { label: "Waters 重建档案", to: "/catalog" },
            { label: category.shortName },
            { label: `${family.shortName} Menu` },
          ]}
        />

        <div className="family-heading">
          <div>
            <span className="eyebrow">
              {category.name} · System menu
            </span>
            <h1>{family.name}</h1>
            <p className="family-tagline">{family.tagline}</p>
            <p className="family-description">{family.description}</p>
          </div>
          <div className="family-stats">
            <span>
              <strong>{products.length}</strong> module{products.length === 1 ? "" : "s"}
            </span>
            <span>
              <strong>{totalParts}</strong> orderable parts
            </span>
            <span>
              <strong>{family.systemHotspots ? "Schematic" : "Module"}</strong> navigation
            </span>
          </div>
        </div>

        <div className="family-layout">
          <section className="family-visual">
            <div className="window-bar">
              <span>System view</span>
              <span className="window-bar-meta">Click a labelled callout</span>
            </div>
            <div className="family-stage">
              <InstrumentScene
                scene={family.scene}
                view="exterior"
                label={`${family.name} system schematic`}
              />
              {family.systemHotspots?.map((hotspot, index) => {
                const product = products.find((item) => item.id === hotspot.productId);
                if (!product) return null;
                return (
                  <Link
                    key={`${hotspot.productId}-${hotspot.label}`}
                    className="hotspot family-hotspot"
                    style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                    to={`/product/${product.id}`}
                    aria-label={`Open ${hotspot.label} locator`}
                  >
                    <span className="hotspot-dot">{index + 1}</span>
                    <span className="hotspot-tooltip">{hotspot.label}</span>
                  </Link>
                );
              })}
            </div>
            <div className="window-foot">
              <span>Primary Window</span>
              <span>Schematic illustration — reconstructed, not to scale</span>
            </div>
          </section>

          <aside className="family-menu">
            <div className="window-bar">
              <span>Module menu</span>
              <span className="window-bar-meta">{products.length} products</span>
            </div>
            <div className="family-menu-body">
              <p className="window-intro">Locate parts you can order:</p>
              <ul>
                {products.map((product, index) => (
                  <li key={product.id}>
                    <Link to={`/product/${product.id}`}>
                      <span className="assembly-index">{index + 1}</span>
                      <span className="family-menu-copy">
                        <strong>{product.shortName}</strong>
                        <small>
                          {product.assemblies.length} assemblies · {partCountForProduct(product)} parts
                        </small>
                        <span>{product.summary}</span>
                      </span>
                      <ArrowRightIcon />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="quality-parts-callout">
                <span className="quality-mark">
                  <WrenchIcon />
                </span>
                <div>
                  <strong>Waters Quality Parts Locator</strong>
                  <p>Navigate through schematics of the selected product to locate components and part numbers.</p>
                  <Link className="text-link" to={`/product/${products[0]?.id ?? ""}`}>
                    Open the graphical locator <ArrowRightIcon />
                  </Link>
                </div>
              </div>

              <Link className="button button-secondary button-block" to={`/search?family=${family.id}`}>
                <SearchIcon /> Search all parts in this family
              </Link>
            </div>
            <div className="window-foot">
              <span>Related Window</span>
              <span>Module list</span>
            </div>
          </aside>
        </div>

        <div className="family-details">
          <section className="panel">
            <div className="window-bar">
              <span>System overview</span>
              <span className="window-bar-meta">Reconstructed specifications</span>
            </div>
            <table className="spec-table">
              <tbody>
                {(family.specs ?? []).map((spec) => (
                  <tr key={spec.label}>
                    <th scope="row">{spec.label}</th>
                    <td>{spec.value}</td>
                  </tr>
                ))}
                <tr>
                  <th scope="row">Product category</th>
                  <td>{category.name}</td>
                </tr>
                <tr>
                  <th scope="row">Locator entry</th>
                  <td>Graphical Navigator View with numbered assembly callouts</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="panel">
            <div className="window-bar">
              <span>Using this system menu</span>
              <span className="window-bar-meta">Original GPL pattern</span>
            </div>
            <div className="family-notes">
              <div>
                <span className="note-index">1</span>
                <p>Select a module from the list or click a system callout to open its graphical locator.</p>
              </div>
              <div>
                <span className="note-index">2</span>
                <p>Click a numbered assembly in the schematic to open the Available to Order View.</p>
              </div>
              <div>
                <span className="note-index">3</span>
                <p>Open a part for part numbers, compatibility, indicative pricing, and references.</p>
              </div>
              <div className="family-assumption">
                <CompassIcon />
                <p>
                  Illustrations and some part-to-assembly mappings are reconstructed for this demo.
                  See <Link to="/assumptions">sources &amp; assumptions</Link>.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
