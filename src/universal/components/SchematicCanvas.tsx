import type { BlockTone, InstrumentModel, InstrumentView, Part } from "../types";

const ACCENT = "#d95d24";

const TONES: Record<
  BlockTone,
  { fill: string; stroke: string; text: string; sub: string; dashed?: boolean }
> = {
  metal: { fill: "#dfe4e0", stroke: "#a3ada7", text: "#1b2022", sub: "#5f6a65" },
  dark: { fill: "#242b2e", stroke: "#12181a", text: "#f0ece1", sub: "#a9b1ad" },
  glass: { fill: "#e9f1f0", stroke: "#a6c0bd", text: "#1b2022", sub: "#5d7774" },
  accent: { fill: "#f7e5d8", stroke: "#d95d24", text: "#6b3418", sub: "#a05a34" },
  amber: { fill: "#f5ead2", stroke: "#c69a44", text: "#4f3b14", sub: "#8a6b2d" },
  ghost: { fill: "#f4f0e6", stroke: "#c3bcac", text: "#4e5659", sub: "#8a908c", dashed: true },
};

function countParts(parts: Part[], moduleId: string) {
  return parts.filter((part) => part.moduleIds.includes(moduleId)).length;
}

function shade(hex: string, amount: number) {
  const value = hex.replace("#", "");
  const num = parseInt(value, 16);
  const channels = [(num >> 16) & 255, (num >> 8) & 255, num & 255].map((channel) => {
    const next = Math.round(channel + 255 * amount);
    return Math.max(0, Math.min(255, next));
  });
  return `#${channels.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

export function SchematicCanvas({
  model,
  view,
  selectedModuleId,
  onSelectModule,
}: {
  model: InstrumentModel;
  view: InstrumentView;
  selectedModuleId?: string;
  onSelectModule: (moduleId: string) => void;
}) {
  const blockRect = (key: string) => {
    const block =
      view.blocks.find((item) => item.id === key) ??
      view.blocks.find((item) => item.moduleId === key);
    return block ? { x: block.x, y: block.y, w: block.w, h: block.h } : null;
  };

  const flowPath = (fromKey: string, toKey: string) => {
    const from = blockRect(fromKey);
    const to = blockRect(toKey);
    if (!from || !to) return null;
    const overlap = Math.min(from.y + from.h, to.y + to.h) - Math.max(from.y, to.y);
    if (overlap > 24) {
      const y = Math.max(from.y, to.y) + overlap / 2;
      const rightward = to.x >= from.x;
      const startX = rightward ? from.x + from.w : from.x;
      const endX = rightward ? to.x : to.x + to.w;
      return `M${startX} ${y} H${endX}`;
    }
    const startX = from.x + from.w / 2;
    const endX = to.x + to.w / 2;
    const midY = from.y + from.h + (to.y - (from.y + from.h)) / 2;
    return `M${startX} ${from.y + from.h} V${midY} H${endX} V${to.y}`;
  };

  const bounds = view.blocks.reduce(
    (acc, block) => ({
      minX: Math.min(acc.minX, block.x),
      minY: Math.min(acc.minY, block.y),
      maxX: Math.max(acc.maxX, block.x + block.w),
      maxY: Math.max(acc.maxY, block.y + block.h),
    }),
    { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity },
  );
  const area = { x: 44, y: 86, w: 872, h: 488 };
  const spanX = Math.max(bounds.maxX - bounds.minX, 1);
  const spanY = Math.max(bounds.maxY - bounds.minY, 1);
  const fitScale = Math.min(1, area.w / spanX, area.h / spanY);
  const fitX = area.x + (area.w - spanX * fitScale) / 2 - bounds.minX * fitScale;
  const fitY = area.y + (area.h - spanY * fitScale) / 2 - bounds.minY * fitScale;

  const moduleBlockCount = new Map<string, number>();
  for (const block of view.blocks) {
    if (!block.moduleId) continue;
    moduleBlockCount.set(block.moduleId, (moduleBlockCount.get(block.moduleId) ?? 0) + 1);
  }

  const hostOf = (x: number, y: number) =>
    view.blocks
      .filter(
        (block) =>
          block.moduleId &&
          x >= block.x &&
          x <= block.x + block.w &&
          y >= block.y &&
          y <= block.y + block.h,
      )
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];

  const badgePlan = view.hotspots.map((hotspot, index) => ({
    hotspot,
    index,
    host: hostOf(hotspot.x, hotspot.y),
  }));

  return (
    <div className="at-canvas">
      <svg
        className="at-canvas-svg"
        viewBox="0 0 960 620"
        role="img"
        aria-label={`${model.name} ${view.label}结构示意图`}
      >
        <title>{`${model.name} · ${view.label}`}</title>
        <defs>
          <pattern id="at-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" fill="none" stroke="#ebe5d8" strokeWidth="1" />
          </pattern>
          <marker id="at-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="#6f7875" />
          </marker>
          <linearGradient id="at-sheen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#ffffff" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.04" />
          </linearGradient>
          {Object.entries(TONES).map(([key, tone]) => (
            <linearGradient key={key} id={`at-tone-${key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={shade(tone.fill, 0.05)} />
              <stop offset="62%" stopColor={tone.fill} />
              <stop offset="100%" stopColor={shade(tone.fill, -0.04)} />
            </linearGradient>
          ))}
          <filter id="at-block-shadow" x="-12%" y="-30%" width="124%" height="180%">
            <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#1b2022" floodOpacity="0.16" />
          </filter>
        </defs>

        <rect x="0" y="0" width="960" height="620" fill="#fbfaf5" />
        <rect x="16" y="16" width="928" height="588" fill="url(#at-grid)" stroke="#d6d0c2" />
        <rect x="28" y="28" width="904" height="564" fill="none" stroke="#e7e1d4" strokeDasharray="2 5" />

        <text x="42" y="52" fontFamily="ui-monospace, Consolas, monospace" fontSize="9" letterSpacing="1.6" fill="#7c8280">
          {model.brandId.toUpperCase()} / {view.kind.toUpperCase()}
        </text>
        <text x="42" y="70" fontFamily="'Helvetica Neue', Arial, 'PingFang SC', 'Microsoft YaHei', sans-serif" fontSize="14" fontWeight="600" fill="#1b2022">
          {model.name}
        </text>
        <text x="918" y="52" textAnchor="end" fontFamily="ui-monospace, Consolas, monospace" fontSize="9" letterSpacing="1.2" fill="#7c8280">
          {view.label}
        </text>
        <text x="918" y="70" textAnchor="end" fontFamily="ui-monospace, Consolas, monospace" fontSize="9" fill="#a09a8c">
          {view.hotspots.length} 个定位热点
        </text>
        {view.flow && view.flow.length > 0 && (
          <g>
            <line
              x1="812"
              y1="86"
              x2="856"
              y2="86"
              stroke="#8d928e"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              markerEnd="url(#at-arrow)"
            />
            <text
              x="864"
              y="89"
              fontFamily="ui-monospace, Consolas, monospace"
              fontSize="9"
              fill="#8d928e"
            >
              流向
            </text>
          </g>
        )}

        <g transform={`translate(${fitX.toFixed(2)} ${fitY.toFixed(2)}) scale(${fitScale.toFixed(3)})`}>
        {view.blocks.map((block) => {
          const tone = TONES[block.tone ?? "metal"];
          const isModule = Boolean(block.moduleId);
          const active = Boolean(block.moduleId && block.moduleId === selectedModuleId);
          const partCount = block.moduleId ? countParts(model.parts, block.moduleId) : 0;
          const blockBadges = badgePlan.filter((item) => item.host?.id === block.id);
          const badgeLeft = block.w >= 220 && blockBadges.length > 0;
          const tight = block.w < 110;
          const rectX = block.x;
          const rectY = block.y;
          const radius = block.shape === "chamber" ? 18 : 5;
          const labelX = rectX + (badgeLeft ? 46 : tight ? 16 : 24);

          return (
            <g
              key={block.id}
              className={isModule ? "at-hotspot" : undefined}
              role={isModule ? "button" : undefined}
              tabIndex={isModule ? 0 : undefined}
              aria-label={isModule ? `${block.label ?? ""}，${partCount} 个零件` : undefined}
              aria-pressed={isModule ? active : undefined}
              onClick={isModule && block.moduleId ? () => onSelectModule(block.moduleId as string) : undefined}
              onKeyDown={
                isModule && block.moduleId
                  ? (event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        onSelectModule(block.moduleId as string);
                      }
                    }
                  : undefined
              }
            >
              <rect
                x={rectX}
                y={rectY}
                width={block.w}
                height={block.h}
                rx={radius}
                fill={isModule ? `url(#at-tone-${block.tone ?? "metal"})` : tone.fill}
                stroke={active ? ACCENT : tone.stroke}
                strokeWidth={active ? 2.2 : 1.1}
                strokeDasharray={tone.dashed ? "5 4" : undefined}
                filter={isModule ? "url(#at-block-shadow)" : undefined}
              />
              <rect
                x={rectX + 1}
                y={rectY + 1}
                width={block.w - 2}
                height={Math.min(18, block.h * 0.28)}
                rx={radius - 1}
                fill="url(#at-sheen)"
              />
              {active && (
                <>
                <rect
                  x={rectX}
                  y={rectY + 10}
                  width="4"
                  height={block.h - 20}
                  rx="2"
                  fill={ACCENT}
                />
                <rect
                  x={rectX - 5}
                  y={rectY - 5}
                  width={block.w + 10}
                  height={block.h + 10}
                  rx={radius + 2}
                  fill="none"
                  stroke={ACCENT}
                  strokeWidth="1.4"
                  strokeDasharray="5 4"
                />
                </>
              )}

              {block.shape === "cylinder" && (
                <>
                  <ellipse cx={rectX + block.w / 2} cy={rectY + 10} rx={block.w / 2 - 8} ry="7" fill="none" stroke={tone.stroke} />
                  <ellipse cx={rectX + block.w / 2} cy={rectY + block.h - 10} rx={block.w / 2 - 8} ry="7" fill="none" stroke={tone.stroke} />
                </>
              )}

              {block.label && (
                <text
                  x={labelX}
                  y={rectY + (block.sublabel ? block.h / 2 - 1 : block.h / 2 + 6)}
                  fontFamily="'Helvetica Neue', Arial, 'PingFang SC', 'Microsoft YaHei', sans-serif"
                  fontSize={tight ? 13 : block.w > 420 ? 20 : 16}
                  fontWeight="600"
                  fill={tone.text}
                >
                  {block.label}
                </text>
              )}
              {block.sublabel && (
                <text
                  x={labelX}
                  y={rectY + block.h / 2 + (tight ? 15 : 19)}
                  fontFamily="ui-monospace, Consolas, monospace"
                  fontSize={tight ? 9.5 : 12}
                  letterSpacing="0.6"
                  fill={tone.sub}
                >
                  {block.sublabel}
                </text>
              )}

              {block.moduleId &&
                partCount > 0 &&
                (moduleBlockCount.get(block.moduleId) ?? 0) === 1 &&
                block.w >= 240 && (
                <g>
                  <rect
                    x={rectX + block.w - 78}
                    y={rectY + block.h - 32}
                    width="62"
                    height="20"
                    rx="8"
                    fill={active ? ACCENT : "#ffffff"}
                    fillOpacity={active ? 0.16 : 0.7}
                    stroke={active ? ACCENT : "#d6d0c2"}
                  />
                  <text
                    x={rectX + block.w - 47}
                    y={rectY + block.h - 18}
                    textAnchor="middle"
                    fontFamily="ui-monospace, Consolas, monospace"
                    fontSize="10"
                    fill={active ? ACCENT : "#7c8280"}
                  >
                    {partCount} 件
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {view.flow?.map((link, index) => {
          const path = flowPath(link.from, link.to);
          if (!path) return null;
          return (
            <path
              key={`${link.from}-${link.to}-${index}`}
              d={path}
              fill="none"
              stroke="#6f7875"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="5 3"
              markerEnd="url(#at-arrow)"
              opacity="0.9"
            />
          );
        })}

        {badgePlan.map(({ hotspot, index, host }) => {
          const active = hotspot.moduleId === selectedModuleId;
          const siblings = badgePlan.filter((item) => item.host?.id === host?.id);
          const slot = siblings.findIndex((item) => item.hotspot.id === hotspot.id);
          const wide = !host || host.w >= 220;
          const tight = Boolean(host) && host!.w < 110;
          const badgeX = host
            ? wide
              ? host.x + 22 + slot * 26
              : tight
                ? host.x + 10
                : Math.max(host.x + 18, host.x + host.w - 22 - slot * 26)
            : hotspot.x;
          const badgeY = host ? (tight ? host.y - 10 : host.y + 20) : hotspot.y;
          return (
            <g
              key={hotspot.id}
              className="at-hotspot"
              role="button"
              tabIndex={0}
              aria-label={`热点 ${index + 1}：${hotspot.label ?? hotspot.moduleId}`}
              onClick={() => onSelectModule(hotspot.moduleId)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelectModule(hotspot.moduleId);
                }
              }}
            >
              <circle cx={badgeX} cy={badgeY} r="19" fill="transparent" />
              <circle cx={badgeX} cy={badgeY} r="12" fill={active ? ACCENT : "#fcfbf6"} stroke={ACCENT} strokeWidth="1.4" />
              <text
                x={badgeX}
                y={badgeY + 3.2}
                textAnchor="middle"
                fontFamily="ui-monospace, Consolas, monospace"
                fontSize="9.5"
                fill={active ? "#ffffff" : ACCENT}
              >
                {String(index + 1).padStart(2, "0")}
              </text>
            </g>
          );
        })}
        </g>
      </svg>
    </div>
  );
}
