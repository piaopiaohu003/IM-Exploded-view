import type { Part } from "../types";

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function availabilityTone(availability: Part["availability"]): string {
  switch (availability) {
    case "in-stock":
      return "is-positive";
    case "ships-3-5-days":
      return "is-neutral";
    case "made-to-order":
      return "is-warning";
    default:
      return "is-muted";
  }
}
