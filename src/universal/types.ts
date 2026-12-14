export type BrandStatus = "live" | "preview" | "planned";
export type ViewKind = "overview" | "interior" | "rear" | "optics" | "flow";
export type BlockTone = "metal" | "dark" | "glass" | "accent" | "amber" | "ghost";
export type PartGlyph =
  | "pump" | "seal" | "valve" | "lamp" | "cell" | "needle" | "loop" | "filter"
  | "tubing" | "board" | "detector" | "source" | "quad" | "generic";
export type Availability = "in-stock" | "lead-time" | "quote";

export interface BrandTheme { accent: string; accentDark: string }
export interface Series { id: string; name: string; description: string }
export interface Brand {
  id: string; name: string; shortName: string; status: BrandStatus; country: string;
  theme: BrandTheme; website: string; note: string; series: Series[];
}
export interface Spec { label: string; value: string }
export interface Provenance { source: string; confidence: "verified" | "inferred"; note: string }

export interface Module {
  id: string; name: string; shortName: string; role: string; description: string; viewId: string;
}
export interface Part {
  id: string; partNumber: string; name: string; category: string; moduleIds: string[];
  description: string; price?: number; glyph: PartGlyph; availability?: Availability;
  specs?: Spec[]; fits?: string[];
}
export interface SchematicBlock {
  id: string; moduleId?: string; x: number; y: number; w: number; h: number;
  tone?: BlockTone; label?: string; sublabel?: string; shape?: "chamber" | "cylinder" | "lamp";
}
export interface Hotspot { id: string; moduleId: string; x: number; y: number; label?: string }
export interface FlowLink { from: string; to: string }
export interface InstrumentView {
  id: string; label: string; caption: string; kind: ViewKind;
  blocks: SchematicBlock[]; hotspots: Hotspot[]; flow?: FlowLink[];
}
export interface InstrumentModel {
  id: string; brandId: string; seriesId: string; name: string; shortName: string;
  kind: string; summary: string; specs: Spec[]; modules: Module[]; parts: Part[];
  views: InstrumentView[]; provenance?: Provenance;
}
export interface BrandPack { brand: Brand; series: Series[]; models: InstrumentModel[] }

export interface PartRecord { part: Part; model: InstrumentModel; brand: Brand }
export interface SearchHit extends PartRecord { score: number }
export interface RegistryStats {
  brands: number; liveBrands: number; previewBrands: number; plannedBrands: number;
  models: number; parts: number; modules: number; views: number; hotspots: number; errors: number;
}
export interface Registry {
  brands: Brand[]; models: InstrumentModel[]; partRecords: PartRecord[];
  brandById: Map<string, Brand>; modelById: Map<string, InstrumentModel>;
  modelsByBrand: Map<string, InstrumentModel[]>; stats: RegistryStats;
}
