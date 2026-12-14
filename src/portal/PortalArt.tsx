const TECH_PATHS: Record<string, string[]> = {
  lc: ["M4 30h40", "M8 30V14l6 8 6-12 6 16 6-10 6 4", "M8 6h36"],
  "lc-ms": ["M4 30h20", "M6 30V16l5 7 5-11 4 12", "M28 10l10 6-10 6z", "M40 8v16", "M28 30h16"],
  "gc-ms": ["M4 30h40", "M8 24l6-4 6 6 6-14 6 10 6-2", "M30 8h12v6H30z", "M34 14v8"],
  "sample-prep": ["M16 6h16v6H16z", "M20 12v14a6 6 0 0012 0V12", "M20 20h12", "M14 34h20"],
  columns: ["M10 6h8v28h-8z", "M14 6v28", "M26 10h12M26 18h12M26 26h12", "M30 6v28"],
  informatics: ["M6 8h36v22H6z", "M6 36h36", "M14 14l5 5-5 5", "M24 24h10"],
};

export function TechGlyph({ slug, size = 40 }: { slug: string; size?: number }) {
  const paths = TECH_PATHS[slug] ?? TECH_PATHS.lc;
  return (
    <svg width={size} height={size} viewBox="0 0 48 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

export function MiniChromatogram({ seed = 0 }: { seed?: number }) {
  const peaks = [10, 22, 34, 47, 60, 74].map((x, i) => {
    const h = [8, 20, 12, 26, 10, 16][(i + seed) % 6];
    return `M${x} 40 L${x + 2} ${40 - h} L${x + 4} 40`;
  }).join(" ");
  return (
    <svg className="mini-chromatogram" viewBox="0 0 90 44" fill="none" aria-hidden="true">
      <path d="M4 40H86" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <path d={peaks} stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

export function SignalPlate() {
  return (
    <div className="signal-plate" aria-hidden="true">
      <div className="signal-plate-head">
        <span>SIGNAL REFERENCE / 001</span>
        <span>LC–MS WORKFLOW</span>
      </div>
      <svg viewBox="0 0 360 240" fill="none">
        <defs>
          <linearGradient id="sp-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#e0642a" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#e0642a" />
            <stop offset="100%" stopColor="#e0642a" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {[40, 80, 120, 160, 200].map((y) => <line key={y} x1="20" y1={y} x2="340" y2={y} stroke="#d8d2c4" strokeWidth="0.6" />)}
        {[60, 120, 180, 240, 300].map((x) => <line key={x} x1={x} y1="20" x2={x} y2="210" stroke="#e4dfd2" strokeWidth="0.6" />)}
        <path d="M20 200 L60 200 L70 90 L80 200 L120 200 L135 40 L150 200 L190 200 L200 120 L210 200 L250 200 L262 70 L274 200 L340 200" stroke="url(#sp-line)" strokeWidth="2" strokeLinejoin="round" />
        {[70, 135, 262].map((x, i) => <circle key={x} cx={x} cy={[90, 40, 70][i]} r="4" fill="#fbfaf5" stroke="#e0642a" strokeWidth="1.6" />)}
        <text x="24" y="32" fontFamily="ui-monospace, monospace" fontSize="9" fill="#8a908c">RT / min</text>
        <text x="300" y="228" fontFamily="ui-monospace, monospace" fontSize="9" fill="#8a908c">mAU</text>
      </svg>
      <div className="signal-divider"><span>保留时间</span><span>响应值</span><span>分离度</span></div>
    </div>
  );
}
