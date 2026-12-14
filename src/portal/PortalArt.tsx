/** 技术图形：色谱图 + 质谱棒图，用于门户视觉主图。全部为确定性 SVG，无外部资源。 */

const PEAK_HEIGHTS = [12, 18, 9, 26, 14, 44, 62, 31, 17, 12, 21, 76, 48, 25, 13, 9, 18, 33, 22, 11, 15, 58, 39, 19, 10, 8, 14, 23, 9, 6];

export function SignalPlate() {
  return (
    <div className="signal-plate">
      <svg viewBox="0 0 520 214" role="img" aria-label="液相色谱图示意：保留时间与峰高">
        <defs>
          <linearGradient id="peakFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c2501c" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#c2501c" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[54, 88, 122, 156].map((y) => (
          <line key={y} x1="34" y1={y} x2="500" y2={y} stroke="#e4dfd2" strokeWidth="1" />
        ))}
        {[120, 206, 292, 378, 464].map((x) => (
          <line key={x} x1={x} y1="30" x2={x} y2="174" stroke="#e4dfd2" strokeWidth="1" />
        ))}

        <line x1="34" y1="174" x2="500" y2="174" stroke="#b9b3a4" strokeWidth="1" />
        <line x1="34" y1="30" x2="34" y2="174" stroke="#b9b3a4" strokeWidth="1" />

        <path
          d="M40 174 H114 C120 174 123 172 125 156 C129 104 136 104 140 156 C142 172 145 174 150 174 H204 C210 174 213 170 216 146 C221 86 229 86 234 146 C237 170 240 174 246 174 H284 C290 174 293 170 296 154 C301 122 307 122 312 154 C315 170 318 174 324 174 H370 C376 174 380 166 384 128 C389 46 398 46 403 128 C407 166 411 174 417 174 H456 C462 174 465 170 468 160 C472 146 477 146 481 160 C484 170 487 174 492 174 H500 V174 H40 Z"
          fill="url(#peakFill)"
        />
        <path
          d="M40 174 H114 C120 174 123 172 125 156 C129 104 136 104 140 156 C142 172 145 174 150 174 H204 C210 174 213 170 216 146 C221 86 229 86 234 146 C237 170 240 174 246 174 H284 C290 174 293 170 296 154 C301 122 307 122 312 154 C315 170 318 174 324 174 H370 C376 174 380 166 384 128 C389 46 398 46 403 128 C407 166 411 174 417 174 H456 C462 174 465 170 468 160 C472 146 477 146 481 160 C484 170 487 174 492 174"
          fill="none"
          stroke="#c2501c"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        <line x1="125" y1="104" x2="125" y2="174" stroke="#c2501c" strokeWidth="1" strokeDasharray="3 4" opacity="0.55" />
        <line x1="234" y1="86" x2="234" y2="174" stroke="#c2501c" strokeWidth="1" strokeDasharray="3 4" opacity="0.55" />
        <line x1="403" y1="46" x2="403" y2="174" stroke="#c2501c" strokeWidth="1" strokeDasharray="3 4" opacity="0.55" />

        {[
          { x: 125, y: 74, n: "01" },
          { x: 234, y: 58, n: "02" },
          { x: 312, y: 116, n: "03" },
          { x: 403, y: 22, n: "04" },
        ].map((mark) => (
          <g key={mark.n}>
            <circle cx={mark.x} cy={mark.y} r="8.5" fill="#fbfaf5" stroke="#c2501c" strokeWidth="1" />
            <text
              x={mark.x}
              y={mark.y + 3}
              textAnchor="middle"
              fontFamily="ui-monospace, monospace"
              fontSize="7.5"
              fill="#c2501c"
            >
              {mark.n}
            </text>
          </g>
        ))}

        <text x="34" y="24" fontFamily="ui-monospace, monospace" fontSize="9" letterSpacing="1" fill="#6b6f6e">
          LC-UV · 254 nm
        </text>
        <text x="500" y="24" textAnchor="end" fontFamily="ui-monospace, monospace" fontSize="9" letterSpacing="1" fill="#6b6f6e">
          RT / min
        </text>
        <text x="500" y="192" textAnchor="end" fontFamily="ui-monospace, monospace" fontSize="8.5" letterSpacing="0.8" fill="#9a958a">
          0 — 12.0
        </text>
      </svg>

      <div className="signal-divider">
        <span>MS SCAN · ESI+</span>
        <span>m/z 100 — 900</span>
      </div>

      <svg viewBox="0 0 520 92" role="img" aria-label="质谱棒图示意：质荷比与相对强度">
        <line x1="34" y1="76" x2="500" y2="76" stroke="#b9b3a4" strokeWidth="1" />
        {PEAK_HEIGHTS.map((height, index) => {
          const x = 42 + index * 15.4;
          const tall = height > 50;
          return (
            <line
              key={index}
              x1={x}
              y1={76}
              x2={x}
              y2={76 - height * 0.82}
              stroke={tall ? "#0d6d78" : "#7aa6aa"}
              strokeWidth={tall ? 2.4 : 1.4}
            />
          );
        })}
        <text x="42" y="88" fontFamily="ui-monospace, monospace" fontSize="8" fill="#9a958a">
          100
        </text>
        <text x="500" y="88" textAnchor="end" fontFamily="ui-monospace, monospace" fontSize="8" fill="#9a958a">
          900 m/z
        </text>
      </svg>
    </div>
  );
}

