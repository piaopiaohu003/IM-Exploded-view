import { useEffect } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { CartDrawer } from "./components/CartDrawer";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { AppStateProvider, useAppState } from "./state/AppState";
import { HomePage } from "./pages/HomePage";
import { FamilyPage } from "./pages/FamilyPage";
import { ProductPage } from "./pages/ProductPage";
import { PartPage } from "./pages/PartPage";
import { SearchPage } from "./pages/SearchPage";
import { AssumptionsPage } from "./pages/AssumptionsPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { UniversalApp } from "./universal/UniversalApp";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function SiteShell() {
  const { cartOpen, closeCart } = useAppState();

  return (
    <div className="app-shell">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/family/:familyId" element={<FamilyPage />} />
          <Route path="/product/:productId" element={<ProductPage />} />
          <Route path="/product/:productId/assembly/:assemblyId" element={<ProductPage />} />
          <Route path="/part/:partNumber" element={<PartPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/assumptions" element={<AssumptionsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={closeCart} />
    </div>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/atlas/*" element={<UniversalApp />} />
          <Route path="/*" element={<SiteShell />} />
        </Routes>
      </HashRouter>
    </AppStateProvider>
  );
}

