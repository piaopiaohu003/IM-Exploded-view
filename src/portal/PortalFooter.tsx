import { Link } from "react-router-dom";
import { DISCLAIMER } from "./content";

export function PortalFooter() {
  return (
    <footer className="portal-footer">
      <div className="portal-footer-main">
        <div className="portal-footer-brand">
          <span className="portal-brand-name">色谱质谱通用平台</span>
          <p>汇总液相色谱、气相色谱、质谱与联用技术的结构知识，并提供跨品牌图形化零件定位。</p>
          <span className="portal-footer-chip">官方资料优先 · 结构示意 · 非厂商官网</span>
        </div>
        <div className="portal-footer-col">
          <h4>技术与应用</h4>
          <Link to="/technologies">技术平台</Link>
          <Link to="/applications">应用领域</Link>
          <Link to="/solutions">解决方案</Link>
          <Link to="/cases">案例中心</Link>
        </div>
        <div className="portal-footer-col">
          <h4>产品与零件</h4>
          <Link to="/products">产品中心</Link>
          <Link to="/atlas">图形化零件定位</Link>
          <Link to="/explore">检索中心</Link>
          <Link to="/catalog">Waters 重建档案</Link>
        </div>
        <div className="portal-footer-col">
          <h4>资料与说明</h4>
          <Link to="/resources">资料中心</Link>
          <Link to="/resources/glossary">术语表</Link>
          <Link to="/atlas/architecture">数据模型与来源</Link>
          <Link to="/about">关于本站</Link>
        </div>
      </div>
      <div className="portal-footer-bottom">
        <span>© {new Date().getFullYear()} 色谱质谱通用平台 · 独立技术档案</span>
        <span>{DISCLAIMER}</span>
      </div>
    </footer>
  );
}
