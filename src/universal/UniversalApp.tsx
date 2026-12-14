import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ArchitecturePage } from "./ArchitecturePage";
import { LocatorPage } from "./LocatorPage";
import "./universal.css";

export function UniversalApp() {
  const { pathname } = useLocation();
  const isArchitecture = pathname.replace(/\/+$/, "") === "/atlas/architecture";

  useEffect(() => {
    document.title = isArchitecture
      ? "数据模型与扩展机制 · Parts Atlas"
      : "Parts Atlas · 色谱质谱通用零件定位";
  }, [isArchitecture]);

  return isArchitecture ? <ArchitecturePage /> : <LocatorPage />;
}
