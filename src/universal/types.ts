/**
 * Brand-agnostic schema for the parts locator.
 *
 * The schema is the contract between data packs (brands / models) and the UI.
 * Nothing in this file may reference a specific manufacturer.
 */

export type BrandStatus = "live" | "preview" | "planned";

export type InstrumentKind = "LC" | "LC-MS" | "MS" | "GC" | "GC-MS";

export type ViewKind = "overview" | "interior" | "rear" | "flow";

export type BlockShape = "block" | "cylinder" | "chamber" | "board" | "rod" | "lamp";

export type BlockTone = "metal" | "dark" | "glass" | "accent" | "amber" | "ghost";

export type PartGlyph =
  | "pump"
  | "seal"
  | "valve"
  | "lamp"
  | "flowcell"
  | "column"
  | "cone"
  | "probe"
  | "board"
  | "tubing"
  | "sensor"
  | "generic";

export type Availability = "in-stock" | "lead-time" | "quote";

export type ProvenanceSource = "manufacturer-catalog" | "distributor-catalog" | "demo";

export type ProvenanceConfidence = "verified" | "inferred" | "placeholder";

export interface BrandTheme {
  /** Primary brand colour used for diagram highlights and labels. */
  accent: string;
  /** Darker companion used for gradients. */
  accentDark: string;
}

export interface Series {
  id: string;
  name: string;
  description?: string;
}

export interface Brand {
  id: string;
  name: string;
  shortName: string;
  status: BrandStatus;
  country: string;
  theme: BrandTheme;
  website?: string;
  /** Shown when a brand is registered but has no model data yet. */
  note?: string;
  series: Series[];
}

export interface Provenance {
  source: ProvenanceSource;
  confidence: ProvenanceConfidence;
  note?: string;
}

export interface Spec {
  label: string;
  value: string;
}

export interface PartDoc {
  label: string;
  type: "pdf" | "page" | "drawing";
}

export interface Part {
  /** Globally unique, namespaced: `${modelId}:${localKey}`. */
  id: string;
  sku: string;
  name: string;
  /** Free-form category; packs define their own vocabulary. */
  category: string;
  /** Modules that contain this part. */
  moduleIds: string[];
  /** Model ids this part is compatible with (within the brand). */
  fits: string[];
  summary: string;
  specs: Spec[];
  availability: Availability;
  /** Indicative demo price in CNY. Never authoritative. */
  price?: number;
  kit?: string;
  glyph: PartGlyph;
  provenance: Provenance;
  docs?: PartDoc[];
  notes?: string;
}

export interface Module {
  id: string;
  name: string;
  shortName: string;
  /** Functional role, e.g. 溶剂输送 / 进样 / 离子化. */
  role: string;
  description: string;
  /** Preferred view when this module is located from a list. */
  viewId?: string;
}

export interface SchematicBlock {
  id: string;
  /** Optional link to a serviceable module. Decorative blocks omit it. */
  moduleId?: string;
  label?: string;
  sublabel?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tone?: BlockTone;
  shape?: BlockShape;
  /** Render opacity, useful for background chassis. */
  opacity?: number;
}

export interface FlowLink {
  from: string;
  to: string;
  label?: string;
}

export interface Hotspot {
  id: string;
  moduleId: string;
  /** Normalised against the 960 × 600 schematic canvas. */
  x: number;
  y: number;
  label?: string;
}

export interface InstrumentView {
  id: string;
  label: string;
  caption: string;
  kind: ViewKind;
  blocks: SchematicBlock[];
  hotspots: Hotspot[];
  flow?: FlowLink[];
}

export interface InstrumentModel {
  id: string;
  brandId: string;
  seriesId: string;
  name: string;
  shortName: string;
  kind: InstrumentKind;
  summary: string;
  specs: Spec[];
  modules: Module[];
  parts: Part[];
  views: InstrumentView[];
  provenance: Provenance;
}

export interface BrandPack {
  brand: Brand;
  models: InstrumentModel[];
}

export interface ValidationIssue {
  level: "error" | "warning";
  packId: string;
  message: string;
}

export interface PartRecord {
  part: Part;
  model: InstrumentModel;
  brand: Brand;
}

export interface RegistryStats {
  brands: number;
  liveBrands: number;
  plannedBrands: number;
  models: number;
  parts: number;
  modules: number;
  views: number;
  hotspots: number;
  errors: number;
  warnings: number;
}

export interface Registry {
  packs: BrandPack[];
  brands: Brand[];
  models: InstrumentModel[];
  brandById: Map<string, Brand>;
  modelById: Map<string, InstrumentModel>;
  modelsByBrand: Map<string, InstrumentModel[]>;
  partRecords: PartRecord[];
  partById: Map<string, Part>;
  issues: ValidationIssue[];
  stats: RegistryStats;
}

export interface SearchHit extends PartRecord {
  score: number;
}
