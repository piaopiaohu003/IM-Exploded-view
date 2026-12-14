import { Link } from "react-router-dom";
import { ArrowRightIcon, CompassIcon } from "../components/Icons";
import { usePageTitle } from "../hooks/usePageTitle";

export function NotFoundPage() {
  usePageTitle("Page not found");

  return (
    <div className="page not-found-page">
      <div className="container not-found-card">
        <span className="not-found-icon">
          <CompassIcon />
        </span>
        <span className="eyebrow">404 · Off the schematic</span>
        <h1>We could not find that page or instrument</h1>
        <p>
          The product, assembly, or part number may not exist in this reconstructed catalogue. Return
          to the GPL home page or search the available parts.
        </p>
        <div className="button-row">
          <Link className="button button-primary" to="/">
            GPL home page <ArrowRightIcon />
          </Link>
          <Link className="button button-secondary" to="/search">
            Search parts
          </Link>
        </div>
      </div>
    </div>
  );
}
