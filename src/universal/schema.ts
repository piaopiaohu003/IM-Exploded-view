import { packs } from "./data";
import type {
  Brand, BrandPack, InstrumentModel, PartRecord, Registry, RegistryStats, SearchHit,
} from "./types";

export function buildRegistry(packList: BrandPack[]): Registry {
  const brands: Brand[] = [];
  const models: InstrumentModel[] = [];
  const partRecords: PartRecord[] = [];
  const brandById = new Map<string, Brand>();
  const modelById = new Map<string, InstrumentModel>();
  const modelsByBrand = new Map<string, InstrumentModel[]>();
  let modules = 0, views = 0, hotspots = 0, errors = 0;

  for (const pack of packList) {
    const { brand } = pack;
    brands.push(brand);
    brandById.set(brand.id, brand);
    modelsByBrand.set(brand.id, pack.models);
    for (const model of pack.models) {
      models.push(model);
      modelById.set(model.id, model);
      modules += model.modules.length;
      views += model.views.length;
      for (const view of model.views) hotspots += view.hotspots.length;
      if (!model.modules.length) errors += 1;
      for (const part of model.parts) partRecords.push({ part, model, brand });
    }
  }

  const stats: RegistryStats = {
    brands: brands.length,
    liveBrands: brands.filter((b) => b.status === "live").length,
    previewBrands: brands.filter((b) => b.status === "preview").length,
    plannedBrands: brands.filter((b) => b.status === "planned").length,
    models: models.length,
    parts: partRecords.length,
    modules, views, hotspots, errors,
  };
  return { brands, models, partRecords, brandById, modelById, modelsByBrand, stats };
}

export const registry = buildRegistry(packs);

export function moduleViewId(model: InstrumentModel, moduleId: string): string {
  const module = model.modules.find((item) => item.id === moduleId);
  if (module && model.views.some((view) => view.id === module.viewId)) return module.viewId;
  const owner = model.views.find((view) => view.blocks.some((block) => block.moduleId === moduleId));
  return owner?.id ?? model.views[0]?.id ?? "";
}

export function partViewId(model: InstrumentModel, partId: string): string {
  const part = model.parts.find((item) => item.id === partId);
  if (!part) return model.views[0]?.id ?? "";
  for (const moduleId of part.moduleIds) {
    const viewId = moduleViewId(model, moduleId);
    if (viewId) return viewId;
  }
  return model.views[0]?.id ?? "";
}

function scorePart(record: PartRecord, query: string): number {
  const { part, model, brand } = record;
  const q = query.toLowerCase();
  let score = 0;
  const sku = part.partNumber.toLowerCase();
  if (sku === q) score += 120;
  else if (sku.startsWith(q)) score += 80;
  else if (sku.includes(q)) score += 60;
  if (part.name.toLowerCase().includes(q)) score += 50;
  if (part.id.toLowerCase().includes(q)) score += 20;
  if (part.category.toLowerCase().includes(q)) score += 18;
  if (model.name.toLowerCase().includes(q) || model.shortName.toLowerCase().includes(q)) score += 16;
  if (brand.name.toLowerCase().includes(q) || brand.shortName.toLowerCase().includes(q)) score += 14;
  if (brand.id.toLowerCase().includes(q)) score += 14;
  if (part.description.toLowerCase().includes(q)) score += 8;
  const moduleText = part.moduleIds.join(" ").toLowerCase();
  if (moduleText.includes(q)) score += 6;
  return score;
}

export function searchParts(reg: Registry, query: string): SearchHit[] {
  const q = query.trim();
  if (!q) return [];
  const hits: SearchHit[] = [];
  for (const record of reg.partRecords) {
    const score = scorePart(record, q);
    if (score > 0) hits.push({ ...record, score });
  }
  return hits.sort((a, b) => b.score - a.score || a.part.partNumber.localeCompare(b.part.partNumber));
}
