import { useEffect } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { CartDrawer } from "./components/CartDrawer";
import { AppStateProvider, useAppState } from "./state/AppState";
import { HomePage } from "./pages/HomePage";
import { FamilyPage } from "./pages/FamilyPage";
import { ProductPage } from "./pages/ProductPage";
import { PartPage } from "./pages/PartPage";
import { SearchPage } from "./pages/SearchPage";
import { AssumptionsPage } from "./pages/AssumptionsPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { UniversalApp } from "./universal/UniversalApp";
import { PortalFooter } from "./portal/PortalFooter";
import { PortalHeader } from "./portal/PortalHeader";
import { PortalHomePage } from "./portal/PortalHomePage";
import { HubPage } from "./portal/HubPage";
import { ContentDetailPage } from "./portal/ContentDetailPage";
import { ProductsPage } from "./portal/ProductsPage";
import { ExplorePage } from "./portal/ExplorePage";
import { AboutPage } from "./portal/AboutPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function SiteShell() {
  const { cartOpen, closeCart } = useAppState();

  return (
    <div className="app-shell portal-shell">
      <PortalHeader />
      <main id="main">
        <Routes>
          <Route path="/" element={<PortalHomePage />} />
          <Route path="/catalog" element={<HomePage />} />
          <Route path="/family/:familyId" element={<FamilyPage />} />
          <Route path="/product/:productId" element={<ProductPage />} />
          <Route path="/product/:productId/assembly/:assemblyId" element={<ProductPage />} />
          <Route path="/part/:partNumber" element={<PartPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/assumptions" element={<AssumptionsPage />} />

          <Route path="/technologies" element={<HubPage kind="technology" />} />
          <Route path="/technologies/:slug" element={<ContentDetailPage kind="technology" />} />
          <Route path="/applications" element={<HubPage kind="application" />} />
          <Route path="/applications/:slug" element={<ContentDetailPage kind="application" />} />
          <Route path="/solutions" element={<HubPage kind="solution" />} />
          <Route path="/solutions/:slug" element={<ContentDetailPage kind="solution" />} />
          <Route path="/cases" element={<HubPage kind="case" />} />
          <Route path="/cases/:slug" element={<ContentDetailPage kind="case" />} />
          <Route path="/resources" element={<HubPage kind="resource" />} />
          <Route path="/resources/:slug" element={<ContentDetailPage kind="resource" />} />

          <Route path="/products" element={<ProductsPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <PortalFooter />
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
