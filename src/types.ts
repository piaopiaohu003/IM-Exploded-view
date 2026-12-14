export type CategoryId = "systems" | "pumps" | "detectors" | "ms";

export type SceneId =
  | "stack"
  | "module"
  | "sampler"
  | "detector"
  | "pump"
  | "alliance"
  | "ms";

export type PartImage =
  | "lamp"
  | "flowcell"
  | "optics"
  | "seal"
  | "valve"
  | "needle"
  | "syringe"
  | "cone"
  | "pumphead"
  | "tubing"
  | "sensor"
  | "generic";

export type Availability =
  | "in-stock"
  | "ships-3-5-days"
  | "made-to-order"
  | "contact";

export type PartCategory =
  | "Detector lamps"
  | "Flow cells"
  | "Optics & shutters"
  | "Pump heads & components"
  | "Seals & plungers"
  | "Valves & cartridges"
  | "Sample handling"
  | "Tubing & fittings"
  | "Filters"
  | "Cables & accessories"
  | "Column hardware"
  | "Documentation";

export interface Spec {
  label: string;
  value: string;
}

export interface Part {
  partNumber: string;
  name: string;
  description: string;
  category: PartCategory;
  price: number;
  availability: Availability;
  fits: string[];
  specs: Spec[];
  image: PartImage;
  /** True when the part number or its fit is a demonstration placeholder. */
  assumed?: boolean;
  note?: string;
  kitContents?: string;
}

export interface Assembly {
  id: string;
  name: string;
  description: string;
  partNumbers: string[];
  viewId: string;
  notShown?: boolean;
  assumed?: boolean;
}

export interface Hotspot {
  assemblyId: string;
  x: number;
  y: number;
  label?: string;
}

export interface DiagramView {
  id: string;
  label: string;
  caption: string;
  hotspots: Hotspot[];
}

export interface Product {
  id: string;
  familyId: string;
  name: string;
  shortName: string;
  kind: "module" | "detector" | "pump" | "system" | "ms";
  scene: SceneId;
  summary: string;
  description: string;
  specs: Spec[];
  views: DiagramView[];
  assemblies: Assembly[];
  assumed?: boolean;
}

export interface FamilyHotspot {
  productId: string;
  x: number;
  y: number;
  label: string;
}

export interface Family {
  id: string;
  categoryId: CategoryId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  scene: SceneId;
  productIds: string[];
  systemHotspots?: FamilyHotspot[];
  specs?: Spec[];
}

export interface Category {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
}

export interface AssemblyLocation {
  product: Product;
  family: Family;
  category: Category;
  assembly: Assembly;
}

export interface SearchFilters {
  query: string;
  category: string;
  family: string;
  instrument: string;
  availability: string;
  partCategory: string;
}
