import { Route, Routes } from "react-router-dom";
import { LocatorPage } from "./LocatorPage";
import { ArchitecturePage } from "./ArchitecturePage";

export function UniversalApp() {
  return (
    <Routes>
      <Route index element={<LocatorPage />} />
      <Route path="architecture" element={<ArchitecturePage />} />
      <Route path="*" element={<LocatorPage />} />
    </Routes>
  );
}
