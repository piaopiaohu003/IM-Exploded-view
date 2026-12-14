import type {
  Availability,
  Part,
  PartDoc,
  PartGlyph,
  Provenance,
  Spec,
} from "../types";

export interface PartOptions {
  price?: number;
  availability?: Availability;
  glyph?: PartGlyph;
  specs?: Spec[];
  fits?: string[];
  kit?: string;
  docs?: PartDoc[];
  notes?: string;
  provenance?: Provenance;
}

export function partFactory(modelId: string, base: Provenance) {
  return function part(
    key: string,
    sku: string,
    name: string,
    category: string,
    moduleIds: string[],
    summary: string,
    options: PartOptions = {},
  ): Part {
    return {
      id: `${modelId}:${key}`,
      sku,
      name,
      category,
      moduleIds,
      summary,
      fits: options.fits ?? [modelId],
      specs: options.specs ?? [],
      availability: options.availability ?? "lead-time",
      price: options.price,
      glyph: options.glyph ?? "generic",
      kit: options.kit,
      docs: options.docs ?? [],
      notes: options.notes,
      provenance: options.provenance ?? base,
    };
  };
}

export const catalogProvenance = (note: string): Provenance => ({
  source: "manufacturer-catalog",
  confidence: "verified",
  note,
});

export const inferredProvenance = (note: string): Provenance => ({
  source: "distributor-catalog",
  confidence: "inferred",
  note,
});

export const demoProvenance = (note: string): Provenance => ({
  source: "demo",
  confidence: "placeholder",
  note,
});

export const demoDocs: PartDoc[] = [
  { label: "安装示意", type: "drawing" },
  { label: "维护步骤", type: "page" },
];
