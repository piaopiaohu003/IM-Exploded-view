import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import type { Assembly, Part, Product } from "../types";
import { availabilityLabels } from "../data/catalog";
import { formatPrice } from "../utils/format";
import { useAppState } from "../state/AppState";
import { AvailabilityBadge, AssumedBadge } from "./Badges";
import { CheckIcon, ChevronRightIcon, PlusIcon } from "./Icons";

interface PartRowProps {
  part: Part;
  product?: Product;
  assembly?: Assembly;
  compact?: boolean;
}

export function PartRow({ part, product, assembly, compact = false }: PartRowProps) {
  const { addToCart } = useAppState();
  const [added, setAdded] = useState(false);
  const timer = useRef<number | null>(null);

  function handleAdd() {
    addToCart(part.partNumber);
    setAdded(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 1600);
  }

  return (
    <div className={`part-row ${compact ? "is-compact" : ""}`}>
      <Link className="part-row-main" to={`/part/${encodeURIComponent(part.partNumber)}`}>
        <div className="part-row-copy">
          <div className="part-row-kicker">
            <span className="part-number">P/N {part.partNumber}</span>
            {part.assumed && <AssumedBadge />}
            {!compact && <AvailabilityBadge availability={part.availability} />}
          </div>
          <strong>{part.name}</strong>
          <span className="part-row-meta">
            {part.category}
            {assembly ? ` · ${assembly.name}` : ""}
            {product ? ` · ${product.shortName}` : ""}
          </span>
        </div>
        <div className="part-row-price">
          <span>{formatPrice(part.price)}</span>
          <small>indicative</small>
        </div>
        <ChevronRightIcon className="part-row-chevron" />
      </Link>
      <div className="part-row-actions">
        <button
          type="button"
          className={`quick-add ${added ? "is-added" : ""}`}
          onClick={handleAdd}
          aria-label={`Add ${part.name} (${part.partNumber}) to cart`}
        >
          {added ? <CheckIcon /> : <PlusIcon />}
          <span>{added ? "Added" : "Add"}</span>
        </button>
        {compact && (
          <span className="part-row-compact-stock">{availabilityLabels[part.availability]}</span>
        )}
      </div>
    </div>
  );
}
