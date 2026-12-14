import type {
  BrandPack,
  InstrumentModel,
  PartRecord,
  Registry,
  SearchHit,
  ValidationIssue,
} from "./types";

const CANVAS_W = 960;
const CANVAS_H = 600;
const ID_PATTERN = /^[a-z0-9][a-z0-9:._-]*$/;

function pushIssue(issues: ValidationIssue[], level: ValidationIssue["level"], packId: string, message: string) {
  issues.push({ level, packId, message });
}

function uniqueOrReport(
  issues: ValidationIssue[],
  seen: Set<string>,
  id: string,
  packId: string,
  scope: string,
) {
  if (seen.has(id)) {
    pushIssue(issues, "error", packId, `${scope} 中存在重复 ID：${id}`);
    return false;
  }
  seen.add(id);
  return true;
}

/**
 * Builds the lookup tables the UI consumes and validates the packs.
 * Every pack goes through the same path, so adding a brand cannot skip checks.
 */
export function buildRegistry(packs: BrandPack[]): Registry {
  const issues: ValidationIssue[] = [];
  const brands = packs.map((pack) => pack.brand);
  const models = packs.flatMap((pack) => pack.models);

  const brandById = new Map<string, import("./types").Brand>();
  const modelById = new Map<string, InstrumentModel>();
  const modelsByBrand = new Map<string, InstrumentModel[]>();
  const partById = new Map<string, import("./types").Part>();
  const partRecords: PartRecord[] = [];

  const brandIds = new Set<string>();
  for (const brand of brands) {
    uniqueOrReport(issues, brandIds, brand.id, brand.id, "品牌");
    if (!ID_PATTERN.test(brand.id)) {
      pushIssue(issues, "error", brand.id, `品牌 ID "${brand.id}" 不符合小写命名规范。`);
    }
    brandById.set(brand.id, brand);
    modelsByBrand.set(brand.id, []);
  }

  const modelIds = new Set(models.map((model) => model.id));
  const seenModelIds = new Set<string>();
  const partIds = new Set<string>();
  for (const model of models) {
    const packId = model.brandId;
    uniqueOrReport(issues, seenModelIds, model.id, packId, "机型");
    modelById.set(model.id, model);
    modelsByBrand.get(model.brandId)?.push(model);

    if (!brandById.has(model.brandId)) {
      pushIssue(issues, "error", packId, `机型 ${model.id} 引用了未注册品牌 ${model.brandId}。`);
    }
    if (!ID_PATTERN.test(model.id)) {
      pushIssue(issues, "error", packId, `机型 ID "${model.id}" 不符合小写命名规范。`);
    }

    const moduleIds = new Set<string>();
    for (const module of model.modules) {
      uniqueOrReport(issues, moduleIds, module.id, packId, `机型 ${model.id} 的模块`);
      if (module.viewId && !model.views.some((view) => view.id === module.viewId)) {
        pushIssue(issues, "error", packId, `模块 ${module.id} 指向不存在的视图 ${module.viewId}。`);
      }
    }

    const viewIds = new Set<string>();
    for (const view of model.views) {
      uniqueOrReport(issues, viewIds, view.id, packId, `机型 ${model.id} 的视图`);
      const blockIds = new Set<string>();
      for (const block of view.blocks) {
        uniqueOrReport(issues, blockIds, block.id, packId, `视图 ${view.id} 的图块`);
        if (block.moduleId && !moduleIds.has(block.moduleId)) {
          pushIssue(issues, "error", packId, `图块 ${block.id} 引用了不存在的模块 ${block.moduleId}。`);
        }
        if (block.x < 0 || block.y < 0 || block.x + block.w > CANVAS_W || block.y + block.h > CANVAS_H) {
          pushIssue(issues, "warning", packId, `图块 ${block.id} 超出 960 × 600 画布。`);
        }
      }

      const hotspotIds = new Set<string>();
      for (const hotspot of view.hotspots) {
        uniqueOrReport(issues, hotspotIds, hotspot.id, packId, `视图 ${view.id} 的热点`);
        if (!moduleIds.has(hotspot.moduleId)) {
          pushIssue(issues, "error", packId, `热点 ${hotspot.id} 引用了不存在的模块 ${hotspot.moduleId}。`);
        }

        if (hotspot.x < 0 || hotspot.x > CANVAS_W || hotspot.y < 0 || hotspot.y > CANVAS_H) {
          pushIssue(issues, "error", packId, `热点 ${hotspot.id} 超出画布范围。`);
        } else {
          const inside = view.blocks.some((block) => {
            const pad = 8;
            return (
              hotspot.x >= block.x - pad &&
              hotspot.x <= block.x + block.w + pad &&
              hotspot.y >= block.y - pad &&
              hotspot.y <= block.y + block.h + pad
            );
          });
          if (!inside) {
            pushIssue(issues, "warning", packId, `热点 ${hotspot.id} 未落在任何图块上。`);
          }
        }
      }

      for (const link of view.flow ?? []) {
        if (!blockIds.has(link.from) || !blockIds.has(link.to)) {
          pushIssue(issues, "error", packId, `视图 ${view.id} 的流路连接引用了不存在的图块。`);
        }
      }
    }

    const usedModules = new Set<string>();
    for (const part of model.parts) {
      uniqueOrReport(issues, partIds, part.id, packId, "零件");
      partById.set(part.id, part);
      partRecords.push({ part, model, brand: brandById.get(model.brandId) ?? brands[0] });

      for (const moduleId of part.moduleIds) {
        usedModules.add(moduleId);
        if (!moduleIds.has(moduleId)) {
          pushIssue(issues, "error", packId, `零件 ${part.sku} 引用了不存在的模块 ${moduleId}。`);
        }
      }
      if (part.moduleIds.length === 0) {
        pushIssue(issues, "warning", packId, `零件 ${part.sku} 未关联任何模块。`);
      }
      for (const fit of part.fits) {
        if (!modelIds.has(fit) && fit !== model.id) {
          pushIssue(issues, "error", packId, `零件 ${part.sku} 的适配机型 ${fit} 未注册。`);
        }
      }
      if (part.provenance.confidence !== "verified" && !part.provenance.note) {
        pushIssue(issues, "warning", packId, `零件 ${part.sku} 非核对数据，但缺少来源说明。`);
      }
    }

    for (const module of model.modules) {
      if (!usedModules.has(module.id)) {
        pushIssue(issues, "warning", packId, `模块 ${module.id} 没有关联零件。`);
      }
    }

    if (model.views.length === 0) {
      pushIssue(issues, "error", packId, `机型 ${model.id} 至少需要一个视图。`);
    }
  }

  for (const brand of brands) {
    const brandModels = modelsByBrand.get(brand.id) ?? [];
    if (brand.status === "live" && brandModels.length === 0) {
      pushIssue(issues, "warning", brand.id, `品牌 ${brand.name} 标记为 live，但尚未接入机型。`);
    }
  }

  const errors = issues.filter((issue) => issue.level === "error").length;
  const warnings = issues.filter((issue) => issue.level === "warning").length;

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
    stats: {
      brands: brands.length,
      liveBrands: brands.filter((brand) => brand.status === "live").length,
      plannedBrands: brands.filter((brand) => brand.status === "planned").length,
      models: models.length,
      parts: partRecords.length,
      modules: models.reduce((total, model) => total + model.modules.length, 0),
      views: models.reduce((total, model) => total + model.views.length, 0),
      hotspots: models.reduce(
        (total, model) => total + model.views.reduce((inner, view) => inner + view.hotspots.length, 0),
        0,
      ),
      errors,
      warnings,
    },
  };
}

