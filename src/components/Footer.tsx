import { Link } from "react-router-dom";
import { ExternalLinkIcon } from "./Icons";

const PROTOTYPE_URL = `${import.meta.env.BASE_URL}prototype/gpl-interaction-prototype.html`;

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <strong>Graphical Parts Locator</strong>
          <p>
            An independent, functional reconstruction of the retired Waters Graphical Parts
            Locator, built from public catalogues, support articles, and archived screenshots.
          </p>
          <span className="footer-chip">Demonstration build — not an official Waters service</span>
        </div>
        <div>
          <h3>Locator</h3>
          <Link to="/">GPL home page</Link>
          <Link to="/search">Part search</Link>
          <Link to="/assumptions">Sources &amp; assumptions</Link>
          <a href={PROTOTYPE_URL} target="_blank" rel="noreferrer">
            Interaction prototype <ExternalLinkIcon />
          </a>
        </div>
        <div>
          <h3>Public references</h3>
          <a
            href="https://www.waters.com/nextgen/ph/en/c/announcement/graphical-parts-locator-has-now-retired.html"
            target="_blank"
            rel="noreferrer"
          >
            Retirement announcement <ExternalLinkIcon />
          </a>
          <a href="https://www.waters.com/nextgen/en/support/graphical-parts-locator.html" target="_blank" rel="noreferrer">
            Original GPL page <ExternalLinkIcon />
          </a>
          <a href="https://www.waters.com/nextgen/us/en/support.html" target="_blank" rel="noreferrer">
            Waters support library <ExternalLinkIcon />
          </a>
        </div>
      </div>
      <div className="container footer-legal">
        <span>© 2026 Independent reconstruction. MIT licensed.</span>
        <span>
          Waters, ACQUITY, Alliance, and related marks are trademarks of Waters Corporation. This
          project is not affiliated with or endorsed by Waters Corporation.
        </span>
      </div>
    </footer>
  );
}
