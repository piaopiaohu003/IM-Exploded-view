import type { Part } from "../types";
import { availabilityLabels } from "../data/catalog";
import { availabilityTone } from "../utils/format";

export function AvailabilityBadge({ availability }: { availability: Part["availability"] }) {
  return (
    <span className={`availability-badge ${availabilityTone(availability)}`}>
      <span className="availability-dot" aria-hidden="true" />
      {availabilityLabels[availability]}
    </span>
  );
}

export function AssumedBadge({ label = "Assumed" }: { label?: string }) {
  return (
    <span
      className="assumed-badge"
      title="Placeholder value in this reconstruction — not confirmed from public Waters sources."
    >
      {label}
    </span>
  );
}

export function DemoPrice({ price }: { price: number }) {
  return (
    <span className="demo-price" title="Indicative demonstration price — not a live Waters price.">
      <span className="demo-price-value">
        {new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 0,
        }).format(price)}
      </span>
      <span className="demo-price-label">indicative</span>
    </span>
  );
}
