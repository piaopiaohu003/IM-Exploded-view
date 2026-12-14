import { useId, useState, type ReactNode } from "react";
import type { Brand, InstrumentModel, InstrumentView, SchematicBlock } from "../types";

interface SchematicCanvasProps {
  brand: Brand;
  model: InstrumentModel;
  view: InstrumentView;
  selectedModuleId?: string;
  onSelectModule: (moduleId: string) => void;
}

const TONE_STOPS: Record<string, [string, string, string]> = {
  metal: ["#fbfcfd", "#dde5ea", "#b5c2cb"],
  dark: ["#3b474f", "#242e34", "#151b1f"],
  glass: ["#f1fbfd", "#cfe9ee", "#a9d3dc"],
  amber: ["#fbecc9", "#eccb8b", "#d3a44f"],
  accent: ["#ffffff", "#ffffff", "#ffffff"],
};

function textColor(tone: string) {
  if (tone === "dark" || tone === "accent") return "#f2f6f6";
  if (tone === "glass") return "#12343b";
  return "#1c2528";
}

function BlockArt({
  block,
  fill,
  stroke,
  active,
  dimmed,
  accent,
}: {
  block: SchematicBlock;
  fill: string;
  stroke: string;
  active: boolean;
  dimmed: boolean;
  accent: string;
}) {
  const tone = block.tone ?? "metal";
  const shape = block.shape ?? "block";
  const ink = textColor(tone);
  const { x, y, w, h } = block;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const labelSize = w < 150 ? 11 : 13;

  const label = block.label ? (
    <>
      <text
        x={cx}
        y={block.sublabel ? cy - 5 : cy}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={labelSize}
        fontWeight={700}
        fill={ink}
        style={{ letterSpacing: "0.2px" }}
      >
        {block.label}
      </text>
      {block.sublabel && (
        <text
          x={cx}
          y={cy + 11}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={8}
          fontWeight={600}
          fill={ink}
          opacity={0.62}
          style={{ letterSpacing: "0.8px" }}
        >
          {block.sublabel}
        </text>
      )}
    </>
  ) : null;

  let art: ReactNode = null;

  if (shape === "cylinder") {
    art = (
      <>
        <rect x={x} y={y + 10} width={w} height={Math.max(1, h - 14)} fill={fill} stroke={stroke} strokeWidth={active ? 2.4 : 1.1} />
        <ellipse cx={cx} cy={y + 11} rx={w / 2} ry={9} fill={fill} stroke={stroke} strokeWidth={active ? 2.4 : 1.1} />
        <path d={`M${x} ${y + h - 6}a${w / 2} 8 0 0 0 ${w} 0`} fill="none" stroke={stroke} strokeWidth={1} opacity={0.7} />
        <ellipse cx={cx} cy={y + 11} rx={w / 2 - 8} ry={4} fill="#ffffff" opacity={0.35} />
      </>
    );
  } else if (shape === "chamber") {
    art = (
      <>
        <rect x={x} y={y} width={w} height={h} rx={12} fill={fill} stroke={stroke} strokeWidth={active ? 2.4 : 1.1} />
        <rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} rx={8} fill="none" stroke={stroke} strokeWidth={0.8} strokeDasharray="4 5" opacity={0.55} />
      </>
    );
  } else if (shape === "board") {
    art = (
      <>
        <rect x={x} y={y} width={w} height={h} rx={3} fill={fill} stroke={stroke} strokeWidth={active ? 2.4 : 1.1} />
        <rect x={x + w * 0.36} y={y + h * 0.3} width={w * 0.28} height={h * 0.4} rx={1} fill="none" stroke={ink} strokeWidth={1} opacity={0.5} />
        {[0.15, 0.28, 0.72, 0.85].map((ratio) => (
          <line key={ratio} x1={x + 6} x2={x + w * ratio} y1={y + h * 0.5} y2={y + h * 0.5} stroke={ink} strokeWidth={0.8} opacity={0.35} />
        ))}
      </>
    );
  } else if (shape === "rod") {
    art = (
      <>
        <rect x={x} y={y} width={w} height={h} rx={4} fill={fill} stroke={stroke} strokeWidth={active ? 2.4 : 1.1} />
        {[0.28, 0.5, 0.72].map((ratio) => (
          <rect key={ratio} x={x + 10} y={y + h * ratio - 2.5} width={w - 20} height={5} rx={2.5} fill="#ffffff" opacity={0.42} />
        ))}
      </>
    );
  } else if (shape === "lamp") {
    art = (
      <>
        <rect x={x} y={y} width={w} height={h} rx={4} fill={fill} stroke={stroke} strokeWidth={active ? 2.4 : 1.1} />
        <circle cx={cx} cy={cy - 4} r={Math.min(w, h) * 0.2} fill="#fff6d8" stroke={stroke} strokeWidth={1.2} />
        <g stroke={stroke} strokeWidth={1} opacity={0.6}>
          <path d={`M${cx} ${cy - 4 - Math.min(w, h) * 0.31}v-8`} />
          <path d={`M${cx - 26} ${cy - 4}h-8M${cx + 26} ${cy - 4}h8`} />
          <path d={`M${cx - 18} ${cy - 22}l-6 -6M${cx + 18} ${cy - 22}l6 -6`} />
        </g>
      </>
    );
  } else {
    art = (
      <>
        <rect x={x} y={y} width={w} height={h} rx={4} fill={fill} stroke={stroke} strokeWidth={active ? 2.4 : 1.1} />
        <path d={`M${x + 6} ${y + 7}H${x + w - 6}`} stroke="#ffffff" strokeWidth={1.2} opacity={0.5} />
        {w > 150 && h > 56 && (
          <g fill="#8b9ba7" opacity={0.55}>
            <circle cx={x + 8} cy={y + 8} r={1.6} />
            <circle cx={x + w - 8} cy={y + 8} r={1.6} />
            <circle cx={x + 8} cy={y + h - 8} r={1.6} />
            <circle cx={x + w - 8} cy={y + h - 8} r={1.6} />
          </g>
        )}
      </>
    );
  }

  return (
    <g opacity={dimmed ? 0.45 : 1} style={{ transition: "opacity 180ms ease" }}>
      {active && (
        <rect
          x={x - 3}
          y={y - 3}
          width={w + 6}
          height={h + 6}
          rx={7}
          fill="none"
          stroke={accent}
          strokeWidth={1}
          opacity={0.45}
          strokeDasharray="3 4"
        />
      )}
      {art}
      {label}
    </g>
  );
}

