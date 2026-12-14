import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { AssumedBadge, AvailabilityBadge } from "../components/Badges";
import {
  ArrowRightIcon,
  CheckIcon,
  DocumentIcon,
  ExternalLinkIcon,
  InfoIcon,
  MinusIcon,
  PlusIcon,
  SearchIcon,
  WrenchIcon,
} from "../components/Icons";
import { PartIllustration } from "../components/PartIllustration";
import { PartRow } from "../components/PartRow";
import { availabilityLabels, getPart, getPartLocations } from "../data/catalog";
import type { Part } from "../types";
import { usePageTitle } from "../hooks/usePageTitle";
import { useAppState } from "../state/AppState";
import { formatPrice } from "../utils/format";
import { NotFoundPage } from "./NotFoundPage";

export function PartPage() {
  const { partNumber = "" } = useParams();
  const decodedPartNumber = decodeURIComponent(partNumber);
  const part = getPart(decodedPartNumber);

  const { addToCart, openCart, recordProduct } = useAppState();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  usePageTitle(part ? part.name : "Part detail");

  const locations = part ? getPartLocations(part) : [];
  const primary = locations[0];

  useEffect(() => {
    if (primary) recordProduct(primary.product.id);
  }, [primary?.product.id, recordProduct]);

  useEffect(() => {
    setQty(1);
    setAdded(false);
    setCopied(false);
  }, [decodedPartNumber]);

  if (!part) return <NotFoundPage />;

  const relatedParts = primary
    ? primary.assembly.partNumbers
        .filter((number) => number !== part.partNumber)
        .map((number) => getPart(number))
        .filter((item): item is Part => Boolean(item))
    : [];

  const crumbs = primary
    ? [
        { label: "首页", to: "/" },
        { label: "Waters 重建档案", to: "/catalog" },
        { label: primary.category.shortName },
        { label: `${primary.family.shortName} Menu`, to: `/family/${primary.family.id}` },
        { label: primary.product.shortName, to: `/product/${primary.product.id}` },
        {
          label: primary.assembly.name,
          to: `/product/${primary.product.id}/assembly/${primary.assembly.id}`,
        },
        { label: part.partNumber },
      ]
    : [
        { label: "首页", to: "/" },
        { label: "Waters 重建档案", to: "/catalog" },
        { label: "零件搜索", to: "/search" },
        { label: part.partNumber },
      ];

  function copyPartNumber() {
    navigator.clipboard
      ?.writeText(part!.partNumber)
      .then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      })
      .catch(() => setCopied(false));
  }

  function handleAdd() {
    addToCart(part!.partNumber, qty);
    setAdded(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 2200);
  }

  return (
    <div className="page part-page">
      <div className="container">
        <Breadcrumbs items={crumbs} />

        <div className="part-detail-grid">
          <div className="part-visual-column">
            <div className="part-visual-card">
              <div className="part-visual-head">
                <span>Component illustration</span>
                <span>{part.category}</span>
              </div>
              <PartIllustration image={part.image} name={part.name} />
              <div className="part-visual-foot">
                <InfoIcon />
                <span>Reconstructed illustration, not a photograph of the actual part.</span>
              </div>
            </div>

            <div className="part-fit-card">
              <div className="window-bar">
                <span>Fits these instruments</span>
                <span className="window-bar-meta">{locations.length} locations</span>
              </div>
              <ul>
                {locations.map((location) => (
                  <li key={`${location.product.id}-${location.assembly.id}`}>
                    <Link to={`/product/${location.product.id}/assembly/${location.assembly.id}`}>
                      <strong>{location.product.shortName}</strong>
                      <span>
                        {location.family.shortName} · {location.assembly.name}
                      </span>
                      <ArrowRightIcon />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="part-order-column">
            <span className="eyebrow">{part.category}</span>
            <h1>{part.name}</h1>

            <div className="part-number-row">
              <span className="part-number-label">Waters P/N</span>
              <strong>{part.partNumber}</strong>
              <button type="button" className="copy-button" onClick={copyPartNumber}>
                {copied ? <CheckIcon /> : <DocumentIcon />}
                {copied ? "Copied" : "Copy"}
              </button>
              {part.assumed && <AssumedBadge />}
            </div>

            <p className="part-description">{part.description}</p>

            <div className="part-badge-row">
              <AvailabilityBadge availability={part.availability} />
              <span className="quality-badge">
                <WrenchIcon /> Waters Quality Part
              </span>
              {part.assumed && <AssumedBadge label="Placeholder part number" />}
            </div>

            <div className="price-panel">
              <div>
                <span>Indicative list price</span>
                <strong>{formatPrice(part.price)}</strong>
                <small>per pack / each as listed · demo pricing</small>
              </div>
              <p>
                Prices and stock are placeholders for this reconstruction. In a production Waters
                shop, sign in to see local currency pricing and live availability.
              </p>
            </div>

            {part.assumed && (
              <div className="assumption-callout">
                <AssumedBadge />
                <p>
                  This part number, or its fit to the selected assembly, is a demonstration
                  placeholder. Verify it against the current Waters service procedure before
                  ordering.
                </p>
              </div>
            )}

            {part.note && (
              <p className="part-note">
                <InfoIcon /> {part.note}
              </p>
            )}

            <div className="buy-row">
              <div className="qty-stepper qty-stepper-large" aria-label="Quantity">
                <button type="button" onClick={() => setQty((value) => Math.max(1, value - 1))} aria-label="Decrease quantity">
                  <MinusIcon />
                </button>
                <span>{qty}</span>
                <button type="button" onClick={() => setQty((value) => Math.min(99, value + 1))} aria-label="Increase quantity">
                  <PlusIcon />
                </button>
              </div>
              <button type="button" className={`button button-primary buy-button ${added ? "is-added" : ""}`} onClick={handleAdd}>
                {added ? <CheckIcon /> : <PlusIcon />}
                {added ? "Added to parts list" : "Add to parts list"}
              </button>
              <button type="button" className="button button-secondary" onClick={openCart}>
                View parts list
              </button>
            </div>

            <div className="part-service-line">
              <span>
                <strong>Availability:</strong> {availabilityLabels[part.availability]}
              </span>
              <span>
                <strong>Shipping:</strong> indicative; no order is placed in this demo.
              </span>
            </div>

            {part.kitContents && (
              <div className="kit-box">
                <span className="eyebrow">Kit contents</span>
                <p>{part.kitContents}</p>
              </div>
            )}
          </div>
        </div>

        <div className="part-info-grid">
          <section className="panel">
            <div className="window-bar">
              <span>Specifications</span>
              <span className="window-bar-meta">Reconstructed</span>
            </div>
            <table className="spec-table">
              <tbody>
                {part.specs.length > 0 ? (
                  part.specs.map((spec) => (
                    <tr key={spec.label}>
                      <th scope="row">{spec.label}</th>
                      <td>{spec.value}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <th scope="row">Specifications</th>
                    <td>No additional specifications are published in this demonstration dataset.</td>
                  </tr>
                )}
                <tr>
                  <th scope="row">Component category</th>
                  <td>{part.category}</td>
                </tr>
                <tr>
                  <th scope="row">Data status</th>
                  <td>{part.assumed ? "Placeholder — verify before ordering" : "Sourced from public Waters material"}</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="panel">
            <div className="window-bar">
              <span>Compatibility</span>
              <span className="window-bar-meta">{locations.length} assemblies</span>
            </div>
            <div className="compatibility-list">
              {locations.map((location) => (
                <Link
                  key={`${location.product.id}-${location.assembly.id}`}
                  to={`/product/${location.product.id}/assembly/${location.assembly.id}`}
                >
                  <span>
                    <strong>{location.product.name}</strong>
                    <small>
                      {location.category.name} · {location.assembly.name}
                    </small>
                  </span>
                  <ArrowRightIcon />
                </Link>
              ))}
            </div>
          </section>

          <section className="panel">
            <div className="window-bar">
              <span>Documents &amp; support</span>
              <span className="window-bar-meta">External links</span>
            </div>
            <div className="document-list">
              <a href="https://support.waters.com" target="_blank" rel="noreferrer">
                <DocumentIcon />
                <span>
                  <strong>Search Waters support</strong>
                  <small>Look up part {part.partNumber} in the public knowledge base</small>
                </span>
                <ExternalLinkIcon />
              </a>
              <a href="https://www.waters.com/nextgen/us/en/support.html" target="_blank" rel="noreferrer">
                <DocumentIcon />
                <span>
                  <strong>Maintenance procedures</strong>
                  <small>Instrument service and performance-maintenance guidance</small>
                </span>
                <ExternalLinkIcon />
              </a>
              <Link to="/assumptions">
                <InfoIcon />
                <span>
                  <strong>Reconstruction notes</strong>
                  <small>What was sourced, what was inferred, and what is placeholder</small>
                </span>
                <ArrowRightIcon />
              </Link>
            </div>
            <p className="document-note">
              Documents are not bundled with this demo; links open the public Waters website in a new
              tab.
            </p>
          </section>

          <section className="panel">
            <div className="window-bar">
              <span>Related parts</span>
              <span className="window-bar-meta">{relatedParts.length} in assembly</span>
            </div>
            <div className="related-parts-list">
              {relatedParts.length === 0 ? (
                <p className="pane-empty-text">No other parts are listed for this assembly.</p>
              ) : (
                relatedParts.map((related) => (
                  <PartRow
                    key={related.partNumber}
                    part={related}
                    product={primary?.product}
                    assembly={primary?.assembly}
                    compact
                  />
                ))
              )}
            </div>
          </section>
        </div>

        <div className="part-disclaimer">
          <InfoIcon />
          <p>
            This page is part of an independent reconstruction of a retired Waters tool. It is not an
            official ordering channel. Part numbers, compatibility, pricing, and availability must be
            verified with Waters or an authorised distributor before purchase.
          </p>
          <Link className="text-link" to="/search">
            <SearchIcon /> Search more parts
          </Link>
        </div>
      </div>
    </div>
  );
}
