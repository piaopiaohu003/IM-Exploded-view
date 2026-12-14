import { useState, type FormEvent } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

const NAV = [
  { to: "/", label: "首页", end: true },
  { to: "/technologies", label: "技术平台" },
  { to: "/products", label: "产品中心" },
  { to: "/applications", label: "应用领域" },
  { to: "/solutions", label: "解决方案" },
  { to: "/cases", label: "案例中心" },
  { to: "/resources", label: "资料中心" },
];

export function PortalHeader() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    setOpen(false);
    navigate(q.trim() ? `/explore?q=${encodeURIComponent(q.trim())}` : "/explore");
  }

  return (
    <>
      <div className="portal-topbar">
        <div className="portal-topbar-inner">
          <span className="portal-topbar-label">独立整理 · 色谱质谱技术平台</span>
          <nav className="portal-topbar-links">
            <Link to="/catalog">WATERS 重建档案</Link>
            <Link to="/explore">零件搜索</Link>
            <Link to="/about">关于本站</Link>
          </nav>
        </div>
      </div>

      <header className="portal-header">
        <div className="portal-header-inner">
          <Link className="portal-logo" to="/" aria-label="色谱质谱首页">
            <span className="portal-brand">
              <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
                <rect width="40" height="40" rx="4" fill="#171c1f" />
                <path d="M6 28h5c2 0 3-2 4-7s3-9 5-9 4 6 5 11 2 5 4 5h5" fill="none" stroke="#e0642a" strokeWidth="2" strokeLinecap="round" />
                <path d="M6 12h28" stroke="#4b5355" strokeWidth="1.4" />
              </svg>
              <span>
                <span className="portal-brand-name">色谱质谱</span>
                <span className="portal-brand-sub">CHROMATOGRAPHY · MS ATLAS</span>
              </span>
            </span>
          </Link>

          <nav className="portal-nav" aria-label="主导航">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => (isActive ? "is-active" : "")}>{item.label}</NavLink>
            ))}
          </nav>

          <div className="portal-tools">
            <button type="button" className="portal-tool-btn" aria-label="搜索" onClick={() => setSearchOpen((v) => !v)}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
            </button>
            <Link className="portal-locator-btn" to="/atlas">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M9 9h6v6H9z" /></svg>
              图形化零件定位
            </Link>
            <Link className="portal-tool-btn portal-cart" to="/explore" aria-label="检索清单">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M6 6h15l-2 9H8L6 3H3" /><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /></svg>
            </Link>
            <button type="button" className="portal-mobile-toggle" aria-label="菜单" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button>
          </div>
        </div>

        {searchOpen && (
          <form className="portal-mobile-form portal-header-search" onSubmit={submit} role="search">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="检索技术、应用、零件或资料…" aria-label="站内检索" autoFocus />
            <button type="submit" className="at-button at-button-primary">检索</button>
          </form>
        )}
      </header>

      {open && (
        <div className="portal-mobile-panel">
          <form className="portal-mobile-form" onSubmit={submit} role="search">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="检索技术、应用、零件或资料…" aria-label="站内检索" />
          </form>
          <nav className="portal-mobile-nav">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} onClick={() => setOpen(false)}>{item.label}</NavLink>
            ))}
            <Link to="/atlas" onClick={() => setOpen(false)}>图形化零件定位</Link>
          </nav>
        </div>
      )}
    </>
  );
}
