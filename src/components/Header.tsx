import { useState, type FormEvent } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { CartIcon, CloseIcon, MenuIcon, SearchIcon } from "./Icons";

const PROTOTYPE_URL = `${import.meta.env.BASE_URL}prototype/gpl-interaction-prototype.html`;

export function Header() {
  const { cartCount, openCart } = useAppState();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
    setMobileOpen(false);
  }

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>Waters Corporation — Services &amp; Support</span>
          <div className="utility-links">
            <a href="https://www.waters.com" target="_blank" rel="noreferrer">
              Waters.com
            </a>
            <a href="https://support.waters.com" target="_blank" rel="noreferrer">
              Support
            </a>
            <span className="utility-divider" aria-hidden="true" />
            <Link to="/assumptions">Reconstruction notes</Link>
            <a href={PROTOTYPE_URL} target="_blank" rel="noreferrer">
              Interaction prototype
            </a>
          </div>
        </div>
      </div>

      <div className="main-bar">
        <div className="container main-bar-inner">
          <Link className="brand" to="/" aria-label="Graphical Parts Locator home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 46 46">
                <rect width="46" height="46" rx="7" fill="#0b2a4a" />
                <path
                  d="M7 27c5.5 0 5.5-7 11-7s5.5 7 11 7 5.5-7 11-7v5c-5.5 0-5.5 7-11 7s-5.5-7-11-7-5.5 7-11 7z"
                  fill="#21b6d9"
                />
                <path d="M7 17c5.5 0 5.5-5 11-5s5.5 5 11 5 5.5-5 11-5" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.55" />
              </svg>
            </span>
            <span className="brand-copy">
              <span className="brand-name">WATERS</span>
              <span className="brand-subtitle">Graphical Parts Locator</span>
            </span>
          </Link>

          <span className="recon-chip" title="Independent functional reconstruction of a retired Waters tool">
            Reconstruction
          </span>

          <nav className="primary-nav" aria-label="Main navigation">
            <NavLink to="/" end>
              Locator home
            </NavLink>
            <NavLink to="/search">Part search</NavLink>
            <NavLink to="/atlas">通用定位器</NavLink>
            <NavLink to="/assumptions">Sources &amp; assumptions</NavLink>
          </nav>

          <form className="header-search" onSubmit={submitSearch} role="search">
            <SearchIcon />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search part number or description"
              aria-label="Search parts"
            />
          </form>

          <button type="button" className="icon-button cart-button" onClick={openCart} aria-label={`Open cart, ${cartCount} items`}>
            <CartIcon />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>

          <button
            type="button"
            className="icon-button mobile-menu-button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {mobileOpen && (
          <div className="mobile-panel">
            <form className="mobile-search" onSubmit={submitSearch} role="search">
              <SearchIcon />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search part number or description"
                aria-label="Search parts"
              />
              <button type="submit">Search</button>
            </form>
            <nav aria-label="Mobile navigation">
              <NavLink to="/" end onClick={() => setMobileOpen(false)}>
                Locator home
              </NavLink>
              <NavLink to="/search" onClick={() => setMobileOpen(false)}>
                Part search
              </NavLink>
              <NavLink to="/atlas" onClick={() => setMobileOpen(false)}>
                通用定位器
              </NavLink>
              <NavLink to="/assumptions" onClick={() => setMobileOpen(false)}>
                Sources &amp; assumptions
              </NavLink>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
