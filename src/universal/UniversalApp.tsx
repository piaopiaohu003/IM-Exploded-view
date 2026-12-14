import { Route, Routes } from "react-router-dom";
import { LocatorPage } from "./LocatorPage";
import { ArchitecturePage } from "./ArchitecturePage";
import "./universal.css";

export function UniversalApp() {
  return (
    <Routes>
      <Route index element={<LocatorPage />} />
      <Route path="architecture" element={<ArchitecturePage />} />
    </Routes>
  );
}