function scorePart(record: PartRecord, query: string): number {
  const q = query.toLowerCase();
  const sku = record.part.sku.toLowerCase();
  const name = record.part.name.toLowerCase();
  const summary = record.part.summary.toLowerCase();
  const category = record.part.category.toLowerCase();

  let score = 0;
  if (sku === q) score += 120;
  else if (sku.startsWith(q)) score += 90;
  else if (sku.includes(q)) score += 70;

  if (name === q) score += 80;
  else if (name.startsWith(q)) score += 60;
  else if (name.includes(q)) score += 45;

  if (summary.includes(q)) score += 22;
  if (category.includes(q)) score += 18;
  if (record.model.name.toLowerCase().includes(q)) score += 14;
  if (record.brand.name.toLowerCase().includes(q)) score += 14;
  return score;
}

/** Cross-brand search. The result carries its own brand/model context. */
export function searchParts(registry: Registry, query: string, limit = 40): SearchHit[] {
  const trimmed = query.trim();
  if (!trimmed) return [];
  return registry.partRecords
    .map((record) => ({ ...record, score: scorePart(record, trimmed) }))
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score || a.part.name.localeCompare(b.part.name, "zh-Hans-CN"))
    .slice(0, limit);
}

/** Preferred view for a module: explicit mapping first, then first view with a hotspot. */
export function viewForModule(model: InstrumentModel, moduleId: string): string {
  const module = model.modules.find((item) => item.id === moduleId);
  if (module?.viewId && model.views.some((view) => view.id === module.viewId)) {
    return module.viewId;
  }
  const containing = model.views.find((view) => view.hotspots.some((hotspot) => hotspot.moduleId === moduleId));
  return containing?.id ?? model.views[0]?.id ?? "";
}

export function partViewId(model: InstrumentModel, partId: string): string {
  const part = model.parts.find((item) => item.id === partId);
  const moduleId = part?.moduleIds[0];
  return moduleId ? viewForModule(model, moduleId) : model.views[0]?.id ?? "";
}
