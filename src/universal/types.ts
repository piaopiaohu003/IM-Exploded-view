export type BrandStatus = "live" | "preview" | "planned";
export type InstrumentKind = "LC" | "LC-MS" | "MS" | "GC" | "GC-MS";
export type ViewKind = "overview" | "interior" | "rear" | "flow";
export type BlockShape = "block" | "cylinder" | "chamber" | "board" | "rod" | "lamp";
export type BlockTone = "metal" | "dark" | "glass" | "accent" | "amber" | "ghost";
export type PartGlyph =
  | "pump"
  | "seal"
  | "valve"
  | "probe"
  | "tubing"
  | "sensor"
  | "lamp"
  | "flowcell"
  | "board"
  | "cone"
  | "generic";
export type Availability = "in-stock" | "lead-time" | "quote";

export interface BrandTheme {
  accent: string;
  accentDark: string;
}

export interface Series {
  id: string;
  name: string;
  description: string;
}

export interface Brand {
  id: string;
  name: string;
  shortName: string;
  status: BrandStatus;
  country: string;
  theme: BrandTheme;
  website: string;
  note: string;
  series: Series[];
}

export interface Spec {
  label: string;
  value: string;
}

export interface Provenance {
  source?: string;
  confidence?: "verified" | "inferred" | "placeholder" | string;
  note?: string;
}

export interface Module {
  id: string;
  name: string;
  shortName: string;
  role: string;
  description: string;
  viewId: string;
}

export interface Part {
  id: string;
  partNumber: string;
  name: string;
  category: string;
  moduleIds: string[];
  description: string;
  price?: number;
  glyph?: PartGlyph;
  availability?: Availability;
  specs?: Spec[];
  fits?: string[];
}

export interface SchematicBlock {
  id: string;
  moduleId?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tone?: BlockTone;
  shape?: BlockShape;
  label?: string;
  sublabel?: string;
}

export interface FlowLink {
  from: string;
  to: string;
}

export interface Hotspot {
  id: string;
  moduleId: string;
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
  provenance?: Provenance;
}

export interface BrandPack {
  brand: Brand;
  series: Series[];
  models: InstrumentModel[];
}

export interface PartRecord {
  part: Part;
  model: InstrumentModel;
  brand: Brand;
}

export interface RegistryStats {
  brands: number;
  liveBrands: number;
  previewBrands: number;
  plannedBrands: number;
  models: number;
  parts: number;
  modules: number;
  views: number;
  hotspots: number;
  errors: number;
}

export interface RegistryIssue {
  packId: string;
  message: string;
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
  issues: RegistryIssue[];
  stats: RegistryStats;
}

export interface SearchHit extends PartRecord {
  score: number;
}
