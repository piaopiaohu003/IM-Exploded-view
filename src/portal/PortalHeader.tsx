import { useEffect, useState, type FormEvent } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { CartIcon, CloseIcon, MenuIcon, SearchIcon } from "../components/Icons";

const NAV_ITEMS = [
  { to: "/", label: "首页", end: true },
  { to: "/technologies", label: "技术平台" },
  { to: "/products", label: "产品中心" },
  { to: "/applications", label: "应用领域" },
  { to: "/solutions", label: "解决方案" },
  { to: "/cases", label: "案例中心" },
  { to: "/resources", label: "资料中心" },
];

export function PortalHeader() {
  const { cartCount, openCart } = useAppState();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : "/explore");
  }

  return (
    <div className="portal-masthead">
      <a className="portal-skip" href="#main">
        跳到主要内容
      </a>

      <div className="portal-topbar">
        <div className="portal-container portal-topbar-inner">
          <div className="portal-topbar-label">
            <span>独立整理 · 色谱质谱技术平台</span>
          </div>
          <div className="portal-topbar-links">
            <Link to="/catalog">Waters 重建档案</Link>
            <Link to="/search">零件搜索</Link>
            <Link to="/about">关于本站</Link>
          </div>
        </div>
      </div>

      <header className="portal-header">
        <div className="portal-container portal-header-inner">
          <Link className="portal-brand" to="/" aria-label="色谱质谱通用平台首页">
            <svg className="portal-logo" viewBox="0 0 46 46" aria-hidden="true">
              <rect width="46" height="46" rx="3" fill="#1d2325" stroke="#3a4143" />
              <path
                d="M7 33h6c1.6 0 2.2-.8 2.6-3.2.8-5.4 2-8.6 3.6-8.6s2.8 3.2 3.6 8.6c.4 2.4 1 3.2 2.6 3.2h4.2c1.4 0 1.9-.7 2.3-2.6.7-3.6 1.6-5.6 2.8-5.6s2.1 2 2.8 5.6c.4 1.9.9 2.6 2.3 2.6H39"
                fill="none"
                stroke="#e0642a"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path d="M7 14h32" stroke="#5b6263" strokeWidth="1.4" />
            </svg>
            <span className="portal-brand-text">
              <span className="portal-brand-name">色谱质谱</span>
              <span className="portal-brand-sub">Chromatography · MS Atlas</span>
            </span>
          </Link>

          <nav className="portal-nav" aria-label="主导航">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="portal-tools">
            <button
              type="button"
              className="portal-tool-btn"
              onClick={() => navigate("/explore")}
              aria-label="全站内容检索"
            >
              <SearchIcon />
            </button>
            <Link className="portal-locator-btn" to="/atlas">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18M9 9v12" />
                <circle cx="15" cy="15" r="2.4" />
              </svg>
              图形化零件定位
            </Link>
            <button
              type="button"
              className="portal-tool-btn"
              onClick={openCart}
              aria-label={`打开零件清单，共 ${cartCount} 项`}
            >
              <CartIcon />
              {cartCount > 0 && <span className="portal-cart-count">{cartCount}</span>}
            </button>
            <button
              type="button"
              className="portal-mobile-toggle"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? "关闭菜单" : "打开菜单"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="portal-mobile-panel">
            <div className="portal-container">
              <form className="portal-mobile-form" onSubmit={submitSearch} role="search">
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="检索技术、应用、方案与资料"
                  aria-label="全站内容检索"
                />
                <button type="submit">检索</button>
              </form>
              <nav aria-label="移动端导航">
                {NAV_ITEMS.map((item) => (
                  <NavLink key={item.to} to={item.to} end={item.end}>
                    {item.label}
                  </NavLink>
                ))}
                <NavLink to="/atlas">图形化零件定位</NavLink>
                <NavLink to="/catalog">Waters 重建档案</NavLink>
                <NavLink to="/search">零件搜索</NavLink>
                <NavLink to="/about">关于本站</NavLink>
              </nav>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
