import type { BrandPack } from "../types";

/**
 * 预留品牌适配器：品牌、系列与接入目标已经登记，但尚未提供机型 / 视图 / 零件数据。
 * 接入时只需补充 models，UI 与检索无需改动。
 */
export const shimadzuPack: BrandPack = {
  brand: {
    id: "shimadzu",
    name: "Shimadzu",
    shortName: "岛津",
    status: "planned",
    country: "日本",
    theme: { accent: "#1f5fa9", accentDark: "#123e70" },
    website: "https://www.shimadzu.com",
    note: "适配器已登记。目标接入机型：Nexera XR LC、LCMS-8060；当前仅完成数据模型占位。",
    series: [
      { id: "shimadzu:nexera", name: "Nexera", description: "模块化超高效液相色谱。" },
      { id: "shimadzu:lcms", name: "LCMS", description: "三重四极杆液质联用系统。" },
    ],
  },
  models: [],
};

export const thermofisherPack: BrandPack = {
  brand: {
    id: "thermofisher",
    name: "Thermo Fisher Scientific",
    shortName: "Thermo Fisher",
    status: "planned",
    country: "美国",
    theme: { accent: "#c25e00", accentDark: "#7f3d00" },
    website: "https://www.thermofisher.com",
    note: "适配器已登记。目标接入机型：Vanquish Flex、Orbitrap Exploris 120；当前仅完成数据模型占位。",
    series: [
      { id: "thermofisher:vanquish", name: "Vanquish", description: "超高效液相色谱系统。" },
      { id: "thermofisher:orbitrap", name: "Orbitrap", description: "高分辨静电场轨道阱质谱。" },
    ],
  },
  models: [],
};