/** 小尺寸色谱波形，用于深色区块或页脚装饰。 */
export function MiniChromatogram({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 320 80" aria-hidden="true">
      <path
        d="M4 68 H44 C48 68 50 66 52 58 C55 40 59 40 62 58 C64 66 66 68 70 68 H108 C112 68 114 65 117 54 C121 34 126 34 130 54 C133 65 135 68 140 68 H182 C186 68 188 66 191 60 C195 49 199 49 203 60 C206 66 208 68 213 68 H250 C254 68 257 64 260 50 C264 26 270 26 274 50 C277 64 280 68 285 68 H316"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

/** 技术方向线稿图标，用于首页技术卡片。 */
export function TechGlyph({ kind }: { kind: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        {kind === "lc" && (
          <>
            <path d="M5 32h30M6 32V9" />
            <path d="M8 30h7c1.8 0 2.4-.9 2.8-3.4.8-4.8 2.2-7.6 4.2-7.6s3.4 2.8 4.2 7.6c.4 2.5 1 3.4 2.8 3.4H33" />
            <path d="M8 17h4" stroke="#c2501c" />
          </>
        )}
        {kind === "lc-ms" && (
          <>
            <path d="M5 30h12" />
            <path d="M6 30h4c1.4 0 1.8-.8 2.2-3 .7-4 1.7-6.2 3.3-6.2s2.6 2.2 3.3 6.2c.4 2.2.8 3 2.2 3" />
            <path d="M24 30v-6M27.5 30V18M31 30v-9M34.5 30V15" stroke="#c2501c" />
          </>
        )}
        {kind === "gc-ms" && (
          <>
            <path d="M6 10v20h5l3-8 4 8 4-10 4 10h6V10" />
            <path d="M12 10V8h3v2M19 10V8h3v2M26 10V8h3v2" />
            <path d="M8 34h6M20 34h6" stroke="#c2501c" />
          </>
        )}
        {kind === "sample-prep" && (
          <>
            <path d="M16 7h8v6l4 5v12a3 3 0 0 1-3 3h-10a3 3 0 0 1-3-3V18l4-5z" />
            <path d="M12 26h16" />
            <path d="M18 29h4" stroke="#c2501c" />
            <path d="M30 10v6M27 13h6" />
          </>
        )}
        {kind === "columns" && (
          <>
            <rect x="15" y="6" width="10" height="26" rx="2" />
            <path d="M15 12h10M15 20h10M15 26h10" />
            <path d="M20 32v4M16 36h8" />
            <path d="M29 12v12" stroke="#c2501c" />
            <path d="M27 22l2 3 2-3" />
          </>
        )}
        {kind === "informatics" && (
          <>
            <path d="M6 32h28M6 32V8" />
            <path d="M11 26h4M18 21h4M25 15h4" stroke="#c2501c" />
            <path d="M11 12v8M18 12v6M25 12v6" />
            <path d="M29 8l3 3 4-6" />
          </>
        )}
      </g>
    </svg>
  );
}
