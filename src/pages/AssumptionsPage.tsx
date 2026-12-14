import { Link } from "react-router-dom";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { AssumedBadge } from "../components/Badges";
import {
  ArrowRightIcon,
  CheckIcon,
  ExternalLinkIcon,
  InfoIcon,
  LayersIcon,
  SearchIcon,
} from "../components/Icons";
import { assumptions } from "../data/catalog";
import { usePageTitle } from "../hooks/usePageTitle";

const SOURCES = [
  {
    title: "Graphical Parts Locator Has Now Retired",
    publisher: "Waters Corporation",
    note: "Confirms the tool retired and spare-parts browsing moved into the Waters Shop, with filters for instrument, system type, and components.",
    href: "https://www.waters.com/nextgen/ph/en/c/announcement/graphical-parts-locator-has-now-retired.html",
  },
  {
    title: "Graphical Parts Locator support page",
    publisher: "Waters Corporation",
    note: "The surviving support URL; the tool itself no longer renders content.",
    href: "https://www.waters.com/nextgen/en/support/graphical-parts-locator.html",
  },
  {
    title: "Waters Quality Parts and Supplies catalogue (2019)",
    publisher: "Waters Corporation",
    note: "States that the locator lets users move the cursor over instrument depictions, click assemblies, and then click component parts.",
    href: "https://www.waters.com/content/dam/waters/en/library/catalogs/2019/720007439en_ct_quality_parts.pdf",
  },
  {
    title: "Waters Quality Parts catalogue (2015/2016)",
    publisher: "Waters Corporation",
    note: "Describes the original navigation path: Services and Support → Graphical Parts Locator → select a product from the dropdown lists.",
    href: "http://www.skygen.com/upload/iblock/907/907d63bd2bba5124cfb902e31fa540ba.pdf",
  },
  {
    title: "Instrument information article with GPL screenshots",
    publisher: "instrument.com.cn",
    note: "Preserves the key interface labels: GPL Home Page, Graphical Navigator View, Subcomponents View, Available to Order View, Primary Window, Related Window.",
    href: "https://www.instrument.com.cn/suppliers/SH103186/H1193276.html",
  },
  {
    title: "WKB1191 — lamp part number for 2489, ACQUITY PDA, ACQUITY TUV, or 2998",
    publisher: "Waters support",
    note: "Confirms part 201000281 as the 2998/2489 performance-maintenance lamp kit.",
    href: "https://support.waters.com/KB_Inst/Chromatography/WKB1191_What_is_the_part_number_of_a_lamp_for_a_2489_ACQUITY_PDA_ACQUITY_TUV_or_2998",
  },
  {
    title: "WKB73557 — 2998 PDA analytical flow cell",
    publisher: "Waters support",
    note: "Confirms part 205000399 for the 10 mm, 8.4 µL analytical flow cell.",
    href: "https://support.waters.com/KB_Inst/Chromatography/WKB73557_What_is_the_part_number_for_2998_PDA_Detector_Analytical_Flowcell",
  },
  {
    title: "WKB19372 — 2414 solenoid valve",
    publisher: "Waters support",
    note: "Confirms 2414 valve part numbers used in the reconstructed assembly.",
    href: "https://support.waters.com/KB_Inst/Chromatography/WKB19372_What_is_the_part_number_for_the_2414_solenoid_valve",
  },
];

const UI_EVIDENCE = [
  ["GPL Home Page", "Original breadcrumb label in the archived screenshots."],
  ["Graphical Navigator View", "Left-hand primary window heading; shows the instrument or selected assembly."],
  ["Subcomponents View", "Right-hand heading listing orderable assemblies such as Flow Cell, Label, PM Kit / Lamp."],
  ["Available to Order View", "Right-hand heading after selecting an assembly; says “Click a part below for detailed ordering info”."],
  ["Primary Window / Related Window", "Footer labels visible at the bottom of the two original panes."],
  ["Product dropdown lists", "Original flow selected a category, then a product, before opening the locator."],
];

const ASSUMED = [
  ["Schematic illustrations", "All instrument and component drawings are original SVG reconstructions, not Waters photography or CAD."],
  ["Prices", "Every price is an indicative demo value. The original required sign-in or a quote for local currency."],
  ["Stock and lead time", "Availability labels are placeholders; the original likely drew from live order-centre data."],
  ["Some part numbers", `${assumptions.assumedPartCount} of ${assumptions.totalPartCount} parts use placeholder or inferred part numbers, marked “Assumed” in the interface.`],
  ["Part-to-assembly mapping", "For some real part numbers, the exact assembly placement was inferred from catalog part names and service context."],
  ["Visual fidelity", "The original used small grey panels, Arial text, red breadcrumb links, and product photography. This build retains the pane structure and labels but uses a modernised Waters-style visual treatment."],
  ["Exact catalogue scope", "The original tool exposed far more products and parts than this demonstration. The included families are representative, not exhaustive."],
];