export function SchematicCanvas({ brand, model, view, selectedModuleId, onSelectModule }: SchematicCanvasProps) {
  const uid = useId().replace(/:/g, "");
  const [hovered, setHovered] = useState<string | null>(null);
  const blockById = new Map(view.blocks.map((block) => [block.id, block]));
  const hotspots = view.hotspots;
  const hoveredHotspot = hotspots.find((hotspot) => hotspot.id === hovered);

  /**
   * Callout badges sit on the top edge of the host block. Keeping them off the
   * vertical centre means block labels never collide, regardless of pack data.
   */
  const placedHotspots = hotspots.map((hotspot) => {
    const inside = (block: SchematicBlock) =>
      hotspot.x >= block.x - 8 &&
      hotspot.x <= block.x + block.w + 8 &&
      hotspot.y >= block.y - 8 &&
      hotspot.y <= block.y + block.h + 8;
    const host =
      view.blocks.find((block) => block.moduleId === hotspot.moduleId && inside(block)) ??
      view.blocks.find((block) => inside(block));
    if (!host) return { ...hotspot, px: hotspot.x, py: hotspot.y };
    return {
      ...hotspot,
      px: Math.min(Math.max(hotspot.x, host.x + 17), host.x + host.w - 17),
      py: host.y,
    };
  });

  return (
    <div className="at-canvas">
      <svg
        viewBox="0 0 960 600"
        role="group"
        aria-label={`${model.name} ${view.label} 图形化零件定位视图，包含 ${hotspots.length} 个可定位热点`}
        className="at-canvas-svg"
      >
        <defs>
          {Object.entries(TONE_STOPS).map(([tone, stops]) => (
            <linearGradient key={tone} id={`tone-${tone}-${uid}`} x1="0" y1="0" x2="0" y2="1">
              {tone === "accent" ? (
                <>
                  <stop offset="0" stopColor={brand.theme.accent} stopOpacity="0.92" />
                  <stop offset="1" stopColor={brand.theme.accentDark} />
                </>
              ) : (
                stops.map((stop, index) => (
                  <stop key={stop} offset={index === 0 ? "0" : index === 1 ? "0.58" : "1"} stopColor={stop} />
                ))
              )}
            </linearGradient>
          ))}
          <pattern id={`grid-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="#d9d5c9" strokeWidth="0.6" />
          </pattern>
          <pattern id={`grid-bold-${uid}`} width="120" height="120" patternUnits="userSpaceOnUse">
            <path d="M120 0H0V120" fill="none" stroke="#c9c4b5" strokeWidth="0.9" />
          </pattern>
          <marker id={`arrow-${uid}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10z" fill={brand.theme.accent} opacity="0.65" />
          </marker>
          <filter id={`block-shadow-${uid}`} x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="3.2" floodColor="#1b2427" floodOpacity="0.14" />
          </filter>
        </defs>

        <rect width="960" height="600" fill="#fbfaf5" />
        <rect width="960" height="600" fill={`url(#grid-${uid})`} />
        <rect width="960" height="600" fill={`url(#grid-bold-${uid})`} />

        <g stroke="#b9b3a4" strokeWidth="1" fill="none">
          <rect x="18" y="18" width="924" height="564" />
          <path d="M18 38h20M38 18v20M942 38h-20M922 18v20M18 562h20M38 582v-20M942 562h-20M922 582v-20" strokeWidth="1.2" />
        </g>

        <g fill="#5d635f" fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" fontSize="9" letterSpacing="1.4">
          <text x="44" y="45">SERVICE SCHEMATIC</text>
          <text x="44" y="58" opacity="0.62">
            {model.shortName.toUpperCase()} · {view.label}
          </text>
          <text x="916" y="45" textAnchor="end">
            {String(hotspots.length).padStart(2, "0")} LOCATABLE POINTS
          </text>
          <text x="916" y="58" textAnchor="end" opacity="0.62">
            {brand.shortName.toUpperCase()}
          </text>
          <text x="44" y="574" opacity="0.7">
            0 — 100 mm
          </text>
          <text x="916" y="574" textAnchor="end" opacity="0.7">
            示意图 · NOT TO SCALE
          </text>
        </g>
        <g stroke="#8d8a7e" strokeWidth="1.4">
          <line x1="130" y1="570" x2="230" y2="570" />
          <line x1="130" y1="566" x2="130" y2="574" />
          <line x1="230" y1="566" x2="230" y2="574" />
        </g>

        {view.flow?.map((link, index) => {
          const from = blockById.get(link.from);
          const to = blockById.get(link.to);
          if (!from || !to) return null;
          const x1 = from.x + from.w / 2;
          const y1 = from.y + from.h / 2;
          const x2 = to.x + to.w / 2;
          const y2 = to.y + to.h / 2;
          const midX = (x1 + x2) / 2;
          const d = Math.abs(x1 - x2) < 6 ? `M${x1} ${y1}V${y2}` : `M${x1} ${y1}H${midX}V${y2}H${x2}`;
          return (
            <path
              key={`${link.from}-${link.to}-${index}`}
              d={d}
              fill="none"
              stroke={brand.theme.accent}
              strokeWidth="1.4"
              strokeDasharray="5 5"
              opacity="0.4"
              markerEnd={`url(#arrow-${uid})`}
            />
          );
        })}

        {view.blocks.map((block) => {
          const tone = block.tone ?? "metal";
          const isModuleBlock = Boolean(block.moduleId);
          const active = Boolean(selectedModuleId && block.moduleId === selectedModuleId);
          const dimmed = Boolean(selectedModuleId && isModuleBlock && !active);
          return (
            <g key={block.id} filter={block.shape === "chamber" ? undefined : `url(#block-shadow-${uid})`}>
              <BlockArt
                block={block}
                fill={tone === "ghost" ? "rgba(255,255,255,0.25)" : `url(#tone-${tone}-${uid})`}
                stroke={tone === "ghost" ? "#b9b3a4" : block.tone === "accent" ? brand.theme.accentDark : "#7d8b93"}
                active={active}
                dimmed={dimmed}
                accent={brand.theme.accent}
              />
            </g>
          );
        })}

        {placedHotspots.map((hotspot, index) => {
          const active = selectedModuleId === hotspot.moduleId;
          const dimmed = Boolean(selectedModuleId && !active);
          const module = model.modules.find((item) => item.id === hotspot.moduleId);
          return (
            <g
              key={hotspot.id}
              transform={`translate(${hotspot.px} ${hotspot.py})`}
              className={`at-hotspot${active ? " is-active" : ""}`}
              role="button"
              tabIndex={0}
              aria-label={`定位到 ${module?.name ?? hotspot.label ?? hotspot.moduleId}，热点 ${index + 1}`}
              aria-pressed={active}
              opacity={dimmed ? 0.42 : 1}
              onClick={() => onSelectModule(hotspot.moduleId)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelectModule(hotspot.moduleId);
                }
              }}
              onMouseEnter={() => setHovered(hotspot.id)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(hotspot.id)}
              onBlur={() => setHovered(null)}
            >
              <title>{module?.name ?? hotspot.label}</title>
              {active && <circle r="24" className="at-hotspot-pulse" fill={brand.theme.accent} opacity="0.14" />}
              <circle r="15" className="at-hotspot-dot" fill={active ? brand.theme.accent : "#fffdf7"} stroke={brand.theme.accent} strokeWidth="1.6" />
              <text
                textAnchor="middle"
                dominantBaseline="central"
                y="0.5"
                fontSize="10.5"
                fontWeight="700"
                fill={active ? "#fffdf7" : brand.theme.accentDark}
                fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
                style={{ pointerEvents: "none" }}
              >
                {String(index + 1).padStart(2, "0")}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="at-canvas-hud" aria-live="polite">
        {hoveredHotspot ? (
          <>
            <span className="at-hud-index">{String(hotspots.indexOf(hoveredHotspot) + 1).padStart(2, "0")}</span>
            <span>{model.modules.find((module) => module.id === hoveredHotspot.moduleId)?.name}</span>
          </>
        ) : (
          <>
            <span className="at-hud-index">↖</span>
            <span>点击编号高亮模块，或从左侧选择零件</span>
          </>
        )}
      </div>
    </div>
  );
}
