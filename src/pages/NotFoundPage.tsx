import { Link } from "react-router-dom";
import { ArrowRightIcon, CompassIcon } from "../components/Icons";
import { usePageTitle } from "../hooks/usePageTitle";

export function NotFoundPage() {
  usePageTitle("页面未找到");

  return (
    <div className="page not-found-page">
      <div className="container not-found-card">
        <span className="not-found-icon">
          <CompassIcon />
        </span>
        <span className="eyebrow">404 · 未找到对应页面</span>
        <h1>该页面或仪器档案不存在</h1>
        <p>
          产品、部件或零件号可能不在当前档案中。请返回平台首页继续浏览，或使用全站检索与零件搜索。
        </p>
        <div className="button-row">
          <Link className="button button-primary" to="/">
            返回首页 <ArrowRightIcon />
          </Link>
          <Link className="button button-secondary" to="/explore">
            全站检索
          </Link>
          <Link className="button button-secondary" to="/search">
            零件搜索
          </Link>
        </div>
      </div>
    </div>
  );
}