export function AssumptionsPage() {
  usePageTitle("Sources & assumptions");

  return (
    <div className="page assumptions-page">
      <div className="container">
        <Breadcrumbs
          items={[
            { label: "首页", to: "/" },
            { label: "Waters 重建档案", to: "/catalog" },
            { label: "数据来源与假设" },
          ]}
        />

        <div className="assumptions-hero">
          <span className="eyebrow">Reconstruction transparency</span>
          <h1>Sources, assumptions, and known limits</h1>
          <p>
            This project reconstructs the structure and interaction pattern of the retired Waters
            Graphical Parts Locator. It is not a copy of the original code, and it does not use
            Waters photography or private data. This page separates what public sources confirm from
            what the reconstruction adds.
          </p>
          <div className="assumption-stats">
            <span>
              <strong>{assumptions.familyCount}</strong> instrument families
            </span>
            <span>
              <strong>{assumptions.productCount}</strong> modules / detectors
            </span>
            <span>
              <strong>{assumptions.totalPartCount}</strong> parts
            </span>
            <span>
              <strong>{assumptions.assumedPartCount}</strong> marked assumed
            </span>
          </div>
        </div>

        <section className="panel assumptions-section">
          <div className="window-bar">
            <span>Confirmed from public sources</span>
            <span className="window-bar-meta">{SOURCES.length} references</span>
          </div>
          <div className="source-list">
            {SOURCES.map((source) => (
              <a key={source.href} href={source.href} target="_blank" rel="noreferrer">
                <span className="source-index">
                  <ExternalLinkIcon />
                </span>
                <span>
                  <strong>{source.title}</strong>
                  <small>{source.publisher}</small>
                  <p>{source.note}</p>
                </span>
                <ArrowRightIcon />
              </a>
            ))}
          </div>
        </section>

        <section className="panel assumptions-section">
          <div className="window-bar">
            <span>Interface structure retained</span>
            <span className="window-bar-meta">Archived screenshots + catalogue</span>
          </div>
          <table className="spec-table evidence-table">
            <thead>
              <tr>
                <th scope="col">Original label or pattern</th>
                <th scope="col">Evidence and how it is used</th>
              </tr>
            </thead>
            <tbody>
              {UI_EVIDENCE.map(([label, evidence]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{evidence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="panel assumptions-section">
          <div className="window-bar">
            <span>Placeholder and assumed data</span>
            <span className="window-bar-meta">Marked in the interface</span>
          </div>
          <div className="assumed-grid">
            {ASSUMED.map(([title, detail]) => (
              <article key={title}>
                <AssumedBadge label="Assumption" />
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="panel assumptions-section">
          <div className="window-bar">
            <span>What is sourced vs. inferred</span>
            <span className="window-bar-meta">Quick reference</span>
          </div>
          <div className="sourced-grid">
            <div className="sourced-card is-confirmed">
              <span className="status-mark">
                <CheckIcon />
              </span>
              <h3>Confirmed</h3>
              <ul>
                <li>The tool retired; spare parts moved to the Waters Shop.</li>
                <li>The click-through pattern: instrument → assembly → component.</li>
                <li>The pane labels and “GPL Home Page” breadcrumb.</li>
                <li>Lamp, flow-cell, and selected 2414 part numbers in the data.</li>
                <li>ACQUITY and Alliance part numbers drawn from Waters catalogues.</li>
              </ul>
            </div>
            <div className="sourced-card is-inferred">
              <span className="status-mark">
                <InfoIcon />
              </span>
              <h3>Inferred or reconstructed</h3>
              <ul>
                <li>Module-to-system grouping and family names.</li>
                <li>Hotspot placement and the exploded-view layout.</li>
                <li>Which assembly each real part belongs to.</li>
                <li>Navigation wording and page-level copy.</li>
                <li>Responsive and accessibility behaviour (not visible in archives).</li>
              </ul>
            </div>
            <div className="sourced-card is-placeholder">
              <span className="status-mark">
                <LayersIcon />
              </span>
              <h3>Placeholder</h3>
              <ul>
                <li>All prices, stock levels, and lead times.</li>
                <li>Some part numbers (marked <AssumedBadge />).</li>
                <li>Documents and downloadable maintenance procedures.</li>
                <li>Cart, quote-request, and ordering behaviour.</li>
                <li>The exact look of the retired photography.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="panel assumptions-section">
          <div className="window-bar">
            <span>Extending the catalogue</span>
            <span className="window-bar-meta">Implementation note</span>
          </div>
          <div className="extend-copy">
            <p>
              All catalogue data lives in a single typed module, <code>src/data/catalog.ts</code>.
              Products reference assemblies; assemblies reference part numbers; parts list the
              products they fit. Search, breadcrumbs, compatibility, and counts are derived from those
              relationships, so adding a product does not require new page code.
            </p>
            <pre>
              <code>{`const product: Product = {
  id: "new-module",
  familyId: "existing-family",
  name: "New Module",
  scene: "module",
  views: [{ id: "interior", label: "Interior", caption: "…", hotspots: [
    { assemblyId: "pump-head", x: 30, y: 55 }
  ]}],
  assemblies: [{ id: "pump-head", name: "Pump Head", viewId: "interior",
    partNumbers: ["700002595"], description: "…" }]
};`}</code>
            </pre>
            <p>
              To add a new part, append it to <code>parts</code> and reference its part number from an
              assembly. Use <code>assumed: true</code> when the number or fit is a placeholder; the UI
              will label it automatically.
            </p>
          </div>
        </section>

        <section className="panel assumptions-section disclaimer-section">
          <div className="window-bar">
            <span>Trademarks and disclaimer</span>
            <span className="window-bar-meta">Independent project</span>
          </div>
          <div className="disclaimer-copy">
            <p>
              This is an independent reconstruction created for demonstration and portfolio purposes.
              It is not affiliated with, endorsed by, or supported by Waters Corporation. No Waters
              logo, product photograph, or proprietary document is included.
            </p>
            <p>
              Waters, ACQUITY, Alliance, and related names are trademarks of Waters Corporation. All
              part numbers and descriptions are used solely to illustrate the reconstructed workflow.
              Prices, availability, and some part numbers are placeholders and must not be used for
              procurement.
            </p>
            <div className="button-row">
              <Link className="button button-primary" to="/catalog">
                Return to the locator <ArrowRightIcon />
              </Link>
              <Link className="button button-secondary" to="/search">
                <SearchIcon /> Search parts
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
