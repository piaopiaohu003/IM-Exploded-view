import { Link } from "react-router-dom";
import { DISCLAIMER } from "./content";

export function PortalFooter() {
  return (
    <footer className="portal-footer">
      <div className="portal-container">
        <div className="portal-footer-main">
          <div className="portal-footer-brand">
            <Link className="portal-brand" to="/">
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
            <p>
              面向色谱与质谱从业者的通用技术平台：统一术语与信息层级，串联技术原理、行业应用、解决方案、示例案例与资料查阅。
            </p>
            <span className="portal-footer-chip">INDEPENDENT · DEMONSTRATION BUILD</span>
          </div>

          <div className="portal-footer-col">
            <h3>平台</h3>
            <Link to="/technologies">技术平台</Link>
            <Link to="/products">产品中心</Link>
            <Link to="/applications">应用领域</Link>
            <Link to="/solutions">解决方案</Link>
          </div>

          <div className="portal-footer-col">
            <h3>内容</h3>
            <Link to="/cases">案例中心</Link>
            <Link to="/resources">资料中心</Link>
            <Link to="/explore">全站检索</Link>
            <Link to="/about">关于本站</Link>
          </div>

          <div className="portal-footer-col">
            <h3>工具</h3>
            <Link to="/atlas">通用零件定位</Link>
            <Link to="/catalog">Waters 重建档案</Link>
            <Link to="/search">零件搜索</Link>
            <Link to="/assumptions">数据来源与假设</Link>
          </div>
        </div>

        <div className="portal-footer-bottom">
          <p>
            {DISCLAIMER} 商标与型号归各自权利人所有，本站与任何仪器厂商无隶属或背书关系。
          </p>
          <span className="mono">© 2026 · 色谱质谱通用平台</span>
        </div>
      </div>
    </footer>
  );
}
