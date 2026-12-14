import { packs as packData } from "./data";
import type {
  Brand,
  BrandPack,
  InstrumentModel,
  Part,
  PartRecord,
  Registry,
  RegistryIssue,
  SearchHit,
} from "./types";

export function buildRegistry(packs: BrandPack[]): Registry {
  const issues: RegistryIssue[] = [];
  const brands: Brand[] = [];
  const models: InstrumentModel[] = [];
  const brandById = new Map<string, Brand>();
  const modelById = new Map<string, InstrumentModel>();
  const modelsByBrand = new Map<string, InstrumentModel[]>();
  const partById = new Map<string, Part>();
  const partRecords: PartRecord[] = [];

  for (const pack of packs) {
    const brand = pack.brand;
    if (brandById.has(brand.id)) {
      issues.push({ packId: brand.id, message: `品牌 ID 重复：${brand.id}` });
      continue;
    }
    brands.push(brand);
    brandById.set(brand.id, brand);
    const brandModels: InstrumentModel[] = [];

    for (const model of pack.models) {
      if (modelById.has(model.id)) {
        issues.push({ packId: brand.id, message: `型号 ID 重复：${model.id}` });
        continue;
      }
      if (model.brandId !== brand.id) {
        issues.push({ packId: brand.id, message: `型号 ${model.id} 的 brandId 与所属品牌不一致` });
      }
      models.push(model);
      brandModels.push(model);
      modelById.set(model.id, model);

      for (const part of model.parts) {
        const record: PartRecord = { part, model, brand };
        partRecords.push(record);
        if (!partById.has(part.id)) partById.set(part.id, part);
        for (const moduleId of part.moduleIds) {
          if (!model.modules.some((module) => module.id === moduleId)) {
            issues.push({
              packId: brand.id,
              message: `零件 ${part.id} 引用了不存在的模块 ${moduleId}`,
            });
          }
        }
      }

      for (const view of model.views) {
        for (const hotspot of view.hotspots) {
          if (!model.modules.some((module) => module.id === hotspot.moduleId)) {
            issues.push({
              packId: brand.id,
              message: `视图 ${view.id} 的热点引用了不存在的模块 ${hotspot.moduleId}`,
            });
          }
        }
      }
    }
    modelsByBrand.set(brand.id, brandModels);
  }

  const stats = {
    brands: brands.length,
    liveBrands: brands.filter((brand) => brand.status === "live").length,
    previewBrands: brands.filter((brand) => brand.status === "preview").length,
    plannedBrands: brands.filter((brand) => brand.status === "planned").length,
    models: models.length,
    parts: partRecords.length,
    modules: models.reduce((total, model) => total + model.modules.length, 0),
    views: models.reduce((total, model) => total + model.views.length, 0),
    hotspots: models.reduce(
      (total, model) =>
        total + model.views.reduce((count, view) => count + view.hotspots.length, 0),
      0,
    ),
    errors: issues.length,
  };

  return {
    packs,
    brands,
    models,
    brandById,
    modelById,
    modelsByBrand,
    partRecords,
    partById,
    issues,
    stats,
  };
}

export const registry = buildRegistry(packData);

/** 某零件最合适的结构视图：优先包含其模块的视图，其次回退到首个视图。 */
export function partViewId(model: InstrumentModel, partId: string): string {
  const part = model.parts.find((item) => item.id === partId);
  if (!part) return model.views[0]?.id ?? "";

  const matchingView = model.views.find((view) =>
    view.hotspots.some((hotspot) => part.moduleIds.includes(hotspot.moduleId)),
  );
  if (matchingView) return matchingView.id;

  const moduleView = model.modules.find((module) => part.moduleIds.includes(module.id))?.viewId;
  if (moduleView && model.views.some((view) => view.id === moduleView)) return moduleView;

  return model.views[0]?.id ?? "";
}

/** 模块对应的视图；模块自带 viewId 优先。 */
export function moduleViewId(model: InstrumentModel, moduleId: string): string {
  const declared = model.modules.find((module) => module.id === moduleId)?.viewId;
  if (declared && model.views.some((view) => view.id === declared)) return declared;
  const matching = model.views.find((view) =>
    view.hotspots.some((hotspot) => hotspot.moduleId === moduleId),
  );
  return matching?.id ?? model.views[0]?.id ?? "";
}

export function searchParts(registry: Registry, query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const hits: SearchHit[] = [];
  for (const record of registry.partRecords) {
    const { part, model, brand } = record;
    const moduleNames = model.modules
      .filter((module) => part.moduleIds.includes(module.id))
      .map((module) => `${module.name} ${module.shortName}`)
      .join(" ");
    const haystack = [
      part.name,
      part.partNumber,
      part.category,
      part.description,
      moduleNames,
      model.name,
      model.shortName,
      brand.name,
    ]
      .join(" ")
      .toLowerCase();

    if (!haystack.includes(q)) continue;

    let score = 0;
    if (part.partNumber.toLowerCase() === q) score += 100;
    else if (part.partNumber.toLowerCase().includes(q)) score += 60;
    if (part.name.toLowerCase().includes(q)) score += 40;
    if (part.category.toLowerCase().includes(q)) score += 20;
    if (moduleNames.toLowerCase().includes(q)) score += 15;
    if (model.name.toLowerCase().includes(q) || model.shortName.toLowerCase().includes(q)) score += 10;
    if (brand.name.toLowerCase().includes(q)) score += 8;

    hits.push({ ...record, score });
  }

  return hits.sort((a, b) => b.score - a.score);
}
